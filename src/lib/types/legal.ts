export type RelevanceStatus =
  | "Strongly relevant"
  | "Potentially relevant"
  | "Requires additional facts"
  | "Not established";

export interface LegalSection {
  id: string;
  sectionName: string;
  confidence: RelevanceStatus | string | number;
  applicableLaw: string;
  explanation: string;
  punishment: string;
  whatToDo: string;
  whereToFile: string;
  // Phase 2 Verified Statutory & RAG Metadata
  sourceName?: string;
  sourceUrl?: string;
  effectiveDate?: string;
  verificationStatus?: "verified" | "pending_verification" | "unverified";
  supportedIngredients?: string[];
  missingIngredients?: string[];
}

export interface LegalAIRequest {
  currentInput: string;
  history: {
    role: "user" | "assistant";
    content: string;
    sections?: LegalSection[];
  }[];
  languageCode?: string;
}

export interface LegalAIResponse {
  replyText: string;
  sections: LegalSection[];
  error?: string;
}

export interface LegalAidResource {
  id: string;
  name: string;
  authority_type: string;
  state: string;
  district: string | null;
  city: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  description: string | null;
  is_verified: boolean;
  eligibility: string | null;
  source: string | null;
  last_verified_at: string | null;
  updated_at: string;
  created_at: string;
}

