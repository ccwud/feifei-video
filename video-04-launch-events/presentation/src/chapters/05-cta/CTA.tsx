import "./CTA.css";

interface Props {
  step: number;
}

export default function CTAChapter({ step }: Props) {
  return (
    <div className="ct-stage">
      <video
        className="ct-bg-video"
        src="video/sunset.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="ct-bg-overlay" />

      {step === 0 && <Step0 />}
      {step === 1 && <Step1 />}
      {step === 2 && <Step2 />}
    </div>
  );
}

/* ─── Step 0: 前瞻直播 ─── */
function Step0() {
  return (
    <div className="ct-step ct-step-center">
      <div className="ct-badge">⑪ 前瞻直播</div>

      <div className="ct-live-layout">
        <div className="ct-live-tag-row">
          <span className="ct-live-tag">LIVE</span>
        </div>

        <div className="ct-live-date">6/25 19:00</div>
        <div className="ct-live-date-sub">公测前夜 · 大量鸡和马掉落</div>

        <div className="ct-live-rewards">
          <div className="ct-live-reward">
            <div className="ct-live-reward-icon ct-live-reward-1">◆</div>
            <span className="ct-live-reward-text">新手飞行道具盒</span>
          </div>
          <div className="ct-live-reward">
            <div className="ct-live-reward-icon ct-live-reward-2">◆</div>
            <span className="ct-live-reward-text">橡胶熊套装</span>
          </div>
        </div>

        <div className="ct-live-cta">抖音搜「飞飞无限宇宙」蹲开播</div>

        <div className="ct-qr-area">
          <div className="ct-qr-wrap">
            <img
              className="ct-qr-img"
              src="images/抖音群二维码.png"
              alt="抖音群"
            />
            <div className="ct-qr-overlay">
              <span className="ct-qr-text">抖音<br />扫一扫</span>
            </div>
            <span className="ct-qr-label">抖音群</span>
          </div>
          <div className="ct-qr-wrap">
            <img
              className="ct-qr-img"
              src="images/qq群二维码.png"
              alt="QQ群"
            />
            <div className="ct-qr-overlay">
              <span className="ct-qr-text">QQ<br />扫一扫</span>
            </div>
            <span className="ct-qr-label">QQ群</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Step 1: 闪回 + 主播招募 ─── */
function Step1() {
  const allActivities = [
    "①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨", "⑩", "⑪",
  ];

  return (
    <div className="ct-step ct-step-center">
      <div className="ct-flash-layout">
        <div className="ct-flash-lead">
          太多了<strong className="ct-flash-lead-em">对吧？</strong>
        </div>

        <div className="ct-flash-carousel">
          {allActivities.map((num, i) => (
            <div
              key={num}
              className={`ct-flash-num ${i < 11 ? "ct-flash-num-done" : ""}`}
              style={{ animationDelay: `${0.05 + i * 0.06}s` }}
            >
              {num}
            </div>
          ))}
        </div>

        <div className="ct-flash-highlight">
          <span className="ct-flash-hl-text">但这还没完</span>
          <span className="ct-flash-hl-sub">主播招募 专属时装 · 飞行器</span>
        </div>

        <div className="ct-flash-cta">QQ群 1034162001</div>
      </div>
    </div>
  );
}

/* ─── Step 2: 结尾 CTA ─── */
function Step2() {
  return (
    <div className="ct-step ct-step-center">
      <div className="ct-final-layout">
        <div className="ct-final-hero">
          <div className="ct-final-date">6/26</div>
          <div className="ct-final-label">公测开启</div>
        </div>

        <div className="ct-final-sub">想看哪个细节 · 评论区告诉我</div>

        <div className="ct-final-tags">
          <span className="ct-final-tag">#飞飞无限宇宙</span>
          <span className="ct-final-tag">#飞飞</span>
          <span className="ct-final-tag">#网页飞飞</span>
        </div>

        <div
          className="ct-flash-cta"
          style={{
            animationDelay: "0.8s",
            fontSize: "36px",
            padding: "14px 40px",
          }}
        >
          咱们飞飞见
        </div>
      </div>
    </div>
  );
}
