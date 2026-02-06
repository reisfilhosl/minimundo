import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getPlayerBySession, getRoomByCode } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const cookieStore = await cookies();
  const code = cookieStore.get("mm_room")?.value;
  const sessionId = cookieStore.get("mm_session")?.value;
  if (!code) {
    return NextResponse.json({ room: null }, { status: 404 });
  }
  const room = await getRoomByCode(code);
  if (!room) {
    return NextResponse.json({ room: null }, { status: 404 });
  }
  const player = sessionId ? await getPlayerBySession(sessionId) : null;
  return NextResponse.json({ room, me: player ? { id: player.id, name: player.name } : null });
}
