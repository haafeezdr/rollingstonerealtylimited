
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import BlogCard from "./BlogCard";
import { getBlogs } from "@/lib/blog";

export default function BlogSection() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const trackRef = useRef<HTMLDivElement>(null);
  const pauseRef = useRef(false);

  const loadBlogs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getBlogs();
      setBlogs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Unable to load blog posts:", err);
      setError("We couldn't load our latest insights. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBlogs();
  }, [loadBlogs]);

  useEffect(() => {
    const track = trackRef.current;

    if (!track || blogs.length < 2) return;

    const interval = window.setInterval(() => {
      if (pauseRef.current) return;

      const halfway = track.scrollWidth / 2;

      if (track.scrollLeft >= halfway) {
        track.scrollLeft = 0;
      } else {
        track.scrollLeft += 1;
      }
    }, 35);

    return () => window.clearInterval(interval);
  }, [blogs]);

  const moveCarousel = (direction: "left" | "right") => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>("[data-blog-card]");
    const distance = card ? card.offsetWidth + 24 : 340;

    track.scrollBy({
      left: direction === "right" ? distance : -distance,
      behavior: "smooth",
    });
  };

  if (!loading && !error && blogs.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden bg-[#F8F8F7] py-20 md:py-28">
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#FFF1E8] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF1E8] px-4 py-2 text-xs font-bold tracking-[0.18em] text-[#A94B18]">
              <BookOpen size={14} />
              KNOWLEDGE & UPDATES
            </span>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Latest Insights
              <span className="text-[#C65D21]">.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
              Stay informed with our latest news, events, market trends, and
              expert insights on real estate in Nigeria. Get useful
              information to help you make informed property decisions.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => moveCarousel("left")}
              aria-label="Previous blog posts"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 transition hover:border-[#C65D21] hover:text-[#C65D21]"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() => moveCarousel("right")}
              aria-label="Next blog posts"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 transition hover:border-[#C65D21] hover:text-[#C65D21]"
            >
              <ChevronRight size={20} />
            </button>

            <Link
              href="/blog"
              className="ml-2 inline-flex items-center gap-2 text-sm font-semibold text-[#C65D21] transition hover:text-[#A94B18]"
            >
              View All
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="h-64 animate-pulse bg-gray-200" />
                <div className="space-y-3 p-6">
                  <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200" />
                  <div className="h-3 w-full animate-pulse rounded bg-gray-100" />
                  <div className="h-3 w-2/3 animate-pulse rounded bg-gray-100" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-red-100 bg-white px-6 py-12 text-center">
            <p className="text-sm text-gray-600">{error}</p>
            <button
              type="button"
              onClick={loadBlogs}
              className="mt-5 rounded-lg bg-[#C65D21] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#A94B18]"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && blogs.length > 0 && (
          <div
            className="relative"
            onMouseEnter={() => {
              pauseRef.current = true;
            }}
            onMouseLeave={() => {
              pauseRef.current = false;
            }}
            onFocusCapture={() => {
              pauseRef.current = true;
            }}
            onBlurCapture={() => {
              pauseRef.current = false;
            }}
          >
            <div
              ref={trackRef}
              className="flex gap-6 overflow-x-auto scroll-smooth pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {[...blogs, ...(blogs.length > 1 ? blogs : [])].map(
                (blog, index) => (
                  <div
                    key={`${blog.$id}-${index}`}
                    data-blog-card
                    className="w-[85%] shrink-0 sm:w-[48%] lg:w-[32%]"
                  >
                    <BlogCard
                      id={blog.$id}
                      title={blog.title}
                      description={blog.description}
                      image={blog.image}
                      date={blog.createdAt}
                    />
                  </div>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
