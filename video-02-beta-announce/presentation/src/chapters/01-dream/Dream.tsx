import type { ChapterStepProps } from "../../registry/types";
import "./Dream.css";

/**
 * Chapter 1 — dream (昨晚的梦)
 * Pure full-screen video background, no text (user adds subtitles in post).
 */
export default function Dream({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="dr-scene">
        <video className="dr-bg-video" src="/videos/flaris-crowd.mp4" autoPlay loop muted playsInline />
        <div className="dr-overlay" />
      </div>
    );
  }
  return (
    <div className="dr-scene">
      <video className="dr-bg-video" src="/videos/flaris-crowd.mp4" autoPlay loop muted playsInline />
      <div className="dr-overlay dr-overlay--warm" />
    </div>
  );
}
