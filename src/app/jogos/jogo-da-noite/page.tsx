import { notFound } from "next/navigation";
import { getGameBySlug } from "@/lib/games";
import { GameModeScreen } from "@/components/GameModeScreen";

export default function JogoDaNoitePage() {
  const game = getGameBySlug("jogo-da-noite");
  if (!game) {
    notFound();
  }
  return <GameModeScreen game={game} />;
}
