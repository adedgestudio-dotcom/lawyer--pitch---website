"use client";
import { WA_URL, PHONE_1, PHONE_2 } from "@/app/lib/data";
import WaIcon from "@/app/components/WaIcon";

export default function Hero() {
  const handleBook = () => {
    window.open(
      `${WA_URL}?text=${encodeURIComponent(
        "Hello LegalPrime, I'd like to book a free consultation."
      )}`,
      "_blank"
    );
  };

  return (
    <section
      className="relative overflow-hidden"
      style={{
        minHeight: "calc(100vh - 110px)",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="mesh-bg" />
      <div className="grid-lines" />

      {/* Decorative vertical gold rule */}
      <div
        className="hidden lg:block absolute left-0 top-0 bottom-0 w-px"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(201,168,76,0.25) 30%, rgba(201,168,76,0.25) 70%, transparent)",
        }}
      />

      <div className="container relative z-10 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left copy */}
        <div>
          {/* Badge */}
          <div
            className="hero-a1 inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8 text-xs font-semibold"
            style={{
              background: "rgba(201,168,76,0.10)",
              border: "1px solid rgba(201,168,76,0.22)",
              color: "var(--gold-lt)",
              letterSpacing: "0.05em",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full pulse-gold"
              style={{ background: "var(--gold)" }}
            />
            Trusted by 500+ clients across India &amp; abroad
          </div>

          {/* Headline */}
          <h1
            className="hero-a2 font-display font-bold text-white mb-6"
            style={{
              fontSize: "clamp(2.8rem,5.5vw,4.2rem)",
              lineHeight: 1.08,
              fontFamily: "Playfair Display,serif",
            }}
          >
            Chennai&apos;s Most
            <br />
            <span className="gold-text">Trusted</span>
            <br />
            Legal Firm
          </h1>

          <p
            className="hero-a3 mb-10 max-w-[460px]"
            style={{
              fontSize: "1.05rem",
              lineHeight: 1.75,
              color: "rgba(255,255,255,0.52)",
            }}
          >
            Expert legal services for property, NRI matters, attestation,
            corporate law and more. We make complex legal processes simple, fast
            and stress-free.
          </p>

          {/* CTAs */}
          <div className="hero-a4 flex flex-wrap gap-3 mb-14">
            <a
              href="#booking"
              className="btn-gold px-7 py-3.5 rounded-xl text-sm"
            >
              Book Free Consultation →
            </a>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa px-6 py-3.5 rounded-xl text-sm"
            >
              <WaIcon size={16} /> Chat on WhatsApp
            </a>
          </div>

          {/* Stats */}
          <div className="hero-a5 grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-6">
            {[
              { val: "15+", lbl: "Years Experience" },
              { val: "500+", lbl: "Cases Won" },
              { val: "4.9★", lbl: "Google Rating" },
              { val: "88+", lbl: "Reviews" },
            ].map((s, i) => (
              <div key={i} className="stat-item text-center sm:text-left">
                <div
                  className="font-display font-bold text-white"
                  style={{
                    fontSize: "2.1rem",
                    lineHeight: 1,
                    fontFamily: "Playfair Display,serif",
                  }}
                >
                  {s.val.endsWith("★") ? (
                    <>
                      {s.val.slice(0, -1)}
                      <span style={{ color: "var(--gold)" }}>★</span>
                    </>
                  ) : (
                    <>
                      {s.val.slice(0, -1)}
                      <span style={{ color: "var(--gold)" }}>+</span>
                    </>
                  )}
                </div>
                <div
                  className="text-xs mt-1.5 whitespace-nowrap"
                  style={{
                    color: "rgba(255,255,255,0.40)",
                    letterSpacing: "0.04em",
                  }}
                >
                  {s.lbl}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Booking card */}
        <div
          id="booking"
          className="hero-a3 relative rounded-2xl overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.032)",
            border: "1px solid rgba(255,255,255,0.09)",
            backdropFilter: "blur(32px)",
          }}
        >
          {/* Gold top border accent */}
          <div
            className="h-0.5 w-full"
            style={{
              background: "linear-gradient(90deg, var(--gold), transparent)",
            }}
          />

          <div className="p-7 sm:p-9">
            <div
              className="mb-1 text-xs font-semibold"
              style={{
                color: "var(--gold)",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              Free consultation
            </div>
            <h2
              className="font-display text-2xl text-white mb-1.5"
              style={{ fontFamily: "Playfair Display,serif" }}
            >
              Book an Appointment
            </h2>
            <p
              className="text-xs mb-7"
              style={{ color: "rgba(255,255,255,0.38)" }}
            >
              Expert advice within 24 hours — no obligation
            </p>

            <label className="lp-label">Service needed</label>
            <select className="lp-input mb-4">
              <option value="">Select a service...</option>
              {[
                "NRI Legal Services",
                "Property Registration",
                "Certificate Attestation",
                "HRD / MEA Attestation",
                "Corporate Legal Support",
                "Marriage Registration",
                "Trademark Services",
                "ITR / Auditing",
                "Legal Drafting",
                "Legal Divorce",
              ].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div>
                <label className="lp-label">Your name</label>
                <input
                  className="lp-input"
                  type="text"
                  placeholder="Full name"
                />
              </div>
              <div>
                <label className="lp-label">Phone number</label>
                <input
                  className="lp-input"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
            </div>

            <label className="lp-label">Preferred date</label>
            <input
              className="lp-input mb-6"
              type="date"
              min={new Date().toISOString().split("T")[0]}
            />

            <button
              className="btn-gold w-full py-3.5 rounded-xl text-sm"
              onClick={handleBook}
            >
              Book Free Consultation →
            </button>

            <p
              className="text-center text-xs mt-4"
              style={{ color: "rgba(255,255,255,0.35)" }}
            >
              📞 Or call:{" "}
              <a
                href={`tel:${PHONE_1.replace(/\s/g, "")}`}
                className="hover:text-white transition-colors"
              >
                {PHONE_1}
              </a>
              {" · "}
              <a
                href={`tel:${PHONE_2.replace(/\s/g, "")}`}
                className="hover:text-white transition-colors"
              >
                {PHONE_2}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
