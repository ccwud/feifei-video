import type { ChapterDef } from "./types";
import FreeStuff from "../chapters/01-free-stuff/FreeStuff";
import { narrations as freeStuffNarrations } from "../chapters/01-free-stuff/narrations";
import Pitfalls from "../chapters/02-pitfalls/Pitfalls";
import { narrations as pitfallsNarrations } from "../chapters/02-pitfalls/narrations";

/**
 * Order = order of presentation.
 *
 * Each chapter MUST provide a `narrations: Narration[]` array. Its length
 * is the chapter's step count — there is no `totalSteps` to maintain
 * separately. This guarantees the audio synthesis pipeline, the runtime
 * stepper, and the chapter `.tsx` switch on `step` cannot drift apart.
 *
 * Visual styling (color, fonts) comes entirely from the active theme —
 * chapters never hard-code palette / font names. See THEMES.md.
 */
export const CHAPTERS: ChapterDef[] = [
  {
    id: "free-stuff",
    title: "你能白拿什么",
    narrations: freeStuffNarrations,
    Component: FreeStuff,
  },
  {
    id: "pitfalls",
    title: "避坑指南",
    narrations: pitfallsNarrations,
    Component: Pitfalls,
  },
];
