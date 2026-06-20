import type { ChapterStepProps } from "../../registry/types";
import "./SetupChapter.css";

export default function SetupChapter({ step }: ChapterStepProps) {
  return (
    <div className="st-scene">
      {/* Full-screen looping background video */}
      <video
        className="st-bg-video"
        src={`${import.meta.env.BASE_URL}clips/BG-01.mp4`}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark overlay for text readability */}
      <div className="st-overlay" />

      {/* Step 0: 开场 — centered hero statement */}
      {step === 0 && (
        <div className="st-content st-hero">
          <p className="st-kicker st-fade-up">飞飞无限宇宙 · 攻略</p>
          <h1 className="st-title st-fade-up st-delay-1">
            丝滑<span className="st-accent">开局</span>
          </h1>
          <p className="st-sub st-fade-up st-delay-2">
            第一条视频，只讲干货
          </p>
        </div>
      )}

      {/* Step 1: 说明范围 — left-aligned statement */}
      {step === 1 && (
        <div className="st-content st-left">
          <p className="st-kicker st-fade-up">1—60 级练级路线</p>
          <h2 className="st-heading st-fade-up st-delay-1">
            练级路线<br />不能一概而论
          </h2>
          <p className="st-body st-fade-up st-delay-2">
            不是所有职业都去同一个地方、刷同一种怪
          </p>
        </div>
      )}

      {/* Step 2: 硬性规则 — grid of key factors */}
      {step === 2 && (
        <div className="st-content st-grid-layout">
          <p className="st-kicker st-fade-up">硬性规则</p>
          <div className="st-factor-grid">
            <div className="st-factor st-fade-up st-delay-1">
              <span className="st-factor-icon">◈</span>
              <span>怪物等级收益</span>
            </div>
            <div className="st-factor st-fade-up st-delay-2">
              <span className="st-factor-icon">◈</span>
              <span>刷新率</span>
            </div>
            <div className="st-factor st-fade-up st-delay-3">
              <span className="st-factor-icon">◈</span>
              <span>连击 · 眩晕 · 禁锢</span>
            </div>
            <div className="st-factor st-fade-up st-delay-4">
              <span className="st-factor-icon">◈</span>
              <span>AOE？克制元素？</span>
            </div>
          </div>
          <p className="st-body st-fade-up st-delay-5">
            这些，统统都得考虑
          </p>
        </div>
      )}

      {/* Step 3: 职业声明 — class badge + disclaimer */}
      {step === 3 && (
        <div className="st-content st-center-badge">
          <p className="st-kicker st-fade-up">本指南职业</p>
          <div className="st-badge-block st-scale-in st-delay-1">
            <span className="st-badge-label">月光守护</span>
            <span className="st-badge-sub">Soulkeeper</span>
          </div>
          <p className="st-body st-fade-up st-delay-2">
            参考外网怪物经验表格 + 个人实测<br />
            评论区放来源链接
          </p>
          <p className="st-tagline st-fade-up st-delay-3">
            "去哪刷，打什么怪——对吧？"
          </p>
        </div>
      )}

      {/* Step 4: 微氪定位 — two-column contrast */}
      {step === 4 && (
        <div className="st-content st-split-layout">
          <p className="st-kicker st-fade-up">言归正传</p>
          <div className="st-split">
            <div className="st-split-card st-fade-up st-delay-1">
              <span className="st-split-label">本路线适合</span>
              <span className="st-split-desc">微氪 · 刷怪升级</span>
            </div>
            <div className="st-split-card st-fade-up st-delay-2">
              <span className="st-split-label">想体验剧情？</span>
              <span className="st-split-desc">先高等级守护<br />再练小号回来</span>
            </div>
          </div>
          <p className="st-body st-fade-up st-delay-3">
            开服任务区人满为患，刷怪效率远高于做任务
          </p>
        </div>
      )}
    </div>
  );
}
