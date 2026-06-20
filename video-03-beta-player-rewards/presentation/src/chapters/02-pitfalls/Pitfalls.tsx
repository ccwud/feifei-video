import "./Pitfalls.css";

interface Props {
  step: number;
}

/* ────────────────────────────────────────────────────────────
 * Step 5 — Best Strategy: 最佳操作
 * ──────────────────────────────────────────────────────────── */
function Step5() {
  return (
    <div className="pt-step-root">
      <div className="pt-step5-layout">
        {/* 标题 */}
        <div className="pt-step5-header">
          <span className="pt-kicker label-mono">攻略总结</span>
          <h2 className="pt-section-head">最佳操作</h2>
        </div>

        {/* 日期范围高亮 */}
        <div className="pt-date-range">
          <div className="pt-date-card">
            <span className="pt-date-num hero-num">7/10</span>
            <span className="pt-date-label">起</span>
          </div>

          <div className="pt-date-arrow">
            <svg width="80" height="24" viewBox="0 0 80 24">
              <line
                x1="0" y1="12" x2="64" y2="12"
                stroke="var(--accent)" strokeWidth="3"
                strokeDasharray="8 4"
              />
              <polyline
                points="58,4 72,12 58,20"
                fill="none"
                stroke="var(--accent)" strokeWidth="3"
                strokeLinecap="round" strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="pt-date-card">
            <span className="pt-date-num hero-num">7/15</span>
            <span className="pt-date-label">止</span>
          </div>
        </div>

        {/* 三件套一次性勾选 */}
        <div className="pt-check-group">
          <div className="pt-check-item" style={{ "--pt-chk-delay": "0ms" } as React.CSSProperties}>
            <svg width="28" height="28" viewBox="0 0 28 28" className="pt-check-icon">
              <circle cx="14" cy="14" r="13" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
              <polyline points="8,14 12,18 20,10" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>返利 5% + 5% + 10%</span>
          </div>
          <div className="pt-check-item" style={{ "--pt-chk-delay": "200ms" } as React.CSSProperties}>
            <svg width="28" height="28" viewBox="0 0 28 28" className="pt-check-icon">
              <circle cx="14" cy="14" r="13" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
              <polyline points="8,14 12,18 20,10" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>内测等级活动赠送</span>
          </div>
          <div className="pt-check-item" style={{ "--pt-chk-delay": "400ms" } as React.CSSProperties}>
            <svg width="28" height="28" viewBox="0 0 28 28" className="pt-check-icon">
              <circle cx="14" cy="14" r="13" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
              <polyline points="8,14 12,18 20,10" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>一次性全领完</span>
          </div>
        </div>

        {/* 底部金句 */}
        <p className="pt-step5-quip">肯定能领先领，及时行乐 ✌️</p>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
 * Step 6 — Three Pitfalls: 三个坑逐一揭示
 * ──────────────────────────────────────────────────────────── */
function Step6() {
  const pitfalls = [
    {
      num: "①",
      title: "必须内测同一账号",
      detail: "换号？没了",
    },
    {
      num: "②",
      title: "先定主力号再领",
      detail: "领了绑死，换不了",
    },
    {
      num: "③",
      title: "7月17日 · 死线",
      detail: "定闹钟",
    },
  ];

  return (
    <div className="pt-step-root">
      <div className="pt-step6-layout">
        {/* 标题 */}
        <div className="pt-step6-header">
          <span className="pt-warn-label">
            <span className="pt-warn-dot" />
            避坑指南
          </span>
          <h2 className="pt-section-head">三个坑，记住了</h2>
        </div>

        {/* 三个警示卡片 */}
        <div className="pt-pitfall-list">
          {pitfalls.map((p, i) => (
            <div
              key={p.num}
              className="pt-pitfall-card"
              style={{ "--pt-pf-delay": `${i * 280}ms` } as React.CSSProperties}
            >
              <div className="pt-pf-num hero-num">{p.num}</div>
              <div className="pt-pf-divider" />
              <div className="pt-pf-body">
                <span className="pt-pf-title">{p.title}</span>
                <span className="pt-pf-detail">{p.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
 * Step 7 — CTA: 评论区 + 关注引导
 * ──────────────────────────────────────────────────────────── */
function Step7() {
  return (
    <div className="pt-step-root">
      <div className="pt-step7-layout">
        {/* 主 CTA */}
        <div className="pt-cta-main">
          <span className="pt-cta-question">这次活动</span>
          <span className="pt-cta-big">你准备充多少？</span>
        </div>

        {/* 评论区引导 */}
        <div className="pt-cta-comment">
          <svg width="40" height="36" viewBox="0 0 40 36" className="pt-cta-icon">
            <path
              d="M4 2h32a2 2 0 012 2v20a2 2 0 01-2 2H14l-8 7V4a2 2 0 012-2z"
              fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2"
            />
          </svg>
          <span>评论区说说</span>
        </div>

        {/* 关注引导 */}
        <p className="pt-cta-follow">关注我，更多飞飞攻略在路上</p>

        {/* 话题标签 */}
        <div className="pt-tags">
          <span className="pt-tag">#飞飞无限宇宙</span>
          <span className="pt-tag">#飞飞</span>
          <span className="pt-tag">#网页飞飞</span>
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
 * Chapter root
 * ──────────────────────────────────────────────────────────── */
function StepContent({ step }: Props) {
  if (step === 0) return <Step5 />;
  if (step === 1) return <Step6 />;
  if (step === 2) return <Step7 />;
  return null;
}

export default function Pitfalls({ step }: Props) {
  return (
    <div className="pt-scene">
      <video className="pt-bg-video" autoPlay muted loop playsInline>
        <source src="/bg-flyff.mp4" type="video/mp4" />
      </video>
      <div className="pt-overlay" />
      <StepContent step={step} />
    </div>
  );
}
