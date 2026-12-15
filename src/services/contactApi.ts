export const CONTACT_SUBJECTS = [
  "Request a program / camp",
  "Admission / learning support",
  "Health support",
  "Legal guidance",
  "Livelihood / SHG help",
  "Funding / CSR Partnership",
  "Volunteering",
  "Other question",
] as const;

export type ContactSubject = (typeof CONTACT_SUBJECTS)[number];

export const VOLUNTEER_SECTORS = [
  "Health & Wellness",
  "Environmental Sustainability",
  "Education & Skill Development",
  "Legal Aid & Advocacy",
  "Livelihoods & Microfinance",
  "Local Community & Field Support",
  "All Five Sectors / Flexible",
] as const;

export type VolunteerSector = (typeof VOLUNTEER_SECTORS)[number];

export const VOLUNTEER_ROLES = [
  "Doctor / Medical Specialist",
  "Trainer / Workshop Facilitator",
  "Teacher / Academic Mentor",
  "Advocate / Paralegal Guide",
  "Skill / SHG / Livelihood Mentor",
  "Local Community Volunteer / Helper",
  "Student / Youth Volunteer",
  "Other Specialist",
] as const;

export type VolunteerRole = (typeof VOLUNTEER_ROLES)[number];

export const VOLUNTEER_AVAILABILITIES = [
  "Weekends (Sat–Sun)",
  "Weekdays (Mon–Fri)",
  "Camp / Event-Based",
  "Flexible / Any Day",
  "Online / Remote Mentoring",
] as const;

export type VolunteerAvailability = (typeof VOLUNTEER_AVAILABILITIES)[number];

export const FEE_PREFERENCES = [
  "Unpaid / Pure Seva (No fee)",
  "Small Fee / Honorarium Requested (Negotiable)",
  "Travel / Basic Stipend Only (Negotiable)",
] as const;

export type FeePreference = (typeof FEE_PREFERENCES)[number];

export interface VolunteerSubmissionInput {
  website: string;
  full_name: string;
  mobile_number: string;
  email: string;
  locality: string;
  sector: VolunteerSector;
  role: VolunteerRole;
  qualification: string;
  availability: VolunteerAvailability;
  fee_preference: FeePreference;
  expected_fee: string;
  notes: string;
}

export interface ContactSubmissionPayload {
  secret_token: string;
  website: string;
  full_name: string;
  mobile_number: string;
  email: string;
  subject: ContactSubject;
  your_message: string;
}

export interface ContactScriptResponse {
  ok?: boolean;
  success?: boolean;
  status?: string;
  result?: string;
  message?: string;
  error?: string;
  errors?: string[] | Record<string, string>;
}

const DEFAULT_SCRIPT_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbyDl0P3UDED1mIGNf_634aqFYUARSJrb3rdTJ2aCCOuKiZT7j5KuDKKYosQTmSUCJ-H/exec";

const DEFAULT_SECRET_TOKEN = "yjMye9y4E17K098GI4pqvSy3CRwbSDo98DhW6LCZoHK";

const REQUEST_TIMEOUT_MS = 20_000;

export function getContactScriptConfig() {
  const env = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;
  return {
    endpoint: env?.VITE_CONTACT_SCRIPT_URL?.trim() || DEFAULT_SCRIPT_ENDPOINT,
    secretToken: env?.VITE_CONTACT_SECRET_TOKEN?.trim() || DEFAULT_SECRET_TOKEN,
  };
}

export function normalizePhoneNumber(raw: string): string {
  const compact = raw.trim().replace(/[\s\-().]/g, "");
  // Strip domestic trunk '0' from 11-digit Indian mobile numbers (e.g. 09876543210 -> 9876543210).
  if (/^0[6-9]\d{9}$/.test(compact)) {
    return compact.slice(1);
  }
  return compact;
}

export function isValidPhoneNumber(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || !/^\+?[\d\s\-().]+$/.test(trimmed)) return false;

  const normalized = normalizePhoneNumber(trimmed);
  // 10-digit Indian mobile number (with optional +91 or 91 prefix).
  if (/^(?:\+?91)?[6-9]\d{9}$/.test(normalized)) return true;
  // International E.164 number with + or 00 prefix (8-15 digits after prefix).
  if (/^(?:\+|00)[1-9]\d{7,14}$/.test(normalized)) return true;

  return false;
}

export function isValidEmail(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function parseAppsScriptResponse(statusOk: boolean, rawText: string): { ok: boolean; message?: string } {
  const trimmed = rawText.trim();

  if (!statusOk) {
    return {
      ok: false,
      message: "The contact server returned an unexpected error. Please try again.",
    };
  }

  // Google Apps Script returns an HTML page on uncaught script exceptions or access/login redirects.
  if (/^<!doctype\s+html|^<html[\s>]/i.test(trimmed)) {
    return {
      ok: false,
      message: "Unable to reach the form handler right now. Please try again or contact us directly.",
    };
  }

  if (!trimmed) {
    return { ok: true };
  }

  try {
    const parsed = JSON.parse(trimmed) as ContactScriptResponse;
    if (parsed && typeof parsed === "object") {
      const statusLower = typeof parsed.status === "string" ? parsed.status.toLowerCase() : "";
      const resultLower = typeof parsed.result === "string" ? parsed.result.toLowerCase() : "";

      const errorFromArray = Array.isArray(parsed.errors)
        ? parsed.errors.filter((item): item is string => typeof item === "string" && item.trim().length > 0).join(" ")
        : "";
      const errorFromObject =
        parsed.errors && !Array.isArray(parsed.errors) && typeof parsed.errors === "object"
          ? Object.values(parsed.errors)
              .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
              .join(" ")
          : "";
      const extractedError = parsed.error?.trim() || errorFromArray || errorFromObject;

      const explicitlyFailed =
        parsed.ok === false ||
        parsed.success === false ||
        statusLower === "error" ||
        statusLower === "fail" ||
        statusLower === "failed" ||
        resultLower === "error" ||
        resultLower === "fail" ||
        resultLower === "failed" ||
        extractedError.length > 0;

      if (explicitlyFailed) {
        return {
          ok: false,
          message: extractedError || parsed.message?.trim() || "Submission was rejected by the server.",
        };
      }

      return { ok: true, message: parsed.message?.trim() };
    }
  } catch {
    // Plain-text response (non-HTML, non-JSON) with HTTP 200.
    if (/\b(error|invalid|unauthorized|forbidden|failed)\b/i.test(trimmed)) {
      return { ok: false, message: trimmed };
    }
  }

  return { ok: true };
}

async function postJsonAsTextPlain(
  endpoint: string,
  payload: ContactSubmissionPayload,
  signal: AbortSignal,
): Promise<{ ok: boolean; message?: string }> {
  // Use text/plain to avoid CORS OPTIONS preflight against Google Apps Script web apps.
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify(payload),
    signal,
  });

  const text = await response.text();
  return parseAppsScriptResponse(response.ok, text);
}

async function postFormUrlEncoded(
  endpoint: string,
  payload: ContactSubmissionPayload,
  signal: AbortSignal,
): Promise<{ ok: boolean; message?: string }> {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(payload)) {
    params.append(key, String(value));
  }

  const response = await fetch(endpoint, {
    method: "POST",
    body: params,
    signal,
  });

  const text = await response.text();
  return parseAppsScriptResponse(response.ok, text);
}

export async function submitContactForm(
  input: Omit<ContactSubmissionPayload, "secret_token">,
): Promise<{ message?: string }> {
  const { endpoint, secretToken } = getContactScriptConfig();
  const payload: ContactSubmissionPayload = {
    secret_token: secretToken,
    website: input.website,
    full_name: input.full_name.trim(),
    mobile_number: normalizePhoneNumber(input.mobile_number),
    email: input.email.trim(),
    subject: input.subject,
    your_message: input.your_message.trim(),
  };

  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const jsonResult = await postJsonAsTextPlain(endpoint, payload, controller.signal);
    if (jsonResult.ok) {
      return { message: jsonResult.message };
    }

    // Some Apps Script handlers inspect e.postData.type === "application/json" and fall back to e.parameter.
    // Since text/plain triggers e.parameter (empty) in those handlers before any Sheet write, retry once as form-urlencoded.
    const formResult = await postFormUrlEncoded(endpoint, payload, controller.signal);
    if (formResult.ok) {
      return { message: formResult.message };
    }

    throw new Error(formResult.message || jsonResult.message || "Unable to send your message. Please try again.");
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new Error("The request timed out. Please check your connection and try again.");
    }
    if (err instanceof TypeError) {
      throw new Error(
        "Could not connect to the message service. Please check your internet connection or contact us directly by phone or email.",
      );
    }
    if (err instanceof Error) {
      throw err;
    }
    throw new Error("Unable to send your message. Please try again.");
  } finally {
    globalThis.clearTimeout(timer);
  }
}

export function formatVolunteerMessage(input: VolunteerSubmissionInput): string {
  const lines = [
    "[VOLUNTEER REGISTRATION]",
    `Role: ${input.role}`,
    `Sector: ${input.sector}`,
    `Locality / City: ${input.locality.trim()}`,
    `Qualification / Skills: ${input.qualification.trim()}`,
    `Availability: ${input.availability}`,
    `Fee / Honorarium: ${input.fee_preference}`,
  ];

  const expectedFee = input.expected_fee.trim();
  if (expectedFee && input.fee_preference !== "Unpaid / Pure Seva (No fee)") {
    lines.push(`Expected Fee (Negotiable): ${expectedFee}`);
  }

  const notes = input.notes.trim();
  if (notes) {
    lines.push(`Notes: ${notes}`);
  }

  const combined = lines.join("\n");
  return combined.length <= 2000 ? combined : `${combined.slice(0, 1997)}...`;
}

export async function submitVolunteerForm(
  input: VolunteerSubmissionInput,
): Promise<{ message?: string }> {
  return submitContactForm({
    website: input.website,
    full_name: input.full_name,
    mobile_number: input.mobile_number,
    email: input.email,
    subject: "Volunteering",
    your_message: formatVolunteerMessage(input),
  });
}
