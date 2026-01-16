import CTAButton from "./CTAButton";

export default function EmptyState({
  title,
  description,
  actionLabel = "다시 견적받기",
  actionHref = "/senior/quote"
}: {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="card empty">
      <p className="empty-emoji">📌</p>
      <h2>{title}</h2>
      <p className="note">{description}</p>
      <CTAButton href={actionHref} variant="primary">
        {actionLabel}
      </CTAButton>
    </div>
  );
}
