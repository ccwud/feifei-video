import { useEffect, useState } from "react";
import "./PlayMethods.css";

interface Props {
  step: number;
}

/* ─── 4 play-method definitions ─── */
const METHODS = [
  { id: 1, label: "安卓包下载", icon: "📱" },
  { id: 2, label: "TapTap", sub: "即刻畅玩", icon: "🎮" },
  { id: 3, label: "网页版下载", sub: "EXE 安装", icon: "💻" },
  { id: 4, label: "浏览器直接玩", sub: "点开始游戏", icon: "🌐" },
];

/* ─── Advantage items for step 3 ─── */
const ADVANTAGES = [
  { text: "免安装", done: false },
  { text: "不占内存", done: false },
  { text: "哪都能玩", done: false },
];

export default function PlayMethods({ step }: Props) {
  const [revealedCount, setRevealedCount] = useState(0);

  // Step 3: progressive reveal of advantages
  useEffect(() => {
    if (step !== 3) {
      setRevealedCount(0);
      return;
    }
    // Reveal one advantage every 900ms
    const t1 = setTimeout(() => setRevealedCount(1), 300);
    const t2 = setTimeout(() => setRevealedCount(2), 1200);
    const t3 = setTimeout(() => setRevealedCount(3), 2100);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [step]);

  return (
    <div className="pm-stage">
      {/* ── Step 0: Hook ── */}
      {step === 0 && (
        <div className="pm-step pm-step-0">
          <div className="pm-hero-row">
            <span className="pm-hero-today">今天</span>
            <span className="pm-hero-accent">开测！</span>
          </div>
          <div className="pm-hero-sub">四种方式进游戏</div>
          <div className="pm-hero-hint">
            只推荐一种
            <span className="pm-arrow">↓</span>
          </div>
        </div>
      )}

      {/* ── Step 1: Methods 1 & 2 highlighted ── */}
      {step === 1 && (
        <div className="pm-step pm-step-1">
          <div className="pm-browser">
            <div className="pm-browser-bar">
              <div className="pm-dots">
                <span className="pm-dot pm-dot-red" />
                <span className="pm-dot pm-dot-yellow" />
                <span className="pm-dot pm-dot-green" />
              </div>
              <div className="pm-url-bar">
                <span className="pm-url-icon">🔒</span>
                <span className="pm-url-text">ff.ruiwoo.cn</span>
              </div>
              <div className="pm-url-spacer" />
            </div>
            <div className="pm-browser-content">
              <div className="pm-site-header">
                <div className="pm-logo-area" />
                <div className="pm-nav-tabs">
                  <span className="pm-nav-tab active">官网首页</span>
                  <span className="pm-nav-tab">公测预约</span>
                  <span className="pm-nav-tab">新闻中心</span>
                </div>
              </div>
              <div className="pm-methods-grid">
                {METHODS.map((m) => (
                  <div
                    key={m.id}
                    className={`pm-method-card ${
                      m.id <= 2 ? "pm-highlight" : "pm-dimmed"
                    }`}
                  >
                    <span className="pm-method-icon">{m.icon}</span>
                    <span className="pm-method-label">{m.label}</span>
                    {m.sub && <span className="pm-method-sub">{m.sub}</span>}
                    {m.id <= 2 && (
                      <div className="pm-glow-ring" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="pm-label-left">安卓 APK</div>
          <div className="pm-label-right">TapTap</div>
        </div>
      )}

      {/* ── Step 2: Methods 3 & 4 highlighted, method 4 pulsing ── */}
      {step === 2 && (
        <div className="pm-step pm-step-2">
          <div className="pm-browser">
            <div className="pm-browser-bar">
              <div className="pm-dots">
                <span className="pm-dot pm-dot-red" />
                <span className="pm-dot pm-dot-yellow" />
                <span className="pm-dot pm-dot-green" />
              </div>
              <div className="pm-url-bar">
                <span className="pm-url-icon">🔒</span>
                <span className="pm-url-text">ff.ruiwoo.cn</span>
              </div>
              <div className="pm-url-spacer" />
            </div>
            <div className="pm-browser-content">
              <div className="pm-site-header">
                <div className="pm-logo-area" />
                <div className="pm-nav-tabs">
                  <span className="pm-nav-tab active">官网首页</span>
                  <span className="pm-nav-tab">公测预约</span>
                  <span className="pm-nav-tab">新闻中心</span>
                </div>
              </div>
              <div className="pm-methods-grid">
                {METHODS.map((m) => (
                  <div
                    key={m.id}
                    className={`pm-method-card ${
                      m.id === 4
                        ? "pm-supernova"
                        : m.id === 3
                        ? "pm-highlight"
                        : "pm-dimmed"
                    }`}
                  >
                    <span className="pm-method-icon">{m.icon}</span>
                    <span className="pm-method-label">{m.label}</span>
                    {m.sub && <span className="pm-method-sub">{m.sub}</span>}
                    {m.id === 4 && <div className="pm-pulse-ring" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="pm-label-browser">★ 推荐！</div>
        </div>
      )}

      {/* ── Step 3: Method 4 full focus ── */}
      {step === 3 && (
        <div className="pm-step pm-step-3">
          <div className="pm-browser pm-browser-expanded">
            <div className="pm-browser-bar">
              <div className="pm-dots">
                <span className="pm-dot pm-dot-red" />
                <span className="pm-dot pm-dot-yellow" />
                <span className="pm-dot pm-dot-green" />
              </div>
              <div className="pm-url-bar pm-url-highlight">
                <span className="pm-url-icon">🔒</span>
                <span className="pm-url-text">ff.ruiwoo.cn</span>
                <span className="pm-url-badge">官方网站</span>
              </div>
              <div className="pm-url-spacer" />
            </div>
            <div className="pm-browser-content pm-content-centered">
              <div className="pm-hero-method-4">
                <span className="pm-m4-icon">🌐</span>
                <span className="pm-m4-title">浏览器直接玩</span>
                <span className="pm-m4-cta">点开始游戏 · 直接起飞</span>
              </div>

              <div className="pm-advantages">
                {ADVANTAGES.map((a, i) => (
                  <div
                    key={a.text}
                    className={`pm-advantage-item ${
                      i < revealedCount ? "pm-adv-visible" : ""
                    }`}
                  >
                    <span className="pm-checkmark">✓</span>
                    <span>{a.text}</span>
                  </div>
                ))}
              </div>

              <div className="pm-devices">
                <span className="pm-device-item">💻 电脑</span>
                <span className="pm-device-sep">·</span>
                <span className="pm-device-item">📱 手机</span>
                <span className="pm-device-sep">·</span>
                <span className="pm-device-item">📟 平板</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
