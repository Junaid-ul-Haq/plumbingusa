"use client";

import { track } from "@vercel/analytics";
import { siteConfig } from "@/lib/site-config";

type CallButtonProps = {
  variant?: "primary" | "header" | "sticky" | "outline";
  label?: string;
  page?: string;
  className?: string;
};

const variantStyles = {
  primary: "call-btn call-btn-primary px-7 py-3.5 text-base shadow-lg shadow-accent/30 sm:px-8 sm:py-4 sm:text-lg",
  header: "call-btn call-btn-header px-5 py-2.5 text-sm shadow-md",
  sticky: "call-btn call-btn-sticky px-6 py-4 text-base shadow-xl shadow-accent/35",
  outline:
    "call-btn call-btn-outline border-2 border-accent bg-transparent px-6 py-3 text-base text-accent hover:bg-accent hover:text-white",
};

export function CallButton({
  variant = "primary",
  label,
  page,
  className = "",
}: CallButtonProps) {
  const displayLabel = label ?? "Call Now";

  function handleClick() {
    track("call_button_click", {
      page: page ?? "unknown",
      phone: siteConfig.phone.display,
    });
  }

  return (
    <a
      href={`tel:${siteConfig.phone.tel}`}
      onClick={handleClick}
      aria-label={`Call us now at ${siteConfig.phone.display}`}
      data-track="call-button"
      data-page={page}
      className={`btn-bounce inline-flex items-center justify-center gap-2.5 rounded-full font-bold transition-all duration-200 ${variantStyles[variant]} ${className}`}
    >
      <span className="call-btn-icon flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
        <PhoneIcon />
      </span>
      <span>{displayLabel}</span>
    </a>
  );
}

function PhoneIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px]"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.081 22.5 1.5 15.919 1.5 6.75V4.5z"
        clipRule="evenodd"
      />
    </svg>
  );
}
