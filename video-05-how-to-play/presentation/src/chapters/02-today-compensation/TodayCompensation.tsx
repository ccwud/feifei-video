import { useEffect, useState } from "react";
import "./TodayCompensation.css";

interface Props {
  step: number;
}

const CODE1 = "RNB4-GB3G-DGHZ-7EAL";
const CODE2 = "H683-VMIF-XHOH-SJKG";

export default function TodayCompensation({ step }: Props) {
  const [subReveal, setSubReveal] = useState(0);

  // Step 0: progressive subtitle reveal
  useEffect(() => {
    if (step !== 0) { setSubReveal(0); return; }
    const t1 = setTimeout(() => setSubReveal(1), 500);
    const t2 = setTimeout(() => setSubReveal(2), 1200);
    const t3 = setTimeout(() => setSubReveal(3), 1900);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [step]);

  return (
    <div className="tc-stage">
      {/* ── Step 0: Dramatic "但是！" ── */}
      {step === 0 && (
        <div className="tc-step tc-step-0">
          <div className="tc-alert-icon">⚠</div>
          <div className="tc-buta">但是！</div>
          <div className="tc-subtitles">
            <span className={`tc-sub ${subReveal >= 1 ? "tc-sub-on" : ""}`}>
              今天开测第一天
            </span>
            <span className={`tc-sub ${subReveal >= 2 ? "tc-sub-on" : ""}`}>
              服务器出了点状况
            </span>
            <span className={`tc-sub ${subReveal >= 3 ? "tc-sub-on" : ""} tc-sub-last`}>
              角色创建不了 😅
            </span>
          </div>
        </div>
      )}

      {/* ── Step 1: Official announcement ── */}
      {step === 1 && (
        <div className="tc-step tc-step-1">
          <div className="tc-news-card">
            <div className="tc-news-accent" />
            <div className="tc-news-tag">官方公告</div>
            <div className="tc-news-title">
              角色创建异常说明及补偿
            </div>
            <div className="tc-news-time">2026-06-15 15:36</div>
            <div className="tc-news-divider" />
            <div className="tc-news-body">
              <p>技术已经定位到原因，正在尽快修复。</p>
              <p className="tc-news-highlight">准备了补偿码作为补偿</p>
            </div>
            <div className="tc-news-footer">—— 官方火速回应</div>
          </div>
        </div>
      )}

      {/* ── Step 2: Code 1 ── */}
      {step === 2 && (
        <div className="tc-step tc-step-2">
          <div className="tc-code-card">
            <div className="tc-code-label">6月16日停机维护 · 补偿</div>
            <div className="tc-code-display">
              <span className="tc-code-text">{CODE1}</span>
              <div className="tc-code-glow" />
            </div>
            <div className="tc-code-reward">
              <span className="tc-reward-icon">📦</span>
              经验加成卷轴 × 1
            </div>
          </div>
        </div>
      )}

      {/* ── Step 3: Code 2 ── */}
      {step === 3 && (
        <div className="tc-step tc-step-3">
          <div className="tc-code-card">
            <div className="tc-code-label tc-code-label-2">
              角色创建异常 · 补偿
            </div>
            <div className="tc-code-display tc-code-display-2">
              <span className="tc-code-text">{CODE2}</span>
              <div className="tc-code-glow tc-code-glow-2" />
            </div>
            <div className="tc-code-reward">
              <span className="tc-reward-icon">📦</span>
              经验加成卷轴 × 1
            </div>
          </div>
        </div>
      )}

      {/* ── Step 4: Both codes + CTA ── */}
      {step === 4 && (
        <div className="tc-step tc-step-4">
          <div className="tc-both-codes">
            <div className="tc-mini-card">
              <div className="tc-mini-label">维护补偿</div>
              <div className="tc-mini-code">{CODE1}</div>
            </div>
            <div className="tc-mini-card tc-mini-card-2">
              <div className="tc-mini-label">角色创建补偿</div>
              <div className="tc-mini-code">{CODE2}</div>
            </div>
          </div>

          <div className="tc-cta-section">
            <div className="tc-cta-url">
              <span className="tc-url-lock">🔒</span>
              ff.ruiwoo.cn
            </div>
            <div className="tc-cta-text">
              两组码 · 数量有限 · 快去领！
            </div>
            <div className="tc-cta-outro">
              飞飞无限宇宙等你来！
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
