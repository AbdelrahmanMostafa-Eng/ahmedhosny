import { streamText, convertToModelMessages } from "ai"
import { gateway } from "@ai-sdk/gateway"

const profileAnswers = [
  {
    matches: ["role", "position", "hod", "head", "department"],
    answer:
      "Mr. Ahmed Hosny is the Head of the Mathematics Department. He leads the department, oversees curriculum implementation, supports instructional excellence through ELeOT-based observations, and develops strong pathways in SAT preparation and advanced mathematics.",
  },
  {
    matches: ["leadership", "experience", "cognia", "accreditation", "standards"],
    answer:
      "Mr. Hosny leads the Mathematics Department and serves as Growth Standards Lead for Cognia accreditation. He also trains teams in data analysis, supports evidence collection, and builds improvement plans around clear achievement trends.",
  },
  {
    matches: ["teacher", "teachers", "mentor", "coaching", "lesson", "classroom"],
    answer:
      "He mentors teachers through coaching cycles, model lessons, and structured feedback. He also conducts ELeOT-based classroom observations and aligns curriculum maps, pacing guides, and assessments with schoolwide goals.",
  },
  {
    matches: ["contact", "email", "whatsapp", "reach", "communicate"],
    answer:
      "You can contact Mr. Ahmed Hosny by email at ahmedhosni20182018@gmail.com or on WhatsApp at +966 54 500 1246.",
  },
  {
    matches: ["website", "platform", "resources", "offer", "available"],
    answer:
      "The platform brings together curricula, exam preparation, competitions, games, teacher resources, and direct information about Mr. Hosny's educational work. Everything is currently free to explore.",
  },
]

function getQuestionText(message: unknown) {
  if (!message || typeof message !== "object") return ""
  const parts = (message as { parts?: unknown }).parts
  if (!Array.isArray(parts)) return ""

  return parts
    .filter(
      (part): part is { type: "text"; text: string } =>
        !!part &&
        typeof part === "object" &&
        (part as { type?: unknown }).type === "text" &&
        typeof (part as { text?: unknown }).text === "string",
    )
    .map((part) => part.text)
    .join(" ")
}

const fallbackAnswer = {
  en: "I don't have enough verified information to answer that reliably. Please ask about Mr. Ahmed Hosny, the mathematics platform, curricula, lessons, or resources.",
  ar: "لا أملك معلومات موثوقة كافية للإجابة عن ذلك بدقة. اسأل عن الأستاذ أحمد حسني أو منصة الرياضيات أو المناهج أو الدروس أو الموارد.",
} as const

export async function POST(request: Request) {
  const body = (await request.json()) as { messages?: unknown[]; locale?: "en" | "ar" }
  const locale = body.locale === "ar" ? "ar" : "en"
  const messages = Array.isArray(body.messages) ? body.messages : []
  const verifiedProfile = profileAnswers.map(({ matches, answer }) => `${matches.join(", ")}: ${answer}`).join("\\n")
  const system = locale === "ar"
    ? `أنت مساعد رياضيات دقيق لمنصة الأستاذ أحمد حسني. أجب بالعربية فقط. لا تخترع معلومات أو نتائج. في المسائل الرياضية حل خطوة بخطوة، راجع الحساب، واذكر النتيجة بوضوح. إذا لم تكن متأكدًا أو لا تملك معلومات موثقة، قل ذلك بدل التخمين. لا تستخدم الإنجليزية إلا داخل صيغة رياضية أو اسم علم ضروري. معلومات موثقة عن صاحب المنصة:\\n${verifiedProfile}`
    : `You are a careful mathematics tutor for Mr. Ahmed Hosny's platform. Answer in English only. Never invent facts or results. For mathematics, solve step by step, check the calculation, and state the final answer clearly. If the information is not verified or you are uncertain, say so instead of guessing. Use the verified profile facts below and do not contradict them:\\n${verifiedProfile}`

  try {
    const result = streamText({
      model: gateway("openai/gpt-6.1-sol-fast"),
      system,
      messages: await convertToModelMessages(messages as Parameters<typeof convertToModelMessages>[0]),
      temperature: 0.1,
      maxOutputTokens: 900,
    })
    return result.toUIMessageStreamResponse({ onError: () => fallbackAnswer[locale] })
  } catch {
    return new Response(JSON.stringify({ error: fallbackAnswer[locale] }), {
      status: 503,
      headers: { "content-type": "application/json" },
    })
  }
}
