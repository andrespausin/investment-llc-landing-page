import Image from "next/image";

import { sectionIds } from "@/components/layout/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import type { Dictionary } from "@/content/dictionaries/types";
import heroImage from "@/public/brand/hero-corporate.jpg";

export function Hero({ dict }: { dict: Dictionary }) {
  const { hero, cta } = dict;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex flex-col overflow-hidden border-b border-silver-200 bg-silver-50 lg:block"
    >
      {/* Corporate backdrop. On small screens it sits below the copy so it stays visible;
          from lg up it fills the section and fades to white behind the text. */}
      <div className="relative order-2 h-60 sm:h-80 lg:absolute lg:inset-0 lg:-z-20 lg:h-auto">
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-[72%_bottom]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-silver-50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-white lg:via-white/85 lg:to-white/0"
        />
      </div>

      <Container className="relative order-1 pt-12 pb-8 sm:pt-20 lg:pt-32 lg:pb-44">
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

      <div className="relative order-3 border-t border-silver-200 bg-white">
        <Container className="py-8">
          <p className="shrink-0 font-mono text-sm font-medium tracking-[0.14em] text-muted uppercase sm:text-base">
            {hero.focusLabel}
          </p>
          <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 min-[480px]:grid-cols-2 lg:flex lg:justify-between lg:gap-8">
            {hero.focusAreas.map((area) => (
              <li key={area} className="flex items-center gap-3 text-lg font-medium text-navy-900 lg:whitespace-nowrap">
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
