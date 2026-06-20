import type { ChapterStepProps } from "../../registry/types";
import "./GuideChapter.css";

const BASE = import.meta.env.BASE_URL;

export default function GuideChapter({ step }: ChapterStepProps) {
  return (
    <div className="gd-scene">
      {/* ── Step 0: Buff + 药水准备 ── */}
      {step === 0 && (
        <div className="gd-step">
          <video
            className="gd-bg-video"
            src={`${BASE}clips/BG-01.mp4`}
            autoPlay loop muted playsInline
          />
          <div className="gd-overlay" />
          <div className="gd-content gd-items-layout">
            <p className="gd-kicker gd-fade-up">Step 1 · 准备</p>
            <div className="gd-item-grid">
              <div className="gd-item-row gd-row-top">
                <div className="gd-item-card gd-fade-up gd-delay-1">
                  <img className="gd-item-img" src={`${BASE}images/IMG-2.png`} alt="力量之石" />
                  <span className="gd-item-label">力量之石</span>
                </div>
                <div className="gd-item-card gd-fade-up gd-delay-2">
                  <img className="gd-item-img" src={`${BASE}images/IMG-3.png`} alt="防御药水" />
                  <span className="gd-item-label">防御药水</span>
                </div>
              </div>
              <div className="gd-item-row gd-row-bottom">
                <div className="gd-item-card gd-card-wide gd-fade-up gd-delay-3">
                  <img className="gd-item-img gd-img-wide" src={`${BASE}images/IMG-1.png`} alt="房屋Buff" />
                  <span className="gd-item-label">房屋 Buff</span>
                </div>
              </div>
            </div>
            <p className="gd-tip gd-fade-up gd-delay-4">
              全磕上 → 越 3-4 级打怪
            </p>
          </div>
        </div>
      )}

      {/* ── Step 1: 核心路线 — 出生地拥挤 + 向左跑 ── */}
      {step === 1 && (
        <div className="gd-step">
          <video
            className="gd-bg-video"
            src={`${BASE}clips/CLIP-B.mp4`}
            autoPlay loop muted playsInline
          />
          <div className="gd-overlay gd-overlay-heavy" />
          <div className="gd-content gd-route-intro">
            <p className="gd-kicker gd-fade-up">Step 2 · 路线</p>
            <h2 className="gd-big-text gd-fade-up gd-delay-1">
              人比怪多？<br />
              <span className="gd-accent">往左走</span>
            </h2>
            <p className="gd-body-text gd-fade-up gd-delay-2">
              甲虫区 · 山岭剑龙区
            </p>
            <p className="gd-highlight gd-fade-up gd-delay-3">
              人少怪多，效率拉满
            </p>
          </div>
        </div>
      )}

      {/* ── Step 2: 一石二鸟 — 击杀甲虫 ── */}
      {step === 2 && (
        <div className="gd-step">
          <video
            className="gd-bg-video"
            src={`${BASE}clips/CLIP-C.mp4`}
            autoPlay loop muted playsInline
          />
          <div className="gd-overlay gd-overlay-mid" />
          <div className="gd-content gd-beetle-layout">
            <p className="gd-kicker gd-fade-up">Step 3 · 一石二鸟</p>
            <h2 className="gd-big-text gd-fade-up gd-delay-1">
              边升级<br />
              <span className="gd-accent">边攒书</span>
            </h2>
            <div className="gd-book-badge gd-fade-up gd-delay-2">
              <span className="gd-book-icon">◆</span>
              <span>技能之书 · 转职刚需</span>
            </div>
          </div>
        </div>
      )}

      {/* ── Step 3: 效率展示 — 连续刷怪 + 经验条 ── */}
      {step === 3 && (
        <div className="gd-step">
          {/* Main: grinding clip */}
          <video
            className="gd-bg-video"
            src={`${BASE}clips/CLIP-E.mp4`}
            autoPlay loop muted playsInline
          />
          <div className="gd-overlay gd-overlay-light" />
          <div className="gd-content gd-grind-layout">
            <p className="gd-kicker gd-fade-up">Step 4 · 效率</p>
            <div className="gd-exp-highlight gd-fade-up gd-delay-1">
              <span className="gd-exp-label">经验条</span>
              <span className="gd-exp-arrow">↑↑↑</span>
            </div>
            <p className="gd-body-text gd-fade-up gd-delay-2">
              一波接一波，根本停不下来
            </p>
          </div>
        </div>
      )}

      {/* ── Step 4: 转职达成 ── */}
      {step === 4 && (
        <div className="gd-step">
          <video
            className="gd-bg-video"
            src={`${BASE}clips/CLIP-G.mp4`}
            autoPlay loop muted playsInline
          />
          <div className="gd-overlay gd-overlay-triumph" />
          <div className="gd-content gd-triumph-layout">
            <p className="gd-kicker gd-fade-up">Step 5 · 转职</p>
            <h2 className="gd-big-text gd-fade-up gd-delay-1">
              <span className="gd-accent">15级</span>达成
            </h2>
            <div className="gd-job-badge gd-scale-in gd-delay-2">
              月光守护
            </div>
            <p className="gd-body-text gd-fade-up gd-delay-3">
              比别人快一大截，后面如鱼得水
            </p>
          </div>
        </div>
      )}

      {/* ── Step 5: CTA — 地图 + 下期预告 ── */}
      {step === 5 && (
        <div className="gd-step">
          <div className="gd-cta-bg" />
          <div className="gd-content gd-cta-layout">
            <p className="gd-kicker gd-fade-up">保存路线</p>
            <img
              className="gd-map-img gd-fade-up gd-delay-1"
              src={`${BASE}images/IMG-4.png`}
              alt="1-15级路线地图"
            />
            <h2 className="gd-cta-title gd-fade-up gd-delay-2">
              15-60 级路线
              <span className="gd-accent"> 正在肝</span>
            </h2>
            <p className="gd-cta-sub gd-fade-up gd-delay-3">
              关注我，不迷路。下期见！
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
