"use client";

import { useEffect, useState } from "react";
import {
  Megaphone,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";

type Announcement = {
  enabled: boolean;
  title: string;
  message: string;
};

const emptyAnnouncement: Announcement = {
  enabled: false,
  title: "",
  message: "",
};

export default function HeroAnnouncementAdmin() {
  const [announcement, setAnnouncement] =
    useState<Announcement>(emptyAnnouncement);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;

    async function loadAnnouncement() {
      try {
        const response = await fetch("/api/hero-announcement", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to load announcement.");
        }

        if (active) {
          setAnnouncement({
            enabled: Boolean(data.enabled),
            title: data.title || "",
            message: data.message || "",
          });
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load announcement."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadAnnouncement();

    return () => {
      active = false;
    };
  }, []);

  const updateField = (field: keyof Announcement, value: string | boolean) => {
    setAnnouncement((current) => ({
      ...current,
      [field]: value,
    }));
    setError("");
    setSuccess("");
  };

  const saveAnnouncement = async () => {
    if (!password.trim()) {
      setError("Enter your announcement admin password.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/hero-announcement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...announcement,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to save announcement.");
      }

      setSuccess("Your homepage announcement has been saved.");
      setPassword("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save announcement."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-stone-100 p-5 sm:p-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1E8] text-[#C65D21]">
          <Megaphone size={21} />
        </div>

        <div>
          <h2 className="font-bold text-stone-900">
            Homepage announcement
          </h2>
          <p className="mt-1 text-sm text-stone-500">
            Display a special message over your hero video.
          </p>
        </div>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {error && (
          <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <AlertCircle size={17} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        {success && (
          <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
            <CheckCircle2 size={17} />
            {success}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-8 text-sm text-stone-500">
            <Loader2 size={19} className="mr-2 animate-spin" />
            Loading announcement...
          </div>
        ) : (
          <>
            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl bg-stone-50 p-4">
              <div>
                <p className="text-sm font-semibold text-stone-800">
                  Show announcement on homepage
                </p>
                <p className="mt-1 text-xs text-stone-500">
                  Turn this off to hide the card without deleting your message.
                </p>
              </div>

              <input
                type="checkbox"
                checked={announcement.enabled}
                onChange={(event) =>
                  updateField("enabled", event.target.checked)
                }
                className="h-5 w-5 accent-[#C65D21]"
              />
            </label>

            <div>
              <label className="mb-2 block text-sm font-semibold text-stone-700">
                Announcement heading
              </label>
              <input
                type="text"
                maxLength={80}
                value={announcement.title}
                onChange={(event) =>
                  updateField("title", event.target.value)
                }
                placeholder="Merry Christmas 🎄"
                className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none transition focus:border-[#C65D21] focus:ring-2 focus:ring-[#C65D21]/10"
              />
              <p className="mt-1 text-right text-xs text-stone-400">
                {announcement.title.length}/80
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-stone-700">
                Message
              </label>
              <textarea
                rows={3}
                maxLength={240}
                value={announcement.message}
                onChange={(event) =>
                  updateField("message", event.target.value)
                }
                placeholder="Warm wishes from all of us at Rolling Stone Realty Ltd."
                className="w-full resize-y rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none transition focus:border-[#C65D21] focus:ring-2 focus:ring-[#C65D21]/10"
              />
              <p className="mt-1 text-right text-xs text-stone-400">
                {announcement.message.length}/240
              </p>
            </div>

            <div className="rounded-xl border border-stone-200 p-4">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-400">
                Preview
              </p>

              <div className="ml-auto max-w-[260px] rounded-2xl border border-[#E58A50]/30 bg-[#292725]/95 p-4 text-white shadow-lg">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-orange-300">
                  A message from us
                </p>
                <p className="mt-2 text-lg font-bold">
                  {announcement.title || "Your announcement heading"}
                </p>
                <p className="mt-2 text-xs leading-5 text-white/80">
                  {announcement.message || "Your announcement message will appear here."}
                </p>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-stone-700">
                Announcement admin password
              </label>
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your separate admin password"
                className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none transition focus:border-[#C65D21] focus:ring-2 focus:ring-[#C65D21]/10"
              />
              <p className="mt-1 text-xs text-stone-400">
                This is the separate password configured in Vercel.
              </p>
            </div>

            <button
              type="button"
              onClick={saveAnnouncement}
              disabled={saving || loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C65D21] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#A94B18] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {saving ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Saving announcement...
                </>
              ) : (
                <>
                  <Save size={17} />
                  Save announcement
                </>
              )}
            </button>
          </>
        )}
      </div>
    </section>
  );
}