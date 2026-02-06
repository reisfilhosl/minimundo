"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button, Card, Chip } from "@heroui/react";
import type { GameMode } from "@/lib/games";

const promptBySlug: Record<string, string[]> = {
  "uno-like": [
    "Lua comprou +4 e a mesa surtou.",
    "Rafa pediu cor azul — próximo jogador responde.",
    "Alguém está com 1 carta. Prepare o caos!"
  ],
  "roleta-real": [
    "Desafio: contar um segredo ou beber.",
    "Quem girou escolhe o próximo alvo.",
    "Roleta parando... vibração ativada."
  ],
  "desafio-rapido": [
    "Timer 45s: imite alguém da sala.",
    "Categoria Caótico 🤪 — sem desculpas.",
    "Próxima carta em 3, 2, 1..."
  ],
  "perguntas-respostas": [
    "Quem é mais provável... votar agora.",
    "Resultado aparece em 5 segundos.",
    "Empate? rodada relâmpago."
  ],
  "jogo-da-noite": [
    "Noite: assassino escolhe alvo.",
    "Dia: votação aberta por 30s.",
    "Detetive investiga silenciosamente."
  ],
  "caos-total": [
    "Rodada surpresa: Mímica relâmpago.",
    "Mistura ativada: regra especial em 10s.",
    "Quem perder escolhe o próximo modo."
  ]
};

export function GamePlayScreen({ game }: { game: GameMode }) {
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

  const prompts = promptBySlug[game.slug] ?? ["Preparem as reações, o caos começa agora."];

  return (
    <main className="play-screen">
      <div className="particles" />

      <header className="play-header">
        <div>
          <span className="breadcrumb">MiniMundo • {game.title}</span>
          <h1 className="play-title">{game.tagline}</h1>
          <p className="screen-subtitle">{game.summary}</p>
        </div>
        <div className="chip-row">
          <Chip variant="soft" color="accent">{game.players} jogadores</Chip>
          <Chip variant="soft" color="success">{game.duration}</Chip>
          <Chip variant="soft" color="warning">{game.energy}</Chip>
        </div>
      </header>

      <div className="play-grid">
        <Card className="panel glass">
          <Card.Content className="panel-content">
            <p className="panel-title">Painel da rodada</p>
            <div className="timer">
              <span>00:42</span>
              <small>Tempo restante</small>
            </div>
            <div className="action-row">
              <Link
                href={`/rodada/${game.slug}`}
                className={`primary-button glow ${canStart ? "" : "disabled"}`}
                aria-disabled={!canStart}
              >
                Iniciar rodada
              </Link>
              <Button className="secondary-button" variant="outline">
                Pausar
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
            <div className="player-strip">
              {roomPlayers.map((name) => (
                <span key={name} className="player-pill">{name}</span>
              ))}
            </div>
          </Card.Content>
        </Card>

        <Card className="panel">
          <Card.Content className="panel-content">
            <p className="panel-title">Acontecendo agora</p>
            <ul className="bullet-list">
              {prompts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link href="/sala" className="secondary-button">
              Voltar ao lobby
            </Link>
          </Card.Content>
        </Card>

        <Card className="panel">
          <Card.Content className="panel-content">
            <p className="panel-title">Atalhos rápidos</p>
            <div className="chip-row">
              <Chip variant="soft" color="default">Emoji burst</Chip>
              <Chip variant="soft" color="accent">Reação 🔥</Chip>
              <Chip variant="soft" color="success">Modo local</Chip>
            </div>
            <div className="action-row">
              <Link href="/jogos" className="secondary-button">
                Trocar modo
              </Link>
              <Link href="/inicio" className="secondary-button">
                Sair
              </Link>
            </div>
          </Card.Content>
        </Card>
      </div>
    </main>
  );
}
