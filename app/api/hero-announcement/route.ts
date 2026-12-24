import { NextRequest, NextResponse } from "next/server";
import { list, put } from "@vercel/blob";
import { timingSafeEqual } from "node:crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BLOB_PREFIX = "hero-announcement";

function json(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

function passwordMatches(provided: string, expected: string) {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);

  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET() {
  try {
    const token = process.env.BLOB_READ_WRITE_TOKEN;

    if (!token) {
      return json({ error: "Announcement storage is not configured." }, 503);
    }

    const result = await list({
      prefix: BLOB_PREFIX,
      limit: 100,
      token,
    });

    if (result.blobs.length === 0) {
      return json({ enabled: false, title: "", message: "" });
    }

    const latest = result.blobs.sort(
      (a, b) =>
        new Date(b.uploadedAt).getTime() -
        new Date(a.uploadedAt).getTime()
    )[0];

    const response = await fetch(latest.url, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Unable to read the saved announcement.");
    }

    const announcement = await response.json();

    return json({
      enabled: Boolean(announcement.enabled),
      title: typeof announcement.title === "string" ? announcement.title : "",
      message:
        typeof announcement.message === "string" ? announcement.message : "",
    });
  } catch (error) {
    console.error("Announcement read error:", error);
    return json({ error: "Unable to load the announcement." }, 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = process.env.BLOB_READ_WRITE_TOKEN;
    const expectedPassword = process.env.HERO_ANNOUNCEMENT_ADMIN_PASSWORD;

    if (!token || !expectedPassword) {
      return json({ error: "Announcement settings are not configured." }, 503);
    }

    const body = await request.json();

    const suppliedPassword =
      typeof body.password === "string" ? body.password : "";

    if (!passwordMatches(suppliedPassword, expectedPassword)) {
      return json({ error: "Incorrect announcement password." }, 401);
    }

    if (typeof body.enabled !== "boolean") {
      return json({ error: "Invalid announcement status." }, 400);
    }

    const title = typeof body.title === "string" ? body.title.trim() : "";
    const message =
      typeof body.message === "string" ? body.message.trim() : "";

    if (title.length > 80 || message.length > 240) {
      return json({ error: "The announcement text is too long." }, 400);
    }

    if (body.enabled && (!title || !message)) {
      return json(
        { error: "Enter both a heading and message before enabling it." },
        400
      );
    }

    const announcement = {
      enabled: body.enabled,
      title,
      message,
      updatedAt: new Date().toISOString(),
    };

    await put(
      `${BLOB_PREFIX}.json`,
      JSON.stringify(announcement),
      {
        access: "public",
        addRandomSuffix: true,
        token,
        contentType: "application/json",
      }
    );

    return json({
      success: true,
      announcement: {
        enabled: announcement.enabled,
        title: announcement.title,
        message: announcement.message,
      },
    });
  } catch (error) {
    console.error("Announcement save error:", error);
    return json({ error: "Unable to save the announcement." }, 500);
  }
}