import { useState } from "react";
import {
  ArrowRight,
  Building,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  HeartHandshake,
  IndianRupee,
  Mail,
  Phone,
  QrCode,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { THEMES, type Variant } from "../themes";
import { useSiteMedia } from "../context/SiteMediaContext";
import {
  PAYMENT_CAUSES,
  PAYMENT_CONFIG,
  SUGGESTED_AMOUNTS,
} from "../data/paymentConfig";
import type { PageKey } from "./Navbar";
import type { NavigateOptions } from "../App";
import Logo from "./Logo";

interface Props {
  variant: Variant;
  onNavigate?: (p: PageKey, options?: NavigateOptions) => void;
}

export default function PaymentQrSection({ variant, onNavigate }: Props) {
  const t = THEMES[variant];
  const isA = variant === "A";
  const { slots } = useSiteMedia();

  const [selectedCauseId, setSelectedCauseId] = useState<string>(PAYMENT_CAUSES[0].id);
  const [selectedAmount, setSelectedAmount] = useState<number>(1100);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [copiedUpi, setCopiedUpi] = useState(false);

  const activeCause =
    PAYMENT_CAUSES.find((c) => c.id === selectedCauseId) || PAYMENT_CAUSES[0];

  const parsedCustom = Number(customAmount);
  const effectiveAmount =
    customAmount.trim() !== "" && Number.isFinite(parsedCustom) && parsedCustom > 0
      ? Math.round(parsedCustom)
      : selectedAmount;

  const qrImageSrc = PAYMENT_CONFIG.qrImageSrc.trim() || slots.paymentQr;
  const upiId = PAYMENT_CONFIG.upiId.trim();
  const hasBankDetails = Boolean(
    PAYMENT_CONFIG.bankDetails.accountNumber.trim() &&
      PAYMENT_CONFIG.bankDetails.ifscCode.trim(),
  );

  const upiIntentUrl = upiId
    ? `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(
        PAYMENT_CONFIG.payeeName,
      )}&am=${encodeURIComponent(String(effectiveAmount))}&tn=${encodeURIComponent(
        `Support - ${activeCause.label}`,
      )}&cu=INR`
    : "";

  const copyUpiId = async () => {
    if (!upiId || typeof navigator === "undefined" || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(upiId);
      setCopiedUpi(true);
      window.setTimeout(() => setCopiedUpi(false), 2500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div
      className={`overflow-hidden border bg-white shadow-2xl ${t.cardBorder} ${
        isA ? "rounded-2xl" : "rounded-[2.5rem]"
      }`}
    >
      {/* Top Banner */}
      <div
        className="relative overflow-hidden px-6 py-7 text-white sm:px-9 sm:py-8"
        style={{
          background:
            "linear-gradient(135deg, #021028 0%, #041A3B 45%, #0F3C8C 80%, #1D4ED8 100%)",
        }}
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#38BDF8]/15 blur-3xl" />
        <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded bg-white px-3 py-1 text-[10px] font-black tracking-[0.22em] text-[#041A3B] shadow">
              <HeartHandshake className="h-3.5 w-3.5 text-[#1D4ED8]" /> DIRECT COMMUNITY SUPPORT · QR / UPI
            </span>
            <h2 className={`mt-3 text-2xl font-bold sm:text-3xl ${t.displayFont}`}>
              Contribute via QR Code
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-white/80">
              Choose a Foundation initiative and amount below, then scan the QR code using any UPI app to support grassroots work across Delhi NCR.
            </p>
          </div>
          <div className="shrink-0 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs backdrop-blur-md">
            <p className="font-black tracking-wider text-[#BAE6FD]">ZERO MIDDLEMEN</p>
            <p className="mt-0.5 text-white/85">Direct to {PAYMENT_CONFIG.payeeName}</p>
          </div>
        </div>
      </div>

      {/* Main 2-Column Body */}
      <div className="grid gap-8 bg-gradient-to-b from-[#F8FBFF]/60 to-white p-6 sm:p-9 lg:grid-cols-[1.08fr_0.92fr]">
        {/* Left: Cause, Amount, Receipt & Optional Bank */}
        <div className="space-y-6">
          {/* Step 1: Cause */}
          <div>
            <p className="text-[11px] font-black tracking-[0.22em] text-[#1D4ED8]">
              STEP 1 · CHOOSE A CAUSE TO SUPPORT
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {PAYMENT_CAUSES.map((cause) => {
                const active = cause.id === selectedCauseId;
                return (
                  <button
                    key={cause.id}
                    type="button"
                    onClick={() => setSelectedCauseId(cause.id)}
                    className={`rounded-xl border-2 px-3.5 py-2 text-xs font-black transition ${
                      active
                        ? "border-[#041A3B] bg-[#041A3B] text-white shadow-md"
                        : "border-[#DCE4F0] bg-white text-[#041A3B] hover:border-[#93C5FD] hover:bg-[#F8FBFF]"
                    }`}
                  >
                    {cause.label}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-[#DCE4F0] bg-white p-3.5 text-xs leading-relaxed text-slate-600 shadow-sm">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
              <span>{activeCause.tagline}</span>
            </div>
          </div>

          {/* Step 2: Amount */}
          <div>
            <p className="text-[11px] font-black tracking-[0.22em] text-[#1D4ED8]">
              STEP 2 · SELECT CONTRIBUTION AMOUNT (OPTIONAL)
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
              {SUGGESTED_AMOUNTS.map((amt) => {
                const active = customAmount.trim() === "" && selectedAmount === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setSelectedAmount(amt);
                      setCustomAmount("");
                    }}
                    className={`rounded-xl border-2 py-2.5 text-center text-sm font-black transition ${
                      active
                        ? "border-[#1D4ED8] bg-[#1D4ED8] text-white shadow-md"
                        : "border-[#DCE4F0] bg-white text-[#041A3B] hover:border-[#93C5FD]"
                    }`}
                  >
                    ₹{amt.toLocaleString("en-IN")}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 relative">
              <IndianRupee className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="number"
                min={1}
                step={1}
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                placeholder="Or enter any custom amount in INR (e.g. 1500)"
                className="w-full rounded-xl border border-[#DCE4F0] bg-white py-2.5 pl-10 pr-4 text-sm font-bold text-[#041A3B] outline-none transition focus:border-[#1D4ED8]"
              />
            </div>
          </div>

          {/* Optional Bank Transfer Details (renders only when configured) */}
          {hasBankDetails && (
            <div className="rounded-2xl border border-[#DCE4F0] bg-white p-4 shadow-sm">
              <p className="flex items-center gap-2 text-[11px] font-black tracking-[0.2em] text-[#041A3B]">
                <Building className="h-4 w-4 text-[#1D4ED8]" /> BANK TRANSFER (NEFT / IMPS)
              </p>
              <div className="mt-2.5 grid gap-1.5 text-xs text-slate-600 sm:grid-cols-2">
                <p>
                  <span className="font-bold text-slate-500">Account Name:</span>{" "}
                  <strong className="text-[#041A3B]">{PAYMENT_CONFIG.bankDetails.accountName}</strong>
                </p>
                <p>
                  <span className="font-bold text-slate-500">Account No:</span>{" "}
                  <strong className="text-[#041A3B]">{PAYMENT_CONFIG.bankDetails.accountNumber}</strong>
                </p>
                <p>
                  <span className="font-bold text-slate-500">IFSC Code:</span>{" "}
                  <strong className="text-[#041A3B]">{PAYMENT_CONFIG.bankDetails.ifscCode}</strong>
                </p>
                <p>
                  <span className="font-bold text-slate-500">Bank / Branch:</span>{" "}
                  <strong className="text-[#041A3B]">{PAYMENT_CONFIG.bankDetails.bankBranch}</strong>
                </p>
              </div>
            </div>
          )}

          {/* Confirmation & Acknowledgement Box */}
          <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/70 p-5">
            <p className="flex items-center gap-2 text-xs font-black tracking-[0.18em] text-[#041A3B]">
              <ShieldCheck className="h-4 w-4 text-[#1D4ED8]" /> AFTER PAYING · SHARE FOR ACKNOWLEDGEMENT
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              Once you complete the QR payment, share your transaction reference / UTR and name with our team so we can record your contribution and send an acknowledgement.
            </p>
            <div className="mt-3.5 flex flex-wrap items-center gap-3 text-xs font-bold">
              <a
                href="tel:+919217967977"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4F0] bg-white px-3 py-2 text-[#041A3B] hover:border-[#1D4ED8]"
              >
                <Phone className="h-3.5 w-3.5 text-[#1D4ED8]" /> +91 9217967977
              </a>
              <a
                href="mailto:veenapaliwalfoundation.2@gmail.com?subject=Payment%20Confirmation%20-%20Veena%20Paliwal%20Foundation"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4F0] bg-white px-3 py-2 text-[#041A3B] hover:border-[#1D4ED8]"
              >
                <Mail className="h-3.5 w-3.5 text-[#1D4ED8]" /> Email UTR / Receipt
              </a>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate("contact")}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#041A3B] px-3.5 py-2 text-white transition hover:bg-[#1D4ED8]"
                >
                  Confirm via Contact Form <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Dedicated QR Code Standee Card */}
        <div className="flex flex-col items-center justify-center">
          <div className="w-full max-w-sm overflow-hidden rounded-3xl border-2 border-[#BFDBFE] bg-white shadow-xl">
            {/* Standee Top Strip */}
            <div className="flex items-center justify-between gap-3 border-b border-[#DCE4F0] bg-[#F8FBFF] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="overflow-hidden rounded-lg bg-white p-1 shadow-sm ring-1 ring-black/5">
                  <Logo size={32} variant="mark" />
                </span>
                <div>
                  <p className="text-xs font-black tracking-wide text-[#041A3B]">
                    {PAYMENT_CONFIG.payeeName.toUpperCase()}
                  </p>
                  <p className="text-[10px] font-bold tracking-[0.18em] text-[#1D4ED8]">
                    SCAN &amp; PAY VIA UPI
                  </p>
                </div>
              </div>
              <Smartphone className="h-5 w-5 text-[#1D4ED8]" />
            </div>

            {/* Dedicated QR Code Frame */}
            <div className="flex flex-col items-center px-6 py-6 text-center">
              <div className="relative flex h-60 w-60 items-center justify-center rounded-2xl border border-[#DCE4F0] bg-white p-4 shadow-inner sm:h-64 sm:w-64">
                {/* Decorative Scanner Corner Brackets */}
                <span className="pointer-events-none absolute left-2.5 top-2.5 h-5 w-5 rounded-tl-md border-l-[3px] border-t-[3px] border-[#1D4ED8]" />
                <span className="pointer-events-none absolute right-2.5 top-2.5 h-5 w-5 rounded-tr-md border-r-[3px] border-t-[3px] border-[#1D4ED8]" />
                <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-5 w-5 rounded-bl-md border-b-[3px] border-l-[3px] border-[#1D4ED8]" />
                <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-5 w-5 rounded-br-md border-b-[3px] border-r-[3px] border-[#1D4ED8]" />

                {qrImageSrc ? (
                  <img
                    src={qrImageSrc}
                    alt={`${PAYMENT_CONFIG.payeeName} UPI Payment QR Code`}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#93C5FD] bg-[#F8FBFF] px-4 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DBEAFE] text-[#1D4ED8]">
                      <QrCode className="h-8 w-8" />
                    </div>
                    <p className="mt-3 text-xs font-black tracking-[0.16em] text-[#041A3B]">
                      QR CODE SPACE
                    </p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                      Add your QR image to{" "}
                      <code className="rounded bg-white px-1 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
                        images/payment/
                      </code>{" "}
                      or set{" "}
                      <code className="rounded bg-white px-1 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
                        qrImageSrc
                      </code>{" "}
                      in{" "}
                      <code className="rounded bg-white px-1 py-0.5 text-[10px] font-bold text-[#041A3B]">
                        paymentConfig.ts
                      </code>
                    </p>
                  </div>
                )}
              </div>

              {/* Selected Cause & Amount Pill */}
              <div className="mt-4 w-full rounded-xl border border-[#DCE4F0] bg-[#F8FBFF] px-3.5 py-2.5">
                <p className="text-[10px] font-black tracking-[0.2em] text-slate-400">
                  SELECTED CONTRIBUTION
                </p>
                <p className="mt-0.5 text-sm font-black text-[#041A3B]">
                  ₹{effectiveAmount.toLocaleString("en-IN")} ·{" "}
                  <span className="text-[#1D4ED8]">{activeCause.label}</span>
                </p>
              </div>

              {/* Optional UPI ID & Direct Pay Button (renders automatically when upiId is configured) */}
              {upiId ? (
                <div className="mt-3 w-full space-y-2">
                  <button
                    type="button"
                    onClick={copyUpiId}
                    className="flex w-full items-center justify-between rounded-xl border border-[#DCE4F0] bg-white px-3.5 py-2 text-xs font-bold text-[#041A3B] transition hover:border-[#1D4ED8]"
                  >
                    <span className="truncate">{upiId}</span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-black text-[#1D4ED8]">
                      {copiedUpi ? (
                        <>
                          <Check className="h-3.5 w-3.5" /> COPIED
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" /> COPY UPI
                        </>
                      )}
                    </span>
                  </button>
                  <a
                    href={upiIntentUrl}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#041A3B] px-4 py-2.5 text-xs font-black text-white shadow-md transition hover:bg-[#1D4ED8]"
                  >
                    OPEN UPI APP TO PAY ₹{effectiveAmount.toLocaleString("en-IN")}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ) : (
                <p className="mt-3 text-[11px] font-semibold text-slate-500">
                  Verified Merchant: <strong className="text-[#041A3B]">{PAYMENT_CONFIG.payeeName}</strong>
                </p>
              )}

              {/* Supported UPI Apps Strip */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 border-t border-slate-100 pt-3.5 text-[10.5px] font-black tracking-wide text-slate-500">
                {["GPay", "PhonePe", "Paytm", "BHIM UPI", "Any Bank App"].map((app) => (
                  <span
                    key={app}
                    className="rounded-md border border-[#DCE4F0] bg-[#F8FBFF] px-2 py-0.5"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
