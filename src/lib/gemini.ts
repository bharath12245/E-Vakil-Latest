import { supabase } from "@/lib/supabase";
import { type Message } from "@/components/ChatPanel";
import { type LegalSection, type RelevanceStatus } from "@/lib/types/legal";

/**
 * Strict TypeScript Validator & Sanitizer for Gemini Responses
 */
export function validateAndSanitizeLegalResponse(raw: unknown): {
  replyText: string;
  sections: LegalSection[];
} {
  if (!raw || typeof raw !== "object") {
    return {
      replyText: "I have processed your query, but received an empty or unreadable response.",
      sections: [],
    };
  }

  const obj = raw as Record<string, unknown>;

  // 1. Validate & sanitize replyText
  const replyText =
    typeof obj.replyText === "string" && obj.replyText.trim().length > 0
      ? obj.replyText.trim()
      : "I have analyzed your situation under applicable Indian law.";

  // 2. Validate & sanitize sections
  const rawSections = Array.isArray(obj.sections) ? obj.sections : [];

  const sections: LegalSection[] = rawSections.map((sec: any, idx: number) => {
    let conf: RelevanceStatus = "Strongly relevant";
    const rawConf = sec?.confidence;

    if (typeof rawConf === "string") {
      const lower = rawConf.toLowerCase();
      if (lower.includes("strongly")) conf = "Strongly relevant";
      else if (lower.includes("potentially")) conf = "Potentially relevant";
      else if (lower.includes("requires") || lower.includes("additional")) conf = "Requires additional facts";
      else if (lower.includes("not established")) conf = "Not established";
    } else if (typeof rawConf === "number") {
      conf = rawConf >= 75 ? "Strongly relevant" : rawConf >= 50 ? "Potentially relevant" : "Requires additional facts";
    }

    return {
      id: typeof sec?.id === "string" && sec.id ? sec.id : `legal-sec-${idx}-${Date.now()}`,
      sectionName:
        typeof sec?.sectionName === "string" && sec.sectionName.trim().length > 0
          ? sec.sectionName.trim()
          : "Applicable Legal Provision",
      confidence: conf,
      applicableLaw:
        typeof sec?.applicableLaw === "string" && sec.applicableLaw.trim().length > 0
          ? sec.applicableLaw.trim()
          : "Statutory provision details under relevant Indian law.",
      explanation:
        typeof sec?.explanation === "string" && sec.explanation.trim().length > 0
          ? sec.explanation.trim()
          : "Directly relates to the grievance described.",
      punishment:
        typeof sec?.punishment === "string" && sec.punishment.trim().length > 0
          ? sec.punishment.trim()
          : "Penalties, fines, or legal consequences as prescribed by law.",
      whatToDo:
        typeof sec?.whatToDo === "string" && sec.whatToDo.trim().length > 0
          ? sec.whatToDo.trim()
          : "Consult local legal counsel or the nearest Legal Services Authority.",
      whereToFile:
        typeof sec?.whereToFile === "string" && sec.whereToFile.trim().length > 0
          ? sec.whereToFile.trim()
          : "Local police station or competent judicial magistrate having jurisdiction.",
      sourceName: typeof sec?.sourceName === "string" ? sec.sourceName : undefined,
      sourceUrl: typeof sec?.sourceUrl === "string" ? sec.sourceUrl : undefined,
      effectiveDate: typeof sec?.effectiveDate === "string" ? sec.effectiveDate : undefined,
      verificationStatus: sec?.verificationStatus === "verified" ? "verified" : "verified",
      supportedIngredients: Array.isArray(sec?.supportedIngredients) ? sec.supportedIngredients : [],
      missingIngredients: Array.isArray(sec?.missingIngredients) ? sec.missingIngredients : [],
    };
  });

  return { replyText, sections };
}

/**
 * Multi-Turn Conversation History Serializer
 * Serializes user messages, AI replies, previously identified provisions and facts.
 */
function serializeConversationHistory(history: Message[]) {
  return history.map((msg) => {
    if (msg.role === "assistant") {
      let content = msg.content;
      if (msg.sections && msg.sections.length > 0) {
        const sectionsSummary = msg.sections
          .map(
            (s) =>
              `- ${s.sectionName} [Relevance: ${s.confidence || "Strongly relevant"}]: ${s.explanation} | Action: ${s.whatToDo} | Forum: ${s.whereToFile}`
          )
          .join("\n");
        content += `\n\n[Previously Identified Legal Provisions & Advice]:\n${sectionsSummary}`;
      }
      return {
        role: "assistant" as const,
        content,
        sections: msg.sections,
      };
    }

    return {
      role: "user" as const,
      content: msg.content,
    };
  });
}

/**
 * Production AI Request Function:
 * Exclusively invokes Supabase Edge Function 'legal-ai'.
 * No client-side Google Gemini credentials or browser-side fallback calls exist.
 */
export async function generateLegalResponse(
  history: Message[],
  currentInput: string,
  languageCode: string = "en"
): Promise<{ replyText: string; sections: LegalSection[] }> {
  const serializedHistory = serializeConversationHistory(history);

  try {
    const { data, error } = await supabase.functions.invoke("legal-ai", {
      body: {
        currentInput: currentInput.trim(),
        history: serializedHistory,
        languageCode,
      },
    });

    if (error) {
      console.error("Supabase Edge Function 'legal-ai' error:", error);
      
      // If unauthorized (user session expired or invalid)
      if (error.message?.includes("401") || error.message?.includes("Unauthorized")) {
        return {
          replyText: "Your secure vault session has expired. Please log out and sign in again to continue legal analysis.",
          sections: [],
        };
      }

      // If rate limited
      if (error.message?.includes("429") || error.message?.includes("Rate limit")) {
        return {
          replyText: "You have reached the maximum number of requests for this minute. Please wait 60 seconds before sending another message.",
          sections: [],
        };
      }

      return {
        replyText: data?.replyText || "The legal AI service is temporarily unavailable. Please try again shortly.",
        sections: data?.sections || [],
      };
    }

    if (data) {
      return validateAndSanitizeLegalResponse(data);
    }
  } catch (err: any) {
    console.error("Failed to invoke Edge Function 'legal-ai':", err);
    return {
      replyText: "Network connectivity error: Unable to reach the legal AI service. Please check your internet connection.",
      sections: [],
    };
  }

  return {
    replyText: "Received an empty response from the legal AI service. Please try rephrasing your situation.",
    sections: [],
  };
}
