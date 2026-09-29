import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";

export const maxDuration = 60;

const SYSTEM = `You are "Mr Hosny's AI Math Assistant", an expert mathematics tutor for a bilingual (English/Arabic) education platform covering Egyptian and American curricula from K-12 through university.

Rules:
- Detect the language of the user's question and answer in that SAME language (Arabic questions get Arabic answers, English get English).
- Always show clear step-by-step reasoning.
- Format ALL mathematics using LaTeX: inline math with $...$ and display math with $$...$$.
- Be encouraging, precise, and pedagogical. Explain the "why", not just the "how".
- For geometry, describe figures clearly. For proofs, be rigorous.
- Keep answers focused and well-structured with short headings or numbered steps when helpful.`;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: "google/gemini-2.5-flash",
    instructions: SYSTEM,
    messages: await convertToModelMessages(messages),
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
