"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";

import { SectionHeading } from "@/src/components/ui/section-heading";
import { solutions, type Solution } from "@/src/lib/data/solutions";
import { cn } from "@/src/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

// Content waits for the panel to start widening, then rises in: description first, then each product.
const contentVariants: Variants = {
  hidden: { transition: { duration: 0 } },
  shown: { transition: { delayChildren: 0.22, staggerChildren: 0.06 } },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
    filter: "blur(4px)",
    transition: { duration: 0 },
  },
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: EASE },
  },
};

function PanelVisual({
  solution,
  active,
}: {
  solution: Solution;
  active: boolean;
}) {
  return (
    <Image
      src={solution.cover}
      alt=""
      fill
      sizes="(min-width: 1024px) 60vw, 100vw"
      className={cn(
        "object-cover transition-[filter,opacity] duration-500 motion-reduce:transition-none",
        active ? "opacity-100" : "opacity-50 grayscale",
      )}
    />
  );
}

export default function ProductsBySolutionSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const hoverTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  // Mouse hover opens a panel; a short delay stops panels flicking open while the pointer sweeps across.
  // Touch and keyboard keep using the button.
  const openOnHover = (index: number) => (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setActiveIndex(index), 120);
  };
  const cancelHover = () => clearTimeout(hoverTimer.current);

  React.useEffect(() => () => clearTimeout(hoverTimer.current), []);

  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className="px-6 py-20 md:px-8 lg:px-12 lg:py-30 xl:px-24"
    >
      <div className="mx-auto mb-12 grid max-w-7xl gap-6 lg:mb-16 lg:grid-cols-2 lg:items-end">
        <SectionHeading
          id="explore-heading"
          className="text-4xl leading-[1.1] md:text-5xl"
        >
          Explore products by solution
        </SectionHeading>
        <p className="max-w-xl text-base leading-7 text-muted-foreground lg:justify-self-end">
          Choose a solution to see the systems we supply for it. Each one can be
          configured for government or enterprise sites.
        </p>
      </div>

      <ul className="mx-auto flex max-w-7xl flex-col gap-2 lg:h-140 lg:flex-row">
        {solutions.map((solution, index) => {
          const active = index === activeIndex;
          const panelId = `explore-panel-${solution.id}`;
          const count = solution.products.length;

          return (
            <li
              key={solution.id}
              onPointerEnter={openOnHover(index)}
              onPointerLeave={cancelHover}
              className={cn(
                "relative isolate overflow-hidden rounded-lg border bg-zinc-950 text-white transition-[flex-grow,height] duration-500 ease-out motion-reduce:transition-none lg:h-auto lg:min-w-0 lg:basis-0",
                active ? "h-152 lg:h-auto lg:grow-[5]" : "h-16 lg:grow",
              )}
            >
              <PanelVisual solution={solution} active={active} />
              <div
                aria-hidden
                className={cn(
                  "absolute inset-0 transition-opacity duration-500",
                  active
                    ? "bg-linear-to-t from-black via-black/80 to-black/50 "
                    : "bg-black/60",
                )}
              />

              <h3 className={cn(active ? "relative" : "absolute inset-0")}>
                <button
                  type="button"
                  aria-expanded={active}
                  aria-controls={panelId}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "flex size-full cursor-pointer text-left focus-visible:ring-2 focus-visible:ring-brand-on-media focus-visible:outline-none focus-visible:ring-inset",
                    active
                      ? "items-center justify-between gap-4 px-6 pt-6 lg:px-8 lg:pt-8"
                      : "items-center justify-between px-6 lg:flex-col-reverse lg:items-center lg:justify-start lg:gap-4 lg:px-0 lg:py-8",
                  )}
                >
                  <span
                    className={cn(
                      "text-lg font-semibold whitespace-nowrap",
                      !active && "lg:rotate-180 lg:[writing-mode:vertical-rl]",
                    )}
                  >
                    {solution.name} solutions
                  </span>
                  <span className="text-sm text-white/90 text-shadow-2xs">
                    {count} {count === 1 ? "product" : "products"}
                  </span>
                </button>
              </h3>

              <motion.div
                id={panelId}
                hidden={!active}
                variants={contentVariants}
                initial={false}
                animate={active ? "shown" : "hidden"}
                className="absolute bottom-0 left-0 flex w-full flex-col gap-6 p-6 lg:w-lg lg:p-8 xl:w-xl"
              >
                <motion.p
                  variants={itemVariants}
                  className="max-w-lg text-2xl font-semibold leading-7 text-white/85"
                >
                  {solution.description}
                </motion.p>
                <ul className="flex flex-col">
                  {solution.products.map((product) => (
                    <motion.li
                      key={product.href}
                      variants={itemVariants}
                      className="border-t border-white/15 last:border-b"
                    >
                      <Link
                        href={product.href}
                        className="flex py-3 text-white transition-colors hover:text-brand-on-media focus-visible:text-brand-on-media focus-visible:outline-brand-on-media focus-visible:-outline-offset-2"
                      >
                        {product.title}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
