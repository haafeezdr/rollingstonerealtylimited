"use client";

import React, { useEffect, useState } from "react";
import { databases } from "@/lib/appwrite";
import BookInspection from "../forms/BookInspection";

const Hero = () => {
  const [video, setVideo] = useState("");

  useEffect(() => {
    fetchHero();
  }, []);

  const fetchHero = async () => {
    try {
      const res = await databases.getDocument(
        process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
        process.env.NEXT_PUBLIC_APPWRITE_SITE_COLLECTION!,
        "hero"
      );

      // handle both string and array
      const url = Array.isArray(res.heroVideo)
        ? res.heroVideo[0]
        : res.heroVideo;

      setVideo(url);
    } catch (err) {
      console.log("Hero document not found yet");
    }
  };


  console.log("ENV:", process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID);
  
  return (
    <section className="relative h-screen w-full overflow-hidden">

      {video && (
          <video
            autoPlay
            loop
            muted
            playsInline
            webkit-playsinline="true"
            preload="metadata"
            poster="/images/hero-fallback.png"
            className="absolute top-0 left-0 w-full h-full object-cover"
          >
            <source
              src={video.replace(
                "/upload/",
                "/upload/q_auto,f_mp4,so_0/"
              )}
              type="video/mp4"
            />
          </video>
        )}

      <div className="absolute inset-0 bg-black/10" />

      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center text-white px-4 max-w-3xl">

          <h1 className="text-5xl md:text-6xl font-bold animate-fade-up">
            Find Your Dream Property in Nigeria
          </h1>

          <p className="mt-4 text-lg animate-fade-up [animation-delay:200ms]">
            Invest, buy and build your dream home with ease.
          </p>

          <div className="animate-fade-up [animation-delay:400ms] pt-6">
            <BookInspection />
          </div>

        </div>
      </div>

    </section>
  );
};

export default Hero;

