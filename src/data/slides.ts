import { PADAS } from "./padas";

export type SlideKind =
  | { id: string; kind: "cover"; title: string }
  | { id: string; kind: "howto"; title: string }
  | { id: string; kind: "toc"; title: string }
  | { id: string; kind: "bio"; title: string }
  | { id: string; kind: "avatar"; title: string }
  | { id: string; kind: "works"; title: string }
  | { id: string; kind: "sampradaya"; title: string }
  | { id: string; kind: "temple"; title: string }
  | { id: string; kind: "what"; title: string }
  | { id: string; kind: "eightyfour"; title: string }
  | { id: string; kind: "raags"; title: string }
  | { id: string; kind: "recite"; title: string }
  | { id: string; kind: "mangal"; title: string }
  | { id: string; kind: "pada"; title: string; n: number }
  | { id: string; kind: "fal"; title: string }
  | { id: string; kind: "sankhya"; title: string }
  | { id: string; kind: "sakhis"; title: string }
  | { id: string; kind: "scholar"; title: string }
  | { id: string; kind: "close"; title: string };

const INTRO: SlideKind[] = [
  { id: "cover", kind: "cover", title: "आवरण" },
  { id: "howto", kind: "howto", title: "पाठ कैसे देखें" },
  { id: "toc", kind: "toc", title: "अनुक्रम" },
  { id: "bio", kind: "bio", title: "श्री हित हरिवंश महाप्रभु" },
  { id: "avatar", kind: "avatar", title: "वंशी अवतार व जीवन" },
  { id: "works", kind: "works", title: "रचनाएँ" },
  { id: "sampradaya", kind: "sampradaya", title: "राधावल्लभ सम्प्रदाय" },
  { id: "temple", kind: "temple", title: "श्री राधावल्लभ मंदिर" },
  { id: "what", kind: "what", title: "हित चौरासी क्या है" },
  { id: "eightyfour", kind: "eightyfour", title: "चौरासी का अर्थ" },
  { id: "raags", kind: "raags", title: "चौदह राग" },
  { id: "recite", kind: "recite", title: "नित्य पाठ विधि" },
  { id: "mangal", kind: "mangal", title: "मंगलाचरण" },
];

const PADAS_SLIDES: SlideKind[] = PADAS.map((p) => ({
  id: `pada-${p.n}`,
  kind: "pada" as const,
  title: `पद ${p.n}`,
  n: p.n,
}));

const OUTRO: SlideKind[] = [
  { id: "fal", kind: "fal", title: "फलस्तुति" },
  { id: "sankhya", kind: "sankhya", title: "राग संख्या" },
  { id: "sakhis", kind: "sakhis", title: "अष्ट सखी जयकारा" },
  { id: "scholar", kind: "scholar", title: "अतिरिक्त तथ्य" },
  { id: "close", kind: "close", title: "समापन" },
];

export const SLIDES: SlideKind[] = [...INTRO, ...PADAS_SLIDES, ...OUTRO];

export const INTRO_COUNT = INTRO.length;
export const PADA_START = INTRO.length;
