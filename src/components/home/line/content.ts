import type { ComponentType } from "react";

import {
  type DrawingProps,
  AgeingDrawing,
  BilletOvenDrawing,
  CastingDrawing,
  DispatchDrawing,
  FinishSawDrawing,
  FurnaceDrawing,
  LogsDrawing,
  PackingDrawing,
  PressDrawing,
  PullerDrawing,
  QuenchDrawing,
  ScrapDrawing,
} from "../process/drawings";

/*
 * Copy for the full-screen "line" home page. The machine drawings are shared
 * with the classic page's process journey; the words live here so the two
 * versions can be edited independently.
 */

export const CHAPTERS = [
  { id: "melt", label: "Melt", summary: "Scrap comes in at the gate and is melted down." },
  { id: "cast", label: "Cast", summary: "Liquid metal is cast into solid 17-inch logs." },
  { id: "extrude", label: "Extrude", summary: "Logs become billets and go through the 7500 MT press." },
  { id: "finish", label: "Finish", summary: "Profiles are cut to length, aged and packed." },
  { id: "deliver", label: "Deliver", summary: "Bundles are loaded on a truck and leave the plant." },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]["id"];

export interface Spec {
  label: string;
  value: string;
}

export interface Station {
  id: string;
  chapter: ChapterId;
  title: string;
  specs: Spec[];
  /**
   * false leaves this step without a caption box; its machine still runs in
   * the line like the others. The title then only names the step for the
   * next button and screen readers.
   */
  card?: boolean;
  Drawing: ComponentType<DrawingProps>;
  /** viewBox width of the drawing; every drawing is 400 units high. */
  width: number;
  /**
   * Timing on phones and tablets, which show only part of a machine at once
   * (about 400 of its units on a phone). The desktop timing runs each
   * animation while that part of the screen is still behind the moving parts,
   * so phones follow these instead.
   *
   * `track` pairs [x, t] read: with the middle of the screen x drawing units
   * from the sheet's left edge, the machine is at progress t. Straight lines
   * join the pairs, t holds before the first and after the last, and the
   * pairs keep the moving part near the middle of the screen while it moves.
   * `stop` is where the next/previous buttons put the middle of the screen:
   * on the machine once it has done its work.
   */
  phone: { track: [number, number][]; stop: number };
}

// One entry per machine, in plant order. Figures are the plant's own:
// 45,000 MT melting, 17-inch logs, 480°C billet heating, the 7500 MT press,
// 190°C for 8 hours.
export const STATIONS: Station[] = [
  {
    id: "scrap",
    chapter: "melt",
    title: "Scrap arrives",
    specs: [{ label: "Raw material", value: "Aluminium scrap" }],
    Drawing: ScrapDrawing,
    width: 720,
    // truck drives in from the left, then the gate lifts as it arrives
    phone: { track: [[220, 0], [540, 0.62], [600, 1]], stop: 520 },
  },
  {
    id: "furnace",
    chapter: "melt",
    title: "Melting furnace",
    specs: [{ label: "Melting capacity", value: "45,000 MT per year" }],
    Drawing: FurnaceDrawing,
    width: 760,
    // charge goes in the door and the bath heats, then metal runs down the
    // launder
    phone: { track: [[170, 0], [230, 0.38], [290, 0.56], [330, 0.62], [600, 0.95], [640, 1]], stop: 560 },
  },
  {
    id: "casting",
    chapter: "cast",
    title: "Casting table",
    specs: [
      { label: "Moulds", value: "Water-cooled solid logs" },
      { label: "Log diameter", value: "17 inch" },
    ],
    Drawing: CastingDrawing,
    width: 760,
    // metal runs along the launder and trough, then the logs grow in the
    // moulds
    phone: { track: [[150, 0], [250, 0.28], [330, 0.42], [470, 0.95], [490, 1]], stop: 440 },
  },
  {
    id: "logs",
    chapter: "cast",
    title: "Log handling",
    specs: [],
    card: false,
    Drawing: LogsDrawing,
    width: 760,
    // follows the log from the pit along the crane to the trolley
    phone: { track: [[120, 0], [160, 0.15], [560, 0.65], [620, 0.85], [650, 1]], stop: 610 },
  },
  {
    id: "billet-oven",
    chapter: "extrude",
    title: "Multi-billet furnace",
    specs: [{ label: "Temperature", value: "480°C" }],
    Drawing: BilletOvenDrawing,
    width: 820,
    // log slides into the oven, comes out hot, is sheared, billets roll off
    phone: { track: [[160, 0], [330, 0.4], [560, 0.62], [620, 0.76], [690, 0.96], [700, 1]], stop: 660 },
  },
  {
    id: "press",
    chapter: "extrude",
    title: "7500 MT extrusion press",
    specs: [
      { label: "Press force", value: "7500 MT" },
      { label: "Profile width", value: "Up to 720 mm" },
    ],
    Drawing: PressDrawing,
    width: 1000,
    // pusher and gauge, then the ram and the profile coming out of the die
    phone: { track: [[170, 0], [230, 0.28], [330, 0.42], [560, 0.6], [780, 0.92], [800, 1]], stop: 600 },
  },
  {
    id: "quench",
    chapter: "extrude",
    title: "3-mode quenching",
    specs: [{ label: "Cooling modes", value: "Water · Air · Mist" }],
    Drawing: QuenchDrawing,
    width: 760,
    // follows the profile through the water, air and mist zones
    phone: { track: [[110, 0], [155, 0.08], [385, 0.25], [615, 0.42], [680, 0.55], [700, 1]], stop: 640 },
  },
  {
    id: "puller",
    chapter: "extrude",
    title: "Puller and hot saw",
    specs: [],
    card: false,
    Drawing: PullerDrawing,
    width: 820,
    // the hot saw cuts while it is on screen, then follows the puller as its
    // plate fills (phones run the saw first; see PullerDrawing)
    phone: { track: [[180, 0], [260, 0.22], [650, 0.85], [690, 1]], stop: 650 },
  },
  {
    id: "finish-saw",
    chapter: "finish",
    title: "Finish saw",
    specs: [],
    card: false,
    Drawing: FinishSawDrawing,
    width: 900,
    // bar feeds to the saw, section view, cut, cut length moves off
    phone: { track: [[470, 0], [640, 0.32], [650, 0.6], [760, 0.85], [780, 1]], stop: 700 },
  },
  {
    id: "ageing",
    chapter: "finish",
    title: "Ageing oven",
    specs: [
      { label: "Temperature", value: "190°C" },
      { label: "Time", value: "8 hours" },
    ],
    Drawing: AgeingDrawing,
    width: 820,
    // follows the basket along the hoist into the oven, then the shutter and
    // the readouts
    phone: { track: [[170, 0], [180, 0.1], [470, 0.45], [500, 0.62], [560, 0.76], [640, 0.98], [650, 1]], stop: 600 },
  },
  {
    id: "packing",
    chapter: "finish",
    title: "Packing",
    specs: [{ label: "Comes out as", value: "Packed bundles" }],
    Drawing: PackingDrawing,
    width: 720,
    // wrap ring runs along the bundle, then the bundles stack and get their
    // tag
    phone: { track: [[180, 0], [230, 0.44], [260, 0.5], [430, 0.55], [530, 0.85], [560, 0.96], [570, 1]], stop: 520 },
  },
  {
    id: "dispatch",
    chapter: "deliver",
    title: "Dispatch",
    specs: [{ label: "Loaded", value: "On site" }],
    Drawing: DispatchDrawing,
    width: 760,
    // truck pulls in and is loaded, the gate lifts, then it drives on to the
    // finish flag on the next sheet (progress past 1, up to GONE = 2)
    phone: { track: [[120, 0], [300, 0.28], [330, 0.42], [360, 0.54], [560, 0.66], [1100, 1.88], [1180, 2]], stop: 560 },
  },
];

export const HERO = {
  eyebrow: "Natraj Aluform · Surat, India",
  lede: "Walk through our plant, from the scrap that comes in at the gate to the finished profiles that leave by truck. Every step happens under one roof.",
  /** Shown on its own line under the lede, a step up in weight and size. */
  highlight: "India's largest 7500 MT extrusion press.",
};

export const SUMMARY = {
  eyebrow: "End of the line",
  title: "Made under one roof",
  body: "Melting, casting, extrusion, ageing and packing all happen in our own plant, so every profile is made to the same standard.",
};

export const CONNECT = {
  eyebrow: "Start a project",
  title: "Have a profile in mind? Let's extrude it.",
  body: "Send us your drawing or requirement and our team will get back to you. Or browse the catalogues to see the profiles we already make.",
};

export const pad2 = (n: number) => String(n).padStart(2, "0");

export const chapterOf = (id: ChapterId) => CHAPTERS.find((c) => c.id === id)!;
