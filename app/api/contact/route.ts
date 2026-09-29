import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !message.trim()
    ) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }
    // In a production setup this would send an email or persist to the DB.
    // For now we acknowledge receipt.
    console.log("[contact] new message from", email);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
