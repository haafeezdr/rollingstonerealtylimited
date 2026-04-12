"use client";

import { updateBlog } from "@/lib/blog";
import { useState } from "react";

export default function EditBlog({ blog, onClose }: any) {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    await updateBlog(blog.$id, formData);

    setLoading(false);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg w-full max-w-md space-y-4"
      >
        <h2 className="text-xl font-bold">Edit Blog</h2>

        <input
          name="title"
          defaultValue={blog.title}
          className="border p-2 w-full"
          required
        />

        <textarea
          name="description"
          defaultValue={blog.description}
          className="border p-2 w-full"
          required
        />

        <input name="image" type="file" />

        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="border px-4 py-2">
            Cancel
          </button>

          <button className="bg-[#D18508] text-white px-4 py-2 rounded">
            {loading ? "Updating..." : "Update"}
          </button>
        </div>
      </form>
    </div>
  );
}