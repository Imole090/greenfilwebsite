import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-20 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false, className = "" }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={`t-eyebrow ${light ? "!text-tint" : ""} ${className}`}>{children}</p>
  );
}

/** Section wrapper with consistent vertical rhythm (64px phone, 96px tablet, 128px desktop). */
export function Section({
  children, id, className = "", tone = "white", label,
}: { children: ReactNode; id?: string; className?: string; tone?: "white" | "surface" | "dark" | "tint"; label?: string }) {
  const bg = { white: "bg-white", surface: "bg-surface", dark: "bg-primary text-white", tint: "bg-tint" }[tone];
  return (
    <section id={id} aria-label={label} className={`${bg} py-16 sm:py-24 lg:py-32 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
