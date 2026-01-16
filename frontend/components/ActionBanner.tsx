import Link from "next/link";

export default function ActionBanner() {
  return (
    <section className="action-banner">
      <div>
        <div className="action-title">증상/치료, 궁금한 점이 있나요?</div>
        <div className="action-sub">의사가 답변해 드려요!</div>
      </div>
      <Link href="/senior/quote" className="action-link">
        무엇이든 물어보세요
      </Link>
    </section>
  );
}
