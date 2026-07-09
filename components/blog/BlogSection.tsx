"use client";

import { useEffect, useRef, useState } from "react";
import BlogCard from "./BlogCard";
import { getBlogs } from "@/lib/blog";

export default function BlogSection() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function load() {
      const data = await getBlogs();
      setBlogs(data);
    }
    load();
  }, []);

  /* AUTO SLIDE */
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const interval = setInterval(() => {
      el.scrollBy({ left: 1, behavior: "smooth" });

      if (el.scrollLeft >= el.scrollWidth / 2) {
        el.scrollLeft = 0;
      }
    }, 40);

    return () => clearInterval(interval);
  }, [blogs]);

  if (!blogs.length) return null;

  return (
    <section className="py-16 md:py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-4 md:px-6 mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">
          Latest <span className="text-[#D18508]">Insights</span>
        </h2>
        <p className="text-gray-700 mt-4 md:mt-6 text-sm md:text-base max-w-2xl">
          Stay informed with our latest news, Events, market trends, and expert insights on real estate in Nigeria. Our blog is your go-to resource for making informed property decisions.
        </p>
      </div>

      {/* VIEWPORT */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 overflow-hidden relative">

        {/* Fade edges */}
        <div className="absolute left-0 top-0 h-full w-12 bg-gradient-to-r from-gray-50 to-transparent z-10" />
        <div className="absolute right-0 top-0 h-full w-12 bg-gradient-to-l from-gray-50 to-transparent z-10" />

        {/* TRACK */}
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-hidden"
        >
          {[...blogs, ...blogs].map((blog, index) => (
            <div
              key={`${blog.$id}-${index}`}
              className="
                flex-shrink-0
                w-full
                sm:w-[48%]
                md:w-[32%]
              "
            >
              <BlogCard
                id={blog.$id}
                title={blog.title}
                description={blog.description}
                image={blog.image}
                date={blog.createdAt}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}