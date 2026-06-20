import type { ChapterStepProps } from "../../registry/types";
import "./Alone.css";

/**
 * Chapter 3 — alone (一个人的一测)
 * Pure full-screen video background, no text (user adds subtitles in post).
 */
export default function Alone({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="al-scene">
        <video className="al-bg-video" src="/videos/solo-leveling.mp4" autoPlay loop muted playsInline />
        <div className="al-overlay" />
      </div>
    );
  }
  return (
    <div className="al-scene">
      <video className="al-bg-video" src="/videos/solo-fly-daken.mp4" autoPlay loop muted playsInline />
      <div className="al-overlay al-overlay--dark" />
    </div>
  );
}
