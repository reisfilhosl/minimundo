import { notFound } from "next/navigation";
import { gameModes, getGameBySlug } from "@/lib/games";
import { RoundScreen } from "@/components/RoundScreen";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function RodadaPage({ params }: PageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) {
    notFound();
  }
  return <RoundScreen game={game} />;
}

export function generateStaticParams() {
  return gameModes.map((mode) => ({ slug: mode.slug }));
}
