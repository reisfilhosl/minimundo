import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getPlayerBySession, getRoomByCode, startRoom } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("mm_session")?.value;
  const roomCode = cookieStore.get("mm_room")?.value;

  if (!sessionId || !roomCode) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const player = await getPlayerBySession(sessionId);
  if (!player) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const room = await getRoomByCode(roomCode);
  if (!room) {
    return NextResponse.json({ error: "Sala não encontrada" }, { status: 404 });
  }
  if (room.players.length < 2) {
    return NextResponse.json(
      { error: "Aguardando outro jogador entrar." },
      { status: 403 }
    );
  }

  const result = await startRoom(roomCode, player.id);
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: 403 });
  }

  return NextResponse.json({ room: result.room });
}
