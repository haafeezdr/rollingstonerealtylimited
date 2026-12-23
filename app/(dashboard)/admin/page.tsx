
"use client";

import { useCallback, useEffect, useState } from "react";
import { databases } from "@/lib/appwrite";
import { useRouter } from "next/navigation";
import {
  Building2,
  MapPin,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react";

type Property = {
  $id: string;
  title: string;
  location: string;
  price?: string;
  size?: string;
  images?: string[];
};

export default function AdminDashboard() {
  const router = useRouter();

  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await databases.listDocuments(
        process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
        process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID!
      );

      setProperties(response.documents as unknown as Property[]);
    } catch (err) {
      console.error("Failed to fetch properties:", err);
      setError("Unable to load properties. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const deleteProperty = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this property? This action cannot be undone."
    );

    if (!confirmed) return;

    setDeletingId(id);
    setError("");

    try {
      await databases.deleteDocument(
        process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
        process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID!,
        id
      );

      setProperties((current) =>
        current.filter((property) => property.$id !== id)
      );
    } catch (err) {
      console.error("Failed to delete property:", err);
      setError("The property could not be deleted. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#C65D21]">
            Property management
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Properties
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage and update your available estate listings.
          </p>
        </div>

        <button
          onClick={() => router.push("/admin/upload")}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C65D21] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A94B18]"
        >
          <Plus size={18} />
          Add Property
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total properties</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {loading ? "—" : properties.length}
              </p>
            </div>
            <div className="rounded-xl bg-[#FFF1E8] p-3 text-[#C65D21]">
              <Building2 size={23} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Dashboard status</p>
              <p className="mt-2 text-lg font-bold text-gray-900">
                {loading ? "Loading..." : error ? "Needs attention" : "Up to date"}
              </p>
            </div>
            <div className="rounded-xl bg-gray-100 p-3 text-gray-600">
              <RefreshCw size={22} />
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
          <button
            onClick={fetchProperties}
            className="ml-2 font-semibold underline"
          >
            Try again
          </button>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-gray-900">Your estate listings</h2>
            <p className="mt-1 text-sm text-gray-500">
              View, edit or remove a property.
            </p>
          </div>

          <button
            onClick={fetchProperties}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-50 sm:self-auto"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="space-y-4 p-5">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex animate-pulse gap-4">
                <div className="h-20 w-24 rounded-xl bg-gray-100" />
                <div className="flex-1 space-y-3 py-2">
                  <div className="h-4 w-1/3 rounded bg-gray-100" />
                  <div className="h-3 w-1/2 rounded bg-gray-100" />
                </div>
              </div>
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF1E8] text-[#C65D21]">
              <Building2 size={27} />
            </div>
            <h3 className="font-semibold text-gray-900">
              No properties yet
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Add your first estate listing to get started.
            </p>
            <button
              onClick={() => router.push("/admin/upload")}
              className="mt-5 rounded-xl bg-[#C65D21] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#A94B18]"
            >
              Upload a property
            </button>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {properties.map((property) => (
              <div
                key={property.$id}
                className="flex flex-col gap-4 p-5 transition hover:bg-gray-50/70 sm:flex-row sm:items-center"
              >
                <div className="h-24 w-full shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:w-32">
                  {property.images?.[0] ? (
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-gray-400">
                      <Building2 size={28} />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-bold text-gray-900">
                    {property.title}
                  </h3>

                  <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
                    <MapPin size={14} className="shrink-0 text-[#C65D21]" />
                    {property.location}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-2 text-xs">
                    {property.size && (
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-600">
                        {property.size}
                      </span>
                    )}
                    {property.price && (
                      <span className="rounded-full bg-[#FFF1E8] px-3 py-1 font-semibold text-[#A94B18]">
                        {property.price}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() =>
                      router.push(`/admin/edit/${property.$id}`)
                    }
                    className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 transition hover:border-[#C65D21] hover:text-[#C65D21]"
                  >
                    <Pencil size={15} />
                    Edit
                  </button>

                  <button
                    onClick={() => deleteProperty(property.$id)}
                    disabled={deletingId === property.$id}
                    className="inline-flex items-center gap-2 rounded-lg border border-red-100 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                  >
                    <Trash2 size={15} />
                    {deletingId === property.$id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
