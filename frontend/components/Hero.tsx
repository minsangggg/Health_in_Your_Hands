import CTAButton from "./CTAButton";

export default function Hero() {
  return (
    <section className="hero">
      <div>
        <div className="hero-highlight">10초 무료견적</div>
        <h1>시니어를 위한 백내장·임플란트 견적을 빠르게 확인하세요.</h1>
        <p>
          몇 가지 쉬운 질문에 답하면 지역별 병원을 비교해 드립니다. 글자는 크게,
          단계는 단순하게, 보호자도 함께 볼 수 있도록 구성했어요.
        </p>
        <div className="cta-row">
          <CTAButton href="/senior/quote?treatment=cataract" variant="primary">
            백내장 견적 시작
          </CTAButton>
          <CTAButton href="/senior/quote?treatment=implant" variant="secondary">
            임플란트 견적 시작
          </CTAButton>
        </div>
      </div>
      <div className="card hero-card">
        <h3>시니어 친화 약속</h3>
        <p className="note">
          큰 버튼, 명확한 단계, 그리고 원하실 때 빠른 콜백 연결을 제공합니다.
        </p>
        <div className="grid-2" style={{ marginTop: "18px" }}>
          <div>
            <div className="badge">신뢰</div>
            <p className="note">검증된 병원 정보와 최신 리뷰 기반.</p>
          </div>
          <div>
            <div className="badge">투명</div>
            <p className="note">결정 전에 가격 범위를 먼저 확인.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
