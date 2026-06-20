import type { ChapterDef } from "./types";
import SetupChapter from "../chapters/01-setup/SetupChapter";
import { narrations as setupNarrations } from "../chapters/01-setup/narrations";
import GuideChapter from "../chapters/02-guide/GuideChapter";
import { narrations as guideNarrations } from "../chapters/02-guide/narrations";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "01-setup",
    title: "铺垫——这攻略适合谁？",
    narrations: setupNarrations,
    Component: SetupChapter,
  },
  {
    id: "02-guide",
    title: "实操——1-15级怎么走",
    narrations: guideNarrations,
    Component: GuideChapter,
  },
];
