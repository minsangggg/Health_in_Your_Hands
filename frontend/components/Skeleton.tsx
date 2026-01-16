export default function Skeleton() {
  return (
    <div className="card form-shell">
      <h2>불러오는 중입니다</h2>
      <p className="note">잠시만 기다려 주세요.</p>

      <div className="skeleton-stack">
        <div className="skeleton-line" style={{ width: "70%" }} />
        <div className="skeleton-line" style={{ width: "45%" }} />
      </div>

      <div className="skeleton-list">
        {[0, 1, 2].map((item) => (
          <div key={item} className="skeleton-card">
            <div className="skeleton-thumb" />
            <div className="skeleton-content">
              <div className="skeleton-line" style={{ width: "80%" }} />
              <div className="skeleton-line" style={{ width: "55%" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
