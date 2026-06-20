import { useMemo } from "react";
import "./InGame.css";

interface Props {
  step: number;
}

export default function InGame({ step }: Props) {
  return (
    <div className="ig-stage">
      <video
        className="ig-bg-video"
        src="video/night-paris.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="ig-bg-overlay" />

      {step === 0 && <Step0 />}
      {step === 1 && <Step1 />}
      {step === 2 && <Step2 />}
    </div>
  );
}

/* ─── Step 0: 天空中的星星 ─── */
function Step0() {
  return (
    <div className="ig-step ig-step-center">
      <div className="ig-badge">⑤ 天空中的星星</div>

      <div className="ig-split">
        <div className="ig-img-wrap">
          <img
            className="ig-img-full"
            src="images/启航新宇宙 公测福利汇总1.png"
            alt="天空中的星星"
          />
        </div>

        <div className="ig-star-info">
          <div className="ig-date">
            <span className="ig-date-num">6/29</span> → <span className="ig-date-num">7/5</span>
          </div>

          <div className="ig-star-compare">
            <div className="ig-star-row">
              <div className="ig-star-dot ig-star-dot-yellow" />
              <span className="ig-star-name">黄色星星</span>
              <span className="ig-star-val">1-5</span>
              <span className="ig-star-unit">星辰碎屑</span>
            </div>

            <div className="ig-star-row">
              <div className="ig-star-dot ig-star-dot-red" />
              <span className="ig-star-name">红色星星</span>
              <span className="ig-star-val">10-15</span>
              <span className="ig-star-unit">星辰碎屑</span>
              <span className="ig-star-unit" style={{ color: "var(--accent)" }}>
                稀有
              </span>
            </div>
          </div>

          <div className="ig-conveyor">
            <span className="ig-conveyor-text">集碎屑</span>
            <span className="ig-conveyor-arrow">→</span>
            <span className="ig-conveyor-text">银河侦查员</span>
            <span className="ig-conveyor-arrow">→</span>
            <span className="ig-conveyor-text">汉服</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Step 1: 通行证 ─── */
function Step1() {
  return (
    <div className="ig-step ig-step-center">
      <div className="ig-badge">⑥ 飞飞通行证</div>

      <div className="ig-pass-layout">
        <div className="ig-img-pass-wrap">
          <img
            className="ig-img-full"
            src="images/启航新宇宙 公测福利汇总2.png"
            alt="通行证"
          />
        </div>

        <div className="ig-pass-cards">
          {/* 初心者通行证 */}
          <PassCard
            title="初心者"
            isFree
            desc="永久免费·做任务升等级"
            barWidth={0.65}
            reward="领一排小惊喜"
          />

          {/* 月份通行证 */}
          <PassCard
            title="月份版"
            isFree={false}
            date="6/26 → 7/26"
            desc="扩展包解锁额外"
            barWidth={0.9}
            reward="小福福更丰厚"
          />
        </div>
      </div>
    </div>
  );
}

interface PassCardProps {
  title: string;
  isFree?: boolean;
  date?: string;
  desc: string;
  barWidth: number;
  reward: string;
}

function PassCard({ title, isFree, date, desc, barWidth, reward }: PassCardProps) {
  const fillClass = useMemo(
    () => `ig-pass-bar-fill ${barWidth > 0.8 ? "ig-pass-bar-fill-full" : ""}`,
    [barWidth],
  );

  return (
    <div className={`ig-pass-card ${!isFree ? "ig-pass-card-accent" : ""}`}>
      <span className="ig-pass-type">{title}</span>

      {isFree && <span className="ig-pass-badge-free">免费</span>}
      {!isFree && date && <span className="ig-pass-date">{date}</span>}

      <div className="ig-pass-divider" />

      <span className="ig-pass-desc">{desc}</span>

      <div className="ig-pass-progress">
        <div className="ig-pass-bar-track">
          <div className={fillClass} />
        </div>
        <div className="ig-pass-bar-labels">
          <span>Lv.1</span>
          <span>Lv.50</span>
          <span>Lv.100</span>
        </div>
      </div>

      <span className="ig-pass-reward-line">{reward}</span>
    </div>
  );
}

/* ─── Step 2: 日常挂机 / 登录 / 等级 ─── */
function Step2() {
  return (
    <div className="ig-step ig-step-center">
      <div className="ig-badge">⑦ 日常也有小惊喜</div>

      <div className="ig-daily-layout">
        <div className="ig-img-wrap" style={{ width: "44%" }}>
          <img
            className="ig-img-full"
            src="images/启航新宇宙 公测福利汇总4.png"
            alt="日常福利"
          />
        </div>

        <div className="ig-daily-cards">
          {/* 在线时长 */}
          <div className="ig-daily-card" style={{ animationDelay: "0.15s" }}>
            <div className="ig-daily-icon ig-daily-icon-timer">◆</div>
            <div className="ig-daily-info">
              <span className="ig-daily-label">每日在线</span>
              <div className="ig-daily-tags">
                <span className="ig-daily-tag">10′</span>
                <span className="ig-daily-tag">20′</span>
                <span className="ig-daily-tag">30′</span>
                <span className="ig-daily-tag">40′</span>
              </div>
              <span className="ig-daily-detail">每档送随机道具</span>
            </div>
          </div>

          {/* 连续登录 */}
          <div className="ig-daily-card" style={{ animationDelay: "0.3s" }}>
            <div className="ig-daily-icon ig-daily-icon-cal">◆</div>
            <div className="ig-daily-info">
              <span className="ig-daily-label">连续登录</span>
              <span className="ig-daily-detail">每天领随机奖励，连续5天拿满5种</span>
            </div>
          </div>

          {/* 等级奖励 */}
          <div className="ig-daily-card" style={{ animationDelay: "0.45s" }}>
            <div className="ig-daily-icon ig-daily-icon-level">◆</div>
            <div className="ig-daily-info">
              <span className="ig-daily-label">等级达标</span>
              <div className="ig-daily-tags">
                <span className="ig-daily-tag" style={{ background: "rgba(76,175,80,0.1)", borderColor: "rgba(76,175,80,0.2)", color: "#66bb6a" }}>
                  LV.10
                </span>
                <span className="ig-daily-tag" style={{ background: "rgba(76,175,80,0.1)", borderColor: "rgba(76,175,80,0.2)", color: "#66bb6a" }}>
                  LV.30
                </span>
                <span className="ig-daily-tag" style={{ background: "rgba(76,175,80,0.1)", borderColor: "rgba(76,175,80,0.2)", color: "#66bb6a" }}>
                  LV.50
                </span>
              </div>
              <span className="ig-daily-detail">达指定等级领对应小惊喜</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
