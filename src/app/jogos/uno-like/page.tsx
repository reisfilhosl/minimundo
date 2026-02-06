import { notFound } from "next/navigation";
import { getGameBySlug } from "@/lib/games";
import { GameModeScreen } from "@/components/GameModeScreen";

export default function UnoLikePage() {
  const game = getGameBySlug("uno-like");
  if (!game) {
    notFound();
  }
  return <GameModeScreen game={game} />;
}
