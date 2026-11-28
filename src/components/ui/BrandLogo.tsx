import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/company";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  linkToHome?: boolean;
  priority?: boolean;
}

const SIZE_CLASSES: Record<"sm" | "md" | "lg", string> = {
  sm: "w-[136px] px-2.5 py-1.5",
  md: "w-[162px] px-3 py-1.5",
  lg: "w-[220px] px-4 py-2.5",
};

/**
 * Renders the official supplied Nexora Technology / Nexora Internationals logo
 * without altering its original design, colors, or 1024:438 aspect ratio.
 */
export function BrandLogo({
  size = "md",
  className,
  linkToHome = true,
  priority = false,
}: BrandLogoProps) {
  const frame = (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-xl bg-white border border-[#155799]/15 shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-sky-400/20",
        SIZE_CLASSES[size],
        className
      )}
    >
      <Image
        src={SITE_CONFIG.logoPath}
        alt={`${SITE_CONFIG.name} — ${SITE_CONFIG.brandMarkName} official logo`}
        width={SITE_CONFIG.logoWidth}
        height={SITE_CONFIG.logoHeight}
        priority={priority}
        className="h-auto w-full object-contain select-none"
      />
    </span>
  );

  if (!linkToHome) {
    return frame;
  }

  return (
    <Link
      href="/"
      aria-label={`${SITE_CONFIG.name} Home`}
      className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-xl"
    >
      {frame}
    </Link>
  );
}
