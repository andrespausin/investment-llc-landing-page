"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

type ServiceItem = {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  note?: string;
};

type ServicesTabsProps = {
  /** Section heading, pinned together with the services. */
  header: ReactNode;
  items: ServiceItem[];
  label: string;
  deliverablesLabel: string;
};

/** Distance scrolled per service, as a fraction of the viewport height. */
const SCROLL_PER_SERVICE = 0.7;
/** Space kept under the sticky header (header 88px + breathing room). */
const STICKY_TOP = 112;

/**
 * Pinned services: the block stays in place while scrolling and the panels
 * cross-fade one after another, so every service gets seen. The tabs follow
 * the scroll and also work as controls (click or arrow keys scroll to that
 * service). All panels are in the HTML at all times.
 */
export function ServicesTabs({
  header,
  items,
  label,
  deliverablesLabel,
}: ServicesTabsProps) {
  const [active, setActive] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = items.length;

  // Scroll position -> active service.
  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      const wrapper = wrapperRef.current;
      const sticky = stickyRef.current;
      if (!wrapper || !sticky) return;
      const travel = wrapper.offsetHeight - sticky.offsetHeight;
      if (travel <= 0) return;
      const scrolled = STICKY_TOP - wrapper.getBoundingClientRect().top;
      const progress = Math.min(Math.max(scrolled / travel, 0), 0.9999);
      setActive(Math.floor(progress * count));
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [count]);

  const goTo = useCallback(
    (index: number) => {
      const wrapper = wrapperRef.current;
      const sticky = stickyRef.current;
      if (!wrapper || !sticky) return;
      const travel = wrapper.offsetHeight - sticky.offsetHeight;
      const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
      const target = wrapperTop - STICKY_TOP + ((index + 0.5) / count) * travel;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      window.scrollTo({ top: target, behavior: reduced ? "auto" : "smooth" });
    },
    [count],
  );

  // Deep links such as #service-procurement.
  useEffect(() => {
    function fromHash() {
      const index = items.findIndex(
        (item) => `#service-${item.id}` === window.location.hash,
      );
      if (index >= 0) goTo(index);
    }
    const frame = requestAnimationFrame(fromHash);
    window.addEventListener("hashchange", fromHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", fromHash);
    };
  }, [items, goTo]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    let next = active;
    if (event.key === "ArrowDown" || event.key === "ArrowRight")
      next = Math.min(active + 1, count - 1);
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
      next = Math.max(active - 1, 0);
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else return;

    event.preventDefault();
    goTo(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div
      ref={wrapperRef}
      style={{
        height: `calc(100dvh + ${(count - 1) * SCROLL_PER_SERVICE * 100}dvh)`,
      }}
    >
      <div
        ref={stickyRef}
        className="sticky flex h-[calc(100dvh-7.5rem)] min-h-[30rem] flex-col gap-8 lg:gap-12"
        style={{ top: STICKY_TOP }}
      >
        {header}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
          <div
            role="tablist"
            aria-label={label}
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:block lg:gap-0 lg:overflow-visible lg:border-t lg:border-white/20 lg:px-0 lg:pb-0"
          >
            {items.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`service-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`service-${item.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => goTo(index)}
                  className={`min-h-12 shrink-0 cursor-pointer snap-start rounded-[3px] border px-4 py-3 text-left text-base leading-snug transition-[color,background-color,padding] duration-500 motion-reduce:transition-none lg:w-full lg:rounded-none lg:border-0 lg:border-b lg:border-white/20 lg:py-4 lg:text-lg ${
                    selected
                      ? "border-sand-300 bg-white/[0.06] text-white lg:bg-transparent lg:pl-4 lg:shadow-[inset_2px_0_0_var(--color-sand-300)]"
                      : "border-white/20 text-silver-400 hover:text-white lg:hover:pl-2"
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>

          <div className="grid [&>*]:col-start-1 [&>*]:row-start-1">
            {items.map((item, index) => {
              const selected = index === active;
              const offset =
                index < active ? "-translate-y-3" : "translate-y-3";
              return (
                <section
                  key={item.id}
                  role="tabpanel"
                  id={`service-${item.id}`}
                  aria-labelledby={`service-tab-${item.id}`}
                  aria-hidden={!selected}
                  inert={!selected}
                  className={`transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
                    selected
                      ? "opacity-100"
                      : `pointer-events-none opacity-0 ${offset}`
                  }`}
                >
                  <h3 className="font-display text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] text-white sm:text-[2.25rem]">
                    {item.title}
                  </h3>
                  <p className="mt-5 max-w-2xl text-lg leading-relaxed text-silver-300">
                    {item.summary}
                  </p>
                  {item.note && (
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-silver-400">
                      {item.note}
                    </p>
                  )}

                  <h4 className="mt-8 text-sm font-medium text-silver-400">
                    {deliverablesLabel}
                  </h4>
                  <ul className="mt-3 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                    {item.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex gap-3 text-lg leading-snug text-silver-100"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.7em] h-px w-3 shrink-0 bg-sand-300"
                        />
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
