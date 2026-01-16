import Link from "next/link";

export default function SectionHeader({
  title,
  actionLabel,
  actionHref
}: {
  title: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="section-header">
      <h3>{title}</h3>
      {actionLabel && actionHref ? (
        <Link href={actionHref} className="section-action">
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
