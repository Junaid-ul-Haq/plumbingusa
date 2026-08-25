"use client";

import { useState } from "react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { BlogCard } from "@/components/ui/BlogCard";
import { blogCategories } from "@/lib/blog-images";
import type { BlogPost } from "@/lib/data/blog-posts";

type BlogGridProps = {
  posts: BlogPost[];
  featuredSlug?: string;
};

export function BlogGrid({ posts, featuredSlug }: BlogGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? posts.filter((p) => p.slug !== featuredSlug)
      : posts.filter(
          (p) => p.category === activeCategory && p.slug !== featuredSlug
        );

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        {blogCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              activeCategory === cat
                ? "bg-primary text-white shadow-md"
                : "border border-slate-200 bg-white text-slate-600 hover:border-primary hover:text-primary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post, i) => (
          <AnimateIn key={post.slug} animation="fade-up" delay={i * 60}>
            <BlogCard post={post} />
          </AnimateIn>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-slate-500">
          No articles in this category yet.
        </p>
      )}
    </>
  );
}
