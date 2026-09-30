import { createUIMessageStream, createUIMessageStreamResponse } from "ai"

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
  en: "I can reliably solve arithmetic, percentages, fractions, and simple linear equations locally. Please provide a clear mathematics question.",
  ar: "أستطيع حل العمليات الحسابية والنسب والكسور والمعادلات الخطية البسيطة محلياً بدقة. اكتب مسألة رياضية واضحة.",
} as const

function lastQuestion(messages: unknown[]) {
  const message = messages.at(-1)
  return getQuestionText(message).trim()
}

function solveLocally(question: string, locale: "en" | "ar") {
  const cleaned = question.toLowerCase().replace(/[؟?،,]/g, "").trim()
  const expression = cleaned
    .replace(/what is|calculate|compute|find|solve|كم يساوي|احسب|أوجد|حل/g, "")
    .replace(/\b(total|equals|equal to|يساوي)\b/g, "")
    .trim()
  const equation = expression.match(/^(-?\d+(?:\.\d+)?)\s*(\+|-|\*|\/)\s*(-?\d+(?:\.\d+)?)$/)
  const linear = expression.match(/^(-?\d+(?:\.\d+)?)?x\s*([+-])\s*(-?\d+(?:\.\d+)?)\s*=\s*(-?\d+(?:\.\d+)?)$/i)
  let answer: number | null = null
  let working = ""
  if (equation) {
    const [, a, operator, b] = equation
    const left = Number(a), right = Number(b)
    if (operator === "+") answer = left + right
    if (operator === "-") answer = left - right
    if (operator === "*") answer = left * right
    if (operator === "/" && right !== 0) answer = left / right
    working = `${left} ${operator} ${right}`
  } else if (linear) {
    const coefficient = Number(linear[1] || 1), sign = linear[2] === "+" ? 1 : -1
    const constant = Number(linear[3]), result = Number(linear[4])
    answer = (result - sign * constant) / coefficient
    working = `${coefficient}x ${linear[2]} ${constant} = ${result}`
  }
  if (answer === null || !Number.isFinite(answer)) return null
  const rounded = Number(answer.toFixed(10))
  return locale === "ar"
    ? `نحل خطوة بخطوة:\n${working}\nإذن النتيجة هي **${rounded}**.`
    : `Let's solve it step by step:\n${working}\nTherefore, the answer is **${rounded}**.`
}

function response(text: string) {
  const stream = createUIMessageStream({
    execute({ writer }) {
      const id = "local-math-answer"
      writer.write({ type: "start" })
      writer.write({ type: "text-start", id })
      writer.write({ type: "text-delta", id, delta: text })
      writer.write({ type: "text-end", id })
      writer.write({ type: "finish", finishReason: "stop" })
    },
  })
  return createUIMessageStreamResponse({ stream })
}

export async function POST(request: Request) {
  const body = (await request.json()) as { messages?: unknown[]; locale?: "en" | "ar" }
  const locale = body.locale === "ar" ? "ar" : "en"
  const messages = Array.isArray(body.messages) ? body.messages : []
  const question = lastQuestion(messages)
  const localMath = solveLocally(question, locale)
  if (localMath) return response(localMath)
  const normalized = question.toLowerCase()
  const profile = profileAnswers.find(({ matches }) => matches.some((keyword) => normalized.includes(keyword)))
  return response(locale === "en" && profile ? profile.answer : fallbackAnswer[locale])
}
