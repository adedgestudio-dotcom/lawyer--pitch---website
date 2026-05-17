"use client";
import { useState } from "react";
import { PHONE_1, PHONE_2, EMAIL, WA_URL } from "@/app/lib/data";
import WaIcon from "@/app/components/WaIcon";
import { Button } from "@/app/components/Button";
import { SectionTitle, GoldText, Eyebrow } from "@/app/components/Typography";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    const name =
      (document.getElementById("cn") as HTMLInputElement)?.value || "";
    const phone =
      (document.getElementById("cp") as HTMLInputElement)?.value || "";
    const service =
      (document.getElementById("cs") as HTMLSelectElement)?.value || "";
    const msg =
      (document.getElementById("cm") as HTMLTextAreaElement)?.value || "";
    if (!name) {
      alert("Please enter your name.");
      return;
    }
    const text = `Hello LegalPrime!%0AName: ${encodeURIComponent(
      name
    )}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(
      service
    )}%0AMessage: ${encodeURIComponent(msg)}`;
    window.open(`${WA_URL}?text=${text}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <section
      id="contact"
      className="section reveal"
      style={{ paddingTop: "64px" }}
    >
      <style jsx>{`
        @media (max-width: 639px) {
          section {
            padding-top: 48px !important;
          }
        }
      `}</style>
      <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-18">
        {/* Heading Section - Full Width */}
        <div className="mb-8 lg:mb-16">
          <Eyebrow className="mb-5">Reach us</Eyebrow>
          <SectionTitle className="mb-4">
            Get in <GoldText>Touch</GoldText>
          </SectionTitle>
          <p
            className="text-sm max-w-2xl"
            style={{ color: "rgba(255,255,255,0.45)", lineHeight: 1.8 }}
          >
            Whether you have a simple question or a complex legal matter — our
            team is ready to help. Reach us via call, email or WhatsApp for the
            fastest response.
          </p>
        </div>

        {/* Two Column Layout - Cards and Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-start">
          {/* Left - Contact Cards */}
          <div>
            {[
              {
                icon: "📞",
                label: "Call us directly",
                href: `tel:${PHONE_1.replace(/\s/g, "")}`,
                text: `${PHONE_1} · ${PHONE_2}`,
                color: "rgba(123,156,255,0.12)",
                borderColor: "rgba(123,156,255,0.22)",
              },
              {
                icon: "📧",
                label: "Email us",
                href: `mailto:${EMAIL}`,
                text: EMAIL,
                color: "rgba(123,156,255,0.12)",
                borderColor: "rgba(123,156,255,0.22)",
              },
              {
                icon: "📍",
                label: "Office location",
                href: "#",
                text: "Chennai, Tamil Nadu, India",
                color: "rgba(123,156,255,0.12)",
                borderColor: "rgba(123,156,255,0.22)",
              },
            ].map((c, i) => (
              <div
                key={i}
                className="block p-4 mb-4 rounded-xl border border-white/8 bg-white/2 hover:bg-white/4 hover:border-white/15 transition-all"
                style={{ height: "96px" }}
              >
                <a
                  href={c.href}
                  className="flex items-center gap-4 group"
                  style={{ height: "100%" }}
                >
                  <div
                    className="w-14 h-14 shrink-0 rounded-xl flex items-center justify-center text-2xl transition-all group-hover:scale-105"
                    style={{
                      background: c.color,
                      border: `1px solid ${c.borderColor}`,
                    }}
                  >
                    {c.icon}
                  </div>
                  <div className="flex flex-col justify-center flex-1">
                    <div
                      className="text-xs mb-1.5 font-medium"
                      style={{ color: "rgba(255,255,255,0.45)" }}
                    >
                      {c.label}
                    </div>
                    <div className="text-sm font-semibold text-white transition-colors group-hover:text-(--gold-lt)">
                      {c.text}
                    </div>
                  </div>
                </a>
              </div>
            ))}

            <div
              className="block p-4 rounded-xl border border-white/8 bg-white/2 hover:bg-white/4 hover:border-white/15 transition-all"
              style={{ height: "96px" }}
            >
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
                style={{ height: "100%" }}
              >
                <div
                  className="w-14 h-14 shrink-0 rounded-xl flex items-center justify-center transition-all group-hover:scale-105"
                  style={{
                    background: "rgba(37,211,102,0.12)",
                    border: "1px solid rgba(37,211,102,0.25)",
                  }}
                >
                  <WaIcon size={24} />
                </div>
                <div className="flex flex-col justify-center flex-1">
                  <div
                    className="text-xs mb-1.5 font-medium"
                    style={{ color: "rgba(255,255,255,0.45)" }}
                  >
                    WhatsApp (fastest response)
                  </div>
                  <div className="text-sm font-semibold text-white transition-colors group-hover:text-green-300">
                    {PHONE_1}
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right — Form */}
          <div
            className="relative rounded-2xl p-8 sm:p-10"
            style={{
              background: "rgba(255,255,255,0.032)",
              border: "1px solid rgba(255,255,255,0.09)",
            }}
          >
            <div
              className="h-0.5 absolute top-0 left-8 right-8 rounded-b"
              style={{
                background:
                  "linear-gradient(90deg,transparent,#C9A84C,transparent)",
              }}
            />
            <h3 className="font-['Playfair_Display',serif] text-2xl text-white mb-7">
              Send a Message
            </h3>

            <label className="block text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-white/40 mb-2">
              Full name
            </label>
            <input
              id="cn"
              className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3.5 text-white text-sm outline-none transition-all focus:border-[#C9A84C]/50 focus:shadow-[0_0_0_3px_rgba(201,168,76,0.08)] placeholder:text-white/20 mb-4"
              type="text"
              placeholder="Your full name"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div>
                <label className="block text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-white/40 mb-2">
                  Phone
                </label>
                <input
                  id="cp"
                  className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3.5 text-white text-sm outline-none transition-all focus:border-[#C9A84C]/50 focus:shadow-[0_0_0_3px_rgba(201,168,76,0.08)] placeholder:text-white/20"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div>
                <label className="block text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-white/40 mb-2">
                  Service
                </label>
                <select
                  id="cs"
                  className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3.5 text-white text-sm outline-none transition-all focus:border-[#C9A84C]/50 focus:shadow-[0_0_0_3px_rgba(201,168,76,0.08)]"
                >
                  <option value="">Select service</option>
                  {[
                    "NRI Services",
                    "Attestation",
                    "Property",
                    "Corporate",
                    "Marriage",
                    "Trademark",
                    "Other",
                  ].map((o) => (
                    <option key={o} className="bg-[#0C1120]">
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label className="block text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-white/40 mb-2">
              Message
            </label>
            <textarea
              id="cm"
              className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3.5 text-white text-sm outline-none transition-all focus:border-[#C9A84C]/50 focus:shadow-[0_0_0_3px_rgba(201,168,76,0.08)] placeholder:text-white/20 resize-vertical min-h-[110px] mb-6"
              rows={3}
              placeholder="Briefly describe your legal need..."
            />

            <Button
              variant="gold"
              onClick={handleSend}
              className="w-full py-4 px-6"
            >
              Send via WhatsApp →
            </Button>

            {sent && (
              <div
                className="mt-4 text-center text-sm py-3.5 px-4 rounded-xl font-semibold"
                style={{
                  background: "rgba(74,222,128,0.08)",
                  border: "1px solid rgba(74,222,128,0.22)",
                  color: "#4ADE80",
                }}
              >
                ✓ Sent! We&apos;ll respond within 24 hours.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
