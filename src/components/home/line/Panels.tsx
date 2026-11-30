"use client";

import { memo, useRef, type CSSProperties, type ReactNode, type Ref, type RefObject } from "react";
import Link from "next/link";
import { motion, useMotionValue, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, Download, MoveRight } from "lucide-react";

import { CATALOGUE_PAGE, CATALOGUE_SECTION_ID } from "@/lib/catalogue";
import { HIGHLIGHTS } from "@/components/about/capabilities/capabilities";
import { contacts, footerLinks, socialLinks } from "@/components/ui/Footer";
import { EndDrawing, StartDrawing } from "../process/drawings";
import { PanelFloor } from "./Scenery";
import { CHAPTERS, CONNECT, HERO, SUMMARY, pad2 } from "./content";

/*
 * The panels around the machines: the opening, the end-of-line summary and
 * contact. Each lays its content out as a row of columns no wider than the
 * screen, so phones scroll through them sideways just like the machines
 * instead of squeezing them into one view.
 */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Phones only: fades a panel's text in as the panel slides on screen, so it
 * doesn't peek in at the edge, cut off and under the last step's caption.
 */
function useArrival(
  ref: RefObject<HTMLElement | null>,
  pos: MotionValue<number>,
  viewport: MotionValue<number>,
) {
  return useTransform([pos, viewport], ([p, vw]: number[]) => {
    const el = ref.current;
    if (!el || !vw || vw >= 1024) return 1;
    // Where the panel's left edge is on screen: hidden while it is in the
    // right fifth, fully shown once it reaches the middle.
    const x = el.offsetLeft - p;
    return clamp01((vw * 0.8 - x) / (vw * 0.3));
  });
}

/** Every panel's outer element; `data-panel` is what the line measures. */
function Panel({
  id,
  label,
  className,
  style,
  ref,
  children,
}: {
  id: string;
  label: string;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLElement>;
  children: ReactNode;
}) {
  return (
    <section
      ref={ref}
      data-panel
      id={`line-${id}`}
      aria-label={label}
      className={`relative h-full flex-none ${className ?? ""}`}
      style={style}
    >
      {children}
    </section>
  );
}

/** Row of columns between the rail and the floor line. */
function Columns({
  children,
  bottom = "1.25rem",
  opacity,
}: {
  children: ReactNode;
  bottom?: string;
  opacity?: MotionValue<number>;
}) {
  // Faded-out links shouldn't catch taps meant for the caption above them.
  const fallback = useMotionValue(1);
  const pointerEvents = useTransform(opacity ?? fallback, (o) => (o < 0.5 ? "none" : "auto"));
  return (
    <motion.div
      className="relative z-10 flex h-full gap-[clamp(1.5rem,3.2vw,4rem)] px-[var(--gutter)] pt-[var(--top)]"
      style={{
        opacity,
        pointerEvents,
        paddingBottom: `calc(var(--band) + var(--stage-h) * 0.07 + ${bottom})`,
      }}
    >
      {children}
    </motion.div>
  );
}

function Intro({
  eyebrow,
  title,
  width = 440,
  stop,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  width?: number;
  /** Name of this column as a stop for the next/previous buttons. */
  stop: string;
  children?: ReactNode;
}) {
  return (
    <div data-stop={stop} className="nl-col" style={{ "--col": `${width}px` } as CSSProperties}>
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9C6200] lg:text-sm">{eyebrow}</p>
      <h2 className="mt-3 text-balance text-[clamp(1.9rem,min(4vw,7svh),3.6rem)] font-extrabold leading-[1.04] tracking-tight text-[#212121]">
        {title}
      </h2>
      <div className="mt-5 h-1.5 w-20 rounded-full bg-[#FFB600]" />
      {children && (
        <div className="mt-5 text-[15px] leading-relaxed text-[#4a5565] lg:text-[17px] lg:leading-[1.7]">
          {children}
        </div>
      )}
    </div>
  );
}

const darkButton =
  "inline-flex items-center gap-2 rounded-full bg-[#212121] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[#9C6200]";
const lightButton =
  "inline-flex items-center gap-2 rounded-full border border-[#212121]/20 bg-white/60 px-6 py-3 text-[15px] font-semibold text-[#212121] transition hover:border-[#FFB600]";
/* ---------------- opening ---------------- */

interface HeroPanelProps {
  pos: MotionValue<number>;
  viewport: MotionValue<number>;
  /** 0 for visitors who ask for reduced motion: the text then just fades. */
  depth: number;
  onChapter: (index: number) => void;
}

export const HeroPanel = memo(function HeroPanel({ pos, viewport, depth, onChapter }: HeroPanelProps) {
  // The opening text drifts off a little faster than the line and fades.
  const x = useTransform(pos, (p) => -p * 0.3 * depth);
  const opacity = useTransform([pos, viewport], ([p, vw]: number[]) =>
    vw ? 1 - clamp01(p / (vw * 0.55)) : 1,
  );

  return (
    <Panel
      id="start"
      label="Natraj Aluform"
      style={{ width: "max(100vw, calc(var(--u) * 640 + var(--gutter)))" }}
    >
      <PanelFloor right="calc(var(--u) * 640)" />
      <div
        className="absolute bottom-[var(--band)] right-0"
        style={{ width: "calc(var(--u) * 640)", height: "var(--stage-h)" }}
      >
        <StartDrawing />
      </div>

      <motion.div
        style={{
          x,
          opacity,
          paddingBottom: "calc(var(--band) + var(--stage-h) * 0.07 + 1.5rem)",
          justifyContent: "safe center",
        }}
        className="relative z-10 flex h-full max-w-[min(1040px,100vw)] flex-col px-[var(--gutter)] pt-24"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9C6200] sm:text-sm">
          {HERO.eyebrow}
        </p>
        <h1 className="mt-4 text-balance text-[clamp(2.3rem,min(5.8vw,9.5svh),5.9rem)] font-extrabold leading-[0.98] tracking-tight text-[#212121]">
          Engineering <span className="italic text-[#9C6200]">premium aluminium</span> for modern
          industries
        </h1>
        <div className="mt-6 h-1.5 w-24 rounded-full bg-[#FFB600]" />
        <p className="mt-6 max-w-[600px] text-pretty text-[15px] leading-relaxed text-[#4a5565] sm:text-lg sm:leading-[1.7]">
          {HERO.lede}
        </p>
        <p className="mt-2 max-w-[600px] text-[17px] font-bold leading-snug text-[#212121] sm:text-xl">
          {HERO.highlight}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/product/extrudedproducts" className={darkButton}>
            Explore products <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link href="/connect/contactus" className={lightButton}>
            Talk to us
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 [@media(max-height:740px)]:hidden">
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#212121]/60">
            <span className="flex h-9 w-14 items-center justify-center rounded-full border border-[#212121]/20">
              <MoveRight className="nl-nudge-x size-4" aria-hidden />
            </span>
            Scroll to walk the line
          </p>
          <ol className="hidden items-center gap-1 lg:flex" aria-label="Chapters">
            {CHAPTERS.map((chapter, i) => (
              <li key={chapter.id}>
                <button
                  type="button"
                  onClick={() => onChapter(i)}
                  className="cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#212121]/50 transition hover:bg-[#FFB600]/20 hover:text-[#212121]"
                >
                  <span className="tabular-nums text-[#9C6200]">{pad2(i + 1)}</span> {chapter.label}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </motion.div>
    </Panel>
  );
});

/* ---------------- end of the line ---------------- */

interface SummaryPanelProps {
  pos: MotionValue<number>;
  viewport: MotionValue<number>;
}

export const SummaryPanel = memo(function SummaryPanel({ pos, viewport }: SummaryPanelProps) {
  const ref = useRef<HTMLElement>(null);
  const opacity = useArrival(ref, pos, viewport);

  return (
    <Panel
      ref={ref}
      id="summary"
      label={SUMMARY.title}
      className="w-max"
      style={{ minWidth: "calc(var(--u) * 640)" }}
    >
      <div
        className="absolute bottom-[var(--band)] left-0"
        style={{ width: "calc(var(--u) * 640)", height: "var(--stage-h)" }}
      >
        <EndDrawing />
      </div>
      <PanelFloor left="calc(var(--u) * 640)" />

      {/* Kept above the finish flag, where the dispatch truck stops. */}
      <Columns bottom="calc(var(--stage-h) * 0.43)" opacity={opacity}>
        <Intro eyebrow={SUMMARY.eyebrow} title={SUMMARY.title} width={460} stop={SUMMARY.title}>
          <p>{SUMMARY.body}</p>
          <Link href="/about/capabilities" className={`${darkButton} mt-6`}>
            Our capabilities <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Intro>
        <dl
          data-stop="Plant in numbers"
          className="nl-col grid grid-cols-2 content-start gap-px self-start overflow-hidden rounded-[22px] border border-[#212121]/10 bg-[#212121]/10"
          style={{ "--col": "460px" } as CSSProperties}
        >
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col-reverse justify-end gap-1.5 bg-[#F8F7F3]/90 p-4 lg:p-6"
            >
              <dt className="text-xs leading-snug text-[#6b6b6b] lg:text-sm">{item.label}</dt>
              <dd className="whitespace-nowrap text-xl font-extrabold tracking-tight tabular-nums text-[#212121] lg:text-[2rem]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </Columns>
    </Panel>
  );
});

/* ---------------- contact, closing the page ---------------- */

export const ConnectPanel = memo(function ConnectPanel() {
  return (
    // Last panel: exactly one screen wide on desktop so the page ends on all
    // of it; phones scroll through its columns like the rest.
    <Panel id="contact" label="Contact us" className="w-max min-w-[100vw] lg:w-screen">
      <PanelFloor />
      {/* Oversized faint wordmark standing on the floor line. */}
      <p
        aria-hidden
        className="pointer-events-none absolute left-[var(--gutter)] select-none whitespace-nowrap text-[clamp(4rem,12vw,11rem)] font-extrabold leading-[0.8] tracking-tighter text-[#212121]/[0.05]"
        style={{ bottom: "calc(var(--band) + var(--u) * 29)" }}
      >
        NATRAJ ALUFORM
      </p>

      <Columns bottom="2.5rem">
        <div
          data-stop="Contact us"
          className="nl-col lg:min-w-0 lg:max-w-[540px] lg:flex-1"
          style={{ "--col": "520px" } as CSSProperties}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9C6200] lg:text-sm">
            {CONNECT.eyebrow}
          </p>
          <h2 className="mt-3 text-balance text-[clamp(1.9rem,min(4vw,7svh),3.6rem)] font-extrabold leading-[1.04] tracking-tight text-[#212121]">
            {CONNECT.title}
          </h2>
          <div className="mt-5 h-1.5 w-20 rounded-full bg-[#FFB600]" />
          <p className="mt-5 text-[15px] leading-relaxed text-[#4a5565] lg:text-[17px] lg:leading-[1.7]">
            {CONNECT.body}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/connect/contactus" className={darkButton}>
              Contact us <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href={`${CATALOGUE_PAGE}#${CATALOGUE_SECTION_ID}`} className={lightButton}>
              <Download className="size-4" aria-hidden /> Catalogue
            </Link>
          </div>
        </div>

        <div data-stop="Address & phone" className="nl-col" style={{ "--col": "310px" } as CSSProperties}>
          <ul className="space-y-5">
            {contacts.map((item) => {
              const body = (
                <>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#FFB600]/60 bg-white/60 text-[#9C6200]">
                    {item.icon}
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.3em] text-[#6b6b6b]">
                      {item.label}
                    </span>
                    <span className="mt-1 block font-semibold leading-snug text-[#212121]">{item.text}</span>
                  </span>
                </>
              );
              return (
                <li key={item.label}>
                  {item.href ? (
                    <a href={item.href} className="flex items-start gap-4 transition hover:text-[#9C6200]">
                      {body}
                    </a>
                  ) : (
                    <div className="flex items-start gap-4">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-7 flex gap-3">
            {socialLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="flex size-10 items-center justify-center rounded-full border border-[#212121]/15 bg-white/50 text-[#212121] transition hover:border-[#FFB600] hover:bg-[#FFB600]"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        <nav
          aria-label="Site"
          data-stop="Site links"
          className="nl-col flex flex-col"
          style={{ "--col": "420px" } as CSSProperties}
        >
          <div className="grid grid-cols-2 gap-x-8 gap-y-6">
            {footerLinks.map((section) => (
              <div key={section.title}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#9C6200]">
                  {section.title}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm lg:text-[15px]">
                  {section.children.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-[#212121]/70 transition hover:text-[#212121]">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#6b6b6b] lg:text-sm">
            © {new Date().getFullYear()} Natraj Aluform Private Limited. All rights reserved.
          </p>
        </nav>
      </Columns>
    </Panel>
  );
});
