import type { ChapterDef } from "./types";
import PlayMethodsChapter from "../chapters/01-play-methods/PlayMethods";
import { narrations as playMethodsNarrations } from "../chapters/01-play-methods/narrations";
import TodayCompensationChapter from "../chapters/02-today-compensation/TodayCompensation";
import { narrations as todayCompensationNarrations } from "../chapters/02-today-compensation/narrations";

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
    id: "play-methods",
    title: "四种游玩方式",
    narrations: playMethodsNarrations,
    Component: PlayMethodsChapter,
  },
  {
    id: "today-compensation",
    title: "今日补偿码",
    narrations: todayCompensationNarrations,
    Component: TodayCompensationChapter,
  },
];
