import type { ChapterStepProps } from "../../registry/types";
import { MaskReveal } from "../../components/MaskReveal";
import "./Cta.css";

/**
 * CTA chapter — 号召
 * ─────────────────────────────────────────
 * step 7 — 二测/公测日期 + 邀约式 CTA + 评论区互动
 */
export default function Cta({ step }: ChapterStepProps) {
  // step 7 — 一起回家
  return (
    <div className="ct-scene">
      <video
        className="ct-bg-video"
        src="/videos/sunset-return.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="ct-overlay" />

      <div className="ct-content scene-pad">
        {/* 日期行 */}
        <div className="ct-dates" key="dates">
          <div className="ct-date-item">
            <span className="ct-date-label label-mono">二测</span>
            <span className="ct-date-value">6 月 15</span>
          </div>

          <div className="ct-arrow-wrap">
            <MaskReveal show delay={700} duration={800}>
              <span className="ct-arrow">→</span>
            </MaskReveal>
          </div>

          <div className="ct-date-item">
            <span className="ct-date-label label-mono">公测</span>
            <span className="ct-date-value">6 月 26</span>
          </div>
        </div>

        {/* 邀约 CTA */}
        <div className="ct-hero-wrap" key="cta">
          <h2 className="ct-hero">
            <MaskReveal show delay={1400} duration={1100}>
              走啊，一起去看看
            </MaskReveal>
          </h2>
        </div>

        {/* 互动引导 */}
        <div className="ct-interact" key="interact">
          <MaskReveal show delay={2400} duration={900}>
            <span className="ct-interact-text">
              评论区聊聊——你最想念飞飞的什么？
            </span>
          </MaskReveal>
        </div>
      </div>
    </div>
  );
}
