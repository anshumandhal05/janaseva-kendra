export type TargetLocale = "or" | "hi";
export type TranslationState = "done" | "pending" | "failed";

export interface TranslationStatusMap {
  or?: TranslationState;
  hi?: TranslationState;
  error?: string;
}

export interface ServiceTranslatedFields {
  name?: string;
  category?: string;
  short_description?: string;
  full_description?: string;
  price_note?: string;
  processing_time?: string;
  required_documents?: string[];
  important_notes?: string;
  image_alt?: string | null;
}

export interface SiteSettingsTranslatedFields {
  tagline?: string;
  place?: string;
  address?: string;
  notice_text?: string;
  closed_reason?: string;
}

// Protected terms that should not be altered or mistranslated
const PROTECTED_TERMS = [
  "Anshuman Communication",
  "Janaseva Kendra",
  "WhatsApp",
  "Aadhaar",
  "Voter ID",
  "Ayushman",
  "PM-KISAN",
  "PM Kisan",
  "FASTag",
  "Odisha",
  "PAN",
  "OTP",
  "e-KYC",
  "KYC",
  "NSDL",
  "UTIITSL",
  "NPCI",
  "DBT",
];

function protectTerms(text: string): {
  masked: string;
  tokens: Array<{ token: string; original: string }>;
} {
  let masked = text;
  const tokens: Array<{ token: string; original: string }> = [];
  let idx = 0;

  // Protect URLs first
  masked = masked.replace(/https?:\/\/[^\s]+/g, (match) => {
    const token = `__TK${idx++}__`;
    tokens.push({ token, original: match });
    return token;
  });

  // Protect protected brand/document terms
  for (const term of PROTECTED_TERMS) {
    const regex = new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi");
    masked = masked.replace(regex, (match) => {
      const token = `__TK${idx++}__`;
      tokens.push({ token, original: match });
      return token;
    });
  }

  return { masked, tokens };
}

function restoreTerms(
  translated: string,
  tokens: Array<{ token: string; original: string }>
): string {
  let result = translated;
  for (const { token, original } of tokens) {
    result = result.replaceAll(token, original);
  }
  return result;
}

export function isTranslationConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_TRANSLATE_API_KEY?.trim() ||
      process.env.AZURE_TRANSLATOR_KEY?.trim()
  );
}

async function translateBatchServer(
  texts: string[],
  target: TargetLocale
): Promise<string[]> {
  if (texts.length === 0) return [];

  const protectedItems = texts.map((t) =>
    t.trim() ? protectTerms(t) : { masked: "", tokens: [] }
  );
  const nonEmptyIndices = protectedItems
    .map((p, i) => (p.masked ? i : -1))
    .filter((i) => i !== -1);

  if (nonEmptyIndices.length === 0) return texts;

  const payloadTexts = nonEmptyIndices.map((i) => protectedItems[i].masked);
  let translatedList: string[] = [];

  const googleKey = process.env.GOOGLE_TRANSLATE_API_KEY?.trim();
  const azureKey = process.env.AZURE_TRANSLATOR_KEY?.trim();
  const azureRegion = process.env.AZURE_TRANSLATOR_REGION?.trim() || "centralindia";

  if (googleKey) {
    const res = await fetch(
      `https://translation.googleapis.com/language/translate/v2?key=${encodeURIComponent(googleKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          q: payloadTexts,
          source: "en",
          target,
          format: "text",
        }),
        cache: "no-store",
      }
    );

    if (!res.ok) {
      throw new Error(`Google Translate error (${res.status})`);
    }
    const json = (await res.json()) as {
      data?: { translations?: Array<{ translatedText: string }> };
    };
    translatedList = (json.data?.translations ?? []).map((t) => t.translatedText);
  } else if (azureKey) {
    const res = await fetch(
      `https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&from=en&to=${target}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Ocp-Apim-Subscription-Key": azureKey,
          "Ocp-Apim-Subscription-Region": azureRegion,
        },
        body: JSON.stringify(payloadTexts.map((text) => ({ text }))),
        cache: "no-store",
      }
    );

    if (!res.ok) {
      throw new Error(`Azure Translator error (${res.status})`);
    }
    const json = (await res.json()) as Array<{
      translations?: Array<{ text: string }>;
    }>;
    translatedList = json.map((item) => item.translations?.[0]?.text ?? "");
  } else {
    throw new Error("No translation API key configured");
  }

  const output = [...texts];
  nonEmptyIndices.forEach((origIdx, k) => {
    const raw = translatedList[k] ?? texts[origIdx];
    output[origIdx] = restoreTerms(raw, protectedItems[origIdx].tokens);
  });

  return output;
}

export async function translateServiceContent(input: {
  name: string;
  category: string;
  short_description: string;
  full_description: string;
  price_note: string;
  processing_time: string;
  required_documents: string[];
  important_notes: string;
  image_alt: string | null;
}): Promise<{
  translations: Partial<Record<TargetLocale, ServiceTranslatedFields>>;
  translation_status: TranslationStatusMap;
}> {
  if (!isTranslationConfigured()) {
    return {
      translations: {},
      translation_status: {
        or: "pending",
        hi: "pending",
        error: "Translation API key not configured",
      },
    };
  }

  const flatTexts = [
    input.name,
    input.category,
    input.short_description,
    input.full_description,
    input.price_note || "",
    input.processing_time,
    input.important_notes || "",
    input.image_alt || "",
    ...input.required_documents,
  ];

  const translations: Partial<Record<TargetLocale, ServiceTranslatedFields>> = {};
  const status: TranslationStatusMap = {};

  for (const locale of ["or", "hi"] as const) {
    try {
      const out = await translateBatchServer(flatTexts, locale);
      translations[locale] = {
        name: out[0],
        category: out[1],
        short_description: out[2],
        full_description: out[3],
        price_note: out[4],
        processing_time: out[5],
        important_notes: out[6],
        image_alt: input.image_alt ? out[7] : null,
        required_documents: out.slice(8),
      };
      status[locale] = "done";
    } catch (err) {
      status[locale] = "failed";
      status.error = err instanceof Error ? err.message : "Translation failed";
    }
  }

  return { translations, translation_status: status };
}

export async function translateSiteSettingsContent(input: {
  tagline: string;
  place: string;
  address: string;
  notice_text: string;
  closed_reason: string;
}): Promise<{
  translations: Partial<Record<TargetLocale, SiteSettingsTranslatedFields>>;
  translation_status: TranslationStatusMap;
}> {
  if (!isTranslationConfigured()) {
    return {
      translations: {},
      translation_status: {
        or: "pending",
        hi: "pending",
        error: "Translation API key not configured",
      },
    };
  }

  const flatTexts = [
    input.tagline,
    input.place,
    input.address,
    input.notice_text || "",
    input.closed_reason || "",
  ];

  const translations: Partial<Record<TargetLocale, SiteSettingsTranslatedFields>> = {};
  const status: TranslationStatusMap = {};

  for (const locale of ["or", "hi"] as const) {
    try {
      const out = await translateBatchServer(flatTexts, locale);
      translations[locale] = {
        tagline: out[0],
        place: out[1],
        address: out[2],
        notice_text: out[3],
        closed_reason: out[4],
      };
      status[locale] = "done";
    } catch (err) {
      status[locale] = "failed";
      status.error = err instanceof Error ? err.message : "Translation failed";
    }
  }

  return { translations, translation_status: status };
}
