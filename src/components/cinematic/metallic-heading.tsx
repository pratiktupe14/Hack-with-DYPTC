import { cn } from "@/lib/utils";

export interface MetallicHeadingProps {
  as?: "h1" | "h2" | "h3";
  variant?: "gold" | "silver" | "theme";
  size?: "hero" | "section" | "card";
  children: React.ReactNode;
  className?: string;
}

const SIZE_MAP = {
  hero: "text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.06] tracking-tight",
  section: "text-2xl sm:text-4xl font-bold leading-tight tracking-tight",
  card: "text-lg sm:text-xl font-bold leading-snug tracking-tight",
};

const VARIANT_MAP = {
  gold: "text-metallic",
  silver: "text-metallic-silver",
  theme: "text-metallic-theme",
};

export function MetallicHeading({
  as: Tag = "h2",
  variant = "gold",
  size = "section",
  children,
  className,
}: MetallicHeadingProps) {
  return (
    <Tag
      className={cn("font-display", SIZE_MAP[size], VARIANT_MAP[variant], className)}
    >
      {children}
    </Tag>
  );
}
