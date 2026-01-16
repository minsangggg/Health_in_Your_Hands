import QuoteForm from "../../../components/QuoteForm";

export default function SeniorQuotePage({
  searchParams
}: {
  searchParams?: { treatment?: string };
}) {
  const defaultTreatment = searchParams?.treatment === "implant" ? "implant" : "cataract";

  return (
    <div className="section">
      <QuoteForm defaultTreatment={defaultTreatment} />
    </div>
  );
}
