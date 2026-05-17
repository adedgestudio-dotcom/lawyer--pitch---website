export default function ClientPortal() {
  const cases = [
    { title:"NRI Property Registration",  sub:"Document verification in progress · Updated today", pill:"Active",  pillClass:"pill-active" },
    { title:"HRD Attestation — Degree",   sub:"Submitted to HRD Dept · 3 days ago",                pill:"Pending", pillClass:"pill-pending" },
    { title:"Marriage Registration",       sub:"Certificate ready for collection",                  pill:"Done ✓",  pillClass:"pill-done" },
  ];

  return (
    <section id="portal" className="section reveal">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">
        {/* Left */}
        <div>
          <div className="eyebrow mb-5">New Feature</div>
          <h2 className="section-title mb-5">
            Your Personal<br /><span className="gold-text">Client Portal</span>
          </h2>
          <p className="mb-8" style={{ color:"rgba(255,255,255,0.47)", lineHeight:1.8, fontSize:"0.95rem" }}>
            No more calling to check case status. Login anytime to see exactly where your case stands,
            upload documents securely and communicate with your lawyer — all in one place.
          </p>

          <div className="flex flex-col gap-3 mb-9">
            {[
              "Track case status in real time",
              "Upload documents securely from anywhere",
              "Get instant WhatsApp and email updates",
              "View and download completed certificates",
              "NRI clients can manage everything remotely",
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background:"rgba(74,222,128,0.14)", border:"1px solid rgba(74,222,128,0.28)", color:"#4ADE80" }}>✓</div>
                <span className="text-sm" style={{ color:"rgba(255,255,255,0.68)" }}>{f}</span>
              </div>
            ))}
          </div>
          <a href="#contact" className="btn-gold px-6 py-3.5 rounded-xl text-sm">Request Portal Access →</a>
        </div>

        {/* Right — mockup */}
        <div className="rounded-2xl overflow-hidden" style={{ background:"rgba(12,17,32,0.85)", border:"1px solid rgba(255,255,255,0.09)", boxShadow:"0 32px 80px rgba(0,0,0,0.5)" }}>
          {/* Window chrome */}
          <div className="flex items-center gap-2 px-5 py-3.5" style={{ background:"rgba(255,255,255,0.04)", borderBottom:"1px solid rgba(255,255,255,0.08)" }}>
            <div className="w-3 h-3 rounded-full" style={{ background:"#F87171" }} />
            <div className="w-3 h-3 rounded-full" style={{ background:"#E2C97E" }} />
            <div className="w-3 h-3 rounded-full" style={{ background:"#4ADE80" }} />
            <span className="ml-2 text-xs" style={{ color:"rgba(255,255,255,0.35)" }}>legalprime.in/portal</span>
          </div>

          <div className="p-6 sm:p-7">
            <div className="text-xs mb-1" style={{ color:"rgba(255,255,255,0.38)" }}>Good morning,</div>
            <div className="font-display text-xl font-semibold text-white mb-6" style={{ fontFamily:"Playfair Display,serif" }}>Mohammed Anas</div>

            {cases.map((c, i) => (
              <div key={i} className="portal-card mb-3">
                <div>
                  <div className="text-sm font-medium text-white mb-1">{c.title}</div>
                  <div className="text-xs" style={{ color:"rgba(255,255,255,0.38)" }}>{c.sub}</div>
                </div>
                <span className={`${c.pillClass} text-xs font-semibold px-3 py-1.5 rounded-full whitespace-nowrap flex-shrink-0`}>{c.pill}</span>
              </div>
            ))}

            <div className="rounded-2xl p-4 text-center cursor-pointer transition-colors hover:bg-white/5 mt-2" style={{ border:"1px dashed rgba(201,168,76,0.25)", background:"rgba(201,168,76,0.04)" }}>
              <div className="text-sm text-white mb-1">📎 Upload documents</div>
              <div className="text-xs" style={{ color:"rgba(255,255,255,0.38)" }}>Click to upload or drag &amp; drop</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
