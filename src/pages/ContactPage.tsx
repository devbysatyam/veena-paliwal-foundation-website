import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, Phone, Mail, Clock, Send, CheckCircle2, ChevronDown,
  MessageCircleHeart, HandHeart, CalendarCheck, Loader2, AlertCircle, AtSign, ArrowRight, QrCode,
} from "lucide-react";
import { Reveal, SectionHeading, PageHero } from "../components/ui";
import { THEMES, type Variant } from "../themes";
import { FOUNDATION_PROFILE } from "../data/content";
import { useSiteMedia } from "../context/SiteMediaContext";
import type { PageKey } from "../components/Navbar";
import type { NavigateOptions } from "../App";
import {
  CONTACT_SUBJECTS,
  isValidEmail,
  isValidPhoneNumber,
  submitContactForm,
  type ContactSubject,
} from "../services/contactApi";

const FAQS = [
  {
    q: "How can I request a workshop, camp or drive in New Delhi?",
    a: "Simply send us a message with your neighbourhood, school or organisation details. Our New Delhi team gets back to you promptly to plan dates together.",
  },
  {
    q: "Do you charge any fee for camps, tuitions or workshops?",
    a: "No. All Foundation services — health & first aid workshops, learning support, plantation drives, legal guidance and community care — are free for the community.",
  },
  {
    q: "Can our school, company or family support the Foundation through funding?",
    a: "Yes. We are open to grants, CSR partnerships and voluntary funding support to help expand our programmes in New Delhi. Choose 'Funding / CSR Partnership' in the subject dropdown and we will gladly connect.",
  },
  {
    q: "How do I volunteer as a teacher, doctor or helper?",
    a: "Visit our dedicated Volunteer section to choose your sector (Health, Environment, Education, Legal Aid, Livelihoods, or Local Community Support) and register directly. Small negotiable fees/honorariums can also be discussed if requested.",
  },
];

interface ContactFormState {
  name: string;
  phone: string;
  email: string;
  subject: ContactSubject;
  message: string;
  website: string;
}

const INITIAL_FORM: ContactFormState = {
  name: "",
  phone: "",
  email: "",
  subject: CONTACT_SUBJECTS[0],
  message: "",
  website: "",
};

export default function ContactPage({
  variant,
  onNavigate,
}: {
  variant: Variant;
  onNavigate?: (p: PageKey, options?: NavigateOptions) => void;
}) {
  const t = THEMES[variant];
  const isA = variant === "A";
  const { slots } = useSiteMedia();
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const set =
    (k: keyof ContactFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value = e.target.value;
      setForm((f) => ({ ...f, [k]: value }));
      if (errors[k]) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[k];
          return next;
        });
      }
      if (submitError) setSubmitError(null);
    };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const errs: Record<string, string> = {};
    const trimmedName = form.name.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      errs.name = "Please enter your full name (at least 2 characters).";
    } else if (trimmedName.length > 120) {
      errs.name = "Full name must be 120 characters or fewer.";
    }

    if (!isValidPhoneNumber(form.phone)) {
      errs.phone = "Enter a valid 10-digit Indian or international number.";
    }

    if (!isValidEmail(form.email)) {
      errs.email = "Enter a valid email or leave it blank.";
    }

    if (!CONTACT_SUBJECTS.includes(form.subject)) {
      errs.subject = "Please choose a valid subject.";
    }

    if (trimmedMessage.length < 5) {
      errs.message = "Please write at least a few words (5+ characters).";
    } else if (trimmedMessage.length > 2000) {
      errs.message = "Message must be 2000 characters or fewer.";
    }

    setErrors(errs);
    setSubmitError(null);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      await submitContactForm({
        website: form.website,
        full_name: trimmedName,
        mobile_number: form.phone,
        email: form.email,
        subject: form.subject,
        your_message: trimmedMessage,
      });
      setSent(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to send your message right now. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls = (bad?: string) =>
    `w-full border-2 bg-white px-4 py-3 text-sm font-medium text-slate-800 outline-none transition placeholder:text-slate-400 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70 ${
      isA ? "rounded-lg" : "rounded-2xl"
    } ${
      bad
        ? "border-red-400 focus:border-red-500"
        : isA
          ? "border-[#DCE4F0] focus:border-[#041A3B]"
          : "border-[#065F46]/15 focus:border-[#FF7A29]"
    }`;

  return (
    <div className={`${t.pageBg} transition-colors duration-500`}>
      <PageHero
        variant={variant}
        eyebrow="CONTACT US · WE REPLY FAST"
        title={isA ? <>Let's start a <em className="text-[#93C5FD]">conversation</em></> : <>Let's start a conversation 💬</>}
        subtitle="One page, one form, one promise — every message is read by our team in New Delhi."
        image={slots.contactHero}
      />

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          {/* left: info cards */}
          <div className="space-y-4">
            <SectionHeading
              variant={variant}
              align="center"
              eyebrow="REACH US DIRECTLY"
              title={<>Visit, call or <span className="text-[#1D4ED8]">write to us</span></>}
            />
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {[
                { icon: MapPin, h: "Our Address", p: FOUNDATION_PROFILE.address },
                { icon: Phone, h: "Call Us", p: "+91 9217967977" },
                { icon: Mail, h: "Email Us", p: "veenapaliwalfoundation.2@gmail.com" },
                { icon: Clock, h: "Open Hours", p: "Mon – Sat · 10:00 AM – 2:00 PM" },
                { icon: AtSign, h: "Instagram", p: "@veenapaliwalfoundation" },
              ].map((c, i) => (
                <Reveal key={c.h} delay={i * 0.06} className={i === 4 ? "sm:col-span-2 lg:col-span-1 xl:col-span-2" : ""}>
                  <div className="flex h-full gap-3.5 rounded-xl border border-[#DCE4F0] bg-white p-5 shadow-md">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#041A3B] text-white">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className={`text-[13px] font-black ${t.primaryText}`}>{c.h.toUpperCase()}</p>
                      <p className="mt-1 break-words text-[13.5px] leading-relaxed text-slate-600">{c.p}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* mini highlights */}
            <Reveal delay={0.15}>
              <div className={`grid grid-cols-3 gap-3 bg-gradient-to-r p-4 text-center text-white ${t.gradientCta} rounded-xl`}>
                {[
                  { icon: MessageCircleHeart, v: "Prompt", l: "Personal reply" },
                  { icon: HandHeart, v: "Open", l: "CSR & grants" },
                  { icon: CalendarCheck, v: "Mon–Sat", l: "New Delhi" },
                ].map((s) => (
                  <div key={s.l}>
                    <s.icon className="mx-auto h-5 w-5 opacity-80" />
                    <p className="mt-1 text-base font-black">{s.v}</p>
                    <p className="text-[10px] font-bold tracking-[0.2em] text-white/70">{s.l.toUpperCase()}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Direct QR Payment quick card */}
            {onNavigate && (
              <Reveal delay={0.18}>
                <button
                  type="button"
                  onClick={() => onNavigate("donate")}
                  className="group flex w-full items-center justify-between gap-4 rounded-xl border-2 border-[#BFDBFE] bg-[#EFF6FF] p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:shadow-md"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#041A3B] text-white shadow">
                      <QrCode className="h-5 w-5" />
                    </span>
                    <div>
                      <p className={`text-sm font-black ${t.primaryText}`}>
                        Support Directly via QR Code / UPI
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        Open our dedicated QR Payment section to contribute to education, health, or community seva.
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#1D4ED8] transition-transform group-hover:translate-x-1" />
                </button>
              </Reveal>
            )}

            {/* map-like card */}
            <Reveal delay={0.2}>
              <div className={`relative overflow-hidden border ${t.cardBorder} rounded-xl`}>
                {slots.contactRegion ? (
                  <img src={slots.contactRegion} alt="New Delhi region" className="h-44 w-full object-cover" />
                ) : (
                  <div className={`h-32 w-full bg-gradient-to-r ${t.gradientCta}`} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2 text-white">
                  <MapPin className="h-5 w-5 text-[#93C5FD]" />
                  <p className="text-[13px] font-bold">Serving communities across New Delhi &amp; NCR</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* right: form */}
          <Reveal delay={0.1}>
            <div className={`relative overflow-hidden border bg-white shadow-2xl ${t.cardBorder} ${isA ? "rounded-2xl" : "rounded-[2.5rem]"}`}>
              <div className={`px-6 py-5 text-white sm:px-8 ${isA ? "bg-[#041A3B]" : "bg-[#065F46]"}`}>
                <p className={`text-lg font-bold ${t.displayFont}`}>Send us a message</p>
                <p className="text-[13px] text-white/65">Fields marked * are required. We never share your details.</p>
              </div>

              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="ok"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center px-8 py-14 text-center"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.15 }}
                      className={`flex h-20 w-20 items-center justify-center rounded-full ${isA ? "bg-[#041A3B]" : "bg-[#065F46]"}`}
                    >
                      <CheckCircle2 className={`h-10 w-10 ${isA ? "text-[#93C5FD]" : "text-[#FFC93C]"}`} />
                    </motion.span>
                    <h3 className={`mt-5 text-2xl font-bold ${t.displayFont} ${t.primaryText}`}>
                      Thank you, {form.name.split(" ")[0] || "friend"}!
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
                      Your message about <strong>“{form.subject}”</strong> has been received. Our team will reach out on{" "}
                      <strong>{form.phone.trim()}</strong> within 1–2 working days.
                    </p>
                    <div className={`mt-5 w-full max-w-sm border p-4 text-left text-[13px] text-slate-600 ${isA ? "rounded-lg border-[#DCE4F0] bg-[#F4F8FF]" : "rounded-2xl border-[#065F46]/10 bg-[#F7FCF9]"}`}>
                      “{form.message.slice(0, 160)}{form.message.length > 160 ? "…" : ""}”
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setErrors({});
                        setSubmitError(null);
                        setForm(INITIAL_FORM);
                      }}
                      className={`mt-6 px-7 py-3 text-sm font-black ${t.btnGhost} border-2 ${isA ? "rounded-md" : "rounded-full"}`}
                    >
                      SEND ANOTHER MESSAGE
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={submit}
                    className="space-y-4 px-6 py-6 sm:px-8"
                    noValidate
                  >
                    {/* Honeypot field: must remain hidden (display:none) and empty */}
                    <div style={{ display: "none" }} aria-hidden="true">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        name="website"
                        type="text"
                        value={form.website}
                        onChange={set("website")}
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-full-name" className="mb-1.5 block text-xs font-black tracking-wide text-slate-700">FULL NAME *</label>
                        <input
                          id="contact-full-name"
                          name="full_name"
                          type="text"
                          autoComplete="name"
                          maxLength={120}
                          disabled={submitting}
                          value={form.name}
                          onChange={set("name")}
                          placeholder="e.g. Priya Sharma"
                          aria-invalid={Boolean(errors.name)}
                          className={inputCls(errors.name)}
                        />
                        {errors.name && <p className="mt-1 text-xs font-semibold text-red-500">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="contact-mobile-number" className="mb-1.5 block text-xs font-black tracking-wide text-slate-700">MOBILE NUMBER *</label>
                        <input
                          id="contact-mobile-number"
                          name="mobile_number"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          disabled={submitting}
                          value={form.phone}
                          onChange={set("phone")}
                          placeholder="10-digit mobile or +country code"
                          aria-invalid={Boolean(errors.phone)}
                          className={inputCls(errors.phone)}
                        />
                        {errors.phone && <p className="mt-1 text-xs font-semibold text-red-500">{errors.phone}</p>}
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-email" className="mb-1.5 block text-xs font-black tracking-wide text-slate-700">EMAIL (OPTIONAL)</label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          disabled={submitting}
                          value={form.email}
                          onChange={set("email")}
                          placeholder="you@example.com"
                          aria-invalid={Boolean(errors.email)}
                          className={inputCls(errors.email)}
                        />
                        {errors.email && <p className="mt-1 text-xs font-semibold text-red-500">{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-black tracking-wide text-slate-700">SUBJECT *</label>
                        <select
                          id="contact-subject"
                          name="subject"
                          disabled={submitting}
                          value={form.subject}
                          onChange={set("subject")}
                          aria-invalid={Boolean(errors.subject)}
                          className={inputCls(errors.subject)}
                        >
                          {CONTACT_SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                        {errors.subject && <p className="mt-1 text-xs font-semibold text-red-500">{errors.subject}</p>}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="mb-1.5 block text-xs font-black tracking-wide text-slate-700">YOUR MESSAGE *</label>
                      <textarea
                        id="contact-message"
                        name="your_message"
                        rows={5}
                        maxLength={2000}
                        disabled={submitting}
                        value={form.message}
                        onChange={set("message")}
                        placeholder="Tell us your neighbourhood / need / idea in a few lines…"
                        aria-invalid={Boolean(errors.message)}
                        className={`${inputCls(errors.message)} resize-none`}
                      />
                      <div className="mt-1 flex items-center justify-between">
                        {errors.message ? <p className="text-xs font-semibold text-red-500">{errors.message}</p> : <span />}
                        <p className="text-[11px] font-bold text-slate-400">{form.message.length}/2000</p>
                      </div>
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className={`flex items-start gap-2.5 border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700 ${
                          isA ? "rounded-lg" : "rounded-2xl"
                        }`}
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className={`group flex w-full items-center justify-center gap-2 px-6 py-4 text-sm font-black tracking-wide shadow-xl transition ${
                        submitting ? "cursor-not-allowed opacity-75" : "hover:-translate-y-0.5"
                      } ${t.btnPrimary} ${isA ? "rounded-lg" : "rounded-2xl"}`}
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> SENDING MESSAGE…
                        </>
                      ) : (
                        <>
                          SEND MESSAGE <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </button>
                    <p className="text-center text-[11px] leading-relaxed text-slate-400">
                      By sending, you agree to be contacted by the Foundation team. No spam, no sharing — only seva.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        {/* FAQ */}
        <div className="mx-auto mt-14 max-w-4xl">
          <SectionHeading
            variant={variant}
            eyebrow="BEFORE YOU ASK"
            title={isA ? <>Frequently asked <em className="text-[#1D4ED8]">questions</em></> : <>Frequently asked questions ❓</>}
          />
          <div className="mt-8 space-y-3">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <Reveal key={f.q} delay={i * 0.05}>
                  <div className={`overflow-hidden border bg-white shadow-sm ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-3xl"}`}>
                    <button onClick={() => setOpenFaq(open ? null : i)} className="flex w-full items-center gap-3 p-5 text-left">
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center text-sm font-black text-white ${isA ? "rounded-lg bg-[#041A3B]" : "rounded-xl bg-[#FF7A29]"}`}>Q</span>
                      <span className={`flex-1 text-[14.5px] font-bold ${t.primaryText}`}>{f.q}</span>
                      <ChevronDown className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {open && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                          <div className={`border-t px-5 py-4 pl-[4.25rem] text-sm leading-relaxed text-slate-600 ${t.cardBorder}`}>
                            <p>{f.a}</p>
                            {i === 3 && onNavigate && (
                              <button
                                type="button"
                                onClick={() => onNavigate("volunteer")}
                                className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[#041A3B] px-4 py-2 text-xs font-black tracking-wide text-white transition hover:bg-[#1D4ED8]"
                              >
                                OPEN VOLUNTEER SECTION <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
