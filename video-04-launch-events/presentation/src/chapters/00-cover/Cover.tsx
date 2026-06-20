import "./Cover.css";

interface Props {
  step: number;
}

export default function Cover({ step }: Props) {
  if (step !== 0) return null;

  return (
    <div className="cv-stage">
      <div className="cv-grid" />
      <div className="cv-content">
        <div className="cv-accent-line" />
        <div className="cv-num">11</div>
        <div className="cv-num-sub">个活动</div>
        <div className="cv-tagline">一 条 视 频 讲 完</div>
      </div>
    </div>
  );
}
