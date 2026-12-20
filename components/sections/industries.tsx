import { sectionIds } from "@/components/layout/navigation";
import { Section, SectionHeading } from "@/components/ui/section";
import type { Dictionary } from "@/content/dictionaries/types";

export function Industries({ dict }: { dict: Dictionary }) {
  const { industries } = dict;

  return (
    <Section id={sectionIds.industries} labelledBy="industries-title" tone="muted">
      <SectionHeading id="industries-title" title={industries.title} intro={industries.intro} />

      <ul className="mt-14 border-t-2 border-navy-900 lg:mt-20">
        {industries.items.map((industry) => (
          <li
            key={industry.id}
            className="reveal group grid gap-3 border-b border-navy-900/20 py-7 transition-colors duration-300 hover:bg-white/50 lg:grid-cols-[5fr_7fr] lg:items-baseline lg:gap-16 lg:py-9"
          >
            <h3 className="font-display text-[1.5rem] leading-tight font-semibold tracking-[-0.02em] text-navy-900 transition-transform duration-300 ease-out group-hover:translate-x-1 sm:text-[2rem] motion-reduce:transition-none">
              {industry.title}
            </h3>
            <p className="max-w-xl leading-relaxed text-slate">{industry.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
