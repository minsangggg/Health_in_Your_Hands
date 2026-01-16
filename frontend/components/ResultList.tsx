import HospitalCard from "./HospitalCard";
import { QuoteResult } from "../lib/types";

export default function ResultList({
  results,
  onRequest
}: {
  results: QuoteResult[];
  onRequest: (hospitalId: number) => void;
}) {
  return (
    <div className="form-grid">
      {results.map((result) => (
        <HospitalCard key={result.hospital_id} result={result} onRequest={onRequest} />
      ))}
    </div>
  );
}
