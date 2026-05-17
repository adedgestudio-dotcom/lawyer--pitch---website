"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { LOGO_URL, WA_URL } from "@/app/lib/data";
import WaIcon from "./WaIcon";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#nri", label: "NRI" },
  { href: "#portal", label: "Client Portal" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className="sticky top-0 z-[100] transition-all duration-300"
      style={{
        background: scrolled ? "rgba(6,8,15,0.94)" : "rgba(6,8,15,0.72)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(28px)",
      }}
    >
      <div className="container h-[70px] flex items-center justify-between gap-6">
        {/* Logo */}
        <a href="#" className="flex-shrink-0 flex items-center">
          <Image
            src={LOGO_URL}
            alt="LegalPrime — Best Lawyers in Chennai"
            width={180}
            height={56}
            className="h-[52px] w-auto"
            priority
          />
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa px-4 py-2.5 rounded-xl"
          >
            <WaIcon size={15} /> WhatsApp
          </a>
          <a
            href="#booking"
            className="btn-gold px-5 py-2.5 rounded-xl text-sm"
          >
            Book Consultation
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden p-2 flex flex-col gap-1.5"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 rounded transition-all duration-300 ${
              open ? "w-5 rotate-45 translate-y-2" : "w-5"
            }`}
            style={{ background: "rgba(255,255,255,0.8)" }}
          />
          <span
            className={`block h-0.5 rounded transition-all duration-300 ${
              open ? "opacity-0 w-5" : "w-5"
            }`}
            style={{ background: "rgba(255,255,255,0.8)" }}
          />
          <span
            className={`block h-0.5 rounded transition-all duration-300 ${
              open ? "w-5 -rotate-45 -translate-y-2" : "w-4"
            }`}
            style={{ background: "rgba(255,255,255,0.8)" }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: open ? "480px" : "0",
          borderBottom: open ? "1px solid rgba(255,255,255,0.07)" : "none",
          background: "rgba(8,12,24,0.98)",
        }}
      >
        <div className="container py-4 flex flex-col gap-1">
          {LINKS.map((l, i, arr) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm py-3 transition-colors hover:text-white"
              style={{
                color: "rgba(255,255,255,0.5)",
                borderBottom:
                  i < arr.length - 1
                    ? "1px solid rgba(255,255,255,0.06)"
                    : "none",
              }}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <div className="flex gap-3 pt-3">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa flex-1 py-3 rounded-xl justify-center"
            >
              <WaIcon size={16} /> WhatsApp
            </a>
            <a
              href="#booking"
              className="btn-gold flex-1 py-3 rounded-xl text-sm justify-center"
              onClick={() => setOpen(false)}
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
