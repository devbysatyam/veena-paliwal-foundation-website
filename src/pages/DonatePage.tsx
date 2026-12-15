import { HeartHandshake, ShieldCheck, Users, Sparkles, ArrowRight } from "lucide-react";
import { PageHero, Reveal, SectionHeading } from "../components/ui";
import PaymentQrSection from "../components/PaymentQrSection";
import { THEMES, type Variant } from "../themes";
import { useSiteMedia } from "../context/SiteMediaContext";
import type { PageKey } from "../components/Navbar";
import type { NavigateOptions } from "../App";

interface Props {
  variant: Variant;
  onNavigate: (p: PageKey, options?: NavigateOptions) => void;
}

export default function DonatePage({ variant, onNavigate }: Props) {
  const t = THEMES[variant];
  const isA = variant === "A";
  const { slots } = useSiteMedia();

  return (
    <div className={`${t.pageBg} transition-colors duration-500`}>
      <PageHero
        variant={variant}
        eyebrow="SUPPORT OUR SEVA · CONTRIBUTE"
        title={
          isA ? (
            <>
              Empower a family, <em className="text-[#93C5FD]">lift a community</em>
            </>
          ) : (
            <>Empower a family, lift a community 🤝</>
          )
        }
        subtitle="Support free education kits, health camps, plantation drives, and community care across Delhi NCR through a direct QR contribution or CSR partnership."
        image={slots.contactHero || slots.programsHero}
      />

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <Reveal>
          <PaymentQrSection variant={variant} onNavigate={onNavigate} />
        </Reveal>

        {/* Other ways to contribute */}
        <div className="mt-14">
          <SectionHeading
            variant={variant}
            eyebrow="MORE WAYS TO HELP"
            title={
              <>
                Partner, volunteer or <span className="text-[#1D4ED8]">support in kind</span>
              </>
            }
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "CSR & Institutional Grants",
                text: "Collaborate on school study kits, community health camps, or urban plantation drives with full documentation.",
                cta: "DISCUSS CSR",
                page: "contact" as PageKey,
              },
              {
                icon: Sparkles,
                title: "In-Kind Supplies",
                text: "Contribute notebooks, textbooks, first-aid kits, native saplings, or tailoring & skill-centre material.",
                cta: "OFFER SUPPLIES",
                page: "contact" as PageKey,
              },
              {
                icon: Users,
                title: "Volunteer Your Time",
                text: "Join as a teacher, doctor, legal guide, or neighbourhood field volunteer across our five pillars.",
                cta: "JOIN AS VOLUNTEER",
                page: "volunteer" as PageKey,
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div
                  className={`flex h-full flex-col justify-between border bg-white p-6 shadow-md transition hover:-translate-y-0.5 hover:shadow-xl ${t.cardBorder} ${
                    isA ? "rounded-2xl" : "rounded-3xl"
                  }`}
                >
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#041A3B] text-white shadow">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <h3 className={`mt-4 text-lg font-black ${t.primaryText}`}>{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.page)}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-black tracking-wide text-[#1D4ED8] hover:underline"
                  >
                    {item.cta} <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Bottom strip */}
        <Reveal delay={0.1}>
          <div
            className={`mt-12 flex flex-col items-start justify-between gap-4 bg-gradient-to-r p-7 text-white sm:flex-row sm:items-center sm:p-9 ${t.gradientCta} ${
              isA ? "rounded-2xl" : "rounded-[2rem]"
            }`}
          >
            <div className="flex items-start gap-3.5">
              <HeartHandshake className="mt-1 h-7 w-7 shrink-0 text-[#93C5FD]" />
              <div>
                <p className={`text-xl font-bold sm:text-2xl ${t.displayFont}`}>
                  Questions before contributing?
                </p>
                <p className="mt-1 text-sm text-white/80">
                  Reach our New Delhi office directly on +91 9217967977 or veenapaliwalfoundation.2@gmail.com.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className={`shrink-0 px-6 py-3 text-sm font-black shadow-lg ${t.btnAccent} ${
                isA ? "rounded-md" : "rounded-full"
              }`}
            >
              CONTACT US
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
