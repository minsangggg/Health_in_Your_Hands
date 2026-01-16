import CTAButton from "./CTAButton";
import PriceBox from "./PriceBox";
import { QuoteResult } from "../lib/types";

export default function HospitalCard({
  result,
  onRequest
}: {
  result: QuoteResult;
  onRequest: (hospitalId: number) => void;
}) {
  return (
    <div className="card result-card">
      <div className="badge">{result.region}</div>
      <div>
        <h3>{result.hospital_name}</h3>
        <div className="meta">
          <span>평점 {result.rating.toFixed(1)}</span>
          <span>리뷰 {result.review_count}개</span>
          <span>견적 {result.quote_count}건</span>
        </div>
      </div>
      <PriceBox min={result.price_min} max={result.price_max} />
      <p className="note">{result.notes}</p>
      <CTAButton variant="primary" onClick={() => onRequest(result.hospital_id)}>
        콜백 요청하기
      </CTAButton>
    </div>
  );
}
