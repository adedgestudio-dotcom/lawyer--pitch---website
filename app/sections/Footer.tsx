import Image from "next/image";
import { LOGO_URL, PHONE_1, PHONE_2, EMAIL, WA_URL } from "@/app/lib/data";
import WaIcon from "@/app/components/WaIcon";

const SVC_LINKS = [
  {
    label: "NRI Legal Services",
    href: "https://legalprime.in/nri-property-registration/",
  },
  {
    label: "Certificate Attestation",
    href: "https://legalprime.in/certificate-attestation/",
  },
  {
    label: "Property Services",
    href: "https://legalprime.in/property-registration/",
  },
  {
    label: "Corporate Legal",
    href: "https://legalprime.in/legal-b2b-services-chennai/",
  },
  { label: "Trademark", href: "https://legalprime.in/trademark/" },
  { label: "ITR & Auditing", href: "https://legalprime.in/income-tax-return/" },
];

export default function Footer() {
  return (
    <>
      {/* Divider before footer */}
      <div
        className="w-full"
        style={{ marginTop: "80px", marginBottom: "42px" }}
      >
        <div className="container">
          <div
            className="h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)",
            }}
          />
        </div>
      </div>

      <footer
        className="relative"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,8,15,0.5) 0%, rgba(6,8,15,0.98) 100%)",
        }}
      >
        <div className="container py-20 pb-12">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
            {/* Brand - Takes more space */}
            <div className="lg:col-span-5">
              <Image
                src={LOGO_URL}
                alt="LegalPrime"
                width={200}
                height={62}
                className="h-16 w-auto mb-6"
              />
              <p
                className="text-sm leading-relaxed mb-8 max-w-md"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                Chennai's most trusted legal firm. Expert legal services for
                property, NRI matters, attestation and corporate law. Madras
                High Court Advocates with 15+ years of experience.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all hover:scale-105"
                  style={{
                    background: "rgba(37,211,102,0.15)",
                    border: "1px solid rgba(37,211,102,0.3)",
                    color: "#4ADE80",
                  }}
                >
                  <WaIcon size={18} /> WhatsApp
                </a>
                <a
                  href={`tel:${PHONE_1.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all hover:scale-105"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.7)",
                  }}
                >
                  📞 Call Us
                </a>
              </div>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h4 className="text-base font-bold text-white mb-6 tracking-wide">
                Services
              </h4>
              <div className="flex flex-col gap-3">
                {SVC_LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm transition-colors hover:text-[#C9A84C] hover:translate-x-1 transition-transform"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  >
                    → {l.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="lg:col-span-4">
              <h4 className="text-base font-bold text-white mb-6 tracking-wide">
                Contact Us
              </h4>
              <div className="flex flex-col gap-4">
                <div>
                  <div
                    className="text-xs font-semibold uppercase tracking-wider mb-2"
                    style={{ color: "rgba(201,168,76,0.8)" }}
                  >
                    Phone
                  </div>
                  <a
                    href={`tel:${PHONE_1.replace(/\s/g, "")}`}
                    className="text-sm block transition-colors hover:text-[#C9A84C]"
                    style={{ color: "rgba(255,255,255,0.6)" }}
                  >
                    {PHONE_1}
                  </a>
                  <a
                    href={`tel:${PHONE_2.replace(/\s/g, "")}`}
                    className="text-sm block transition-colors hover:text-[#C9A84C]"
                    style={{ color: "rgba(255,255,255,0.6)" }}
                  >
                    {PHONE_2}
                  </a>
                </div>
                <div>
                  <div
                    className="text-xs font-semibold uppercase tracking-wider mb-2"
                    style={{ color: "rgba(201,168,76,0.8)" }}
                  >
                    Email
                  </div>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-sm transition-colors hover:text-[#C9A84C]"
                    style={{ color: "rgba(255,255,255,0.6)" }}
                  >
                    {EMAIL}
                  </a>
                </div>
                <div>
                  <div
                    className="text-xs font-semibold uppercase tracking-wider mb-2"
                    style={{ color: "rgba(201,168,76,0.8)" }}
                  >
                    Location
                  </div>
                  <p
                    className="text-sm"
                    style={{ color: "rgba(255,255,255,0.6)" }}
                  >
                    Chennai, Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div
            className="pt-8 pb-4 border-t"
            style={{ borderColor: "rgba(255,255,255,0.08)" }}
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col items-center md:items-start gap-3 text-center md:text-left w-full md:w-auto">
                <p
                  className="text-sm"
                  style={{ color: "rgba(255,255,255,0.4)" }}
                >
                  © {new Date().getFullYear()} LegalPrime. All rights reserved.
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href="https://legalprime.in/"
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    Privacy
                  </a>
                  <span style={{ color: "rgba(255,255,255,0.2)" }}>·</span>
                  <a
                    href="https://legalprime.in/"
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    Terms
                  </a>
                </div>
              </div>

              {/* Made by Zorivo - Prominent */}
              <a
                href="https://portfolio-zorivo.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative"
              >
                <div
                  className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all group-hover:scale-105"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <span
                    className="text-xs font-medium"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  >
                    Crafted by
                  </span>
                  <span className="text-base font-bold tracking-wide bg-gradient-to-r from-[#C9A84C] to-[#E2C97E] bg-clip-text text-transparent">
                    ZORIVO
                  </span>
                  <span
                    className="text-xs font-medium"
                    style={{ color: "rgba(255,255,255,0.3)" }}
                  >
                    · Portfolio →
                  </span>
                </div>
                <div
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity blur-xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(201,168,76,0.2), transparent)",
                  }}
                />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
