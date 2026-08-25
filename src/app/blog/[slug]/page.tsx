import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CallButton } from "@/components/ui/CallButton";
import { BlogCard } from "@/components/ui/BlogCard";
import { CTASection } from "@/components/sections/CTASection";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import {
  getBlogPostBySlug,
  getAllBlogSlugs,
  getRelatedPosts,
} from "@/lib/data/blog-posts";
import { getBlogImage } from "@/lib/blog-images";
import { buildMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${slug}`,
    keywords: post.keywords,
  });
}

function renderContent(content: string) {
  return content.split("\n\n").map((block, i) => {
    if (block.startsWith("**") && block.endsWith("**") && !block.includes("\n")) {
      const text = block.replace(/\*\*/g, "");
      return (
        <h2 key={i} className="mt-8 mb-4 text-xl font-bold text-slate-900">
          {text}
        </h2>
      );
    }
    const parts = block.split(/(\*\*.*?\*\*)/g);
    return (
      <p key={i} className="mb-4 leading-relaxed text-slate-600">
        {parts.map((part, j) =>
          part.startsWith("**") && part.endsWith("**") ? (
            <strong key={j} className="font-semibold text-slate-800">
              {part.replace(/\*\*/g, "")}
            </strong>
          ) : (
            part
          )
        )}
      </p>
    );
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug, 3);

  return (
    <>
      <ArticleJsonLd
        title={post.title}
        description={post.excerpt}
        slug={slug}
        publishedAt={post.publishedAt}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: post.title, href: `/blog/${slug}` },
        ]}
      />

      {/* Article hero */}
      <section className="relative h-72 w-full overflow-hidden sm:h-96 lg:h-[28rem]">
        <Image
          src={getBlogImage(slug)}
          alt={post.title}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/55 to-primary/25" />

        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="mx-auto w-full max-w-3xl px-4 pb-8 pt-16 sm:px-6 sm:pb-10 lg:px-8">
            <div className="breadcrumb-light">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Blog", href: "/blog" },
                  { label: post.title },
                ]}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-200">
              <span className="rounded-full bg-accent px-3 py-0.5 font-semibold text-white">
                {post.category}
              </span>
              <span>{post.readTime}</span>
              <time dateTime={post.publishedAt}>
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
            </div>

            <h1 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              {post.title}
            </h1>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-lg leading-relaxed text-slate-600">{post.excerpt}</p>

        <div className="prose-content mt-10">{renderContent(post.content)}</div>

        {/* Inline CTA */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-primary to-primary-light p-6 text-white sm:p-8">
          <h2 className="text-xl font-bold">Need Professional Help?</h2>
          <p className="mt-2 text-slate-200">
            Our licensed and insured NYC technicians are available 24/7 across all boroughs.
          </p>
          <div className="mt-4">
            <CallButton variant="primary" page={`blog-${slug}`} />
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16 border-t border-slate-200 pt-10">
            <h2 className="text-xl font-bold text-slate-900">
              Related Articles
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <BlogCard key={r.slug} post={r} variant="compact" />
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link
                href="/blog"
                className="text-sm font-semibold text-primary hover:underline"
              >
                ← Back to all articles
              </Link>
            </div>
          </section>
        )}
      </article>

      <CTASection page={`blog-cta-${slug}`} />
    </>
  );
}
