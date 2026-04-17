import TeamCard from "@/components/team/TeamCard";
import { getTeam } from "@/lib/team";

export default async function TeamPage() {
  const team = await getTeam();

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-10">
          Our Team
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {team.map((member: any) => (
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