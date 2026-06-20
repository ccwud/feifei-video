import "./Hook.css";

interface Props {
  step: number;
}

interface Card {
  label: string;
  x: number;
  y: number;
  delay: number;
}

const ACTIVITIES: Card[] = [
  { label: "公测预约", x: -320, y: -180, delay: 0.0 },
  { label: "莱斯庭院", x: -100, y: -220, delay: 0.15 },
  { label: "空之邀约", x: 120, y: -190, delay: 0.3 },
  { label: "组队活动", x: 300, y: -150, delay: 0.45 },
  { label: "打星星", x: -280, y: 40, delay: 0.6 },
  { label: "通行证", x: -80, y: 70, delay: 0.75 },
  { label: "日常福利", x: 100, y: 50, delay: 0.9 },
  { label: "抖音赛", x: 280, y: 80, delay: 1.05 },
  { label: "TapTap", x: -340, y: 140, delay: 1.2 },
  { label: "官号礼包", x: -130, y: 170, delay: 1.35 },
  { label: "前瞻直播", x: 160, y: 160, delay: 1.5 },
];

export default function Hook({ step }: Props) {
  return (
    <div className="hk-stage">
      {/* Fullscreen game video background */}
      <video
        className="hk-bg-video"
        src="video/star-sky.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Dark overlay to ensure text readability */}
      <div className="hk-bg-overlay" />

      {step === 0 && <Step0 />}
      {step === 1 && <Step1 />}
    </div>
  );
}

function Step0() {
  return (
    <div className="hk-step0">
      <div className="hk-cards-layer">
        {ACTIVITIES.map((card) => (
          <div
            key={card.label}
            className="hk-card-wrapper"
            style={{
              left: `calc(50% + ${card.x}px)`,
              top: `calc(50% + ${card.y}px)`,
            }}
          >
            <div
              className="hk-card"
              style={{ animationDelay: `${card.delay}s` }}
            >
              {card.label}
            </div>
          </div>
        ))}
      </div>
      <h1 className="hk-title">
        <span className="hk-title-em">飞飞公测活动</span>
        <span className="hk-title-rest">，也太多了吧？</span>
      </h1>
    </div>
  );
}

function Step1() {
  return (
    <div className="hk-step1">
      <h2 className="hk-sub">
        <span className="hk-sub-em">别慌</span>
        <span className="hk-sub-rest">，我一个一个给你说清楚</span>
      </h2>
      <div className="hk-hero-area">
        <span className="hk-hero-num hero-num">11</span>
        <span className="hk-hero-label">个活动</span>
      </div>
      <div className="hk-dots">
        {Array.from({ length: 11 }).map((_, i) => (
          <div
            key={i}
            className="hk-dot"
            style={{ animationDelay: `${0.3 + i * 0.12}s` }}
          />
        ))}
      </div>
    </div>
  );
}
