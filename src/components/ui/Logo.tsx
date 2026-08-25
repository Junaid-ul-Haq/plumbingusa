import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

type LogoProps = {
  variant?: "default" | "footer" | "sidebar";
  className?: string;
};

const sizes = {
  default: { width: 48, height: 48, img: "h-10 w-10 sm:h-11 sm:w-11" },
  footer: { width: 52, height: 52, img: "h-12 w-12" },
  sidebar: { width: 44, height: 44, img: "h-9 w-9" },
};

export function Logo({ variant = "default", className = "" }: LogoProps) {
  const { width, height, img } = sizes[variant];

  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 items-center ${className}`}
      aria-label={`${siteConfig.name} — Home`}
    >
      <Image
        src={siteConfig.logo.src}
        alt={siteConfig.logo.alt}
        width={width}
        height={height}
        priority={variant === "default"}
        className={`${img} object-contain object-left`}
      />
    </Link>
  );
}
