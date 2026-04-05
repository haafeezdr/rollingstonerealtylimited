"use client";

import { useState } from "react";
import { databases, storage } from "@/lib/appwrite";
import { ID } from "appwrite";
import { useRouter } from "next/navigation";

export default function UploadProperty() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    slug: "",
    location: "",
    price: "",
    size: "",
    titleDoc: "",
    description: "",
    mapLink: "",
    images: [],
  });

  const [files, setFiles] = useState<FileList | null>(null);

  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      let uploadedImages: string[] = [];

      if (files) {
        for (let file of Array.from(files)) {
          const res = await storage.createFile(
            process.env.NEXT_PUBLIC_APPWRITE_BUCKET_ID!,
            ID.unique(),
            file
          );

          const url = `${process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT}/storage/buckets/${process.env.NEXT_PUBLIC_APPWRITE_BUCKET_ID}/files/${res.$id}/view?project=${process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID}`;

          uploadedImages.push(url);
        }
      }

      await databases.createDocument(
        process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
        process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID!,
        ID.unique(),
        {
          ...form,
          images: uploadedImages,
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
        Upload Land Property
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl shadow">
        
        <input name="title" placeholder="Estate Name" className="input" onChange={handleChange} />
        <input name="slug" placeholder="Slug (greenwood-estate)" className="input" onChange={handleChange} />
        <input name="location" placeholder="Location" className="input" onChange={handleChange} />
        <input name="price" placeholder="Price per plot" className="input" onChange={handleChange} />
        <input name="size" placeholder="Plot size (e.g 500sqm)" className="input" onChange={handleChange} />
        <input name="titleDoc" placeholder="Title Document (C of O)" className="input" onChange={handleChange} />
        <input name="mapLink" placeholder="Google map link" className="input" onChange={handleChange} />

        <textarea
          name="description"
          placeholder="Property description"
          className="input h-32"
          onChange={handleChange}
        />

        <input
          type="file"
          multiple
          className="input"
          onChange={(e) => setFiles(e.target.files)}
        />

        <button className="bg-[#0B0F5C] text-white w-full py-3 rounded-lg">
          Upload Property
        </button>

      </form>
    </div>
  );
}