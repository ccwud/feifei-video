import type { ChapterStepProps } from "../../registry/types";
import { MaskReveal } from "../../components/MaskReveal";
import "./Hook.css";

/**
 * Hook chapter — 钩子开场
 * ─────────────────────────────────────────
 * kraft-paper theme: warm kraft beige, deep brown ink, copper-rust accent.
 *
 * step 0 — 全屏飞行视频背景 + 「哎！还记得飞飞吗？」
 * step 1 — 奔月视频背景 + 大字「20 年，它回来啦」
 */
export default function Hook({ step }: ChapterStepProps) {
  // step 0 — 开场钩子
  if (step === 0) {
    return (
      <div className="hk-scene">
        {/* 全屏视频背景 */}
        <video
          className="hk-bg-video"
          src="/videos/cloud-flight.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="hk-overlay" />

        {/* 内容层 */}
        <div className="hk-content scene-pad">
          <div className="hk-kicker">
            <span className="hk-kicker-line" />
            <span className="hk-kicker-text mono">飞飞 · Flyff</span>
          </div>

          <div className="hk-hero-wrap">
            <h1 className="hk-hero-line" key="line1">
              <MaskReveal show duration={1100}>
                哎！还记得飞飞吗？
              </MaskReveal>
            </h1>
            <h2 className="hk-sub-line" key="line2">
              <MaskReveal show delay={600} duration={900}>
                骑扫把，踩滑板
              </MaskReveal>
            </h2>
          </div>
        </div>
      </div>
    );
  }

  // step 1 — 时间冲击 + 回归宣告
  return (
    <div className="hk-scene">
      <video
        className="hk-bg-video"
        src="/videos/moon-flight.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="hk-overlay hk-overlay--darker" />

      <div className="hk-content scene-pad">
        <div className="hk-years-wrap">
          <div className="hk-number-row" key="years">
            <span className="hk-number hero-num">20</span>
          </div>
          <p className="hk-years-text" key="yearstext">
            <MaskReveal show delay={400} duration={900}>
              年了，它回来啦
            </MaskReveal>
          </p>
        </div>

        <div className="hk-tagline">
          <span className="hk-tagline-icon dot-accent" />
          <span className="hk-tagline-text label-mono">
            飞飞无限宇宙 · 6 月见
          </span>
        </div>
      </div>
    </div>
  );
}
