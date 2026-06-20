import type { ChapterStepProps } from "../../registry/types";
import "./Memory.css";

/**
 * Chapter 2 — memory (童年往事)
 * Pure full-screen video background, no text (user adds subtitles in post).
 */
export default function Memory({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="me-scene">
        <video className="me-bg-video" src="/videos/solo-fly-daken.mp4" autoPlay loop muted playsInline />
        <div className="me-overlay" />
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="me-scene">
        <video className="me-bg-video" src="/videos/flaris-crowd.mp4" autoPlay loop muted playsInline />
        <div className="me-overlay" />
      </div>
    );
  }
  return (
    <div className="me-scene">
      <video className="me-bg-video" src="/videos/solo-fly-daken.mp4" autoPlay loop muted playsInline />
      <div className="me-overlay me-overlay--heavier" />
    </div>
  );
}
