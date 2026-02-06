import { notFound } from "next/navigation";
import { gameModes, getGameBySlug } from "@/lib/games";
import { GamePlayScreen } from "@/components/GamePlayScreen";
import { UnoGameScreen } from "@/components/UnoGameScreen";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function JogarPage({ params }: PageProps) {
  const { slug } = await params;
  if (slug === "uno-like") {
    return <UnoGameScreen />;
  }
  const game = getGameBySlug(slug);
  if (!game) {
    notFound();
  }
  return <GamePlayScreen game={game} />;
}

export function generateStaticParams() {
  return gameModes.map((mode) => ({ slug: mode.slug }));
}
