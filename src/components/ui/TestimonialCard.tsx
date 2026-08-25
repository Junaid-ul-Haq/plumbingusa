import type { ReactNode } from "react";
import type { Testimonial } from "@/lib/data/testimonials";
import {
  formatTestimonialHandle,
  getAvatarUrl,
  getHighlightedSegments,
} from "@/lib/testimonial-utils";

type TestimonialCardProps = {
  testimonial: Testimonial;
  variant?: "default" | "featured";
  animate?: boolean;
};

function HighlightedText({ text }: { text: string }) {
  const segments = getHighlightedSegments(text);
  return (
    <>
      {segments.map((segment, i) =>
        segment.highlight ? (
          <span key={i} className="font-semibold text-accent">
            {segment.text}
          </span>
        ) : (
          <span key={i}>{segment.text}</span>
        )
      )}
    </>
  );
}

function QuoteBadge() {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 sm:h-14 sm:w-14">
      <svg
        className="h-6 w-6 text-sky-500 sm:h-7 sm:w-7"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.45l.813 1.28C6.667 7.596 5.613 9.83 5.16 11.26a6.704 6.704 0 0 1 .357-.022c1.83 0 3.45.698 4.482 1.952.933 1.127 1.445 2.676 1.445 4.361 0 2.774-2.144 5.012-4.861 5.012-1.469 0-2.839-.487-3.896-1.312Zm9.75 0C13.303 16.227 12.75 15 12.75 13.011c0-3.5 2.457-6.637 6.03-8.45l.814 1.28c-2.776 1.555-3.829 3.79-4.282 5.22a6.704 6.704 0 0 1 .357-.022c1.83 0 3.45.698 4.482 1.952.933 1.127 1.445 2.676 1.445 4.361 0 2.774-2.144 5.012-4.861 5.012-1.469 0-2.839-.487-3.896-1.312Z" />
      </svg>
    </div>
  );
}

export function TestimonialCard({
  testimonial,
  variant = "default",
  animate = false,
}: TestimonialCardProps) {
  const avatarUrl = getAvatarUrl(testimonial.name, testimonial.id);
  const handle = formatTestimonialHandle(testimonial.service, testimonial.location);

  if (variant === "featured") {
    return (
      <blockquote
        className={`testimonial-card-ref relative flex min-h-[380px] flex-col rounded-[1.75rem] border border-slate-100 bg-white p-8 shadow-[0_12px_40px_rgba(15,23,42,0.08)] sm:min-h-[420px] sm:p-10 lg:min-h-[440px] lg:p-12 ${animate ? "animate-testimonial-enter" : ""}`}
      >
        <QuoteBadge />

        <p className="mt-8 flex-1 text-lg leading-[1.75] text-slate-800 sm:text-xl sm:leading-[1.8] lg:text-[1.35rem] lg:leading-[1.85]">
          <HighlightedText text={testimonial.text} />
        </p>

        <div className="my-8 h-px bg-slate-200/90" />

        <footer className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatarUrl}
            alt=""
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 rounded-full bg-slate-100 ring-2 ring-white sm:h-16 sm:w-16"
          />
          <div className="min-w-0">
            <p className="text-base font-bold text-slate-900 sm:text-lg">
              {testimonial.name}
            </p>
            <p className="mt-0.5 truncate text-sm text-slate-400 sm:text-base">
              {handle}
            </p>
          </div>
          <div className="ml-auto hidden shrink-0 items-center gap-0.5 sm:flex" aria-hidden="true">
            {Array.from({ length: testimonial.rating }).map((_, i) => (
              <svg key={i} className="h-4 w-4 fill-accent" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </footer>
      </blockquote>
    );
  }

  return (
    <blockquote className="flex h-full flex-col rounded-[1.25rem] border border-slate-100 bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      <QuoteBadge />
      <p className="mt-5 flex-1 text-base leading-relaxed text-slate-700">
        <HighlightedText text={testimonial.text} />
      </p>
      <div className="my-5 h-px bg-slate-200" />
      <footer className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={avatarUrl}
          alt=""
          width={44}
          height={44}
          className="h-11 w-11 shrink-0 rounded-full bg-slate-100"
        />
        <div>
          <p className="font-semibold text-slate-900">{testimonial.name}</p>
          <p className="text-sm text-slate-400">{handle}</p>
        </div>
      </footer>
    </blockquote>
  );
}
