
import TeamCard from "@/components/team/TeamCard";
import { getTeam } from "@/lib/team";

export const revalidate = 60;

export default async function TeamPage() {
  let team: any[] = [];
  let hasError = false;

  try {
    team = await getTeam();
  } catch (error) {
    console.error("Failed to load team members:", error);
    hasError = true;
  }

  return (
    <main className="overflow-hidden bg-white text-[#252525]">
      {/* HERO */}
      <section className="relative isolate bg-[#252525] px-5 py-24 text-white md:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_20%,rgba(198,93,33,0.3),transparent_38%)]" />

        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-[#E99A6D]">
            The People Behind Our Promise
          </p>

          <h1 className="max-w-4xl font-serif text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
            Meet The People
            <span className="block text-[#E99A6D]">
              Behind The Vision.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            Our team is committed to helping you make confident
            real estate decisions through professionalism,
            dedication and excellent service.
          </p>
        </div>
      </section>

      {/* TEAM INTRODUCTION */}
      <section className="px-5 pb-12 pt-20 md:pb-16 md:pt-24">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#C65D21]">
            Our People
          </p>

          <h2 className="font-serif text-3xl font-bold md:text-5xl">
            The Team You Can Trust
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#666666]">
            Behind every successful property journey is a team
            that listens, understands your needs and works hard
            to deliver a professional experience.
          </p>
        </div>
      </section>

      {/* TEAM MEMBERS */}
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl">
          {hasError ? (
            <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-14 text-center">
              <h3 className="text-xl font-bold text-[#252525]">
                Team Members Temporarily Unavailable
              </h3>
              <p className="mx-auto mt-3 max-w-lg leading-7 text-[#666666]">
                We are having trouble loading our team information.
                Please check back shortly.
              </p>
            </div>
          ) : team.length === 0 ? (
            <div className="rounded-2xl border border-[#EEEEEE] bg-[#F8F8F7] px-6 py-14 text-center">
              <h3 className="text-xl font-bold">
                Our Team Is Growing
              </h3>
              <p className="mx-auto mt-3 max-w-lg leading-7 text-[#666666]">
                Our team profiles will be available here soon.
                Please check back again.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#EEEEEE] pb-5">
                <p className="text-sm font-medium text-[#666666]">
                  Meet our people and connect with our team.
                </p>

                <p className="text-sm font-semibold text-[#C65D21]">
                  {team.length} {team.length === 1 ? "Team Member" : "Team Members"}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {team.map((member) => (
                  <TeamCard
                    key={member.$id}
                    name={member.name}
                    role={member.role}
                    image={member.image}
                    whatsapp={member.whatsapp}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden bg-[#252525] px-5 py-20 text-center text-white md:py-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_100%,rgba(198,93,33,0.3),transparent_55%)]" />

        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#E99A6D]">
            We're Here To Help
          </p>

          <h2 className="font-serif text-3xl font-bold md:text-5xl">
            Let's Make Your Property Goals A Reality
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-white/70">
            Have questions about buying, investing or owning property?
            Our team is ready to help you take the next step.
          </p>

          <a
            href="https://wa.me/2348067723726"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex rounded-full bg-[#C65D21] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#A94B18]"
          >
            Talk To Our Team
            <span className="ml-3" aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}
