import ResultView from "../../../../components/ResultView";

export default function QuoteResultPage({
  params
}: {
  params: { quoteId: string };
}) {
  return (
    <div className="section">
      <ResultView quoteId={params.quoteId} />
    </div>
  );
}
