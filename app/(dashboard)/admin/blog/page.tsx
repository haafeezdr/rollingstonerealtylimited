"use client";

import { createBlog, getBlogs, deleteBlog } from "@/lib/blog";
import { useEffect, useState } from "react";
import EditBlog from "@/components/blog/EditBlog";

export default function AdminBlog() {
  const [loading, setLoading] = useState(false);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);

  /* Load blogs */
  async function loadBlogs() {
    const data = await getBlogs();
    setBlogs(data);
  }

  useEffect(() => {
    loadBlogs();
  }, []);

  /* Create */
  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    await createBlog(formData);

    e.target.reset(); // clear form
    await loadBlogs(); // refresh list

    alert("Blog created!");
    setLoading(false);
  }

  /* Delete */
  async function handleDelete(id: string) {
    if (!confirm("Delete this post?")) return;

    await deleteBlog(id);
    await loadBlogs();
  }

  return (
    <div className="p-6 space-y-10">

      {/* CREATE FORM */}
      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">

        <h2 className="text-xl font-bold">Create Blog</h2>

        <input
          name="title"
          placeholder="Title"
          className="border p-2 w-full"
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          className="border p-2 w-full"
          required
        />

        <input name="image" type="file" required />

        <button className="bg-[#D18508] text-white px-4 py-2 rounded">
          {loading ? "Creating..." : "Create Blog"}
        </button>

      </form>

      {/* BLOG LIST */}
      <div>
        <h2 className="text-xl font-bold mb-4">All Blogs</h2>

        <div className="grid gap-4">
          {blogs.map((blog) => (
            <div
              key={blog.$id}
              className="border p-4 rounded-lg flex justify-between items-center"
            >
              <div>
                <h3 className="font-semibold">{blog.title}</h3>
                <p className="text-sm text-gray-500">
                  {blog.description}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setSelected(blog)}
                  className="px-3 py-1 bg-blue-500 text-white rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(blog.$id)}
                  className="px-3 py-1 bg-red-500 text-white rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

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

    </div>
  );
}