import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-action text-on-action hover:bg-action-hover shadow-card",
  secondary: "border border-line-strong bg-surface text-ink hover:border-brand hover:text-brand",
  gold: "bg-[#c6a46a] text-[#101c2c] hover:bg-[#d4b477]",
  outlineOnDark: "border border-white/30 text-white hover:border-[#c6a46a] hover:bg-white/5",
};

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: keyof typeof variants;
  external?: boolean;
}

export function ButtonLink({ variant = "primary", external, className, children, ...props }: ButtonLinkProps) {
  return (
    <a
      {...props}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm px-6 text-sm font-semibold",
        "transition duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transform-none",
        variants[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}
