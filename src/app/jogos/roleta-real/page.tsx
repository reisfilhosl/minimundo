import { notFound } from "next/navigation";
import { getGameBySlug } from "@/lib/games";
import { GameModeScreen } from "@/components/GameModeScreen";

export default function RoletaRealPage() {
  const game = getGameBySlug("roleta-real");
  if (!game) {
    notFound();
  }
  return <GameModeScreen game={game} />;
}
