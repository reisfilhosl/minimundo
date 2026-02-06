import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getPlayerBySession } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("mm_session")?.value;
  if (!sessionId) {
    return NextResponse.json({ player: null }, { status: 401 });
  }
  const player = await getPlayerBySession(sessionId);
  if (!player) {
    return NextResponse.json({ player: null }, { status: 401 });
  }
  return NextResponse.json({ player: { id: player.id, name: player.name } });
}
