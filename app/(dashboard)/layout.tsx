"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { account } from "@/lib/appwrite";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const logout = async () => {
    await account.deleteSession("current");
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-white text-gray-800 p-6">
        <h2 className="text-xl font-bold mb-8">
          Admin Panel
        </h2>

        <nav className="flex flex-col gap-4">
          <Link href="/admin">Properties</Link>
          <Link href="/admin/upload">Upload Property</Link>
          <Link href="/admin/team">Team</Link>
          <Link href="/admin/team/upload">Upload Team</Link>
          <Link href="/admin/hero">Hero Section</Link>
          <Link href="/admin/blog">Blog</Link>

        </nav>

        <button
          onClick={logout}
          className="mt-10 bg-[#007bff] hover:bg-[#0056b3] text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </aside>

      {/* CONTENT */}
      <main className="flex-1 p-10 bg-gray-50">
        {children}
      </main>
    </div>
  );
}