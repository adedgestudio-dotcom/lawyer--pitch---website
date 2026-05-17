import { SERVICES } from "@/app/lib/data";

export default function Services() {
  return (
    <section id="services" className="section reveal">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="eyebrow justify-center mb-4">What we offer</div>
          <h2 className="section-title mb-4">Our Legal Services</h2>
          <p className="text-sm max-w-[480px] mx-auto" style={{ color:"rgba(255,255,255,0.42)", lineHeight:1.8 }}>
            Comprehensive legal solutions for individuals, NRIs, and businesses across Tamil Nadu and worldwide.
          </p>
        </div>

        {/* Grid */}
        <div className="svc-scroll grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s, i) => (
            <div key={i} className="svc-card">
              {/* Icon */}
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-5 flex-shrink-0" style={{ background:"linear-gradient(135deg,rgba(201,168,76,0.15),rgba(201,168,76,0.05))", border:"1px solid rgba(201,168,76,0.20)" }}>
                {s.icon}
              </div>
              <h3 className="text-sm font-semibold text-white mb-2.5" style={{ letterSpacing:"0.01em" }}>{s.title}</h3>
              <p className="text-xs leading-relaxed mb-1" style={{ color:"rgba(255,255,255,0.42)", flex:1 }}>{s.desc}</p>
              <a href={s.link} target="_blank" rel="noopener noreferrer" className="svc-link">
                Learn more <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
