
import TeamCard from "./TeamCard";
import Link from "next/link";
import { getTeam } from "@/lib/team";
import { ArrowRight, Users } from "lucide-react";

export default async function TeamSection() {
  let team: string | any[] = [];

  try {
    team = await getTeam();
  } catch (error) {
    console.error("Failed to load team:", error);
  }

  const featured = team.slice(0, 3);

  return (
    <section
      id="team"
      className="relative overflow-hidden bg-white py-20 md:py-28"
    >
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#FFF1E8] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {/* Section heading */}
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FFF1E8] px-4 py-2 text-sm font-semibold text-[#A94B18]">
              <Users size={16} />
              The People Behind Our Success
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#222222] sm:text-4xl md:text-5xl">
              Meet the People
              <span className="text-[#C65D21]"> Who Make It Happen.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#666666] md:text-lg">
              Our team brings together experience, dedication and a passion
              for helping you make confident real estate decisions.
            </p>
          </div>

          <Link
            href="/team"
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-[#C65D21] px-6 py-3 text-sm font-semibold text-[#C65D21] transition-all duration-300 hover:bg-[#C65D21] hover:text-white"
          >
            Meet the Full Team
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Team members */}
        {featured.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((member: any) => (
                <TeamCard
                  key={member.$id}
                  name={member.name}
                  role={member.role}
                  image={member.image}
                  whatsapp={member.whatsapp}
                />
              ))}
            </div>

            <div className="mt-10 flex items-center justify-center gap-2 text-sm text-[#777777]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C65D21]" />
              Dedicated professionals. Trusted service.
            </div>
          </>
        ) : (
          <div className="rounded-3xl border border-dashed border-gray-300 bg-gray-50 px-6 py-16 text-center">
            <Users className="mx-auto mb-4 text-[#C65D21]" size={38} />
            <h3 className="text-xl font-semibold text-[#222222]">
              Our team is growing
            </h3>
            <p className="mt-2 text-sm text-[#666666]">
              Team profiles will appear here when they are available.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
