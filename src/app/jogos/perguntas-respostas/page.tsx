import { notFound } from "next/navigation";
import { getGameBySlug } from "@/lib/games";
import { GameModeScreen } from "@/components/GameModeScreen";

export default function PerguntasRespostasPage() {
  const game = getGameBySlug("perguntas-respostas");
  if (!game) {
    notFound();
  }
  return <GameModeScreen game={game} />;
}
