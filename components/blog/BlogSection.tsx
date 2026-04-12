import BlogCard from "./BlogCard";
import { getBlogs } from "@/lib/blog";

export default async function BlogSection() {
  const blogs = await getBlogs();

  return (
    <section className="py-16 md:py-24 bg-[#D18508] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">
          Latest <span className="text-white">Insights</span>
        </h2>
        <p className="text-gray-600 mt-2">
          Real estate tips, news & investment updates
        </p>
      </div>

      <div className="relative overflow-hidden">

        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-gray-50 to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-gray-50 to-transparent z-10" />

        {/* Moving cards */}
        <div className="flex gap-6 blog-track">
          {[...blogs, ...blogs].map((blog, index) => (
            <BlogCard
              key={`${blog.$id}-${index}`}
              id={blog.$id}
              title={blog.title}
              description={blog.description}
              image={blog.image}
            />
          ))}
        </div>

      </div>
    </section>
  );
}