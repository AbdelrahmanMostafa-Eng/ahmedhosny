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

function answerFor(question: string) {
  const normalized = question.toLowerCase()
  const match = profileAnswers.find(({ matches }) =>
    matches.some((keyword) => normalized.includes(keyword)),
  )

  return (
    match?.answer ??
    "I can tell you about Mr. Ahmed Hosny's role, leadership experience, teacher mentoring, classroom practice, Cognia work, platform resources, and contact details. What would you like to know?"
  )
}

export async function POST(request: Request) {
  const body = (await request.json()) as { messages?: unknown[] }
  const lastMessage = body.messages?.at(-1)
  const answer = answerFor(getQuestionText(lastMessage))

  const stream = createUIMessageStream({
    execute({ writer }) {
      const textId = "mr-ahmed-hosny-answer"
      writer.write({ type: "start" })
      writer.write({ type: "text-start", id: textId })
      writer.write({ type: "text-delta", id: textId, delta: answer })
      writer.write({ type: "text-end", id: textId })
      writer.write({ type: "finish", finishReason: "stop" })
    },
    onError: () => "The assistant could not prepare a reply.",
  })

  return createUIMessageStreamResponse({ stream })
}
