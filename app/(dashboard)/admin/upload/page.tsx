
"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { databases } from "@/lib/appwrite";
import { ID } from "appwrite";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  ImagePlus,
  MapPin,
  Upload,
  Video,
  X,
} from "lucide-react";

type PropertyForm = {
  title: string;
  slug: string;
  location: string;
  price: string;
  size: string;
  titleDoc: string;
  description: string;
  mapLink: string;
};

async function uploadFile(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (!response.ok || !data.secure_url) {
    throw new Error(
      data.error || `Could not upload ${file.name}. Please try again.`
    );
  }

  return data.secure_url;
}

export default function UploadProperty() {
  const router = useRouter();

  const [form, setForm] = useState<PropertyForm>({
    title: "",
    slug: "",
    location: "",
    price: "",
    size: "",
    titleDoc: "",
    description: "",
    mapLink: "",
  });

  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [videoFiles, setVideoFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    setImageFiles((current) => [...current, ...selected]);
    e.target.value = "";
  };

  const handleVideoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    setVideoFiles((current) => [...current, ...selected]);
    e.target.value = "";
  };

  const removeImage = (index: number) => {
    setImageFiles((current) => current.filter((_, i) => i !== index));
  };

  const removeVideo = (index: number) => {
    setVideoFiles((current) => current.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setStatus("");

    if (!form.title.trim() || !form.location.trim() || !form.size.trim()) {
      setError("Please fill in the estate name, location and plot size.");
      return;
    }

    if (imageFiles.some((file) => !file.type.startsWith("image/"))) {
      setError("Please select valid image files.");
      return;
    }

    if (videoFiles.some((file) => !file.type.startsWith("video/"))) {
      setError("Please select valid video files.");
      return;
    }

    setUploading(true);

    try {
      const uploadedImages: string[] = [];
      const uploadedVideos: string[] = [];

      for (let i = 0; i < imageFiles.length; i++) {
        setStatus(`Uploading image ${i + 1} of ${imageFiles.length}...`);
        uploadedImages.push(await uploadFile(imageFiles[i]));
      }

      for (let i = 0; i < videoFiles.length; i++) {
        setStatus(`Uploading video ${i + 1} of ${videoFiles.length}...`);
        uploadedVideos.push(await uploadFile(videoFiles[i]));
      }

      setStatus("Saving property details...");

      await databases.createDocument(
        process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
        process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID!,
        ID.unique(),
        {
          title: form.title.trim(),
          slug: form.slug.trim(),
          location: form.location.trim(),
          price: form.price.trim(),
          size: form.size.trim(),
          titleDoc: form.titleDoc.trim(),
          description: form.description.trim(),
          mapLink: form.mapLink.trim(),
          images: uploadedImages,
          videos: uploadedVideos,
        }
      );

      setStatus("Property uploaded successfully!");
      router.push("/admin");
      router.refresh();
    } catch (err) {
      console.error("Property upload failed:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
      setStatus("");
    } finally {
      setUploading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#C65D21] focus:ring-4 focus:ring-[#C65D21]/10";

  const labelClass = "mb-2 block text-sm font-semibold text-gray-700";

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      <div>
        <button
          type="button"
          onClick={() => router.push("/admin")}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#C65D21]"
        >
          <ArrowLeft size={16} />
          Back to properties
        </button>

        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#C65D21]">
          Property management
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Add New Property
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Enter the estate details and upload its photos and videos.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {status && (
        <div className="flex items-center gap-2 rounded-xl border border-[#C65D21]/20 bg-[#FFF1E8] p-4 text-sm font-medium text-[#A94B18]">
          <CheckCircle2 size={18} />
          {status}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-[#FFF1E8] p-3 text-[#C65D21]">
              <Building2 size={22} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Property information</h2>
              <p className="text-sm text-gray-500">
                Basic details about the estate.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Estate name *</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Greenfield Estate"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Property slug</label>
              <input
                name="slug"
                value={form.slug}
                onChange={handleChange}
                placeholder="e.g. greenfield-estate"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Location *</label>
              <div className="relative">
                <MapPin
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Estate location"
                  className={`${inputClass} pl-11`}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Price per plot</label>
              <input
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="e.g. ₦15,000,000"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Plot size *</label>
              <input
                name="size"
                value={form.size}
                onChange={handleChange}
                placeholder="e.g. 500sqm"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Title document</label>
              <input
                name="titleDoc"
                value={form.titleDoc}
                onChange={handleChange}
                placeholder="e.g. Certificate of Occupancy"
                className={inputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Google Maps link</label>
              <input
                name="mapLink"
                type="url"
                value={form.mapLink}
                onChange={handleChange}
                placeholder="https://maps.google.com/..."
                className={inputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Property description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe the estate, its facilities, accessibility and selling points..."
                rows={6}
                className={`${inputClass} resize-y`}
              />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-[#FFF1E8] p-3 text-[#C65D21]">
              <ImagePlus size={22} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Property images</h2>
              <p className="text-sm text-gray-500">
                Select one or more estate photos.
              </p>
            </div>
          </div>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 px-5 py-9 text-center transition hover:border-[#C65D21] hover:bg-[#FFF1E8]/40">
            <Upload size={25} className="mb-3 text-[#C65D21]" />
            <span className="text-sm font-semibold text-gray-800">
              Click to select property images
            </span>
            <span className="mt-1 text-xs text-gray-500">
              JPG, PNG, WEBP and other supported image formats
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleImageChange}
              disabled={uploading}
            />
          </label>

          {imageFiles.length > 0 && (
            <div className="mt-5 space-y-3">
              <p className="text-sm font-semibold text-gray-700">
                Selected images ({imageFiles.length})
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {imageFiles.map((file, index) => (
                  <div
                    key={`${file.name}-${index}`}
                    className="relative overflow-hidden rounded-xl border border-gray-100 bg-gray-50"
                  >
                    <div className="flex h-24 items-center justify-center text-xs text-gray-500">
                      <ImagePlus size={22} />
                    </div>
                    <p className="truncate px-2 pb-2 text-xs text-gray-600">
                      {file.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      disabled={uploading}
                      className="absolute right-2 top-2 rounded-full bg-white p-1 text-red-600 shadow"
                      aria-label={`Remove ${file.name}`}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-[#FFF1E8] p-3 text-[#C65D21]">
              <Video size={22} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Property videos</h2>
              <p className="text-sm text-gray-500">
                Add promotional or inspection videos.
              </p>
            </div>
          </div>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 px-5 py-9 text-center transition hover:border-[#C65D21] hover:bg-[#FFF1E8]/40">
            <Video size={25} className="mb-3 text-[#C65D21]" />
            <span className="text-sm font-semibold text-gray-800">
              Click to select property videos
            </span>
            <span className="mt-1 text-xs text-gray-500">
              Select video files supported by your Cloudinary setup
            </span>
            <input
              type="file"
              accept="video/*"
              multiple
              className="hidden"
              onChange={handleVideoChange}
              disabled={uploading}
            />
          </label>

          {videoFiles.length > 0 && (
            <div className="mt-5 space-y-3">
              <p className="text-sm font-semibold text-gray-700">
                Selected videos ({videoFiles.length})
              </p>

              {videoFiles.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 p-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Video size={20} className="shrink-0 text-[#C65D21]" />
                    <span className="truncate text-sm text-gray-700">
                      {file.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeVideo(index)}
                    disabled={uploading}
                    className="shrink-0 rounded-lg p-2 text-red-600 hover:bg-red-50"
                    aria-label={`Remove ${file.name}`}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => router.push("/admin")}
            disabled={uploading}
            className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={uploading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C65D21] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A94B18] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {uploading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                Processing...
              </>
            ) : (
              <>
                <Upload size={17} />
                Save Property
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
