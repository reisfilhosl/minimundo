import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getPlayerBySession, getRoomByCode } from "@/lib/db";
import { createGame, getPublicState } from "@/lib/uno/store";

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
  const roomCode = cookieStore.get("mm_room")?.value;
  const room = roomCode ? await getRoomByCode(roomCode) : null;
  if (!room) {
    return NextResponse.json({ error: "Sala não encontrada" }, { status: 404 });
  }
  const game = createGame(room.code, room.players.map((p) => ({ ...p, isBot: false })));
  const activeCount = room?.players.length ?? 1;
  const state = getPublicState(game, player.id);
  return NextResponse.json({
    ...state,
    canStart: activeCount >= 2,
    activePlayers: activeCount,
    roomStarted: room.started,
    gameSlug: room.gameSlug
  });
}
