"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button, Card, Chip } from "@heroui/react";
import type { GameMode } from "@/lib/games";

const roundBySlug: Record<string, { title: string; prompt: string; emoji: string }> = {
  "uno-like": {
    title: "Compra +4",
    prompt: "Desafie alguém para comprar quatro cartas e escolher a próxima cor.",
    emoji: "🃏"
  },
  "roleta-real": {
    title: "Roleta parou",
    prompt: "Quem caiu tem 10s para cumprir o desafio sorteado.",
    emoji: "🎯"
  },
  "desafio-rapido": {
    title: "Desafio do momento",
    prompt: "Imite alguém da sala por 20 segundos. O resto vota.",
    emoji: "⏱️"
  },
  "perguntas-respostas": {
    title: "Quem é mais provável?",
    prompt: "Votem agora. Resultado aparece em 5 segundos.",
    emoji: "🗳️"
  },
  "jogo-da-noite": {
    title: "Noite caiu",
    prompt: "Assassino escolhe a vítima. Detetive investiga em segredo.",
    emoji: "🌙"
  },
  "caos-total": {
    title: "Round surpresa",
    prompt: "Mímica relâmpago: sem falar, só gestos.",
    emoji: "🤯"
  }
};

export function RoundScreen({ game }: { game: GameMode }) {
  const [activePlayers, setActivePlayers] = useState(1);
  const [roomStarted, setRoomStarted] = useState(false);
  const [roomPlayers, setRoomPlayers] = useState<string[]>([]);
  const canStart = activePlayers >= 2 && roomStarted;

  useEffect(() => {
    const load = async () => {
      const res = await fetch("/api/rooms/current", { cache: "no-store" });
      if (!res.ok) {
        setActivePlayers(1);
        return;
      }
      const data = await res.json();
      if (data?.room?.players) {
        setActivePlayers(data.room.players.length);
        setRoomStarted(Boolean(data.room.started));
        setRoomPlayers(data.room.players.map((player: { name: string }) => player.name));
      }
    };
    load();
    const interval = setInterval(load, 4000);
    return () => clearInterval(interval);
  }, []);

  const round = roundBySlug[game.slug] ?? {
    title: "Rodada especial",
    prompt: "Preparem as reações, o caos começou.",
    emoji: "🎲"
  };

  return (
    <main className="round-screen">
      <div className="particles" />

      <header className="play-header">
        <div>
          <span className="breadcrumb">MiniMundo • Rodada ativa</span>
          <h1 className="play-title">{game.title}</h1>
          <p className="screen-subtitle">{game.tagline}</p>
        </div>
        <div className="chip-row">
          <Chip variant="soft" color="accent">{game.players} jogadores</Chip>
          <Chip variant="soft" color="success">{game.duration}</Chip>
          <Chip variant="soft" color="warning">{game.energy}</Chip>
        </div>
      </header>

      <div className="round-grid">
        <Card className="panel glass">
          <Card.Content className="panel-content">
            <div className="round-hero">
              <span className="round-emoji" aria-hidden="true">{round.emoji}</span>
              <div>
                <p className="panel-title">{round.title}</p>
                <p className="screen-subtitle">{round.prompt}</p>
              </div>
            </div>

            <div className="round-timer">
              <span>00:29</span>
              <small>tempo restante</small>
            </div>

            <div className="action-row">
              <Button
                className="primary-button glow"
                variant="primary"
                isDisabled={!canStart}
              >
                Concluído
              </Button>
              <Button className="secondary-button" variant="outline" isDisabled={!canStart}>
                Pular
              </Button>
            </div>
            {!roomStarted && (
              <p className="panel-note">Aguardando o host iniciar o jogo.</p>
            )}
            {roomStarted && activePlayers < 2 && (
              <p className="panel-note">
                Aguardando outro jogador entrar. Online: {activePlayers}
              </p>
            )}

            <div className="reaction-row">
              <span>😂</span>
              <span>😱</span>
              <span>🔥</span>
              <span>👏</span>
              <span>😈</span>
            </div>
          </Card.Content>
        </Card>

        <Card className="panel">
          <Card.Content className="panel-content">
            <p className="panel-title">Votos rápidos</p>
            <div className="vote-grid">
              {roomPlayers.map((player) => (
                <button key={player} className="vote-pill">
                  {player}
                </button>
              ))}
            </div>
            <p className="panel-note">Quem ganhar escolhe a próxima rodada.</p>
          </Card.Content>
        </Card>

        <Card className="panel">
          <Card.Content className="panel-content">
            <p className="panel-title">Controle do host</p>
            <div className="chip-row">
              <Chip variant="soft" color="default">Som ON</Chip>
              <Chip variant="soft" color="accent">Vibração média</Chip>
              <Chip variant="soft" color="success">Modo casual</Chip>
            </div>
            <div className="action-row">
              <Link href={`/jogar/${game.slug}`} className="secondary-button">
                Voltar ao modo
              </Link>
              <Link href="/sala" className="secondary-button">
                Lobby
              </Link>
            </div>
          </Card.Content>
        </Card>
      </div>
    </main>
  );
}
