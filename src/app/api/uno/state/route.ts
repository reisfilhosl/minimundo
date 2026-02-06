import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getPlayerBySession, getRoomByCode } from "@/lib/db";
import { getGame, getPublicState, syncPlayers } from "@/lib/uno/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("mm_session")?.value;
  if (!sessionId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const player = await getPlayerBySession(sessionId);
  if (!player) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const playerId = player.id;
  const roomCode = cookieStore.get("mm_room")?.value;
  const room = roomCode ? await getRoomByCode(roomCode) : null;
  if (!room) {
    return NextResponse.json({ error: "Sala não encontrada" }, { status: 404 });
  }
  const game = getGame(room.code);
  if (!game) {
    return NextResponse.json({ error: "Game not found" }, { status: 404 });
  }
  syncPlayers(game, room.players.map((p) => ({ ...p, isBot: false })));
  const activeCount = room.players.length;
  const state = getPublicState(game, playerId);
  return NextResponse.json({
    ...state,
    canStart: activeCount >= 2,
    activePlayers: activeCount,
    roomStarted: room.started,
    gameSlug: room.gameSlug
  });
}
