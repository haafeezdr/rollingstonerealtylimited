"use client";

import { useEffect, useState } from "react";
import { databases } from "@/lib/appwrite";
import { useRouter } from "next/navigation";

export default function TeamAdmin() {
  const [team, setTeam] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetchTeam();
  }, []);

  const fetchTeam = async () => {
    const res = await databases.listDocuments(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID_TEAM!
    );

    setTeam(res.documents);
  };

  const deleteMember = async (id: string) => {
    await databases.deleteDocument(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID_TEAM!,
      id
    );

    fetchTeam();
  };

  const toggleFeatured = async (member: any) => {
    await databases.updateDocument(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID_TEAM!,
      member.$id,
      { featured: !member.featured }
    );

    fetchTeam();
  };

  const moveUp = async (member: any) => {
  await databases.updateDocument(
    process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
    process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID_TEAM!,
    member.$id,
    { order: member.order - 1 }
  );

  fetchTeam();
};

const moveDown = async (member: any) => {
  await databases.updateDocument(
    process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
    process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID_TEAM!,
    member.$id,
    { order: member.order + 1 }
  );

  fetchTeam();
};

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Team Members</h1>

      <div className="bg-white rounded-xl shadow">
        {team.map((member) => (
          <div
            key={member.$id}
            className="flex justify-between items-center p-4 border-b"
          >
            <div className="flex items-center gap-4">
              <img
                src={member.image}
                className="w-12 h-12 rounded-full object-cover"
              />

              <div>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-gray-500">
                  {member.role}
                </p>
              </div>
            </div>

            <div className="flex gap-2">
                <button onClick={() => moveUp(member)}>↑</button>
                <button onClick={() => moveDown(member)}>↓</button>
              <button
                onClick={() =>
                  router.push(`/admin/team/edit/${member.$id}`)
                }
                className="bg-blue-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => toggleFeatured(member)}
                className={`px-3 py-1 rounded ${
                  member.featured
                    ? "bg-yellow-500 text-white"
                    : "bg-gray-200"
                }`}
              >
                Featured
              </button>

              <button
                onClick={() => deleteMember(member.$id)}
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