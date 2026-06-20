import type { ChapterDef } from "./types";
import Hook from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import Memory from "../chapters/02-memory/Memory";
import { narrations as memoryNarrations } from "../chapters/02-memory/narrations";
import Waiting from "../chapters/03-waiting/Waiting";
import { narrations as waitingNarrations } from "../chapters/03-waiting/narrations";
import Cta from "../chapters/04-cta/Cta";
import { narrations as ctaNarrations } from "../chapters/04-cta/narrations";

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
    id: "hook",
    title: "钩子",
    narrations: hookNarrations,
    Component: Hook,
  },
  {
    id: "memory",
    title: "回忆",
    narrations: memoryNarrations,
    Component: Memory,
  },
  {
    id: "waiting",
    title: "守望",
    narrations: waitingNarrations,
    Component: Waiting,
  },
  {
    id: "cta",
    title: "号召",
    narrations: ctaNarrations,
    Component: Cta,
  },
];
