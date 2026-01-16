export default function StepsPreview() {
  return (
    <div className="steps">
      <div className="step-item">
        <span>1단계</span>
        <h4>치료 선택</h4>
        <p className="note">백내장 또는 임플란트를 선택하세요.</p>
      </div>
      <div className="step-item">
        <span>2단계</span>
        <h4>기본 정보</h4>
        <p className="note">연령대와 활동 수준을 알려주세요.</p>
      </div>
      <div className="step-item">
        <span>3단계</span>
        <h4>견적 확인</h4>
        <p className="note">병원을 비교하고 콜백을 요청하세요.</p>
      </div>
    </div>
  );
}
