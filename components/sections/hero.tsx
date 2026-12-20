import Image from "next/image";

import { sectionIds } from "@/components/layout/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import type { Dictionary } from "@/content/dictionaries/types";
import heroImage from "@/public/brand/hero-corporate.jpg";

export function Hero({ dict }: { dict: Dictionary }) {
  const { hero, cta } = dict;

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden border-b border-silver-200 bg-silver-50">
      {/* Corporate backdrop: fades to white on the left so the copy stays legible. */}
      <Image
        src={heroImage}
        alt=""
        fill
        priority
        sizes="100vw"
        placeholder="blur"
        className="-z-20 object-cover object-[78%_bottom]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-white via-white/85 to-white/0 max-lg:from-white/90 max-lg:via-white/75 max-lg:to-white/40"
      />

      <Container className="pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-32 lg:pb-44">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 font-mono text-sm font-medium tracking-[0.14em] text-accent uppercase sm:text-base">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            {hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[2.75rem] leading-[1.05] font-medium tracking-[-0.025em] text-navy-900 sm:text-[3.5rem] lg:text-[4rem]"
          >
            <span className="block">{hero.titleLines[0]}</span>
            <span className="block text-navy-700">{hero.titleLines[1]}</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate sm:text-xl">{hero.lead}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={`#${sectionIds.contact}`} withArrow>
              {cta.primary}
            </ButtonLink>
            <ButtonLink href={`#${sectionIds.services}`} variant="secondary">
              {cta.secondary}
            </ButtonLink>
          </div>
        </div>

      </Container>

      <div className="border-t border-silver-200 bg-white">
        <Container className="py-8 lg:flex lg:items-center lg:gap-12">
          <p className="shrink-0 font-mono text-sm font-medium tracking-[0.14em] text-muted uppercase sm:text-base">
            {hero.focusLabel}
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 min-[480px]:grid-cols-2 lg:mt-0 lg:flex lg:flex-1 lg:justify-between lg:gap-6">
            {hero.focusAreas.map((area) => (
              <li key={area} className="flex items-center gap-3 text-lg font-medium text-navy-900 xl:text-xl">
                <span aria-hidden="true" className="size-2 shrink-0 rotate-45 bg-accent" />
                {area}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
