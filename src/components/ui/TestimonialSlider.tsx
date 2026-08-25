"use client";

import { useCallback, useEffect, useState } from "react";
import type { Testimonial } from "@/lib/data/testimonials";
import { TestimonialCard } from "./TestimonialCard";

type TestimonialSliderProps = {
  testimonials: Testimonial[];
  autoPlayMs?: number;
  variant?: "featured" | "compact";
};

type Direction = "left" | "right" | "none";

export function TestimonialSlider({
  testimonials,
  autoPlayMs = 5500,
  variant = "featured",
}: TestimonialSliderProps) {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState<Direction>("none");
  const [isAnimating, setIsAnimating] = useState(false);
  const count = testimonials.length;

  const goTo = useCallback(
    (index: number, dir: Direction = "none") => {
      const next = ((index % count) + count) % count;
      if (next === current || isAnimating) return;
      setPrevious(current);
      setDirection(dir);
      setIsAnimating(true);
      setCurrent(next);
      window.setTimeout(() => {
        setIsAnimating(false);
        setPrevious(null);
        setDirection("none");
      }, 650);
    },
    [count, current, isAnimating]
  );

  const next = useCallback(() => goTo(current + 1, "right"), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1, "left"), [current, goTo]);

  useEffect(() => {
    if (isPaused || count <= 1 || isAnimating) return;
    const timer = window.setInterval(() => goTo(current + 1, "right"), autoPlayMs);
    return () => window.clearInterval(timer);
  }, [isPaused, goTo, autoPlayMs, count, current, isAnimating]);

  if (count === 0) return null;

  const cardVariant = variant === "featured" ? "featured" : "default";

  function getSlideClass(index: number): string {
    const isActive = index === current;
    const isLeaving = isAnimating && index === previous;
    const isEntering = isAnimating && isActive;

    if (isEntering) {
      return direction === "right"
        ? "testimonial-slide-in-right z-10"
        : "testimonial-slide-in-left z-10";
    }
    if (isLeaving) {
      return direction === "right"
        ? "testimonial-slide-out-left z-0"
        : "testimonial-slide-out-right z-0";
    }
    if (isActive) return "z-10 opacity-100";
    return "pointer-events-none z-0 opacity-0";
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative mx-auto min-h-[380px] max-w-3xl sm:min-h-[420px] lg:max-w-4xl lg:min-h-[440px]">
        {testimonials.map((t, i) => {
          const isActive = i === current;
          return (
            <div
              key={t.id}
              className={`absolute inset-0 ${getSlideClass(i)}`}
              aria-hidden={!isActive}
            >
              <TestimonialCard
                testimonial={t}
                variant={cardVariant}
                animate={isActive && !isAnimating}
              />
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous review"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-md transition-all hover:border-sky-300 hover:bg-sky-50 hover:text-sky-600 sm:h-12 sm:w-12"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => goTo(i, i > current ? "right" : "left")}
                aria-label={`Go to review ${i + 1}`}
                aria-current={i === current ? "true" : undefined}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "h-2.5 w-8 bg-sky-500"
                    : "h-2.5 w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next review"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-md transition-all hover:border-sky-300 hover:bg-sky-50 hover:text-sky-600 sm:h-12 sm:w-12"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}

      {count > 1 && (
        <p className="mt-5 text-center text-sm text-slate-400">
          {current + 1} / {count}
        </p>
      )}
    </div>
  );
}
