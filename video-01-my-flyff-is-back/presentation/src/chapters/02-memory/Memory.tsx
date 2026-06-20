import type { ChapterStepProps } from "../../registry/types";
import { MaskReveal } from "../../components/MaskReveal";
import "./Memory.css";

/**
 * Memory chapter — 回忆
 * ─────────────────────────────────────────
 * step 2 — 帕里 + 达肯，地图记忆
 * step 3 — 通宵升级 + 做任务，玩法记忆
 */
export default function Memory({ step }: ChapterStepProps) {
  // step 2 — 帕里风 · 达肯矿区
  if (step === 0) {
    return (
      <div className="mm-scene">
        <video
          className="mm-bg-video"
          src="/videos/night-flaris.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="mm-overlay" />

        <div className="mm-content scene-pad">
          {/* 左上角章标 */}
          <div className="mm-chapter-label" key="label">
            <span className="mm-chapter-num mono">02</span>
            <span className="mm-chapter-dash" />
            <span className="mm-chapter-name label-mono">回忆</span>
          </div>

          {/* 主文字区 */}
          <div className="mm-text-block">
            <div className="mm-line-wrap">
              <span className="mm-location-name">帕里</span>
              <span className="mm-location-desc">
                <MaskReveal show delay={200} duration={1000}>
                  帕里的风
                </MaskReveal>
              </span>
            </div>

            <div className="mm-coda-wrap" key="coda">
              <MaskReveal show delay={900} duration={900}>
                <span className="mm-coda">
                  走过的每个地方，都还在呢
                </span>
              </MaskReveal>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // step 3 — 通宵升级 · 一起任务
  return (
    <div className="mm-scene">
      <video
        className="mm-bg-video"
        src="/videos/cloud-flight.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="mm-overlay mm-overlay--lighter" />

      <div className="mm-content scene-pad mm-content--center">
        <div className="mm-memory-list">
          <div className="mm-memory-item" key="m1">
            <span className="mm-memory-icon dot-accent" />
            <MaskReveal show delay={200} duration={900}>
              <span className="mm-memory-text">通宵升级的日子</span>
            </MaskReveal>
          </div>

          <div className="mm-memory-item" key="m2">
            <span className="mm-memory-icon dot-accent" />
            <MaskReveal show delay={800} duration={900}>
              <span className="mm-memory-text">一起做任务的时光</span>
            </MaskReveal>
          </div>

          <div className="mm-coda-wrap mm-coda-wrap--bottom" key="coda2">
            <MaskReveal show delay={1500} duration={1000}>
              <span className="mm-coda mm-coda--accent">
                那时候，是真的快乐啊
              </span>
            </MaskReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
