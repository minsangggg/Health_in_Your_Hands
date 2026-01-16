import Link from "next/link";
import { ReactNode } from "react";

export default function CTAButton({
  href,
  onClick,
  variant = "primary",
  children
}: {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  children: ReactNode;
}) {
  const className = `cta ${variant === "primary" ? "cta-primary" : "cta-secondary"}`;

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  );
}
