import type { ChapterStepProps } from "../../registry/types";
import { MaskReveal } from "../../components/MaskReveal";
import "./Waiting.css";

/**
 * Waiting chapter — 守望
 * ─────────────────────────────────────────
 * step 4 — 老玩家的等待与坚持
 * step 5 — 飞飞终于回来了
 */
export default function Waiting({ step }: ChapterStepProps) {
  // step 4 — 守望 · 一直在等
  if (step === 0) {
    return (
      <div className="wt-scene">
        <video
          className="wt-bg-video"
          src="/videos/players.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="wt-overlay" />

        <div className="wt-content scene-pad">
          <div className="wt-chapter-label" key="label">
            <span className="wt-chapter-num mono">03</span>
            <span className="wt-chapter-dash" />
            <span className="wt-chapter-name label-mono">守望</span>
          </div>

          <div className="wt-quote-block">
            <p className="wt-quote-line" key="q1">
              <MaskReveal show delay={200} duration={1000}>
                好多老玩家一直在等
              </MaskReveal>
            </p>
            <p className="wt-quote-line wt-quote-line--accent" key="q2">
              <MaskReveal show delay={1000} duration={1000}>
                这份喜欢，藏了 20 年
              </MaskReveal>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // step 5 — 归来 · 飞飞回来了
  return (
    <div className="wt-scene">
      <video
        className="wt-bg-video"
        src="/videos/cloud-flight.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="wt-overlay wt-overlay--lighter" />

      <div className="wt-content scene-pad wt-content--center">
        <div className="wt-return-block">
          <img
            className="wt-logo"
            src="/videos/ff-logo.png"
            alt="飞飞无限宇宙"
            key="logo"
          />

          <h2 className="wt-return-hero" key="rh">
            <MaskReveal show delay={400} duration={1100}>
              现在飞飞真的回来了
            </MaskReveal>
          </h2>

          <p className="wt-return-sub" key="rs">
            <MaskReveal show delay={1100} duration={900}>
              网页就能玩，随时上去看看
            </MaskReveal>
          </p>
        </div>
      </div>
    </div>
  );
}
