import Image from "next/image";

import { sectionIds } from "@/components/layout/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import type { Dictionary } from "@/content/dictionaries/types";
import heroImage from "@/public/brand/hero-wide.webp";

export function Hero({ dict }: { dict: Dictionary }) {
  const { hero, cta } = dict;

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-[#eaf1f8]">
      {/* The photo is composed with open sky on the left, so the copy sits on it with no overlay. */}
      <div className="relative order-2 h-64 sm:h-80 lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          quality={90}
          sizes="(min-width: 1536px) 1920px, 100vw"
          className="object-cover object-[88%_bottom] lg:object-[35%_bottom]"
        />
      </div>

      <Container className="relative pt-12 pb-10 sm:pt-16 lg:pt-28 lg:pb-40">
        <div className="max-w-2xl lg:max-w-[48rem]">
          <p className="text-sm font-medium tracking-[0.08em] text-slate uppercase">{hero.eyebrow}</p>
          <h1
            id="hero-title"
            className="mt-5 font-display text-[2.75rem] leading-[1.04] font-semibold tracking-[-0.03em] text-navy-900 sm:text-[3.75rem] lg:text-[4.25rem]"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="hero-line block">{hero.titleLines[0]}</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="hero-line block text-navy-700">{hero.titleLines[1]}</span>
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate sm:text-xl">{hero.lead}</p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <ButtonLink href={`#${sectionIds.contact}`} withArrow>
              {cta.primary}
            </ButtonLink>
            <a
              href={`#${sectionIds.services}`}
              className="inline-flex min-h-11 items-center text-[15px] font-medium text-navy-900 underline decoration-navy-900/40 decoration-2 underline-offset-[6px] transition-colors hover:decoration-navy-900"
            >
              {cta.secondary}
            </a>
          </div>
        </div>
      </Container>

      <div className="relative bg-white lg:bg-white/90 lg:backdrop-blur-[2px]">
        <Container className="pt-6 pb-8">
          <div aria-hidden="true" className="dimension-draw dimension-line w-full text-navy-900/30" />
          <p className="mt-5 text-sm font-medium text-muted">{hero.focusLabel}</p>
          <ul className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 min-[480px]:grid-cols-2 lg:flex lg:justify-between">
            {hero.focusAreas.map((area) => (
              <li key={area} className="font-display text-xl font-medium text-navy-900 lg:whitespace-nowrap">
                {area}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
