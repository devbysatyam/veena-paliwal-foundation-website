import paymentQrImg from "../assets/payment-qr.png";

export interface PaymentCause {
  id: string;
  label: string;
  tagline: string;
}

export interface PaymentConfig {
  /** Display name shown on the QR standee card and UPI link */
  payeeName: string;
  /**
   * Optional: Paste a local imported QR image (e.g. `import qrImg from "../assets/payment-qr.png"`)
   * or a direct image URL here.
   * Alternatively, simply upload your QR image file into `images/payment/` in this repo
   * and it will load automatically without changing code.
   */
  qrImageSrc: string;
  /**
   * Optional: Add your official UPI ID (e.g. "veenapaliwalfoundation@sbi") to enable
   * one-tap "Pay via UPI App" and "Copy UPI ID" buttons alongside the QR code.
   */
  upiId: string;
  /**
   * Optional: Fill these in if you also want NEFT / IMPS bank transfer details displayed.
   * Leave empty strings if you only want QR / UPI shown.
   */
  bankDetails: {
    accountName: string;
    accountNumber: string;
    ifscCode: string;
    bankBranch: string;
  };
}

export const PAYMENT_CONFIG: PaymentConfig = {
  payeeName: "Veena Paliwal Foundation",
  qrImageSrc: paymentQrImg,
  upiId: "",
  bankDetails: {
    accountName: "",
    accountNumber: "",
    ifscCode: "",
    bankBranch: "",
  },
};

export const SUGGESTED_AMOUNTS = [251, 501, 1100, 2500, 5000] as const;

export const PAYMENT_CAUSES: PaymentCause[] = [
  {
    id: "education",
    label: "Education & Study Kits",
    tagline: "Supports notebooks, textbooks, and after-school learning support for students in East Delhi.",
  },
  {
    id: "health",
    label: "Health Camps & Wellness",
    tagline: "Supports first-aid workshops, preventive screening camps, and community wellness outreach.",
  },
  {
    id: "environment",
    label: "Plantation & Green Drives",
    tagline: "Supports native sapling plantation drives, tree care, and clean-neighbourhood eco-clubs.",
  },
  {
    id: "livelihoods",
    label: "Livelihoods & Legal Aid",
    tagline: "Supports women's skill-building workshops, self-help groups, and legal awareness camps.",
  },
  {
    id: "general",
    label: "General Foundation Seva",
    tagline: "Directed wherever community needs are most urgent across all five Foundation pillars.",
  },
];
