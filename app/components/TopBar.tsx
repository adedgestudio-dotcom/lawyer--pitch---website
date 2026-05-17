import { PHONE_1, EMAIL, WA_URL } from "@/app/lib/data";
import WaIcon from "./WaIcon";

export default function TopBar() {
  return (
    <div className="relative z-50 border-b" style={{ borderColor: "rgba(201,168,76,0.14)", background: "rgba(6,8,15,0.92)" }}>
      <div className="container flex items-center justify-between py-2.5 gap-4 flex-wrap">
        <div className="flex items-center gap-5 text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
          <a href={`tel:${PHONE_1.replace(/\s/g,"")}`} className="hover:text-white transition-colors flex items-center gap-1.5">
            <span>📲</span> {PHONE_1}
          </a>
          <span className="hidden sm:block" style={{ color: "rgba(255,255,255,0.12)" }}>|</span>
          <a href={`mailto:${EMAIL}`} className="hidden sm:flex hover:text-white transition-colors items-center gap-1.5">
            <span>✉️</span> {EMAIL}
          </a>
        </div>
        <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-wa px-3 py-1.5 text-xs rounded-full">
          <WaIcon size={13} /> WhatsApp Us
        </a>
      </div>
    </div>
  );
}
