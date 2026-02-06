import { notFound } from "next/navigation";
import { getGameBySlug } from "@/lib/games";
import { GameModeScreen } from "@/components/GameModeScreen";

export default function DesafioRapidoPage() {
  const game = getGameBySlug("desafio-rapido");
  if (!game) {
    notFound();
  }
  return <GameModeScreen game={game} />;
}
