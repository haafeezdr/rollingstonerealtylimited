
"use client";

import { useCallback, useEffect, useState } from "react";
import { databases } from "@/lib/appwrite";
import {
  Film,
  Upload,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Play,
  Video,
} from "lucide-react";
import HeroAnnouncementAdmin from "@/components/admin/HeroAnnouncementAdmin";

const databaseId = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!;
const siteCollectionId = process.env.NEXT_PUBLIC_APPWRITE_SITE_COLLECTION!;
const heroDocumentId = "hero";

export default function HeroAdmin() {
  const [videoUrl, setVideoUrl] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchHeroVideo = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const document = await databases.getDocument(
        databaseId,
        siteCollectionId,
        heroDocumentId
      );

      const savedUrl = document.heroVideo || "";
      setVideoUrl(savedUrl);
      setPreviewUrl(savedUrl);
    } catch (err) {
      console.error("Unable to load hero video:", err);

      const appwriteError = err as { code?: number };

      if (appwriteError.code === 404) {
        setVideoUrl("");
        setPreviewUrl("");
      } else {
        setError(
          "Unable to load the saved hero video. Check your Appwrite permissions and configuration."
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHeroVideo();
  }, [fetchHeroVideo]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setError("");
    setSuccess("");

    if (!file.type.startsWith("video/")) {
      setError("Please select a valid video file.");
      e.target.value = "";
      return;
    }

    // Browser-side convenience check: maximum 100MB.
    if (file.size > 100 * 1024 * 1024) {
      setError("Please select a video smaller than 100MB.");
      e.target.value = "";
      return;
    }

    setSelectedFile(file);

    const localPreview = URL.createObjectURL(file);
    setPreviewUrl(localPreview);
  };

  const uploadVideo = async () => {
    if (!selectedFile) {
      setError("Please select a video first.");
      return;
    }

    setUploading(true);
    setError("");
    setSuccess("");

    try {
      const cloudName =
        process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
      const uploadPreset =
        process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

      if (!cloudName || !uploadPreset) {
        throw new Error(
          "Cloudinary configuration is missing. Check your Vercel environment variables."
        );
      }

      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("upload_preset", uploadPreset);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/video/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const cloudinaryData = await response.json();

      if (!response.ok || !cloudinaryData.secure_url) {
        throw new Error(
          cloudinaryData.error?.message || "Cloudinary upload failed."
        );
      }

      const uploadedUrl = cloudinaryData.secure_url;

      try {
        await databases.updateDocument(
          databaseId,
          siteCollectionId,
          heroDocumentId,
          { heroVideo: uploadedUrl }
        );
      } catch (updateError) {
        const appwriteError = updateError as { code?: number };

        // Create only when the hero document genuinely does not exist.
        if (appwriteError.code !== 404) {
          throw updateError;
        }

        await databases.createDocument(
          databaseId,
          siteCollectionId,
          heroDocumentId,
          { heroVideo: uploadedUrl }
        );
      }

      setVideoUrl(uploadedUrl);
      setPreviewUrl(uploadedUrl);
      setSelectedFile(null);
      setSuccess("Your homepage hero video has been updated successfully.");
    } catch (err) {
      console.error("Hero video upload failed:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to upload and save the hero video."
      );
    } finally {
      setUploading(false);
    }
  };

  const cancelSelection = () => {
    setSelectedFile(null);
    setPreviewUrl(videoUrl);
    setError("");
    setSuccess("");
  };

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <section className="relative overflow-hidden rounded-3xl bg-[#292725] p-6 text-white shadow-sm sm:p-9">
        <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full bg-[#C65D21]/20 blur-3xl" />

        <div className="relative flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#C65D21]">
            <Film size={27} />
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300">
              Website content
            </p>
            <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
              Hero Section
            </h1>
            <p className="mt-1 text-sm text-stone-300">
              Manage the background video displayed on your homepage.
            </p>
          </div>
        </div>
      </section>

      {/* Notifications */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={19} className="mt-0.5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {success && (
        <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
          <p>{success}</p>
        </div>
      )}

      {/* Separate homepage announcement editor */}
      <HeroAnnouncementAdmin />

      {/* Current video */}
      <section className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-stone-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="font-bold text-stone-900">
              Homepage background video
            </h2>
            <p className="mt-1 text-sm text-stone-500">
              Preview the current video or select a replacement.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchHeroVideo}
            disabled={loading || uploading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-200 px-4 py-2.5 text-sm font-semibold text-stone-600 transition hover:bg-stone-50 disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {loading ? (
            <div className="flex aspect-video items-center justify-center rounded-2xl bg-stone-100 text-sm text-stone-500">
              <Loader2 size={20} className="mr-2 animate-spin" />
              Loading hero video...
            </div>
          ) : previewUrl ? (
            <div className="overflow-hidden rounded-2xl bg-black">
              <video
                key={previewUrl}
                src={previewUrl}
                controls
                playsInline
                preload="metadata"
                className="aspect-video w-full object-contain"
              />
            </div>
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-stone-50 text-center">
              <Video size={42} className="text-stone-300" />
              <p className="mt-4 font-semibold text-stone-700">
                No hero video found
              </p>
              <p className="mt-1 text-sm text-stone-400">
                Upload a video to use on your homepage.
              </p>
            </div>
          )}

          {videoUrl && !selectedFile && (
            <div className="mt-4 flex items-center gap-2 break-all text-xs text-stone-400">
              <Play size={14} className="shrink-0" />
              Current video is saved in Appwrite.
            </div>
          )}
        </div>
      </section>

      {/* Upload section */}
      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1E8] text-[#C65D21]">
            <Upload size={21} />
          </div>

          <div>
            <h2 className="font-bold text-stone-900">
              Replace hero video
            </h2>
            <p className="mt-1 text-xs text-stone-500">
              Select a new homepage background video.
            </p>
          </div>
        </div>

        <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50 px-5 py-10 text-center transition hover:border-[#C65D21] hover:bg-[#FFF1E8]/50">
          <Upload size={30} className="text-[#C65D21]" />

          <span className="mt-3 text-sm font-semibold text-stone-800">
            {selectedFile ? selectedFile.name : "Choose a video file"}
          </span>

          <span className="mt-1 text-xs text-stone-500">
            Video files only · Maximum 100MB
          </span>

          <input
            type="file"
            accept="video/*"
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>

        {selectedFile && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-stone-50 p-4">
            <div>
              <p className="text-sm font-semibold text-stone-800">
                {selectedFile.name}
              </p>
              <p className="mt-1 text-xs text-stone-500">
                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>

            <button
              type="button"
              onClick={cancelSelection}
              disabled={uploading}
              className="text-sm font-semibold text-red-600 hover:text-red-700 disabled:opacity-50"
            >
              Cancel selection
            </button>
          </div>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={cancelSelection}
            disabled={!selectedFile || uploading}
            className="rounded-xl border border-stone-200 px-5 py-3 text-sm font-semibold text-stone-600 transition hover:bg-stone-50 disabled:opacity-40"
          >
            Reset
          </button>

          <button
            type="button"
            onClick={uploadVideo}
            disabled={!selectedFile || uploading || loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C65D21] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#A94B18] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {uploading ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Uploading and saving...
              </>
            ) : (
              <>
                <Upload size={17} />
                Upload and save video
              </>
            )}
          </button>
        </div>
      </section>

      <p className="text-xs leading-5 text-stone-400">
        Note: The file size check here is a browser-side convenience check,
        not a security limit. Also ensure your Cloudinary upload preset and
        account limits allow the selected video size.
      </p>
    </div>
  );
}
