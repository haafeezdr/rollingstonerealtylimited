
"use client";

import { useState } from "react";
import { databases } from "@/lib/appwrite";
import { ID } from "appwrite";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ImagePlus,
  Loader2,
  Upload,
  UserRound,
  X,
} from "lucide-react";

const databaseId = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!;
const teamCollectionId =
  process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID_TEAM!;

export default function UploadTeam() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    role: "",
    email: "",
    whatsapp: "",
  });

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (!selected.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (selected.size > 5 * 1024 * 1024) {
      setError("Please choose an image smaller than 5MB.");
      return;
    }

    setError("");
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const removeImage = () => {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.role.trim()) {
      setError("Full name and role are required.");
      return;
    }

    setLoading(true);

    try {
      let imageUrl = "";

      if (file) {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const uploadData = await response.json();

        if (!response.ok || !uploadData.secure_url) {
          throw new Error(uploadData.error || "Image upload failed.");
        }

        imageUrl = uploadData.secure_url;
      }

      const existing = await databases.listDocuments(
        databaseId,
        teamCollectionId
      );

      await databases.createDocument(
        databaseId,
        teamCollectionId,
        ID.unique(),
        {
          name: form.name.trim(),
          role: form.role.trim(),
          email: form.email.trim(),
          whatsapp: form.whatsapp.trim(),
          image: imageUrl,
          featured: false,
          order: String(existing.total + 1),
        }
      );

      router.push("/admin/team");
    } catch (err) {
      console.error("Team member creation failed:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to add team member. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <button
        onClick={() => router.push("/admin/team")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-stone-500 transition hover:text-[#C65D21]"
      >
        <ArrowLeft size={17} />
        Back to team
      </button>

      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C65D21]">
          Company management
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-900">
          Add team member
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          Create a professional profile for your company team.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm"
      >
        <div className="grid gap-8 p-5 sm:p-8 md:grid-cols-[220px_1fr]">
          <div>
            <label className="text-sm font-semibold text-stone-800">
              Profile photo
            </label>
            <p className="mt-1 text-xs leading-5 text-stone-500">
              Upload a clear, professional image. Maximum 5MB.
            </p>

            <div className="relative mt-4 flex aspect-square w-full max-w-[220px] items-center justify-center overflow-hidden rounded-2xl border border-dashed border-stone-300 bg-stone-50">
              {preview ? (
                <>
                  <img
                    src={preview}
                    alt="Profile preview"
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute right-2 top-2 rounded-full bg-white p-2 text-red-600 shadow"
                  >
                    <X size={16} />
                  </button>
                </>
              ) : (
                <div className="text-center">
                  <ImagePlus className="mx-auto text-stone-300" size={34} />
                  <p className="mt-2 text-xs text-stone-400">
                    No image selected
                  </p>
                </div>
              )}
            </div>

            <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-200 px-4 py-3 text-sm font-semibold text-stone-700 transition hover:border-[#C65D21] hover:bg-[#FFF1E8] hover:text-[#A94B18]">
              <Upload size={16} />
              Choose photo
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-stone-700">
                Full name *
              </label>
              <input
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Enter full name"
                className="input w-full"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-stone-700">
                Job title / Role *
              </label>
              <input
                name="role"
                required
                value={form.role}
                onChange={handleChange}
                placeholder="e.g. Managing Director"
                className="input w-full"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-stone-700">
                Email address
              </label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="name@company.com"
                className="input w-full"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-stone-700">
                WhatsApp number
              </label>
              <input
                name="whatsapp"
                value={form.whatsapp}
                onChange={handleChange}
                placeholder="2348012345678"
                className="input w-full"
              />
              <p className="mt-1 text-xs text-stone-400">
                Include the country code.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-stone-100 bg-stone-50/70 p-5 sm:flex-row sm:justify-end sm:px-8">
          <button
            type="button"
            onClick={() => router.push("/admin/team")}
            disabled={loading}
            className="rounded-xl border border-stone-200 bg-white px-5 py-3 text-sm font-semibold text-stone-600 hover:bg-stone-100 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C65D21] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#A94B18] disabled:cursor-wait disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Saving member...
              </>
            ) : (
              <>
                <UserRound size={17} />
                Save team member
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
