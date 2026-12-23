
"use client";

import { updateBlog } from "@/lib/blog";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  ImagePlus,
  Loader2,
  Save,
  X,
} from "lucide-react";

type Blog = {
  $id: string;
  title: string;
  description: string;
  image: string;
};

type EditBlogProps = {
  blog: Blog;
  onClose: () => void;
};

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export default function EditBlog({ blog, onClose }: EditBlogProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imageName, setImageName] = useState("");
  const [preview, setPreview] = useState(blog.image || "");

  useEffect(() => {
    return () => {
      if (preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  function handleImageChange(file?: File) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setError("Image must be 5MB or smaller.");
      return;
    }

    setError("");
    setImageName(file.name);

    setPreview((current) => {
      if (current.startsWith("blob:")) {
        URL.revokeObjectURL(current);
      }

      return URL.createObjectURL(file);
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const image = formData.get("image") as File | null;

    if (image && image.size > 0) {
      if (!image.type.startsWith("image/")) {
        setError("Please select a valid image file.");
        return;
      }

      if (image.size > MAX_IMAGE_SIZE) {
        setError("Image must be 5MB or smaller.");
        return;
      }
    }

    setLoading(true);
    setError("");

    try {
      await updateBlog(blog.$id, formData);
      onClose();
    } catch (err) {
      console.error("Blog update error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update this blog post. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !loading) {
          onClose();
        }
      }}
    >
      <section className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-[#242424] px-5 py-5 text-white sm:px-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-200">
              Content management
            </p>
            <h2 className="mt-1 text-xl font-bold">Edit blog post</h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            aria-label="Close edit window"
            className="rounded-xl p-2 text-white/70 transition hover:bg-white/10 hover:text-white disabled:opacity-40"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-7">
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="edit-blog-title"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Blog title
            </label>
            <input
              id="edit-blog-title"
              name="title"
              type="text"
              defaultValue={blog.title}
              required
              maxLength={500}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-[#C65D21] focus:bg-white focus:ring-4 focus:ring-[#C65D21]/10"
            />
          </div>

          <div>
            <label
              htmlFor="edit-blog-description"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Article description
            </label>
            <textarea
              id="edit-blog-description"
              name="description"
              defaultValue={blog.description}
              rows={6}
              required
              maxLength={2000}
              className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm leading-6 outline-none transition focus:border-[#C65D21] focus:bg-white focus:ring-4 focus:ring-[#C65D21]/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Cover image
            </label>

            {preview && (
              <div className="mb-3 overflow-hidden rounded-xl border border-gray-200">
                <img
                  src={preview}
                  alt="Blog cover preview"
                  className="max-h-56 w-full object-cover"
                />
              </div>
            )}

            <label
              htmlFor="edit-blog-image"
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4 transition hover:border-[#C65D21] hover:bg-[#FFF8F4]"
            >
              <div className="rounded-lg bg-[#FFF1E8] p-2.5 text-[#C65D21]">
                <ImagePlus size={21} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-gray-700">
                  {imageName || "Choose a replacement image"}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Leave unchanged to keep the current image. Maximum 5MB.
                </p>
              </div>

              <input
                id="edit-blog-image"
                name="image"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => handleImageChange(e.target.files?.[0])}
              />
            </label>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C65D21] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#A94B18] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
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
      </section>
    </div>
  );
}
