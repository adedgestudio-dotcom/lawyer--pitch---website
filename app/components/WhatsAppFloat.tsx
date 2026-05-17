import { WA_URL } from "@/app/lib/data";
import WaIcon from "./WaIcon";

export default function WhatsAppFloat() {
  return (
    <a
      href={`${WA_URL}?text=Hello%20LegalPrime%2C%20I%20need%20legal%20assistance.`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="wa-float fixed z-50 flex items-center justify-center rounded-full"
      style={{ bottom:"28px", right:"22px", width:"56px", height:"56px", background:"linear-gradient(135deg,#25D366,#1DA851)" }}
    >
      <WaIcon size={28} />
    </a>
  );
}
