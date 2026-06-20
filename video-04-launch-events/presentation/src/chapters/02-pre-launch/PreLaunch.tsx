import "./PreLaunch.css";

interface Props {
  step: number;
}

export default function PreLaunch({ step }: Props) {
  return (
    <div className="pl-stage">
      <video
        className="pl-bg-video"
        src="video/moon-flight.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="pl-bg-overlay" />

      {step === 0 && <Step0 />}
      {step === 1 && <Step1 />}
      {step === 2 && <Step2 />}
      {step === 3 && <Step3 />}
    </div>
  );
}

/* ─── Step 0: 公测预约 ─── */
function Step0() {
  return (
    <div className="pl-step">
      <div className="pl-badge">① 公测预约</div>

      <div className="pl-split">
        <div className="pl-img-wrap">
          <img
            className="pl-img-full"
            src="images/重返瑞加 公测预约.png"
            alt="公测预约"
          />
        </div>

        <div className="pl-img-wrap">
          <img
            className="pl-img-full"
            src="images/重返瑞加 公测预约 目前人数对应的活动奖励.png"
            alt="预约人数里程碑奖励"
          />
        </div>

        <div className="pl-text-col">
          <div className="pl-line pl-line-accent">现在预约</div>
          <div className="pl-line">解锁人数档位</div>
          <div className="pl-line pl-line-sub">人越多 小惊喜越多</div>
        </div>
      </div>
    </div>
  );
}

/* ─── Step 1: 莱斯庭院 ─── */
function Step1() {
  return (
    <div className="pl-step pl-step-center">
      <div className="pl-badge">② 服务器名定了</div>

      <div className="pl-server-row">
        <div className="pl-server-img-wrap">
          <img
            className="pl-img-server"
            src="images/重返瑞加 公赋佳命.png"
            alt="服务器命名投票"
          />
        </div>

        <div className="pl-server-info">
          <div className="pl-server-name">
            <span className="pl-server">莱斯庭院</span>
          </div>

          <div className="pl-exp-card">
            <span className="pl-exp-star">✦</span>
            <span className="pl-exp-text">3倍经验</span>
            <span className="pl-exp-sub">开服前三天</span>
          </div>

          <div className="pl-vote-note">大家投票选出来的</div>
        </div>
      </div>
    </div>
  );
}

/* ─── Step 2: 空之邀约抽奖 ─── */
function Step2() {
  return (
    <div className="pl-step pl-step-center">
      <div className="pl-badge">③ 空之邀约抽奖</div>

      <div className="pl-lottery">
        <div className="pl-lottery-tickets">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="pl-ticket"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="pl-ticket-inner">
                <span className="pl-ticket-val">{i * 3}</span>
                <span className="pl-ticket-unit">次</span>
              </div>
            </div>
          ))}
        </div>

        <div className="pl-lottery-info">
          <div className="pl-lottery-item">每日登录 +1次</div>
          <div className="pl-lottery-item">DIY船票 +2次</div>
          <div className="pl-lottery-item">邀8人 +15次</div>
        </div>

        <div className="pl-guarantee">
          <span className="pl-guarantee-num hero-num">20</span>
          <span className="pl-guarantee-text">抽保底飞行器或时装</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Step 3: 组队活动 ─── */
function Step3() {
  return (
    <div className="pl-step pl-step-center">
      <div className="pl-badge">④ 呼朋引伴组队</div>

      <div className="pl-team-layout">
        <img
          className="pl-img-team"
          src="images/呼朋引伴 组队得豪礼.png"
          alt="组队活动"
        />

        <div className="pl-team-meta">
          <div className="pl-team-people">
            {[2, 4, 6].map((n, i) => (
              <div
                key={n}
                className="pl-tier"
                style={{ animationDelay: `${0.3 + i * 0.3}s` }}
              >
                <div className="pl-tier-dots">
                  {Array.from({ length: n }).map((_, j) => (
                    <div
                      key={j}
                      className="pl-person"
                      style={{ animationDelay: `${0.4 + i * 0.3 + j * 0.05}s` }}
                    />
                  ))}
                </div>
                <span className="pl-tier-label">{n}人</span>
              </div>
            ))}
          </div>

          <div className="pl-team-rewards">
            <div className="pl-team-reward">小福福越来越厚</div>
            <div className="pl-team-reward-sub">做队伍任务还能再领</div>
          </div>
        </div>
      </div>
    </div>
  );
}
