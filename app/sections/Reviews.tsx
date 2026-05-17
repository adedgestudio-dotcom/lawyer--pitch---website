import { REVIEWS } from "@/app/lib/data";

export default function Reviews() {
  return (
    <section id="reviews" className="section reveal">
      <div className="container">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 mb-12">
          <div>
            <div className="eyebrow mb-4">What clients say</div>
            <h2 className="section-title">Trusted across<br />Chennai &amp; worldwide</h2>
          </div>
          <a
            href="https://g.co/kgs/JZGnmK"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-5 rounded-2xl px-6 py-5 flex-shrink-0 hover:border-gold transition-colors"
            style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.09)" }}
          >
            <div>
              <div className="font-display text-3xl font-bold text-white" style={{ fontFamily:"Playfair Display,serif" }}>4.9</div>
              <div className="text-base mt-0.5" style={{ color:"#FBB724" }}>★★★★★</div>
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Google Reviews</div>
              <div className="text-xs mt-0.5" style={{ color:"rgba(255,255,255,0.40)" }}>Based on 88 reviews</div>
            </div>
          </a>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {REVIEWS.map((r, i) => (
            <div key={i} className="rv-card">
              {/* Stars */}
              <div className="text-sm" style={{ color:"#FBB724" }}>★★★★★</div>
              {/* Quote */}
              <p className="text-sm leading-relaxed flex-1" style={{ color:"rgba(255,255,255,0.58)", fontStyle:"italic" }}>
                &ldquo;{r.text}&rdquo;
              </p>
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0" style={{ background:"linear-gradient(135deg,var(--gold-lt),var(--gold))", color:"#0C0A04" }}>
                  {r.initial}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{r.name}</div>
                  <div className="text-xs mt-0.5" style={{ color:"rgba(255,255,255,0.38)" }}>{r.service}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
