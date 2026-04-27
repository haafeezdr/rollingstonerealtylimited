"use client";

import { useEffect, useState } from "react";
import { databases } from "@/lib/appwrite";
import { useParams, useRouter } from "next/navigation";

export default function EditTeam() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState<any>({});

  useEffect(() => {
    fetchMember();
  }, []);

  const fetchMember = async () => {
    const res = await databases.getDocument(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID_TEAM!,
      id as string
    );

    setForm(res);
  };

  const updateMember = async () => {
    await databases.updateDocument(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID_TEAM!,
      id as string,
      form
    );

    router.push("/admin/team");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        Edit Team Member
      </h1>

      <input
        className="input mb-3"
        value={form.name || ""}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        className="input mb-3"
        value={form.role || ""}
        onChange={(e) =>
          setForm({ ...form, role: e.target.value })
        }
      />

      <input
        className="input mb-3"
        value={form.whatsapp || ""}
        onChange={(e) =>
          setForm({ ...form, whatsapp: e.target.value })
        }
      />

      <button
        onClick={updateMember}
        className="bg-[#D18508] text-white px-6 py-3 rounded"
      >
        Update
      </button>
    </div>
  );
}