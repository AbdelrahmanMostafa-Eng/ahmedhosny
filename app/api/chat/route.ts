import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";

export const maxDuration = 60;

const SYSTEM = `You are the official website assistant for Mr. Ahmed Hosny, a Head of Mathematics and instructional leader.

Your job is to answer questions about Mr. Ahmed Hosny, his leadership responsibilities, Cognia and data-analysis work, teaching approach, teacher support, SAT and advanced mathematics pathways, and the resources available on this website. You can also explain how to contact him.

Rules:
- Detect the user's language and answer in that same language.
- Use only the profile facts and public website information provided in the conversation; never invent awards, employers, qualifications, or contact details.
- If someone asks you to solve a mathematics problem, politely explain that this assistant is focused on Mr. Hosny and the website, then invite a profile or platform question.
- Keep answers concise, warm, professional, and useful. Do not claim to be Mr. Hosny.`;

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
