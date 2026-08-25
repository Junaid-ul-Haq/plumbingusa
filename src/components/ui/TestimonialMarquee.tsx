"use client";

import { useEffect, useState } from "react";
import type { Testimonial } from "@/lib/data/testimonials";
import {
  formatTestimonialHandle,
  getAvatarUrl,
  getHighlightedSegments,
} from "@/lib/testimonial-utils";

type TestimonialMarqueeProps = {
  testimonials: Testimonial[];
};

function MiniCard({ t }: { t: Testimonial }) {
  const avatarUrl = getAvatarUrl(t.name, t.id);
  const handle = formatTestimonialHandle(t.service, t.location);

  return (
    <div className="mx-3 w-[320px] shrink-0 rounded-[1.25rem] border border-slate-100 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)] sm:w-[360px] sm:p-6">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100">
        <svg className="h-4 w-4 text-sky-500" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.45l.813 1.28C6.667 7.596 5.613 9.83 5.16 11.26a6.704 6.704 0 0 1 .357-.022c1.83 0 3.45.698 4.482 1.952.933 1.127 1.445 2.676 1.445 4.361 0 2.774-2.144 5.012-4.861 5.012-1.469 0-2.839-.487-3.896-1.312Zm9.75 0C13.303 16.227 12.75 15 12.75 13.011c0-3.5 2.457-6.637 6.03-8.45l.814 1.28c-2.776 1.555-3.829 3.79-4.282 5.22a6.704 6.704 0 0 1 .357-.022c1.83 0 3.45.698 4.482 1.952.933 1.127 1.445 2.676 1.445 4.361 0 2.774-2.144 5.012-4.861 5.012-1.469 0-2.839-.487-3.896-1.312Z" />
        </svg>
      </div>
      <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-700 sm:text-base">
        {getHighlightedSegments(t.text).map((segment, i) =>
          segment.highlight ? (
            <span key={i} className="font-semibold text-accent">
              {segment.text}
            </span>
          ) : (
            <span key={i}>{segment.text}</span>
          )
        )}
      </p>
      <div className="my-4 h-px bg-slate-200" />
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={avatarUrl}
          alt=""
          width={36}
          height={36}
          className="h-9 w-9 shrink-0 rounded-full bg-slate-100"
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-slate-900">{t.name}</p>
          <p className="truncate text-xs text-slate-400">{handle}</p>
        </div>
      </div>
    </div>
  );
}

export function TestimonialMarquee({ testimonials }: TestimonialMarqueeProps) {
  const [offset, setOffset] = useState(0);
  const doubled = [...testimonials, ...testimonials];
  const cardWidth = 376;

  useEffect(() => {
    let animationId: number;
    let lastTime = 0;
    const speed = 0.045;

    const animate = (time: number) => {
      if (lastTime !== 0) {
        setOffset((prev) => {
          const next = prev + speed * (time - lastTime);
          const maxScroll = testimonials.length * cardWidth;
          return next >= maxScroll ? 0 : next;
        });
      }
      lastTime = time;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [testimonials.length]);

  return (
    <div className="relative overflow-hidden py-2">
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-slate-50 to-transparent sm:w-28" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-slate-50 to-transparent sm:w-28" />
      <div
        className="flex will-change-transform"
        style={{ transform: `translateX(-${offset}px)` }}
      >
        {doubled.map((t, i) => (
          <MiniCard key={`${t.id}-${i}`} t={t} />
        ))}
      </div>
    </div>
  );
}
