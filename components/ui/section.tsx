import type { ReactNode } from "react";

import { Container } from "./container";

export type SectionTone = "light" | "muted" | "dark";

const tones: Record<SectionTone, string> = {
  light: "bg-white text-ink",
  muted: "bg-sand-100 text-ink",
  dark: "theme-dark bg-navy-950 text-white",
};

type SectionProps = {
  id: string;
  tone?: SectionTone;
  labelledBy: string;
  className?: string;
  children: ReactNode;
};

export function Section({ id, tone = "light", labelledBy, className = "", children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-20 sm:py-24 lg:py-32 ${tones[tone]} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

type SectionHeadingProps = {
  id: string;
  title: string;
  intro?: string;
  tone?: SectionTone;
  className?: string;
};

/** The heading carries its own weight: no kicker, no index. */
export function SectionHeading({ id, title, intro, tone = "light", className = "" }: SectionHeadingProps) {
  const dark = tone === "dark";

  return (
    <div className={`max-w-4xl ${className}`}>
      <h2
        id={id}
        className={`font-display text-[2.125rem] leading-[1.08] font-semibold tracking-[-0.025em] text-balance sm:text-[2.75rem] lg:text-[3.5rem] ${
          dark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? "text-silver-300" : "text-slate"}`}>{intro}</p>
      )}
    </div>
  );
}
