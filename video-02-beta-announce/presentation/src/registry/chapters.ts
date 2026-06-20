import type { ChapterDef } from "./types";
import Dream from "../chapters/01-dream/Dream";
import { narrations as dreamNarrations } from "../chapters/01-dream/narrations";
import Memory from "../chapters/02-memory/Memory";
import { narrations as memoryNarrations } from "../chapters/02-memory/narrations";
import Alone from "../chapters/03-alone/Alone";
import { narrations as aloneNarrations } from "../chapters/03-alone/narrations";
import Hope from "../chapters/04-hope/Hope";
import { narrations as hopeNarrations } from "../chapters/04-hope/narrations";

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
    id: "dream",
    title: "昨晚的梦",
    narrations: dreamNarrations,
    Component: Dream,
  },
  {
    id: "memory",
    title: "童年往事",
    narrations: memoryNarrations,
    Component: Memory,
  },
  {
    id: "alone",
    title: "一个人的一测",
    narrations: aloneNarrations,
    Component: Alone,
  },
  {
    id: "hope",
    title: "再次出发",
    narrations: hopeNarrations,
    Component: Hope,
  },
];
