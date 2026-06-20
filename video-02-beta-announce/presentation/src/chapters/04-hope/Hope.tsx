import type { ChapterStepProps } from "../../registry/types";
import "./Hope.css";

/**
 * Chapter 4 — hope (再次出发)
 * Pure full-screen video background, no text (user adds subtitles in post).
 */
export default function Hope({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="ho-scene">
        <video className="ho-bg-video" src="/videos/flaris-crowd.mp4" autoPlay loop muted playsInline />
        <div className="ho-overlay" />
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="ho-scene">
        <video className="ho-bg-video" src="/videos/solo-leveling.mp4" autoPlay loop muted playsInline />
        <div className="ho-overlay ho-overlay--darker" />
      </div>
    );
  }
  return (
    <div className="ho-scene">
      <video className="ho-bg-video" src="/videos/flaris-crowd.mp4" autoPlay loop muted playsInline />
      <div className="ho-overlay ho-overlay--bright" />
    </div>
  );
}
