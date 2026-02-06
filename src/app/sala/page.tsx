"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Card, Chip } from "@heroui/react";
import { TopNav } from "@/components/TopNav";
import { gameModes } from "@/lib/games";

type Room = {
  code: string;
  hostId?: string;
  gameSlug?: string;
  started?: boolean;
  players: { id: string; name: string }[];
};

export default function SalaPage() {
  const router = useRouter();
  const [room, setRoom] = useState<Room | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isHost, setIsHost] = useState(false);
  const canStart = (room?.players.length ?? 1) >= 2;
  const gameTitle = gameModes.find((mode) => mode.slug === room?.gameSlug)?.title ?? "Modo";

  useEffect(() => {
    const loadRoom = async () => {
      const res = await fetch("/api/rooms/current", { cache: "no-store" });
      if (!res.ok) {
        setError("Sala não encontrada.");
        return;
      }
      const data = await res.json();
      if (data?.room) {
        setError(null);
        setRoom(data.room);
        setIsHost(data.room.hostId === data?.me?.id);
        if (data.room.started && data.room.gameSlug) {
          router.push(`/jogar/${data.room.gameSlug}`);
        }
      }
    };
    loadRoom();
    const interval = setInterval(loadRoom, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="screen">
      <div className="particles" />
      <div className="screen-content">
        <TopNav />

        <div className="screen-hero">
          <div>
            <p className="breadcrumb">MiniMundo • Lobby</p>
            <h1 className="screen-title">Sala {room?.code ?? "..."}</h1>
            <p className="screen-subtitle">
              Código {room?.code ?? "----"} • Online • Host: Você
            </p>
            <div className="chip-row">
              <Chip variant="soft" color="accent">Chat de reações</Chip>
              <Chip variant="soft" color="success">Som ativo</Chip>
              <Chip variant="soft" color="warning">Modo casual</Chip>
            </div>
          </div>
          <Card className="panel glass">
            <Card.Content className="panel-content">
              <p className="panel-title">Próximo mini-jogo</p>
              <p className="panel-highlight">{gameTitle}</p>
              <p className="panel-note">
                Categoria: Caótico 🤪 • Timer de 45s
              </p>
              <div className="inline-actions">
                <Button
                  className={`primary-button glow ${canStart && isHost ? "" : "disabled"}`}
                  isDisabled={!canStart || !isHost}
                  onClick={async () => {
                    if (!canStart || !isHost) return;
                    const res = await fetch("/api/rooms/start", { method: "POST" });
                    const data = await res.json();
                    if (res.ok && data?.room?.gameSlug) {
                      router.push(`/jogar/${data.room.gameSlug}`);
                    } else {
                      setError(data?.error ?? "Não foi possível iniciar.");
                    }
                  }}
                >
                  Iniciar agora
                </Button>
                <Button className="secondary-button" variant="outline">
                  Trocar modo
                </Button>
              </div>
              {!canStart && (
                <p className="panel-note">Aguardando outro jogador entrar.</p>
              )}
              {canStart && !isHost && (
                <p className="panel-note">Aguardando o host iniciar.</p>
              )}
            </Card.Content>
          </Card>
        </div>

        <div className="screen-grid">
          <Card className="panel">
            <Card.Content className="panel-content">
              <p className="panel-title">Jogadores conectados</p>
              <div className="player-grid">
                {room?.players?.map((player) => (
                  <span key={player.id} className="player-pill">
                    {player.name}
                  </span>
                )) ?? null}
              </div>
              {error && <p className="intro-error">{error}</p>}
            </Card.Content>
          </Card>
          <Card className="panel">
            <Card.Content className="panel-content">
              <p className="panel-title">Fila de desafios</p>
              <ul className="bullet-list">
                <li>"Conte um segredo ou cante um trecho."</li>
                <li>"Escolha alguém para pagar mico."</li>
                <li>"Dance por 15 segundos."</li>
              </ul>
            </Card.Content>
          </Card>
          <Card className="panel">
            <Card.Content className="panel-content">
              <p className="panel-title">Configurações rápidas</p>
              <div className="chip-row">
                <Chip variant="soft" color="success">Música on</Chip>
                <Chip variant="soft" color="accent">Vibração média</Chip>
                <Chip variant="soft" color="warning">Sala privada</Chip>
              </div>
              <Button className="secondary-button" variant="outline">Convidar amigos</Button>
            </Card.Content>
          </Card>
        </div>
      </div>
    </main>
  );
}
