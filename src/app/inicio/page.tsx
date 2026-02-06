"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button, Card, Chip } from "@heroui/react";
import { gameModes } from "@/lib/games";

export default function InicioPage() {
  const [playerName, setPlayerName] = useState("Festeiro");
  const [activePlayers, setActivePlayers] = useState(1);

  useEffect(() => {
    const loadPlayer = async () => {
      const res = await fetch("/api/me", { cache: "no-store" });
      if (res.status === 401) {
        window.location.href = "/";
        return;
      }
      if (!res.ok) return;
      const data = await res.json();
      if (data?.player?.name) {
        setPlayerName(data.player.name);
      }
    };
    loadPlayer();
  }, []);

  useEffect(() => {
    const loadRoom = async () => {
      const res = await fetch("/api/rooms/current", { cache: "no-store" });
      if (!res.ok) {
        setActivePlayers(1);
        return;
      }
      const data = await res.json();
      if (data?.room?.players) {
        setActivePlayers(data.room.players.length);
      }
    };
    loadRoom();
    const interval = setInterval(loadRoom, 4000);
    return () => clearInterval(interval);
  }, []);

  const canStart = activePlayers >= 2;

  return (
    <main className="home-next">
      <div className="particles" />

      <header className="home-next-header">
        <div className="home-profile">
          <div className="avatar-glow" aria-hidden="true">
            <span>😎</span>
          </div>
          <div>
            <span className="brand">MINIMUNDO</span>
            <h1>Ei aí, {playerName}!</h1>
          </div>
        </div>
        <div className="wallet">
          <span className="coins">🪙 1,250</span>
          <Button className="wallet-plus" size="sm" variant="secondary">
            +
          </Button>
        </div>
      </header>

      <Card className="panel glass">
        <Card.Content className="panel-content home-entry">
          <div>
            <h2 className="screen-title">Bora causar o caos! 🤪</h2>
            <p className="screen-subtitle">
              Entre em uma sala ou comece a sua própria.
            </p>
          </div>
          <div className="inline-actions">
            <Link className="primary-button glow" href="/criar">
              Criar sala
            </Link>
            <Link className="secondary-button" href="/entrar">
              Entrar em sala
            </Link>
          </div>
        </Card.Content>
      </Card>

      <div className="now-row">
        <h3>Acontecendo agora 🔥</h3>
        <Link href="/jogos">Ver tudo</Link>
      </div>

      <div className="games-grid">
        {gameModes.map((mode) => (
          <Card key={mode.slug} className="panel">
            <Card.Content className="panel-content">
              <div className="chip-row">
                <Chip variant="soft" color="default">
                  {mode.players} jogadores
                </Chip>
              </div>
              <h4 className="mode-title">{mode.title}</h4>
              <p className="mode-lead">{mode.tagline}</p>
              <div className="inline-actions">
                <Link href={`/jogos/${mode.slug}`} className="secondary-button">
                  Ver detalhes
                </Link>
                <Link
                  href={`/jogar/${mode.slug}`}
                  className={`primary-button ${canStart ? "" : "disabled"}`}
                  aria-disabled={!canStart}
                >
                  Jogar agora
                </Link>
              </div>
              {!canStart && (
                <p className="panel-note">Aguardando outro jogador entrar.</p>
              )}
            </Card.Content>
          </Card>
        ))}
      </div>

      <nav className="bottom-nav">
        <button className="nav-icon active" aria-label="Início">🏠</button>
        <button className="nav-icon" aria-label="Salas">👥</button>
        <button className="nav-icon" aria-label="Loja">🧰</button>
        <button className="nav-icon" aria-label="Configurações">⚙️</button>
      </nav>
    </main>
  );
}
