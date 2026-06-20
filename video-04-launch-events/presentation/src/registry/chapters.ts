import type { ChapterDef } from "./types";
import CoverChapter from "../chapters/00-cover/Cover";
import { narrations as coverNarrations } from "../chapters/00-cover/narrations";
import HookChapter from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import PreLaunchChapter from "../chapters/02-pre-launch/PreLaunch";
import { narrations as preLaunchNarrations } from "../chapters/02-pre-launch/narrations";
import InGameChapter from "../chapters/03-in-game/InGame";
import { narrations as inGameNarrations } from "../chapters/03-in-game/narrations";
import PlatformChapter from "../chapters/04-platform/Platform";
import { narrations as platformNarrations } from "../chapters/04-platform/narrations";
import CTAChapter from "../chapters/05-cta/CTA";
import { narrations as ctaNarrations } from "../chapters/05-cta/narrations";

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
    id: "cover",
    title: "封面",
    narrations: coverNarrations,
    Component: CoverChapter,
  },
  {
    id: "hook",
    title: "开场钩子",
    narrations: hookNarrations,
    Component: HookChapter,
  },
  {
    id: "pre-launch",
    title: "公测前活动",
    narrations: preLaunchNarrations,
    Component: PreLaunchChapter,
  },
  {
    id: "in-game",
    title: "公测后游戏内",
    narrations: inGameNarrations,
    Component: InGameChapter,
  },
  {
    id: "platform",
    title: "平台活动",
    narrations: platformNarrations,
    Component: PlatformChapter,
  },
  {
    id: "cta",
    title: "前瞻直播·结尾",
    narrations: ctaNarrations,
    Component: CTAChapter,
  },
];
