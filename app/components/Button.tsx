import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "gold" | "ghost" | "whatsapp";
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: string;
  rel?: string;
}

export function Button({
  children,
  variant = "gold",
  href,
  onClick,
  className = "",
  target,
  rel,
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 font-semibold text-sm tracking-wide rounded-xl transition-all no-underline cursor-pointer";

  const variantClasses = {
    gold: "bg-gradient-to-br from-[#E2C97E] to-[#C9A84C] text-[#0C0A04] shadow-[0_4px_24px_rgba(201,168,76,0.3)] hover:brightness-110 hover:shadow-[0_6px_36px_rgba(201,168,76,0.5)] hover:-translate-y-0.5",
    ghost:
      "bg-transparent text-white/90 border border-white/8 hover:border-[#C9A84C]/40 hover:bg-[#C9A84C]/6 hover:-translate-y-0.5",
    whatsapp:
      "bg-[#25D366]/12 border border-[#25D366]/28 text-green-400 hover:bg-[#25D366]/20 hover:shadow-[0_4px_20px_rgba(37,211,102,0.25)] hover:-translate-y-0.5",
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} target={target} rel={rel}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
