"use client";

import { useState } from "react";
import { databases,  } from "@/lib/appwrite";

export default function HeroAdmin() {
  const [uploading, setUploading] = useState(false);
  const [video, setVideo] = useState("");

const uploadVideo = async (file: File) => {
  try {
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append(
      "upload_preset",
      process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET!
    );

    console.log("Uploading to Cloudinary...");

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/video/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();
    console.log("Cloudinary response:", data);

    if (!data.secure_url) {
      throw new Error("Cloudinary upload failed");
    }

    setVideo(data.secure_url);

    console.log("Saving to Appwrite...");

    try {
      await databases.updateDocument(
        process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
        process.env.NEXT_PUBLIC_APPWRITE_SITE_COLLECTION!,
        "hero",
        { heroVideo: data.secure_url }
      );
    } catch (err) {
      console.log("Creating new document...");
      await databases.createDocument(
        process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
        process.env.NEXT_PUBLIC_APPWRITE_SITE_COLLECTION!,
        "hero",
        { heroVideo: data.secure_url }
      );
    }

  } catch (error) {
    console.error("Upload error:", error);
  } finally {
    setUploading(false);
  }
};

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Hero Section
      </h1>

      <div className="bg-white p-6 rounded-xl shadow">
        <input
          type="file"
          accept="video/*"
          onChange={(e) =>
            e.target.files && uploadVideo(e.target.files[0])
          }
        />

        {uploading && (
          <p className="mt-3 text-gray-500">
            Uploading video...
          </p>
        )}

        {video && (
          <video
            src={video}
            controls
            className="mt-6 rounded-lg"
          />
        )}
      </div>
    </div>
  );
}