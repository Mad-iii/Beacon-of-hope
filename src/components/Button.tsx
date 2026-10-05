import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  variant?: "primary" | "dark" | "outline" | "light" | "paper";
  external?: boolean;
  className?: string;
  children: ReactNode;
};

const styles = {
  primary:
    "bg-brand text-paper border border-brand hover:bg-brand-dark hover:border-brand-dark",
  dark: "bg-ink text-paper border border-ink hover:bg-brand hover:border-brand",
  outline: "border border-ink text-ink hover:bg-ink hover:text-paper",
  light: "border border-paper text-paper hover:bg-paper hover:text-ink",
  paper: "bg-paper text-ink border border-paper hover:bg-tint",
};

export default function Button({
  href,
  variant = "primary",
  external,
  className = "",
  children,
}: Props) {
  const cls = `group inline-flex items-center justify-center gap-3 px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-200 ${styles[variant]} ${className}`;

  const inner = (
    <>
      {children}
      <span
        aria-hidden
        className="transition-transform duration-200 group-hover:translate-x-1"
      >
        →
      </span>
    </>
  );

  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}