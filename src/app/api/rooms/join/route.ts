import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createPlayer, createSession, getPlayerBySession, joinRoom } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const rawCode = typeof body?.code === "string" ? body.code : "";
  const rawName = typeof body?.name === "string" ? body.name : "";
  const code = rawCode.replace(/[^a-z0-9]/gi, "").trim().toUpperCase();
  if (!code) {
    return NextResponse.json({ error: "Código inválido" }, { status: 400 });
  }

  const cookieStore = await cookies();
  const sessionId = cookieStore.get("mm_session")?.value;
  let player = sessionId ? await getPlayerBySession(sessionId) : null;
  let createdSessionId: string | null = null;
  if (!player) {
    const trimmedName = rawName.trim();
    if (trimmedName.length < 2) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const newPlayer = await createPlayer(trimmedName);
    const newSession = await createSession(newPlayer.id);
    player = newPlayer;
    createdSessionId = newSession.id;
  }

  const room = await joinRoom(code, player);
  if (!room) {
    return NextResponse.json({ error: "Sala não encontrada" }, { status: 404 });
  }

  const response = NextResponse.json({ room });
  if (createdSessionId) {
    cookieStore.set("mm_session", createdSessionId, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7
    });
  }
  cookieStore.set("mm_room", room.code, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24
  });
  return response;
}
