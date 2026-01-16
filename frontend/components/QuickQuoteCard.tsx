import CTAButton from "./CTAButton";

export default function QuickQuoteCard() {
  return (
    <section className="card quote-card">
      <div>
        <div className="quote-eyebrow">10초 무료견적</div>
        <h2 className="quote-title">시니어 무료견적을 빠르게 시작하세요.</h2>
        <p className="note">
          큰 글씨, 쉬운 질문, 빠른 콜백 연결까지 한 번에 준비했어요.
        </p>
      </div>
      <div className="cta-row">
        <CTAButton href="/senior/quote?treatment=cataract" variant="primary">
          백내장 견적 시작
        </CTAButton>
        <CTAButton href="/senior/quote?treatment=implant" variant="secondary">
          임플란트 견적 시작
        </CTAButton>
      </div>
    </section>
  );
}
