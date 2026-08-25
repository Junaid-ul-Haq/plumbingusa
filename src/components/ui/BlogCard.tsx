import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/data/blog-posts";
import { getBlogImage } from "@/lib/blog-images";

type BlogCardProps = {
  post: BlogPost;
  variant?: "default" | "featured" | "compact";
};

export function BlogCard({ post, variant = "default" }: BlogCardProps) {
  if (variant === "featured") {
    return (
      <Link
        href={`/blog/${post.slug}`}
        className="card-hover group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg md:flex-row"
      >
        <div className="relative h-56 w-full shrink-0 overflow-hidden md:h-auto md:w-1/2">
          <Image
            src={getBlogImage(post.slug)}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/70 to-transparent md:bg-gradient-to-t" />
          <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase text-white">
            Featured
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-semibold text-primary">
              {post.category}
            </span>
            <span>{post.readTime}</span>
          </div>
          <h2 className="mt-3 text-2xl font-bold text-slate-900 group-hover:text-primary">
            {post.title}
          </h2>
          <p className="mt-3 leading-relaxed text-slate-600">{post.excerpt}</p>
          <time
            dateTime={post.publishedAt}
            className="mt-4 text-xs text-slate-400"
          >
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
          <span className="btn-bounce mt-5 inline-flex w-fit items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-white">
            Read Article →
          </span>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        href={`/blog/${post.slug}`}
        className="card-hover group flex gap-4 rounded-xl border border-slate-200 bg-white p-4"
      >
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
          <Image
            src={getBlogImage(post.slug)}
            alt=""
            fill
            className="object-cover"
            sizes="80px"
          />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900 group-hover:text-primary line-clamp-2">
            {post.title}
          </h3>
          <p className="mt-1 text-xs text-slate-500">{post.readTime}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={getBlogImage(post.slug)}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-semibold text-primary shadow backdrop-blur-sm">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span>{post.readTime}</span>
          <span>·</span>
          <time dateTime={post.publishedAt}>
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </time>
        </div>
        <h2 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-primary line-clamp-2">
          {post.title}
        </h2>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">
          {post.excerpt}
        </p>
        <span className="mt-4 inline-flex items-center text-sm font-semibold text-accent">
          Read article
          <svg className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
