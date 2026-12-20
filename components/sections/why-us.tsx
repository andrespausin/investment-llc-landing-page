import { sectionIds } from "@/components/layout/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { Section, SectionHeading } from "@/components/ui/section";
import type { Dictionary } from "@/content/dictionaries/types";

export function WhyUs({ dict }: { dict: Dictionary }) {
  const { why } = dict;

  return (
    <Section id={sectionIds.why} labelledBy="why-title" tone="dark" className="bg-navy-900">
      <SectionHeading id="why-title" title={why.title} intro={why.intro} tone="dark" />

      <ul className="mt-14 grid border-t border-white/25 sm:grid-cols-2 lg:mt-20">
        {why.items.map((item, index) => (
          <li
            key={item.title}
            className={`border-b border-white/15 py-7 ${index % 2 === 0 ? "sm:pr-10" : "sm:pl-10 sm:border-l sm:border-white/15"}`}
          >
            <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-2 leading-relaxed text-silver-300">{item.text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-14 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <p className="font-display text-2xl font-medium text-white">{why.ctaTitle}</p>
          <p className="mt-2 leading-relaxed text-silver-300">{why.ctaText}</p>
        </div>
        <ButtonLink href={`#${sectionIds.contact}`} variant="primary-dark" withArrow className="shrink-0">
          {dict.cta.primary}
        </ButtonLink>
      </div>
    </Section>
  );
}
