import { sectionIds } from "@/components/layout/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { Section, SectionHeading } from "@/components/ui/section";
import type { Dictionary } from "@/content/dictionaries/types";

import { ServicesTabs } from "./services-tabs";

export function Services({ dict }: { dict: Dictionary }) {
  const { services } = dict;

  return (
    <Section id={sectionIds.services} labelledBy="services-title" tone="dark">
      <ServicesTabs
        header={
          <SectionHeading
            id="services-title"
            title={services.title}
            intro={services.intro}
            tone="dark"
            className="max-lg:[&>p]:hidden"
          />
        }
        items={services.items}
        label={services.title}
        deliverablesLabel={services.deliverablesLabel}
      />

      <div className="mt-10 flex flex-col gap-6 border-t border-white/20 pt-10 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl font-display text-2xl leading-snug font-medium text-white">{services.closing}</p>
        <ButtonLink href={`#${sectionIds.contact}`} variant="primary-dark" withArrow className="shrink-0">
          {dict.cta.primary}
        </ButtonLink>
      </div>
    </Section>
  );
}
