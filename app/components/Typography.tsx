import { ReactNode } from "react";

export function SectionTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-['Playfair_Display',serif] font-bold text-[clamp(2rem,4vw,3rem)] leading-tight text-white ${className}`}
    >
      {children}
    </h2>
  );
}

export function GoldText({ children }: { children: ReactNode }) {
  return (
    <span className="bg-gradient-to-br from-[#E2C97E] via-[#C9A84C] to-[#A07830] bg-clip-text text-transparent">
      {children}
    </span>
  );
}

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-[#C9A84C] ${className}`}
    >
      <span className="block w-7 h-px bg-[#C9A84C] shrink-0" />
      {children}
    </div>
  );
}
