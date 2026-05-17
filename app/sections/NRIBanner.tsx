import { WA_URL } from "@/app/lib/data";
import WaIcon from "@/app/components/WaIcon";

const NRI_FEATURES = [
  { icon:"🌐", title:"100% Remote",         desc:"Handle all legal matters from anywhere in the world without needing to visit Chennai." },
  { icon:"⚡", title:"Fast Turnaround",      desc:"Dedicated NRI team ensures your cases are prioritised and resolved quickly." },
  { icon:"🔒", title:"Secure Doc Upload",    desc:"Share documents via encrypted portal — no international courier delays." },
  { icon:"💬", title:"WhatsApp Updates",     desc:"Get real-time case updates on WhatsApp, email, or your client portal." },
];

export default function NRIBanner() {
  return (
    <section id="nri" className="section reveal">
      <div className="container">
        <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-16" style={{ background:"linear-gradient(135deg,rgba(201,168,76,0.07) 0%,rgba(201,168,76,0.02) 100%)", border:"1px solid rgba(201,168,76,0.18)" }}>
          {/* Decorative */}
          <div className="absolute top-0 right-0 w-72 h-72 rounded-full pointer-events-none" style={{ background:"radial-gradient(circle,rgba(201,168,76,0.10) 0%,transparent 70%)", transform:"translate(30%,-30%)" }} />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full pointer-events-none" style={{ background:"radial-gradient(circle,rgba(99,130,201,0.08) 0%,transparent 70%)", transform:"translate(-30%,30%)" }} />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="eyebrow mb-5">NRI Specialists</div>
              <h2 className="section-title mb-5">
                Managing Indian Legal Matters <span className="gold-text">From Abroad?</span>
              </h2>
              <p className="mb-8" style={{ color:"rgba(255,255,255,0.50)", lineHeight:1.8, fontSize:"0.95rem" }}>
                LegalPrime has been the go-to legal partner for Non-Resident Indians since 2010. 
                We handle everything — property, marriage, attestation and more — while you stay wherever you are.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-gold px-6 py-3.5 rounded-xl text-sm">
                  Talk to NRI Expert →
                </a>
                <a href="#contact" className="btn-ghost px-6 py-3.5 rounded-xl text-sm">
                  Learn More
                </a>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {NRI_FEATURES.map((f, i) => (
                <div key={i} className="rounded-2xl p-5" style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)" }}>
                  <div className="text-2xl mb-3">{f.icon}</div>
                  <div className="text-sm font-semibold text-white mb-1.5">{f.title}</div>
                  <div className="text-xs leading-relaxed" style={{ color:"rgba(255,255,255,0.42)" }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
