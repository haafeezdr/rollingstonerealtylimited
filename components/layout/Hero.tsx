
"use client";

import { useEffect, useState } from "react";
import { databases } from "@/lib/appwrite";
import { ArrowDown } from "lucide-react";
import BookInspection from "../forms/BookInspection";

type Announcement = {
  enabled: boolean;
  title: string;
  message: string;
};

export default function Hero() {
  const [video, setVideo] = useState("");
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [announcement, setAnnouncement] = useState<Announcement | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchHero() {
      try {
        const res = await databases.getDocument(
          process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
          process.env.NEXT_PUBLIC_APPWRITE_SITE_COLLECTION!,
          "hero"
        );

        const url = Array.isArray(res.heroVideo)
          ? res.heroVideo[0]
          : res.heroVideo;

        if (active && typeof url === "string" && url.trim()) {
          setVideo(url);
        }
      } catch (error) {
        console.error("Unable to load homepage hero video:", error);
      }
    }

    async function fetchAnnouncement() {
      try {
        const response = await fetch("/api/hero-announcement", {
          cache: "no-store",
        });

        if (!response.ok) return;

        const data = await response.json();

        if (active && data.enabled && data.title && data.message) {
          setAnnouncement(data);
        }
      } catch (error) {
        console.error("Unable to load homepage announcement:", error);
      }
    }

    fetchHero();
    fetchAnnouncement();

    return () => {
      active = false;
    };
  }, []);

  const optimizedVideo = video
    ? video.replace("/upload/", "/upload/q_auto,f_mp4,so_0/")
    : "";

  return (
    <section className="relative isolate flex min-h-[680px] w-full items-center overflow-hidden bg-[#242424] sm:min-h-[740px] lg:min-h-[790px]">

      {/* FALLBACK IMAGE */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-fallback.png')" }}
      />

      {/* BACKGROUND VIDEO */}
      {video && !videoError && (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/hero-fallback.png"
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoError(true)}
          className={`absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-1000 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={optimizedVideo} type="video/mp4" />
        </video>
      )}

      {/* OVERLAYS */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/45 via-transparent to-black/20" />

      {/* DECORATIVE ACCENT */}
      <div className="pointer-events-none absolute -right-32 top-1/4 -z-10 h-[420px] w-[420px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-20 top-1/3 -z-10 h-[300px] w-[300px] rounded-full border border-white/10" />

      {/* ANNOUNCEMENT CARD */}
      {announcement?.enabled && (
        <aside
          aria-label="Company announcement"
          className="absolute right-4 top-28 z-10 w-[205px] rounded-2xl border border-white/20 bg-[#292725]/85 p-4 text-white shadow-2xl shadow-black/20 backdrop-blur-xl transition-all duration-500 sm:right-8 sm:top-28 sm:w-[245px] lg:right-16 lg:top-32"
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#E58A50]" />
            <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-orange-200">
              A message from us
            </span>
          </div>

          <h2 className="mt-3 text-base font-bold leading-snug sm:text-lg">
            {announcement.title}
          </h2>

          <p className="mt-2 text-xs leading-5 text-white/80">
            {announcement.message}
          </p>

          <div className="mt-3 h-0.5 w-10 rounded-full bg-[#C65D21]" />
        </aside>
      )}

      {/* MAIN CONTENT */}
      <div className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8 lg:px-16 xl:px-24">
        <div className="max-w-3xl">

          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#E58A50]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white sm:text-xs">
              Rolling Stone Realty Limited
            </span>
          </div>

          <h1 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Find Your Dream
            <span className="block text-[#E58A50]">
              Property in Nigeria.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
            Invest, buy and build your dream home with ease. Discover
            exceptional property opportunities with a team committed to
            transparency, trust and lasting value.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <BookInspection />
          </div>

          <div className="mt-12 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-white/60">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30">
              <ArrowDown size={16} />
            </span>
            Explore opportunities
          </div>
        </div>
      </div>

      {/* BOTTOM BRAND ACCENT */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-white/10">
        <div className="h-full w-1/3 bg-[#C65D21]" />
      </div>
    </section>
  );
}
