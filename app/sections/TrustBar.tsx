import { TRUST_ITEMS } from "@/app/lib/data";

export default function TrustBar() {
  const doubled = [...TRUST_ITEMS, ...TRUST_ITEMS];
  return (
    <div className="overflow-hidden py-4" style={{ borderTop:"1px solid rgba(201,168,76,0.12)", borderBottom:"1px solid rgba(201,168,76,0.12)", background:"rgba(201,168,76,0.04)" }}>
      <div className="marquee-track flex gap-0 whitespace-nowrap" style={{ width:"max-content" }}>
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center" style={{ color:"rgba(255,255,255,0.62)", fontSize:"0.78rem", fontWeight:500, letterSpacing:"0.06em" }}>
            <span className="px-10">{item}</span>
            <span style={{ color:"rgba(201,168,76,0.35)" }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
