"use client";

import { useState } from "react";
import { databases } from "@/lib/appwrite";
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
    videos: [],
  });

  const [files, setFiles] = useState<FileList | null>(null);
  const [videoFiles, setVideoFiles] = useState<FileList | null>(null);
  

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
      let uploadedVideos: string[] = [];

      if (files) {
        for (let file of Array.from(files)) {
          const formData = new FormData();
          formData.append("file", file);

          const res = await fetch("/api/upload", {
            method: "POST",
            body: formData,
          });

          const data = await res.json();
          uploadedImages.push(data.secure_url);
        }
      }

      if (videoFiles) {
        for (let file of Array.from(videoFiles)) {
          const formData = new FormData();
          formData.append("file", file);

          const res = await fetch("/api/upload", {
            method: "POST",
            body: formData,
          });

          const data = await res.json();
          uploadedVideos.push(data.secure_url);
        }
      }

      await databases.createDocument(
        process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
        process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID!,
        ID.unique(),
        {
          ...form,
          images: uploadedImages,
          videos: uploadedVideos,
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

      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-white p-6 rounded-xl shadow"
      >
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

        <p className="font-medium">Property Images</p>
        <input
          type="file"
          multiple
          className="input"
          onChange={(e) => setFiles(e.target.files)}
        />

        <p className="font-medium">Property Videos</p>
        <input
          type="file"
          multiple
          accept="video/*"
          className="input"
          onChange={(e) => setVideoFiles(e.target.files)}
        />

        <button className="bg-[#0B0F5C] text-white w-full py-3 rounded-lg">
          Upload Property
        </button>
      </form>
    </div>
  );
}