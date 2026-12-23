
"use client";

import { useCallback, useEffect, useState } from "react";
import { databases } from "@/lib/appwrite";
import { useRouter } from "next/navigation";
import {
  Users,
  Plus,
  Pencil,
  Trash2,
  Star,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  Search,
  Mail,
  MessageCircle,
} from "lucide-react";

type TeamMember = {
  $id: string;
  name: string;
  role: string;
  image?: string;
  email?: string;
  whatsapp?: string;
  featured?: boolean;
  order?: string;
};

const databaseId = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!;
const teamCollectionId =
  process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID_TEAM!;

export default function TeamAdmin() {
  const router = useRouter();

  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchTeam = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await databases.listDocuments(
        databaseId,
        teamCollectionId
      );

      const members = response.documents as unknown as TeamMember[];

      members.sort((a, b) => {
        const orderA = Number(a.order || 999999);
        const orderB = Number(b.order || 999999);
        return orderA - orderB;
      });

      setTeam(members);
    } catch (err) {
      console.error("Unable to load team:", err);
      setError("Unable to load team members. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTeam();
  }, [fetchTeam]);

  const toggleFeatured = async (member: TeamMember) => {
    setBusyId(member.$id);
    setError("");

    try {
      await databases.updateDocument(
        databaseId,
        teamCollectionId,
        member.$id,
        { featured: !member.featured }
      );

      await fetchTeam();
    } catch (err) {
      console.error(err);
      setError("Unable to update featured status.");
    } finally {
      setBusyId("");
    }
  };

  const deleteMember = async (member: TeamMember) => {
    const confirmed = window.confirm(
      `Delete ${member.name} from the team? This cannot be undone.`
    );

    if (!confirmed) return;

    setBusyId(member.$id);
    setError("");

    try {
      await databases.deleteDocument(
        databaseId,
        teamCollectionId,
        member.$id
      );

      await fetchTeam();
    } catch (err) {
      console.error(err);
      setError("Unable to delete this team member.");
    } finally {
      setBusyId("");
    }
  };

  const moveMember = async (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;

    if (targetIndex < 0 || targetIndex >= team.length) return;

    const current = team[index];
    const target = team[targetIndex];

    setBusyId(current.$id);
    setError("");

    try {
      // Store order as strings because the Appwrite attribute is String.
      await databases.updateDocument(
        databaseId,
        teamCollectionId,
        current.$id,
        { order: String(targetIndex + 1) }
      );

      await databases.updateDocument(
        databaseId,
        teamCollectionId,
        target.$id,
        { order: String(index + 1) }
      );

      await fetchTeam();
    } catch (err) {
      console.error(err);
      setError("Unable to change member order. Please refresh and try again.");
      await fetchTeam();
    } finally {
      setBusyId("");
    }
  };

  const filteredTeam = team.filter((member) =>
    `${member.name} ${member.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-[#292725] p-6 text-white shadow-sm sm:p-9">
        <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full bg-[#C65D21]/20 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300">
              Company management
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Our Team
            </h1>
            <p className="mt-2 max-w-lg text-sm leading-6 text-stone-300">
              Manage your company profiles, team visibility and member details.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-sm text-stone-200">
              <Users size={15} />
              {team.length} team {team.length === 1 ? "member" : "members"}
            </div>
          </div>

          <button
            onClick={() => router.push("/admin/team/upload")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C65D21] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-black/10 transition hover:bg-[#A94B18]"
          >
            <Plus size={18} />
            Add team member
          </button>
        </div>
      </section>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-stone-900">
            Team directory
          </h2>
          <p className="mt-1 text-sm text-stone-500">
            Update profiles and control their display order.
          </p>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search members..."
              className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#C65D21] focus:ring-2 focus:ring-[#C65D21]/10"
            />
          </div>

          <button
            onClick={fetchTeam}
            disabled={loading}
            title="Refresh team"
            className="rounded-xl border border-stone-200 bg-white px-3 text-stone-600 transition hover:bg-stone-50 disabled:opacity-50"
          >
            <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </section>

      {loading ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center text-sm text-stone-500">
          Loading team members...
        </div>
      ) : filteredTeam.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-5 py-14 text-center">
          <Users className="mx-auto text-stone-300" size={36} />
          <h3 className="mt-4 font-semibold text-stone-800">
            {search ? "No matching members" : "No team members yet"}
          </h3>
          <p className="mt-1 text-sm text-stone-500">
            {search
              ? "Try another name or role."
              : "Add your first team member to get started."}
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredTeam.map((member) => {
            const originalIndex = team.findIndex(
              (item) => item.$id === member.$id
            );

            return (
              <article
                key={member.$id}
                className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-stone-900/5"
              >
                <div className="relative flex h-56 items-center justify-center overflow-hidden bg-stone-100">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#FFF1E8] text-[#C65D21]">
                      <Users size={34} />
                    </div>
                  )}

                  <div className="absolute left-3 top-3">
                    {member.featured ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF1E8] px-3 py-1.5 text-xs font-bold text-[#A94B18] shadow-sm">
                        <Star size={12} fill="currentColor" />
                        Featured
                      </span>
                    ) : (
                      <span className="rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-stone-600 shadow-sm">
                        Standard
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-4 p-5">
                  <div>
                    <h3 className="text-lg font-bold text-stone-900">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#C65D21]">
                      {member.role}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs text-stone-500">
                    {member.email && (
                      <p className="flex items-center gap-2 break-all">
                        <Mail size={14} />
                        {member.email}
                      </p>
                    )}
                    {member.whatsapp && (
                      <p className="flex items-center gap-2">
                        <MessageCircle size={14} />
                        {member.whatsapp}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 pt-4">
                    <button
                      onClick={() => moveMember(originalIndex, -1)}
                      disabled={originalIndex === 0 || !!busyId}
                      title="Move up"
                      className="rounded-lg border border-stone-200 p-2 text-stone-600 hover:bg-stone-50 disabled:opacity-30"
                    >
                      <ArrowUp size={16} />
                    </button>

                    <button
                      onClick={() => moveMember(originalIndex, 1)}
                      disabled={originalIndex === team.length - 1 || !!busyId}
                      title="Move down"
                      className="rounded-lg border border-stone-200 p-2 text-stone-600 hover:bg-stone-50 disabled:opacity-30"
                    >
                      <ArrowDown size={16} />
                    </button>

                    <button
                      onClick={() =>
                        toggleFeatured(member)
                      }
                      disabled={!!busyId}
                      className="rounded-lg border border-[#C65D21]/20 px-3 py-2 text-xs font-semibold text-[#A94B18] transition hover:bg-[#FFF1E8] disabled:opacity-50"
                    >
                      {member.featured ? "Unfeature" : "Feature"}
                    </button>

                    <button
                      onClick={() =>
                        router.push(`/admin/team/edit/${member.$id}`)
                      }
                      className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-stone-700"
                    >
                      <Pencil size={13} />
                      Edit
                    </button>

                    <button
                      onClick={() => deleteMember(member)}
                      disabled={!!busyId}
                      title="Delete member"
                      className="rounded-lg border border-red-100 p-2 text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  {busyId === member.$id && (
                    <p className="text-xs text-stone-400">Saving changes...</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
