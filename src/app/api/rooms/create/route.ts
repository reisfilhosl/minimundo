import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createRoom, getPlayerBySession } from "@/lib/db";
import { gameModes } from "@/lib/games";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("mm_session")?.value;
  if (!sessionId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const player = await getPlayerBySession(sessionId);
  if (!player) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  const gameSlug = typeof body?.gameSlug === "string" ? body.gameSlug : "";
  const isValid = gameModes.some((mode) => mode.slug === gameSlug);
  if (!isValid) {
    return NextResponse.json({ error: "Selecione um jogo válido." }, { status: 400 });
  }

  const room = await createRoom(player, gameSlug);
  const response = NextResponse.json({ room });
  cookieStore.set("mm_room", room.code, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24
  });
  return response;
}
