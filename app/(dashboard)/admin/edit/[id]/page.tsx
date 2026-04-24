"use client";

import { useEffect, useState } from "react";
import { databases } from "@/lib/appwrite";
import { useParams, useRouter } from "next/navigation";

export default function EditProperty() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState<any>({});

  useEffect(() => {
    fetchProperty();
  }, []);

  const fetchProperty = async () => {
    const res = await databases.getDocument(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID!,
      id as string
    );

    setForm(res);
  };

  const updateProperty = async () => {
    await databases.updateDocument(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID!,
      id as string,
      form
    );

    router.push("/admin");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        Edit Property
      </h1>

      <input
        className="input mb-3"
        value={form.title || ""}
        onChange={(e) =>
          setForm({ ...form, title: e.target.value })
        }
      />

      <input
        className="input mb-3"
        value={form.location || ""}
        onChange={(e) =>
          setForm({ ...form, location: e.target.value })
        }
      />

      <input
        className="input mb-3"
        value={form.size || ""}
        onChange={(e) =>
          setForm({ ...form, size: e.target.value })
        }
      />

      <input
        className="input mb-3"
        value={form.price || ""}
        onChange={(e) =>
          setForm({ ...form, price: e.target.value })
        }
      />

      <input
        className="input mb-3"
        value={form.description || ""}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />
{/* 
      <input
        className="input mb-3"
        type="file"
        value={form.images || ""}
        onChange={(e) =>
          setForm({ ...form, images: e.target.files })
        }
      /> */}


      <button
        onClick={updateProperty}
        className="bg-[#0B0F5C] text-white px-6 py-3 rounded"
      >
        Update
      </button>
    </div>
  );
}