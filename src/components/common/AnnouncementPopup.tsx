"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import { PAPER_COLOR, PaperTexture } from "@/components/common/PaperBackground";

/*
 * Announcement shown once per browser session, a moment after the first page
 * a visitor lands on has loaded. To run a new announcement, change the copy
 * below and bump STORAGE_KEY so visitors who closed the old one see it too.
 */
const STORAGE_KEY = "na-announcement:mivan-channel-profiles:v2";
const SHOW_AFTER_MS = 1200;

const COPY = {
  tag: "We're making",
  titleAccent: "Mivan",
  title: "Channel Profiles",
  lineLead: "with",
  lineAccent: "India's largest",
  lineTail: "extrusion line",
  subtitle: "Aluminium Formwork Technology",
  highlight: "Precision extruded in aluminium",
  closing: "for Faster, Stronger Construction",
};

const C = {
  ink: "#2B2B2B",
  body: "#FFFDF8",
  panel: "#EFEAE0",
  steel: "#D7DBE0",
  steelHi: "#F2F4F6",
  glass: "#E6EBED",
  muted: "#8A8478",
  deep: "#9C6200",
};

function readSeen() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // Storage can be blocked (private mode); the popup simply shows again.
  }
}

/** Zigzag bracing between two parallel rails, for the crane lattice. */
function lattice(vertical: boolean, a1: number, a2: number, from: number, to: number, step: number) {
  let d = "";
  let side = false;
  for (let p = from; p < to; p += step) {
    const q = Math.min(p + step, to);
    const [s, e] = side ? [a2, a1] : [a1, a2];
    d += vertical ? `M${s} ${p}L${e} ${q}` : `M${p} ${s}L${q} ${e}`;
    side = !side;
  }
  return d;
}

function range(from: number, to: number, step: number) {
  const out: number[] = [];
  for (let v = from; v <= to; v += step) out.push(v);
  return out;
}

/** Line drawing: a tower crane setting Mivan formwork panels on a new storey. */
function MivanDrawing() {
  const FLOOR = 190;
  const windows = [84, 128, 172, 216];

  return (
    <svg
      viewBox="0 0 420 210"
      role="img"
      aria-label="Tower crane lowering an aluminium formwork panel onto a building under construction, with a close-up of the channel profile that frames each panel"
      className="block h-auto w-full"
      fill="none"
      stroke={C.ink}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* ground */}
      <path d={`M0 ${FLOOR}H420`} />
      <path
        d={range(8, 414, 14)
          .map((x) => `M${x} ${FLOOR + 3}l-8 10`)
          .join("")}
        strokeWidth={1}
        opacity={0.25}
      />

      {/* tower crane */}
      <rect x={20} y={184} width={32} height={6} fill={C.panel} />
      <path d="M30 28V184M42 28V184" />
      <path d={lattice(true, 30, 42, 28, 184, 12)} strokeWidth={1} opacity={0.7} />
      <path d="M8 20H310M8 28H310" />
      <path d={lattice(false, 20, 28, 42, 310, 12)} strokeWidth={1} opacity={0.7} />
      <path d={lattice(false, 20, 28, 8, 30, 11)} strokeWidth={1} opacity={0.7} />
      <path d="M30 20L36 4L42 20M36 4L300 20M36 4L10 20" strokeWidth={1} />
      <rect x={8} y={28} width={16} height={12} fill={C.panel} />
      <rect x={42} y={28} width={12} height={10} rx={1.5} fill={C.glass} />

      {/* trolley, hook and the panel on its way in */}
      <rect x={286} y={28} width={12} height={4} fill={C.panel} />
      <motion.g
        style={{ originX: "292px", originY: "32px" }}
        animate={{ rotate: [-2.5, 2.5, -2.5] }}
        transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
      >
        <path d="M292 32V40M292 40L282 46M292 40L302 46" strokeWidth={1} />
        <rect x={282} y={46} width={20} height={40} fill={C.steel} />
        <path d="M282 66H302" strokeWidth={1} />
        {[52, 80].map((y) => (
          <g key={y} fill={C.ink} stroke="none">
            <circle cx={284.5} cy={y} r={1.2} />
            <circle cx={299.5} cy={y} r={1.2} />
          </g>
        ))}
      </motion.g>

      {/* finished concrete storeys */}
      {[150, 104].map((y) => (
        <g key={y}>
          <rect x={70} y={y} width={200} height={40} fill={C.body} />
          {windows.map((x) => (
            <rect key={x} x={x} y={y + 10} width={26} height={20} fill={C.glass} />
          ))}
          <rect x={64} y={y - 6} width={212} height={6} fill={C.panel} />
        </g>
      ))}

      {/* storey in progress: aluminium wall panels, deck and starter bars */}
      {range(70, 230, 20).map((x) => (
        <rect key={x} x={x} y={58} width={20} height={40} fill={C.steel} />
      ))}
      <path d="M70 78H250" strokeWidth={1} />
      <g fill={C.ink} stroke="none">
        {range(90, 250, 20).map((x) => (
          <g key={x}>
            <circle cx={x} cy={64} r={1.5} />
            <circle cx={x} cy={92} r={1.5} />
          </g>
        ))}
      </g>
      <rect x={64} y={52} width={190} height={6} fill={C.steelHi} />
      <path d={range(84, 244, 20).map((x) => `M${x} 52V58`).join("")} strokeWidth={1} opacity={0.5} />
      <path d={range(74, 244, 17).map((x) => `M${x} 43V52`).join("")} strokeWidth={1} opacity={0.5} />

      {/* close-up of the channel profile that frames each panel */}
      <path d="M302 62L326 70" stroke={C.muted} strokeWidth={1.25} strokeDasharray="4 3" />
      <circle cx={366} cy={74} r={40} fill={C.body} />
      {/* plain channel seen end-on, open at the top like a U: two legs on a flat web */}
      <path d="M336 63V85H396V63H392V81H340V63Z" fill={C.steel} />
      <text
        x={366}
        y={128}
        textAnchor="middle"
        fill={C.deep}
        stroke="none"
        fontSize={9}
        fontWeight={600}
        letterSpacing={1.2}
      >
        CHANNEL PROFILE
      </text>

      {/* bundle of profiles ready for dispatch */}
      <rect x={296} y={170} width={96} height={20} fill={C.panel} />
      {[174, 182].map((y) =>
        range(300, 380, 12).map((x) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={10} height={6} fill={C.steel} strokeWidth={1} />
        )),
      )}
      <path d="M322 170V190M366 170V190" strokeWidth={1.25} stroke={C.deep} />
    </svg>
  );
}

export default function AnnouncementPopup() {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (readSeen()) return;
    const timer = window.setTimeout(() => {
      markSeen();
      returnFocusRef.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    }, SHOW_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, []);

  // Hold the page still while the popup is up, and focus its close button.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      root.style.overflow = previous;
      returnFocusRef.current?.focus?.({ preventScroll: true });
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="announcement"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2B2B2B]/45 p-4 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative isolate w-full max-w-[440px] overflow-hidden rounded-2xl border border-black/5 px-6 pb-5 pt-8 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.35)] sm:px-8 sm:pt-10"
            style={{ backgroundColor: PAPER_COLOR }}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              // Keep keys (arrows, space) from also driving the page behind.
              e.stopPropagation();
              if (e.key === "Escape") close();
              if (e.key === "Tab") {
                e.preventDefault();
                closeRef.current?.focus();
              }
            }}
          >
            <PaperTexture glows={false} />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 -z-10 h-56 w-56 rounded-full bg-[#FFB600]/20 blur-[70px]"
            />

            <h2 id={titleId} className="text-[#2B2B2B]">
              <span className="inline-block bg-[#2B2B2B] px-2 py-0.5 text-base font-medium leading-tight text-white sm:text-lg">
                {COPY.tag}
              </span>
              <span className="mt-1 block text-[28px] font-extrabold leading-[1.1] tracking-tight sm:text-[34px]">
                <span className="text-[#9C6200]">{COPY.titleAccent}</span> {COPY.title}
              </span>
              <span className="mt-1 block text-lg font-bold leading-snug sm:text-[22px]">
                {COPY.lineLead}{" "}
                <span className="bg-gradient-to-r from-[#FFB600]/55 to-[#FFB600]/25 px-1">
                  {COPY.lineAccent}
                </span>{" "}
                {COPY.lineTail}
              </span>
              <span className="mt-1 block text-right text-xs font-medium text-[#6B665C] sm:text-[13px]">
                {COPY.subtitle}
              </span>
            </h2>

            <div className="-mx-2 mt-3 sm:-mx-3">
              <MivanDrawing />
            </div>

            <p className="mt-3 text-[#2B2B2B]">
              <span className="inline-block bg-gradient-to-r from-[#FFB600]/55 via-[#FFB600]/35 to-transparent px-1.5 text-xs font-semibold sm:text-[13px]">
                {COPY.highlight}
              </span>
              <span className="mt-0.5 block text-lg font-bold leading-snug sm:text-xl">
                {COPY.closing}
              </span>
            </p>

            <div className="mt-2 flex justify-end">
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close announcement"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#2B2B2B]/30 text-[#2B2B2B]/70 transition-colors hover:border-[#2B2B2B] hover:text-[#2B2B2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C6200]"
              >
                <X size={16} strokeWidth={2} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
