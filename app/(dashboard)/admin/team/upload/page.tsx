"use client";

import { useState } from "react";
import { databases, storage } from "@/lib/appwrite";
import { ID } from "appwrite";
import { useRouter } from "next/navigation";

export default function UploadTeam() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    role: "",
    email: "",
    whatsapp: "",
  });

  const [file, setFile] = useState<File | null>(null);

  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      let imageUrl = "";

      if (file) {
        const res = await storage.createFile(
          process.env.NEXT_PUBLIC_APPWRITE_BUCKET_ID!,
          ID.unique(),
          file
        );

        imageUrl = `${process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT}/storage/buckets/${process.env.NEXT_PUBLIC_APPWRITE_BUCKET_ID}/files/${res.$id}/view?project=${process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID}`;
      }

      await databases.createDocument(
        process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
        process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID_TEAM!,
        ID.unique(),
        {
          ...form,
          image: imageUrl,
          featured: false,
        }
      );

      router.push("/admin");
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Upload Team Member
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-white p-6 rounded-xl shadow"
      >
        <input
          name="name"
          placeholder="Full Name"
          className="input"
          onChange={handleChange}
        />

        <input
          name="role"
          placeholder="Role"
          className="input"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          className="input"
          onChange={handleChange}
        />

        <input
          name="whatsapp"
          placeholder="WhatsApp (234...)"
          className="input"
          onChange={handleChange}
        />

        <input
          type="file"
          className="input"
          onChange={(e) =>
            setFile(e.target.files?.[0] || null)
          }
        />

        <button className="bg-[#D18508] text-white py-3 w-full rounded-lg">
          Upload Member
        </button>
      </form>
    </div>
  );
}