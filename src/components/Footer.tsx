import { MapPin, Phone, Mail, Clock, ArrowRight, Heart } from "lucide-react";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
import Logo from "./Logo";
import PaymentQrSection from "./PaymentQrSection";
import type { PageKey } from "./Navbar";
import type { Variant } from "../themes";
import type { NavigateOptions } from "../App";
import { FOUNDATION_PROFILE } from "../data/content";

interface Props {
  variant: Variant;
  onNavigate: (p: PageKey, options?: NavigateOptions) => void;
}

export default function Footer({ variant, onNavigate }: Props) {
  const accent = "text-[#93C5FD]";
  const accentBg = "bg-white text-[#041A3B] hover:bg-[#EFF6FF]";

  return (
    <footer className="bg-[#041A3B] relative overflow-hidden text-white">
      {/* decorative wave top */}
      <svg viewBox="0 0 1440 60" className="block w-full text-white" preserveAspectRatio="none" style={{ height: 46 }}>
        <path
          d="M0,0 L1440,0 L1440,12 C1200,52 960,58 720,34 C480,10 240,8 0,34 Z"
          fill="currentColor"
        />
      </svg>

      <div className="mx-auto max-w-7xl px-5 pb-10 pt-6 sm:px-8">
        {/* Global QR Donation section visible on every page */}
        <div className="mb-10">
          <PaymentQrSection variant={variant} onNavigate={onNavigate} />
        </div>

        <div className="grid gap-10 border-t border-white/10 pt-10 md:grid-cols-2 lg:grid-cols-4">
          {/* brand */}
          <div>
            <div className="inline-block rounded-2xl bg-white p-3">
              <Logo size={64} variant="mark" />
            </div>
            <p className="mt-4 text-lg font-black tracking-wide">
              VEENA PALIWAL <span className={accent}>FOUNDATION</span>
            </p>
            <p className="mt-1 text-[11px] font-bold tracking-[0.3em] text-white/50">
              TOGETHER FOR A BETTER TOMORROW
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Seva · Empowerment · Transformation — serving health, education, environment, justice and
              community care in New Delhi. Open to CSR partnerships, grants &amp; community support.
            </p>
            <div className="mt-4 flex gap-2">
              <a
                href="https://www.instagram.com/veenapaliwalfoundation/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white/25"
                aria-label="Instagram @veenapaliwalfoundation"
              >
                <InstagramIcon className="h-4 w-4" /> @veenapaliwalfoundation
              </a>
            </div>
          </div>

          {/* explore */}
          <div>
            <p className="text-xs font-black tracking-[0.3em] text-white/50">EXPLORE</p>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              {(
                [
                  ["home", "Home"],
                  ["about", "About Us"],
                  ["programs", "Our Work & Programs"],
                  ["volunteer", "Volunteer With Us"],
                  ["gallery", "Gallery"],
                  ["contact", "Contact Us"],
                ] as [PageKey, string][]
              ).map(([key, label]) => (
                <li key={key}>
                  <button
                    onClick={() => onNavigate(key)}
                    className="group flex items-center gap-2 text-white/75 transition hover:text-white"
                  >
                    <ArrowRight className={`h-3.5 w-3.5 ${accent} transition-transform group-hover:translate-x-1`} />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* pillars */}
          <div>
            <p className="text-xs font-black tracking-[0.3em] text-white/50">OUR FIVE PILLARS</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {[
                { id: "health", label: "Health & Wellness" },
                { id: "environment", label: "Environmental Sustainability" },
                { id: "education", label: "Education & Skill Development" },
                { id: "legal", label: "Legal Aid & Advocacy" },
                { id: "livelihood", label: "Livelihoods & Microfinance" },
              ].map((p) => (
                <li key={p.id} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#60A5FA]" />
                  <button onClick={() => onNavigate("programs", { programId: p.id })} className="text-left hover:text-white">
                    {p.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div>
            <p className="text-xs font-black tracking-[0.3em] text-white/50">REACH US</p>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex gap-2.5">
                <MapPin className={`h-4 w-4 shrink-0 ${accent}`} />
                {FOUNDATION_PROFILE.address}
              </li>
              <li className="flex gap-2.5">
                <Phone className={`h-4 w-4 shrink-0 ${accent}`} />
                <a href="tel:+919217967977" className="hover:text-white">+91 9217967977</a>
              </li>
              <li className="flex gap-2.5">
                <Mail className={`h-4 w-4 shrink-0 ${accent}`} />
                <a href="mailto:veenapaliwalfoundation.2@gmail.com" className="break-all hover:text-white">
                  veenapaliwalfoundation.2@gmail.com
                </a>
              </li>
              <li className="flex gap-2.5">
                <Clock className={`h-4 w-4 shrink-0 ${accent}`} /> Mon – Sat · 10:00 AM – 2:00 PM
              </li>
            </ul>
            <button
              onClick={() => onNavigate("contact")}
              className={`mt-4 w-full rounded-xl px-4 py-3 text-sm font-black tracking-wide transition-transform hover:-translate-y-0.5 ${accentBg}`}
            >
              CONTACT US
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {FOUNDATION_PROFILE.legalName}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <Heart className="h-3.5 w-3.5 fill-[#60A5FA] text-[#60A5FA]" /> for a better tomorrow
          </p>
        </div>
      </div>
    </footer>
  );
}
