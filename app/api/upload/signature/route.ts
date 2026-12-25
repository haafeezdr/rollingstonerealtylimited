
import { NextResponse } from "next/server";
import { Account, Client } from "appwrite";
import cloudinary from "@/lib/cloudinary";

export const runtime = "nodejs";

const ADMIN_USER_ID = "69d24b9700386b537fb7";

const UPLOAD_CONFIG = {
  image: {
    folder: "rollingstone/properties/images",
    resourceType: "image",
  },
  video: {
    folder: "rollingstone/properties/videos",
    resourceType: "video",
  },
  flyer: {
    folder: "rollingstone/properties/flyers",
    resourceType: "image",
  },
} as const;

export async function POST(request: Request) {
  try {
    const authorization = request.headers.get("authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    const jwt = authorization.substring(7);

    // Verify the Appwrite JWT.
    const client = new Client()
      .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
      .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!)
      .setJWT(jwt);

    const account = new Account(client);
    const user = await account.get();

    // Only your administrator account is authorized.
    if (user.$id !== ADMIN_USER_ID) {
      return NextResponse.json(
        { error: "You are not authorized to upload files." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const kind = body.kind as keyof typeof UPLOAD_CONFIG;

    if (!Object.hasOwn(UPLOAD_CONFIG, kind)) {
      return NextResponse.json(
        { error: "Invalid upload type." },
        { status: 400 }
      );
    }

    const config = UPLOAD_CONFIG[kind];
    const timestamp = Math.floor(Date.now() / 1000);

    const paramsToSign = {
      timestamp,
      folder: config.folder,
    };

    const signature = cloudinary.utils.api_sign_request(
      paramsToSign,
      process.env.CLOUDINARY_API_SECRET!
    );

    return NextResponse.json({
      signature,
      timestamp,
      folder: config.folder,
      resourceType: config.resourceType,
      apiKey: process.env.CLOUDINARY_API_KEY,
      cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    });
  } catch (error) {
    console.error("Upload authorization error:", error);

    return NextResponse.json(
      { error: "Upload authorization failed. Please log in again." },
      { status: 401 }
    );
  }
}
