import { ServiceIllustration } from "@/components/graphics/service-illustration";
import { sectionIds } from "@/components/layout/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { Section, SectionHeading } from "@/components/ui/section";
import type { Dictionary } from "@/content/dictionaries/types";

export function Services({ dict }: { dict: Dictionary }) {
  const { services } = dict;

  return (
    <Section id={sectionIds.services} labelledBy="services-title" tone="dark" className="bg-blueprint-dark">
      <SectionHeading
        id="services-title"
        index="02"
        eyebrow={services.eyebrow}
        title={services.title}
        intro={services.intro}
        tone="dark"
      />

      <ol className="mt-14 border-t border-silver-300/20 lg:mt-16">
        {services.items.map((service, index) => {
          const imageOnRight = index % 2 === 1;

          return (
            <li
              key={service.id}
              id={`service-${service.id}`}
              className="grid items-center gap-8 border-b border-silver-300/20 py-10 lg:grid-cols-2 lg:gap-16 lg:py-14"
            >
              <ServiceIllustration
                id={service.id}
                className={`border border-silver-300/20 ${imageOnRight ? "lg:order-2" : ""}`}
              />

              <div>
                <div className="flex gap-5">
                  <span aria-hidden="true" className="pt-2 font-mono text-base text-accent-soft">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-2xl leading-snug font-medium text-white sm:text-[1.75rem]">{service.title}</h3>
                </div>

                <p className="mt-5 text-lg leading-relaxed text-silver-300">{service.summary}</p>
                {service.note && (
                  <p className="mt-4 border-l-2 border-accent-soft/60 pl-3 text-base leading-relaxed text-silver-300">
                    {service.note}
                  </p>
                )}

                <h4 className="mt-8 font-mono text-sm font-medium tracking-[0.12em] text-silver-400 uppercase sm:text-base">
                  {services.deliverablesLabel}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex gap-3 text-base leading-snug text-silver-100 sm:text-lg">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent-soft" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl text-lg leading-relaxed text-silver-300">{services.closing}</p>
        <ButtonLink href={`#${sectionIds.contact}`} withArrow className="shrink-0">
          {dict.cta.primary}
        </ButtonLink>
      </div>
    </Section>
  );
}
