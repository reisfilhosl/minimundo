import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getPlayerBySession, getRoomByCode } from "@/lib/db";
import {
  getGame,
  getPublicState,
  playCard,
  runBotsIfNeeded,
  syncPlayers
} from "@/lib/uno/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const cardId = body?.cardId;
  const chosenColor = body?.chosenColor;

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
  const game = getGame(room.code);
  if (!game) {
    return NextResponse.json({ error: "Game not found" }, { status: 404 });
  }

  try {
    const activeCount = room.players.length;
    if (activeCount < 2) {
      return NextResponse.json(
        { error: "Aguardando outro jogador." },
        { status: 403 }
      );
    }
    if (!room.started) {
      return NextResponse.json(
        { error: "Aguardando o host iniciar." },
        { status: 403 }
      );
    }
    syncPlayers(game, room.players.map((p) => ({ ...p, isBot: false })));
    if (typeof cardId !== "string") {
      throw new Error("Card inválida");
    }
    playCard(game, player.id, cardId, chosenColor);
    runBotsIfNeeded(game);
    const state = getPublicState(game, player.id);
    return NextResponse.json({
      ...state,
      canStart: activeCount >= 2,
      activePlayers: activeCount,
      roomStarted: room.started,
      gameSlug: room.gameSlug
    });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message ?? "Erro" },
      { status: 400 }
    );
  }
}
