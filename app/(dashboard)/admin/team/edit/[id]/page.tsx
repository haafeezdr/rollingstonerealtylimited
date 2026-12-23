
"use client";

import { useEffect, useState } from "react";
import { databases } from "@/lib/appwrite";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ImagePlus,
  Loader2,
  Save,
  Upload,
  X,
} from "lucide-react";

const databaseId = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!;
const teamCollectionId =
  process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID_TEAM!;

export default function EditTeam() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    role: "",
    email: "",
    whatsapp: "",
    image: "",
    featured: false,
    order: "",
  });

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [removeCurrentImage, setRemoveCurrentImage] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchMember = async () => {
      try {
        const member = await databases.getDocument(
          databaseId,
          teamCollectionId,
          id
        );

        if (!active) return;

        setForm({
          name: member.name || "",
          role: member.role || "",
          email: member.email || "",
          whatsapp: member.whatsapp || "",
          image: member.image || "",
          featured: member.featured ?? false,
          order: member.order || "",
        });

        setPreview(member.image || "");
      } catch (err) {
        console.error("Unable to load team member:", err);
        if (active) {
          setError("Unable to load this team member.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchMember();

    return () => {
      active = false;
    };
  }, [id]);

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
    setRemoveCurrentImage(false);

    const objectUrl = URL.createObjectURL(selected);
    setPreview(objectUrl);
  };

  const removeImage = () => {
    setFile(null);
    setPreview("");
    setRemoveCurrentImage(true);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.role.trim()) {
      setError("Full name and role are required.");
      return;
    }

    setSaving(true);

    try {
      let imageUrl = removeCurrentImage ? "" : form.image;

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

      await databases.updateDocument(
        databaseId,
        teamCollectionId,
        id,
        {
          name: form.name.trim(),
          role: form.role.trim(),
          email: form.email.trim(),
          whatsapp: form.whatsapp.trim(),
          image: imageUrl,
          featured: form.featured,
          order: form.order,
        }
      );

      router.push("/admin/team");
    } catch (err) {
      console.error("Unable to update team member:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save changes. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center text-sm text-stone-500">
        Loading team member...
      </div>
    );
  }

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
          Edit team member
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          Update this member's information and profile photo.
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
              Choose a new professional photo or remove the existing one.
            </p>

            <div className="relative mt-4 flex aspect-square w-full max-w-[220px] items-center justify-center overflow-hidden rounded-2xl border border-dashed border-stone-300 bg-stone-50">
              {preview ? (
                <>
                  <img
                    src={preview}
                    alt="Team member preview"
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute right-2 top-2 rounded-full bg-white p-2 text-red-600 shadow"
                    title="Remove photo"
                  >
                    <X size={16} />
                  </button>
                </>
              ) : (
                <div className="text-center">
                  <ImagePlus className="mx-auto text-stone-300" size={34} />
                  <p className="mt-2 text-xs text-stone-400">
                    No photo selected
                  </p>
                </div>
              )}
            </div>

            <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-200 px-4 py-3 text-sm font-semibold text-stone-700 transition hover:border-[#C65D21] hover:bg-[#FFF1E8] hover:text-[#A94B18]">
              <Upload size={16} />
              Choose new photo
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
                className="input w-full"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-stone-200 p-4">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm((current) => ({
                    ...current,
                    featured: e.target.checked,
                  }))
                }
                className="h-4 w-4 accent-[#C65D21]"
              />
              <span>
                <span className="block text-sm font-semibold text-stone-800">
                  Featured team member
                </span>
                <span className="mt-1 block text-xs text-stone-500">
                  Mark this member as featured.
                </span>
              </span>
            </label>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-stone-100 bg-stone-50/70 p-5 sm:flex-row sm:justify-end sm:px-8">
          <button
            type="button"
            onClick={() => router.push("/admin/team")}
            disabled={saving}
            className="rounded-xl border border-stone-200 bg-white px-5 py-3 text-sm font-semibold text-stone-600 hover:bg-stone-100 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C65D21] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#A94B18] disabled:cursor-wait disabled:opacity-60"
          >
            {saving ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Saving changes...
              </>
            ) : (
              <>
                <Save size={17} />
                Save changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
