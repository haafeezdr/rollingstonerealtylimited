import TeamCard from "./TeamCard";
import Link from "next/link";
import { getTeam } from "@/lib/team";

export default async function TeamSection() {
  const team = await getTeam();

  const featured = team.slice(0, 3);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-bold">
            Meet Our Team
          </h2>

          <Link
            href="/team"
            className="text-[#D18508] font-semibold"
          >
            View Full Team →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {featured.map((member: any) => (
            <TeamCard
              key={member.$id}
              name={member.name}
              role={member.role}
              image={member.image}
              email={member.email}
              whatsapp={member.whatsapp}
            />
          ))}
        </div>

      </div>
    </section>
  );
}