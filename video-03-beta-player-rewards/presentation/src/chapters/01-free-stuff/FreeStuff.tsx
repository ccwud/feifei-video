import "./FreeStuff.css";

interface Props {
  step: number;
}

/* ────────────────────────────────────────────────────────────
 * Step 0 — Intro: 公测两大活动
 * ──────────────────────────────────────────────────────────── */
function StepIntro() {
  return (
    <div className="bs-step-root">
      <div className="bs-intro-layout">
        {/* 标题 */}
        <div className="bs-intro-header">
          <span className="bs-kicker label-mono">公测活动</span>
          <h2 className="bs-section-head">两大活动，都能参与</h2>
        </div>

        {/* 两张活动卡 */}
        <div className="bs-intro-cards">
          {/* 充值返利 */}
          <div className="bs-intro-card card">
            <div className="bs-intro-card-icon">
              <svg width="56" height="56" viewBox="0 0 56 56">
                <circle cx="28" cy="28" r="26" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
                <text x="28" y="36" textAnchor="middle" fill="var(--accent)" fontSize="26" fontWeight="700">¥</text>
              </svg>
            </div>
            <span className="bs-intro-card-title">充值返利</span>
            <span className="bs-intro-card-desc">充10元起 · 多返20%</span>
          </div>

          {/* 等级达标 */}
          <div className="bs-intro-card card">
            <div className="bs-intro-card-icon">
              <svg width="56" height="56" viewBox="0 0 56 56">
                <rect x="4" y="12" width="48" height="32" rx="4" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
                <polyline points="16,28 24,36 40,20" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="bs-intro-card-title">等级达标</span>
            <span className="bs-intro-card-desc">15级拿翅膀 · 60级拿披风</span>
          </div>
        </div>

        {/* 过渡提示 */}
        <p className="bs-intro-transition">先看返利——</p>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
 * Step 1 — Hero: 120% 大数字冲击
 * ──────────────────────────────────────────────────────────── */
function Step0() {
  return (
    <div className="bs-step-root">
      <div className="bs-step0-center">
        {/* 大数字 hero */}
        <div className="bs-hero-num-wrap">
          <span className="bs-hero-num hero-num">120%</span>
        </div>

        {/* 额外20% 标签 */}
        <div className="bs-plus-badge">
          <span className="bs-plus-label">再送</span>
          <span className="bs-plus-num">20%</span>
        </div>

        {/* 底部副标题 */}
        <div className="bs-step0-sub">
          <div className="bs-rule-grow rule-grow in" />
          <span className="bs-sub-text">这次活动充的钱，会有返利</span>
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
 * Step 1 — Timeline: 三阶段时间线
 * ──────────────────────────────────────────────────────────── */
function Step1() {
  return (
    <div className="bs-step-root">
      <div className="bs-step1-layout">
        {/* 标题 */}
        <div className="bs-step1-title">
          <span className="bs-kicker label-mono">充值返利</span>
          <h2 className="bs-section-head">分三次手动领</h2>
        </div>

        {/* 时间线可视化 */}
        <div className="bs-timeline">
          {/* 第一阶段 5% */}
          <div className="bs-tl-item">
            <div className="bs-tl-bar-wrap">
              <div
                className="bs-tl-bar bs-tl-bar--s"
                style={{ "--bs-tl-delay": "0ms" } as React.CSSProperties}
              />
            </div>
            <div className="bs-tl-info">
              <span className="bs-tl-date">6/26</span>
              <span className="bs-tl-pct">5%</span>
            </div>
            <span className="bs-tl-label">第一次</span>
          </div>

          {/* 第二阶段 5% */}
          <div className="bs-tl-item">
            <div className="bs-tl-bar-wrap">
              <div
                className="bs-tl-bar bs-tl-bar--s"
                style={{ "--bs-tl-delay": "250ms" } as React.CSSProperties}
              />
            </div>
            <div className="bs-tl-info">
              <span className="bs-tl-date">7/3</span>
              <span className="bs-tl-pct">5%</span>
            </div>
            <span className="bs-tl-label">第二次</span>
          </div>

          {/* 第三阶段 10% */}
          <div className="bs-tl-item">
            <div className="bs-tl-bar-wrap">
              <div
                className="bs-tl-bar bs-tl-bar--l"
                style={{ "--bs-tl-delay": "500ms" } as React.CSSProperties}
              />
            </div>
            <div className="bs-tl-info">
              <span className="bs-tl-date">7/10</span>
              <span className="bs-tl-pct bs-tl-pct--accent">10%</span>
            </div>
            <span className="bs-tl-label">第三次 · 最多</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
 * Step 2 — Warning: 截止时间警告
 * ──────────────────────────────────────────────────────────── */
function Step2() {
  return (
    <div className="bs-step-root">
      <div className="bs-step2-layout">
        {/* 警告标题 */}
        <div className="bs-warn-label">
          <span className="bs-warn-dot" />
          <span className="bs-warn-kicker">注意</span>
        </div>

        {/* 截止日期大字 */}
        <div className="bs-deadline-block">
          <div className="bs-deadline-date">
            <span className="bs-deadline-m">7</span>
            <span className="bs-deadline-sep">月</span>
            <span className="bs-deadline-d">17</span>
            <span className="bs-deadline-sep">日</span>
          </div>
          <div className="bs-deadline-time">15:00</div>
        </div>

        {/* 过期不补 */}
        <div className="bs-expire-badge">
          <span className="bs-expire-text">过期不补</span>
        </div>

        {/* 底部说明 */}
        <p className="bs-step2-note">三次截止时间都一样，别错过了</p>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
 * Step 3 — Rewards: 等级小惊喜左右对照
 * ──────────────────────────────────────────────────────────── */
function Step3() {
  return (
    <div className="bs-step-root">
      <div className="bs-step3-layout">
        {/* 标题 */}
        <div className="bs-step3-header">
          <span className="bs-kicker label-mono">等级达标</span>
          <h2 className="bs-section-head">等级小惊喜</h2>
        </div>

        {/* 两张卡片左右对照 */}
        <div className="bs-reward-cards">
          {/* 15级 */}
          <div className="bs-reward-card card">
            <div className="bs-reward-img-wrap">
              <img
                src="/level-15-rewards.png"
                alt="15级奖励"
                className="bs-reward-img"
              />
            </div>
            <div className="bs-reward-card-bottom">
              <span className="bs-reward-level">内测 15 级</span>
              <span className="bs-reward-items">万能翅膀 + 3天气球</span>
            </div>
          </div>

          {/* 60级 */}
          <div className="bs-reward-card card">
            <div className="bs-reward-img-wrap">
              <img
                src="/level-60-rewards.png"
                alt="60级奖励"
                className="bs-reward-img"
              />
            </div>
            <div className="bs-reward-card-bottom">
              <span className="bs-reward-level">内测 60 级</span>
              <span className="bs-reward-items">万能翅膀 + 披风</span>
            </div>
          </div>
        </div>

        {/* 底部提示 */}
        <p className="bs-step3-note">
          6月15日二测开服，记得去冲级
        </p>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
 * Chapter root — video background shared across all steps
 * ──────────────────────────────────────────────────────────── */
function StepContent({ step }: Props) {
  if (step === 0) return <StepIntro />;
  if (step === 1) return <Step0 />;
  if (step === 2) return <Step1 />;
  if (step === 3) return <Step2 />;
  if (step === 4) return <Step3 />;
  return null;
}

export default function FreeStuff({ step }: Props) {
  return (
    <div className="bs-scene">
      <video className="bs-bg-video" autoPlay muted loop playsInline>
        <source src="/bg-flyff.mp4" type="video/mp4" />
      </video>
      <div className="bs-overlay" />
      <StepContent step={step} />
    </div>
  );
}
