
"use client";

import {
  useCallback,
  useEffect,
  useState,
  type ChangeEvent,
} from "react";
import { databases } from "@/lib/appwrite";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  ImagePlus,
  MapPin,
  Save,
  Trash2,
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
  images: string[];
  videos: string[];
};

const emptyForm: PropertyForm = {
  title: "",
  slug: "",
  location: "",
  price: "",
  size: "",
  titleDoc: "",
  description: "",
  mapLink: "",
  images: [],
  videos: [],
};

async function uploadFile(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok || !data?.secure_url) {
    throw new Error(
      data?.error || `Could not upload ${file.name}. Please try again.`
    );
  }

  return data.secure_url;
}

export default function EditProperty() {
  const params = useParams();
  const router = useRouter();

  const rawId = params.id;
  const propertyId = Array.isArray(rawId) ? rawId[0] : rawId;

  const [form, setForm] = useState<PropertyForm>(emptyForm);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [videoFiles, setVideoFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const fetchProperty = useCallback(async () => {
    if (!propertyId) {
      setError("Property ID is missing.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await databases.getDocument(
        process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
        process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID!,
        propertyId
      );

      setForm({
        title: result.title || "",
        slug: result.slug || "",
        location: result.location || "",
        price: result.price || "",
        size: result.size || "",
        titleDoc: result.titleDoc || "",
        description: result.description || "",
        mapLink: result.mapLink || "",
        images: Array.isArray(result.images) ? result.images : [],
        videos: Array.isArray(result.videos) ? result.videos : [],
      });
    } catch (err) {
      console.error("Failed to load property:", err);
      setError("Unable to load this property. Please refresh and try again.");
    } finally {
      setLoading(false);
    }
  }, [propertyId]);

  useEffect(() => {
    fetchProperty();
  }, [fetchProperty]);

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

  const removeExistingImage = (url: string) => {
    setForm((current) => ({
      ...current,
      images: current.images.filter((image) => image !== url),
    }));
  };

  const removeExistingVideo = (url: string) => {
    setForm((current) => ({
      ...current,
      videos: current.videos.filter((video) => video !== url),
    }));
  };

  const handleSave = async () => {
    setError("");
    setStatus("");

    if (!form.title.trim() || !form.location.trim() || !form.size.trim()) {
      setError("Estate name, location and plot size are required.");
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

    if (!propertyId) {
      setError("Property ID is missing.");
      return;
    }

    setSaving(true);

    try {
      const newImages: string[] = [];
      const newVideos: string[] = [];

      for (let i = 0; i < imageFiles.length; i++) {
        setStatus(`Uploading image ${i + 1} of ${imageFiles.length}...`);
        newImages.push(await uploadFile(imageFiles[i]));
      }

      for (let i = 0; i < videoFiles.length; i++) {
        setStatus(`Uploading video ${i + 1} of ${videoFiles.length}...`);
        newVideos.push(await uploadFile(videoFiles[i]));
      }

      setStatus("Saving property changes...");

      // Send only the known custom Appwrite attributes.
      // Do not send system fields such as $id or $createdAt.
      await databases.updateDocument(
        process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
        process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID!,
        propertyId,
        {
          title: form.title.trim(),
          slug: form.slug.trim(),
          location: form.location.trim(),
          price: form.price.trim(),
          size: form.size.trim(),
          titleDoc: form.titleDoc.trim(),
          description: form.description.trim(),
          mapLink: form.mapLink.trim(),
          images: [...form.images, ...newImages],
          videos: [...form.videos, ...newVideos],
        }
      );

      setStatus("Property updated successfully!");
      router.push("/admin");
      router.refresh();
    } catch (err) {
      console.error("Property update failed:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update property. Please try again."
      );
      setStatus("");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#C65D21] focus:ring-4 focus:ring-[#C65D21]/10";

  const labelClass = "mb-2 block text-sm font-semibold text-gray-700";

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-gray-100" />
        <div className="h-64 animate-pulse rounded-2xl bg-gray-100" />
        <div className="h-48 animate-pulse rounded-2xl bg-gray-100" />
      </div>
    );
  }

  if (error && !form.title && !form.location) {
    return (
      <div className="mx-auto max-w-3xl rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
        <p className="text-sm text-red-600">{error}</p>
        <button
          onClick={fetchProperty}
          className="mt-5 rounded-xl bg-[#C65D21] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A94B18]"
        >
          Try again
        </button>
        <button
          onClick={() => router.push("/admin")}
          className="ml-3 mt-5 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600"
        >
          Back to properties
        </button>
      </div>
    );
  }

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
          Edit Property
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Update estate information and manage its photos and videos.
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

      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-[#FFF1E8] p-3 text-[#C65D21]">
            <Building2 size={22} />
          </div>
          <div>
            <h2 className="font-bold text-gray-900">Property information</h2>
            <p className="text-sm text-gray-500">
              Edit the details of this estate.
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
              maxLength={225}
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
              maxLength={225}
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
                maxLength={250}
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
              maxLength={230}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Plot size *</label>
            <input
              name="size"
              value={form.size}
              onChange={handleChange}
              maxLength={250}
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
              maxLength={220}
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
              maxLength={500}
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
              maxLength={2000}
              rows={6}
              className={`${inputClass} resize-y`}
            />
            <p className="mt-1 text-right text-xs text-gray-400">
              {form.description.length}/2000
            </p>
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
              Existing images are preserved unless you remove them.
            </p>
          </div>
        </div>

        {form.images.length > 0 ? (
          <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {form.images.map((url, index) => (
              <div
                key={`${url}-${index}`}
                className="group relative overflow-hidden rounded-xl border border-gray-100"
              >
                <img
                  src={url}
                  alt={`Property image ${index + 1}`}
                  className="h-32 w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeExistingImage(url)}
                  disabled={saving}
                  className="absolute right-2 top-2 rounded-full bg-white p-2 text-red-600 shadow transition hover:bg-red-50"
                  aria-label="Remove existing image"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="mb-6 rounded-xl bg-gray-50 p-5 text-center text-sm text-gray-500">
            No existing images.
          </p>
        )}

        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 px-5 py-8 text-center transition hover:border-[#C65D21] hover:bg-[#FFF1E8]/40">
          <ImagePlus size={25} className="mb-3 text-[#C65D21]" />
          <span className="text-sm font-semibold text-gray-800">
            Add more property images
          </span>
          <span className="mt-1 text-xs text-gray-500">
            Select one or more image files.
          </span>
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleImageChange}
            disabled={saving}
          />
        </label>

        {imageFiles.length > 0 && (
          <div className="mt-4 space-y-2">
            <p className="text-sm font-semibold text-gray-700">
              New images selected ({imageFiles.length})
            </p>
            {imageFiles.map((file, index) => (
              <div
                key={`${file.name}-${index}`}
                className="flex items-center justify-between gap-3 rounded-lg bg-gray-50 px-3 py-2"
              >
                <span className="truncate text-sm text-gray-600">
                  {file.name}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setImageFiles((current) =>
                      current.filter((_, i) => i !== index)
                    )
                  }
                  disabled={saving}
                  className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                  aria-label={`Remove ${file.name}`}
                >
                  <X size={16} />
                </button>
              </div>
            ))}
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
              Manage existing videos and add new ones.
            </p>
          </div>
        </div>

        {form.videos.length > 0 ? (
          <div className="mb-6 space-y-3">
            {form.videos.map((url, index) => (
              <div
                key={`${url}-${index}`}
                className="flex flex-col gap-3 rounded-xl border border-gray-100 p-3 sm:flex-row sm:items-center"
              >
                <video
                  src={url}
                  controls
                  preload="metadata"
                  className="max-h-40 w-full rounded-lg bg-black sm:w-48"
                />
                <div className="min-w-0 flex-1">
                  <p className="break-all text-xs text-gray-500">
                    Video {index + 1}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeExistingVideo(url)}
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-red-100 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={15} />
                  Remove
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="mb-6 rounded-xl bg-gray-50 p-5 text-center text-sm text-gray-500">
            No existing videos.
          </p>
        )}

        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 px-5 py-8 text-center transition hover:border-[#C65D21] hover:bg-[#FFF1E8]/40">
          <Video size={25} className="mb-3 text-[#C65D21]" />
          <span className="text-sm font-semibold text-gray-800">
            Add more property videos
          </span>
          <span className="mt-1 text-xs text-gray-500">
            Select one or more video files.
          </span>
          <input
            type="file"
            accept="video/*"
            multiple
            className="hidden"
            onChange={handleVideoChange}
            disabled={saving}
          />
        </label>

        {videoFiles.length > 0 && (
          <div className="mt-4 space-y-2">
            <p className="text-sm font-semibold text-gray-700">
              New videos selected ({videoFiles.length})
            </p>
            {videoFiles.map((file, index) => (
              <div
                key={`${file.name}-${index}`}
                className="flex items-center justify-between gap-3 rounded-lg bg-gray-50 px-3 py-2"
              >
                <span className="truncate text-sm text-gray-600">
                  {file.name}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setVideoFiles((current) =>
                      current.filter((_, i) => i !== index)
                    )
                  }
                  disabled={saving}
                  className="rounded-lg p-2 text-red-600 hover:bg-red-50"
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
          disabled={saving}
          className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C65D21] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A94B18] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Saving...
            </>
          ) : (
            <>
              <Save size={17} />
              Save Changes
            </>
          )}
        </button>
      </div>
    </div>
  );
}
