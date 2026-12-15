import { useState } from "react";
import {
  ArrowRight,
  Building,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  HeartHandshake,
  Phone,
  QrCode,
  Smartphone,
} from "lucide-react";
import { THEMES, type Variant } from "../themes";
import { useSiteMedia } from "../context/SiteMediaContext";
import { PAYMENT_CAUSES, PAYMENT_CONFIG, SUGGESTED_AMOUNTS } from "../data/paymentConfig";
import type { PageKey } from "./Navbar";
import type { NavigateOptions } from "../App";
import Logo from "./Logo";

interface Props {
  variant: Variant;
  onNavigate?: (p: PageKey, options?: NavigateOptions) => void;
}

export default function PaymentQrSection({ variant, onNavigate }: Props) {
  const t = THEMES[variant];
  const { slots } = useSiteMedia();
  const [copiedUpi, setCopiedUpi] = useState(false);

  const qrImageSrc = PAYMENT_CONFIG.qrImageSrc.trim() || slots.paymentQr;
  const upiId = PAYMENT_CONFIG.upiId.trim();
  const hasBankDetails = Boolean(
    PAYMENT_CONFIG.bankDetails.accountNumber.trim() &&
      PAYMENT_CONFIG.bankDetails.ifscCode.trim(),
  );

  const upiIntentUrl = upiId
    ? `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(
        PAYMENT_CONFIG.payeeName,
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
      id="footer-donate"
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#072452] via-[#051E46] to-[#0B2E6B] p-5 shadow-2xl sm:p-7"
    >
      <div className="grid items-center gap-7 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: Heading, Areas Supported & Contact */}
        <div className="space-y-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded bg-white px-3 py-1 text-[10px] font-black tracking-[0.22em] text-[#041A3B] shadow">
              <HeartHandshake className="h-3.5 w-3.5 text-[#1D4ED8]" /> SUPPORT OUR SEVA · UPI QR
            </span>
            <h2 className={`mt-3 text-2xl font-bold text-white sm:text-3xl ${t.displayFont}`}>
              Contribute via <em className="text-[#93C5FD]">QR Code</em>
            </h2>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-white/80 sm:text-sm">
              Scan the QR code with any UPI app and enter any amount you wish to contribute towards our grassroots initiatives across Delhi NCR.
            </p>
          </div>

          {/* Initiatives Supported */}
          <div>
            <p className="text-[10.5px] font-black tracking-[0.22em] text-[#93C5FD]">
              WHAT YOUR CONTRIBUTION SUPPORTS
            </p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {PAYMENT_CAUSES.map((cause) => (
                <div
                  key={cause.id}
                  className="flex items-start gap-2.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#93C5FD]" />
                  <div>
                    <p className="text-xs font-black text-white">{cause.label}</p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-white/75">
                      {cause.tagline}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Informational Suggested Contribution Amounts */}
          <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
            <p className="text-[10.5px] font-black tracking-[0.22em] text-[#93C5FD]">
              SUGGESTED AMOUNTS (ENTER ANY AMOUNT IN YOUR UPI APP)
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {SUGGESTED_AMOUNTS.map((amt) => (
                <span
                  key={amt}
                  className="rounded-lg border border-white/20 bg-white/10 px-3 py-1 text-xs font-black text-white"
                >
                  ₹{amt.toLocaleString("en-IN")}
                </span>
              ))}
              <span className="text-[11px] font-semibold text-white/75">
                or any amount you wish
              </span>
            </div>
          </div>

          {/* Optional Bank Transfer Details (renders only when configured) */}
          {hasBankDetails && (
            <div className="rounded-xl border border-white/15 bg-white/5 p-3.5">
              <p className="flex items-center gap-2 text-[10.5px] font-black tracking-[0.2em] text-[#93C5FD]">
                <Building className="h-3.5 w-3.5" /> BANK TRANSFER (NEFT / IMPS)
              </p>
              <div className="mt-2 grid gap-1 text-xs text-white/80 sm:grid-cols-2">
                <p>
                  <span className="text-white/60">Account Name:</span>{" "}
                  <strong className="text-white">{PAYMENT_CONFIG.bankDetails.accountName}</strong>
                </p>
                <p>
                  <span className="text-white/60">Account No:</span>{" "}
                  <strong className="text-white">{PAYMENT_CONFIG.bankDetails.accountNumber}</strong>
                </p>
                <p>
                  <span className="text-white/60">IFSC Code:</span>{" "}
                  <strong className="text-white">{PAYMENT_CONFIG.bankDetails.ifscCode}</strong>
                </p>
                <p>
                  <span className="text-white/60">Bank / Branch:</span>{" "}
                  <strong className="text-white">{PAYMENT_CONFIG.bankDetails.bankBranch}</strong>
                </p>
              </div>
            </div>
          )}

          {/* Direct Questions / CSR */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
            <a
              href="tel:+919217967977"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-white transition hover:bg-white/20"
            >
              <Phone className="h-3.5 w-3.5 text-[#93C5FD]" /> +91 9217967977
            </a>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-[#041A3B] transition hover:bg-[#EFF6FF]"
              >
                CSR / Partnership Enquiry <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right: Crisp White QR Code Standee Card */}
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-xs overflow-hidden rounded-2xl border-2 border-[#BFDBFE] bg-white text-[#041A3B] shadow-2xl sm:max-w-sm">
            {/* Standee Top Strip */}
            <div className="flex items-center justify-between gap-3 border-b border-[#DCE4F0] bg-[#F8FBFF] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="overflow-hidden rounded-lg bg-white p-1 shadow-sm ring-1 ring-black/5">
                  <Logo size={28} variant="mark" />
                </span>
                <div>
                  <p className="text-[11px] font-black tracking-wide text-[#041A3B]">
                    {PAYMENT_CONFIG.payeeName.toUpperCase()}
                  </p>
                  <p className="text-[9.5px] font-bold tracking-[0.18em] text-[#1D4ED8]">
                    SCAN &amp; PAY VIA UPI
                  </p>
                </div>
              </div>
              <Smartphone className="h-4 w-4 text-[#1D4ED8]" />
            </div>

            {/* Dedicated QR Code Frame */}
            <div className="flex flex-col items-center px-5 py-5 text-center">
              <div className="relative flex h-52 w-52 items-center justify-center rounded-2xl border border-[#DCE4F0] bg-white p-3 shadow-inner sm:h-56 sm:w-56">
                <span className="pointer-events-none absolute left-2 top-2 h-4 w-4 rounded-tl-md border-l-[3px] border-t-[3px] border-[#1D4ED8]" />
                <span className="pointer-events-none absolute right-2 top-2 h-4 w-4 rounded-tr-md border-r-[3px] border-t-[3px] border-[#1D4ED8]" />
                <span className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 rounded-bl-md border-b-[3px] border-l-[3px] border-[#1D4ED8]" />
                <span className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 rounded-br-md border-b-[3px] border-r-[3px] border-[#1D4ED8]" />

                {qrImageSrc ? (
                  <img
                    src={qrImageSrc}
                    alt={`${PAYMENT_CONFIG.payeeName} UPI Payment QR Code`}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#93C5FD] bg-[#F8FBFF] px-3 text-center">
                    <QrCode className="h-8 w-8 text-[#1D4ED8]" />
                    <p className="mt-2 text-[11px] font-black tracking-[0.14em] text-[#041A3B]">
                      QR CODE SPACE
                    </p>
                  </div>
                )}
              </div>

              {/* Optional UPI ID & Direct Pay Button */}
              {upiId ? (
                <div className="mt-3.5 w-full space-y-2">
                  <button
                    type="button"
                    onClick={copyUpiId}
                    className="flex w-full items-center justify-between rounded-xl border border-[#DCE4F0] bg-white px-3 py-1.5 text-xs font-bold text-[#041A3B] transition hover:border-[#1D4ED8]"
                  >
                    <span className="truncate">{upiId}</span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[10.5px] font-black text-[#1D4ED8]">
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
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#041A3B] px-4 py-2 text-xs font-black text-white shadow-md transition hover:bg-[#1D4ED8]"
                  >
                    OPEN UPI APP
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ) : (
                <p className="mt-3.5 text-[11px] font-semibold text-slate-500">
                  Verified Merchant: <strong className="text-[#041A3B]">{PAYMENT_CONFIG.payeeName}</strong>
                </p>
              )}

              {/* Supported UPI Apps Strip */}
              <div className="mt-3 flex flex-wrap items-center justify-center gap-1 border-t border-slate-100 pt-3 text-[10px] font-black tracking-wide text-slate-500">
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
