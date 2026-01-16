export default function ProgressBar({ current, total }: { current: number; total: number }) {
  const percent = Math.min((current / total) * 100, 100);

  return (
    <div
      className="progress"
      role="progressbar"
      aria-label="단계 진행"
      aria-valuenow={current}
      aria-valuemin={1}
      aria-valuemax={total}
    >
      <div className="progress-bar" style={{ width: `${percent}%` }} />
    </div>
  );
}
