import { notFound } from "next/navigation";
import { getGameBySlug } from "@/lib/games";
import { GameModeScreen } from "@/components/GameModeScreen";

export default function CaosTotalPage() {
  const game = getGameBySlug("caos-total");
  if (!game) {
    notFound();
  }
  return <GameModeScreen game={game} />;
}
