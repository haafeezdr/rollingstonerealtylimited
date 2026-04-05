"use client";

import { useEffect, useState } from "react";
import { databases } from "@/lib/appwrite";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const [properties, setProperties] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    const res = await databases.listDocuments(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID!
    );

    setProperties(res.documents);
  };

  const deleteProperty = async (id: string) => {
    await databases.deleteDocument(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID!,
      id
    );

    fetchProperties();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Properties
      </h1>

      <div className="bg-white rounded-xl shadow">
        {properties.map((property) => (
          <div
            key={property.$id}
            className="flex justify-between items-center p-4 border-b"
          >
            <div>
              <h3 className="font-semibold">
                {property.title}
              </h3>
              <p className="text-sm text-gray-500">
                {property.location}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() =>
                  router.push(`/admin/edit/${property.$id}`)
                }
                className="bg-blue-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteProperty(property.$id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}