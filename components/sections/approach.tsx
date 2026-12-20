import { sectionIds } from "@/components/layout/navigation";
import { Section, SectionHeading } from "@/components/ui/section";
import type { Dictionary } from "@/content/dictionaries/types";

export function Approach({ dict }: { dict: Dictionary }) {
  const { approach } = dict;

  return (
    <Section id={sectionIds.approach} labelledBy="approach-title">
      <SectionHeading id="approach-title" title={approach.title} intro={approach.intro} />

      {/* Dimension line that fills as the five stages come into view. */}
      <div className="relative mt-14 lg:mt-20" aria-hidden="true">
        <div className="dimension-line w-full text-navy-900/30" />
        <div className="thread-fill-x absolute inset-x-0 bottom-0 h-[3px] bg-sand-300" />
      </div>

      <ol className="mt-8 grid gap-10 lg:grid-cols-5 lg:gap-8">
        {approach.steps.map((step, index) => (
          <li key={step.title} className="reveal">
            <p aria-hidden="true" className="font-display text-6xl leading-none font-semibold tracking-[-0.04em] text-navy-900/20">
              {index + 1}
            </p>
            <h3 className="mt-4 font-display text-xl font-semibold text-navy-900">
              <span className="sr-only">{`${index + 1}. `}</span>
              {step.title}
            </h3>
            <p className="mt-3 leading-relaxed text-slate">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
