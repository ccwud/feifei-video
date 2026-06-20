import "./Platform.css";

interface Props {
  step: number;
}

export default function Platform({ step }: Props) {
  return (
    <div className="pf-stage">
      <video
        className="pf-bg-video"
        src="video/day-cloud.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="pf-bg-overlay" />

      {step === 0 && <Step0 />}
      {step === 1 && <Step1 />}
      {step === 2 && <Step2 />}
    </div>
  );
}

/* ─── Step 0: 抖音创作赛 ─── */
function Step0() {
  return (
    <div className="pf-step pf-step-center">
      <div className="pf-badge">⑧ 抖音创作赛</div>

      <div className="pf-douyin-layout">
        <div className="pf-douyin-brand">
          <div className="pf-douyin-icon">◆</div>
          <span className="pf-douyin-label">抖音</span>
        </div>

        <div className="pf-douyin-meta">
          <span className="pf-douyin-num">数万</span>
          <span className="pf-douyin-num-unit">奖金</span>
          <span className="pf-douyin-tag">即将开启</span>
        </div>

        <span className="pf-douyin-desc">挂载游戏手柄 · 发视频瓜分</span>

        <span className="pf-douyin-cta">关注官抖 蹲开启</span>
      </div>
    </div>
  );
}

/* ─── Step 1: TapTap集卡 ─── */
function Step1() {
  const cards = [
    { icon: "✦", label: "每日" },
    { icon: "✦", label: "抽卡" },
    { icon: "★", label: "集齐" },
    { icon: "★", label: "兑换" },
  ];

  return (
    <div className="pf-step pf-step-center">
      <div className="pf-badge">⑨ TapTap 集卡</div>

      <div className="pf-tap-layout">
        <div className="pf-tap-brand">
          <div className="pf-tap-icon">T</div>
          <span className="pf-tap-label">TapTap</span>
        </div>

        <div className="pf-tap-cards">
          {cards.map((c, i) => (
            <div
              key={i}
              className="pf-tap-card"
              style={{ animationDelay: `${0.2 + i * 0.12}s` }}
            >
              <div
                className="pf-tap-card-inner"
                style={{ animationDelay: `${0.2 + i * 0.12}s` }}
              >
                <div className="pf-tap-card-face pf-tap-card-front">
                  ?
                </div>
                <div className="pf-tap-card-face pf-tap-card-back">
                  <span className="pf-tap-card-icon">{c.icon}</span>
                  <span className="pf-tap-card-label">{c.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pf-tap-info">
          <div className="pf-tap-info-item">
            <span className="pf-tap-info-val">6/26</span>
            <span className="pf-tap-info-label">上线</span>
          </div>
          <div className="pf-tap-info-item">
            <span className="pf-tap-info-val">每日</span>
            <span className="pf-tap-info-label">任务抽卡</span>
          </div>
        </div>

        <div className="pf-tap-rewards">
          <span className="pf-tap-reward-tag">飞行器</span>
          <span className="pf-tap-reward-tag">时装</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Step 2: 各平台礼包 ─── */
function Step2() {
  const platforms = ["抖音", "TapTap", "公众号", "QQ群"];
  const gifts = ["药水", "卷轴", "翅膀", "道具"];

  return (
    <div className="pf-step pf-step-center">
      <div className="pf-badge">⑩ 各平台小惊喜</div>

      <div className="pf-gift-layout">
        <div className="pf-gift-platforms">
          {platforms.map((p, i) => (
            <div
              key={p}
              className="pf-gift-platform"
              style={{ animationDelay: `${0.1 + i * 0.1}s` }}
            >
              {p}
            </div>
          ))}
        </div>

        <div className="pf-gift-title">
          <span className="pf-gift-title-em">不定时掉落</span>
          <span className="pf-gift-title-sub">关注官号 蹲小福福</span>
        </div>

        <div className="pf-gift-drops">
          {gifts.map((g, i) => (
            <div
              key={g}
              className={`pf-gift-box pf-gift-box-${i + 1}`}
              style={{ animationDelay: `${0.5 + i * 0.15}s` }}
            >
              {g}
            </div>
          ))}
        </div>

        <span className="pf-gift-desc">药水 · 经验卷轴 · 练级必备</span>
      </div>
    </div>
  );
}
