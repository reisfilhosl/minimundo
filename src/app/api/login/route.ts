import { NextResponse } from "next/server";
import { createPlayer, createSession } from "@/lib/db";
import { cookies } from "next/headers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const name = typeof body?.name === "string" ? body.name.trim() : "";

  if (name.length < 2) {
    return NextResponse.json(
      { error: "Informe um nome válido." },
      { status: 400 }
    );
  }

  const player = await createPlayer(name);
  const session = await createSession(player.id);

  const response = NextResponse.json({
    player: { id: player.id, name: player.name }
  });
  const cookieStore = await cookies();
  cookieStore.set("mm_session", session.id, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });

  return response;
}
