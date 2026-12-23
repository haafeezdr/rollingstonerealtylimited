
"use client";

import { createBlog, getBlogs, deleteBlog } from "@/lib/blog";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import EditBlog from "@/components/blog/EditBlog";
import {
  BookOpen,
  CalendarDays,
  FileImage,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";

type Blog = {
  $id: string;
  title: string;
  description: string;
  image: string;
  createdAt?: string;
};

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export default function AdminBlog() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [selected, setSelected] = useState<Blog | null>(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [imageName, setImageName] = useState("");

  const loadBlogs = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getBlogs();
      setBlogs(data as unknown as Blog[]);
    } catch (err) {
      console.error("Blog loading error:", err);
      setError("Unable to load blog posts. Please refresh and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBlogs();
  }, [loadBlogs]);

  const filteredBlogs = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return blogs;

    return blogs.filter(
      (blog) =>
        blog.title?.toLowerCase().includes(term) ||
        blog.description?.toLowerCase().includes(term)
    );
  }, [blogs, search]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const image = formData.get("image") as File | null;

    setError("");
    setSuccess("");

    if (!image || image.size === 0) {
      setError("Please select a cover image.");
      return;
    }

    if (!image.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (image.size > MAX_IMAGE_SIZE) {
      setError("Image must be 5MB or smaller.");
      return;
    }

    setCreating(true);

    try {
      await createBlog(formData);
      form.reset();
      setImageName("");
      setSuccess("Your blog post has been published successfully.");
      await loadBlogs();
    } catch (err) {
      console.error("Blog creation error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to create blog post. Please try again."
      );
    } finally {
      setCreating(false);
    }
  }

  async function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this blog post?"
    );

    if (!confirmed) return;

    setDeletingId(id);
    setError("");
    setSuccess("");

    try {
      await deleteBlog(id);
      setSuccess("Blog post deleted successfully.");
      await loadBlogs();
    } catch (err) {
      console.error("Blog deletion error:", err);
      setError("Unable to delete this post. Please try again.");
    } finally {
      setDeletingId(null);
    }
  }

  function formatDate(date?: string) {
    if (!date) return "Date unavailable";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "Date unavailable";

    return parsed.toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  return (
    <main className="space-y-8 pb-12">
      {/* PAGE HEADER */}
      <section className="relative overflow-hidden rounded-3xl bg-[#242424] px-6 py-9 text-white shadow-xl sm:px-9 sm:py-11">
        <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[#C65D21]/25 blur-3xl" />
        <div className="absolute -bottom-20 right-1/3 h-48 w-48 rounded-full bg-[#C65D21]/15 blur-3xl" />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-orange-200">
              <BookOpen size={14} />
              Content management
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Blog Management
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/65 sm:text-base">
              Create and manage company updates, property insights, news and
              articles from one place.
            </p>
          </div>

          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
            <BookOpen size={36} className="text-[#E58A50]" />
          </div>
        </div>
      </section>

      {/* NOTIFICATIONS */}
      {error && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {success && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          <p>{success}</p>
          <button
            type="button"
            onClick={() => setSuccess("")}
            aria-label="Dismiss success message"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* SUMMARY */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Total blog posts
              </p>
              <p className="mt-2 text-3xl font-bold text-[#242424]">
                {blogs.length}
              </p>
            </div>
            <div className="rounded-xl bg-[#FFF1E8] p-3 text-[#C65D21]">
              <BookOpen size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Showing results
              </p>
              <p className="mt-2 text-3xl font-bold text-[#242424]">
                {filteredBlogs.length}
              </p>
            </div>
            <div className="rounded-xl bg-gray-100 p-3 text-gray-600">
              <FileImage size={24} />
            </div>
          </div>
        </div>
      </section>

      {/* CREATE BLOG */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-5 sm:px-7">
          <div className="rounded-xl bg-[#FFF1E8] p-2.5 text-[#C65D21]">
            <Plus size={21} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#242424]">
              Create a new post
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Add an article to your company blog.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-7">
          <div>
            <label
              htmlFor="blog-title"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Blog title
            </label>
            <input
              id="blog-title"
              name="title"
              type="text"
              placeholder="Enter an engaging blog title"
              required
              maxLength={500}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#C65D21] focus:bg-white focus:ring-4 focus:ring-[#C65D21]/10"
            />
          </div>

          <div>
            <label
              htmlFor="blog-description"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Article description
            </label>
            <textarea
              id="blog-description"
              name="description"
              rows={6}
              placeholder="Write your article or blog description here..."
              required
              maxLength={2000}
              className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm leading-6 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#C65D21] focus:bg-white focus:ring-4 focus:ring-[#C65D21]/10"
            />
            <p className="mt-2 text-xs text-gray-400">
              Maximum 2,000 characters based on the current Appwrite schema.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Cover image
            </label>

            <label
              htmlFor="blog-image"
              className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 px-5 py-8 text-center transition hover:border-[#C65D21] hover:bg-[#FFF8F4]"
            >
              <div className="mb-3 rounded-xl bg-[#FFF1E8] p-3 text-[#C65D21]">
                <UploadCloud size={26} />
              </div>

              <span className="text-sm font-semibold text-gray-700">
                {imageName || "Choose a cover image"}
              </span>

              <span className="mt-2 text-xs text-gray-400">
                JPG, PNG or WEBP · Maximum 5MB
              </span>

              <input
                id="blog-image"
                name="image"
                type="file"
                accept="image/*"
                required
                className="sr-only"
                onChange={(e) =>
                  setImageName(e.target.files?.[0]?.name || "")
                }
              />
            </label>
          </div>

          <div className="flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-gray-400">
              Your post will be saved to the existing Appwrite blog collection.
            </p>

            <button
              type="submit"
              disabled={creating}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C65D21] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A94B18] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {creating ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <Plus size={18} />
                  Publish blog
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      {/* BLOG LIST */}
      <section className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#242424]">
              Published articles
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              View, edit or remove your existing blog posts.
            </p>
          </div>

          <button
            type="button"
            onClick={loadBlogs}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:border-[#C65D21] hover:text-[#C65D21] disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search blog posts..."
            className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#C65D21] focus:ring-4 focus:ring-[#C65D21]/10"
          />
        </div>

        {loading ? (
          <div className="flex min-h-48 flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white">
            <Loader2 size={28} className="animate-spin text-[#C65D21]" />
            <p className="mt-3 text-sm text-gray-500">
              Loading blog posts...
            </p>
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-5 text-center">
            <div className="rounded-2xl bg-[#FFF1E8] p-4 text-[#C65D21]">
              <BookOpen size={28} />
            </div>
            <h3 className="mt-4 font-semibold text-[#242424]">
              {blogs.length === 0 ? "No blog posts yet" : "No matching posts"}
            </h3>
            <p className="mt-2 max-w-sm text-sm text-gray-500">
              {blogs.length === 0
                ? "Create your first article using the form above."
                : "Try another search term."}
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredBlogs.map((blog) => (
              <article
                key={blog.$id}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                  {blog.image ? (
                    <img
                      src={blog.image}
                      alt={blog.title || "Blog cover"}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-gray-400">
                      <FileImage size={36} />
                    </div>
                  )}
                </div>

                <div className="space-y-4 p-5">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <CalendarDays size={14} />
                    {formatDate(blog.createdAt)}
                  </div>

                  <div>
                    <h3 className="line-clamp-2 text-base font-bold leading-6 text-[#242424]">
                      {blog.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-500">
                      {blog.description}
                    </p>
                  </div>

                  <div className="flex gap-2 border-t border-gray-100 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelected(blog)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#C65D21]/20 bg-[#FFF1E8] px-3 py-2.5 text-sm font-semibold text-[#A94B18] transition hover:bg-[#C65D21] hover:text-white"
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(blog.$id)}
                      disabled={deletingId === blog.$id}
                      aria-label={`Delete ${blog.title}`}
                      className="inline-flex items-center justify-center rounded-lg border border-red-100 px-3 py-2.5 text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                    >
                      {deletingId === blog.$id ? (
                        <Loader2 size={17} className="animate-spin" />
                      ) : (
                        <Trash2 size={17} />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* EDIT MODAL */}
      {selected && (
        <EditBlog
          blog={selected}
          onClose={() => {
            setSelected(null);
            loadBlogs();
          }}
        />
      )}
    </main>
  );
}
