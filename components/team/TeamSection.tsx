import TeamCard from "./TeamCard";
import Link from "next/link";
import { getTeam } from "@/lib/team";

export default async function TeamSection() {
  const team = await getTeam();
  const featured = team.slice(0, 3);

  return (
    <section id="team" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6">

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-8 md:mb-10 w-full">
          <h2 className="text-3xl md:text-4xl font-bold">
            Meet Our Team
          </h2>

          <Link
            href="/team"
            className="text-[#D18508] font-semibold text-sm md:text-base"
          >
            View Full Team →
          </Link>
        </div>

        {/* Mobile Horizontal Scroll */}
        <div className="flex gap-4 overflow-x-auto pb-4 md:hidden">
          {featured.map((member: any) => (
            <div
              key={member.$id}
              className="min-w-[85%] sm:min-w-[60%]"
            >
              <TeamCard
                name={member.name}
                role={member.role}
                image={member.image}
                // email={member.email}
                whatsapp={member.whatsapp}
              />
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featured.map((member: any) => (
            <TeamCard
              key={member.$id}
              name={member.name}
              role={member.role}
              image={member.image}
              // email={member.email}
              whatsapp={member.whatsapp}
            />
          ))}
        </div>

      </div>
    </section>
  );
}