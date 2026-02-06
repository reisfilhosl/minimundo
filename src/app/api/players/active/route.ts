import { NextResponse } from "next/server";
import { getActiveSessionCount } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const active = await getActiveSessionCount();
  return NextResponse.json({ active });
}
