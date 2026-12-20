import { sectionIds } from "@/components/layout/navigation";
import { Section } from "@/components/ui/section";
import type { Dictionary } from "@/content/dictionaries/types";

export function About({ dict }: { dict: Dictionary }) {
  const { about } = dict;

  return (
    <Section id={sectionIds.about} labelledBy="about-title">
      <h2
        id="about-title"
        className="max-w-5xl font-display text-[2.25rem] leading-[1.06] font-semibold tracking-[-0.03em] text-balance text-navy-900 sm:text-[3.25rem] lg:text-[4.25rem]"
      >
        {about.title}
      </h2>

      <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[5fr_7fr] lg:gap-24">
        <div className="max-w-xl space-y-5 text-[1.0625rem] leading-relaxed text-slate">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className="border-t-2 border-navy-900">
          {about.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="reveal grid gap-2 border-b border-navy-900/15 py-7 sm:grid-cols-[2fr_3fr] sm:gap-8"
            >
              <dt className="font-display text-xl font-semibold tracking-[-0.01em] text-navy-900">{pillar.title}</dt>
              <dd className="leading-relaxed text-slate">{pillar.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
