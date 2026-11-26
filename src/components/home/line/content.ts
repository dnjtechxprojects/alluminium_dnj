import type { ComponentType } from "react";

import {
  type DrawingProps,
  AgeingDrawing,
  BilletOvenDrawing,
  CastingDrawing,
  DispatchDrawing,
  FurnaceDrawing,
  PackingDrawing,
  PressDrawing,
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
  Drawing: ComponentType<DrawingProps>;
  /** viewBox width of the drawing; every drawing is 400 units high. */
  width: number;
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
  },
  {
    id: "furnace",
    chapter: "melt",
    title: "Melting furnace",
    specs: [{ label: "Melting capacity", value: "45,000 MT per year" }],
    Drawing: FurnaceDrawing,
    width: 760,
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
  },
  {
    id: "billet-oven",
    chapter: "extrude",
    title: "Multi-billet furnace",
    specs: [{ label: "Temperature", value: "480°C" }],
    Drawing: BilletOvenDrawing,
    width: 820,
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
  },
  {
    id: "quench",
    chapter: "extrude",
    title: "3-mode quenching",
    specs: [{ label: "Cooling modes", value: "Water · Air · Mist" }],
    Drawing: QuenchDrawing,
    width: 760,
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
  },
  {
    id: "packing",
    chapter: "finish",
    title: "Packing",
    specs: [{ label: "Comes out as", value: "Packed bundles" }],
    Drawing: PackingDrawing,
    width: 720,
  },
  {
    id: "dispatch",
    chapter: "deliver",
    title: "Dispatch",
    specs: [{ label: "Loaded", value: "On site" }],
    Drawing: DispatchDrawing,
    width: 760,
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
