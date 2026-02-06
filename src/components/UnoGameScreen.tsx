"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";

type PublicCard = {
  id: string;
  color: "red" | "green" | "blue" | "yellow" | "wild";
  value:
    | "0"
    | "1"
    | "2"
    | "3"
    | "4"
    | "5"
    | "6"
    | "7"
    | "8"
    | "9"
    | "skip"
    | "reverse"
    | "draw2"
    | "wild"
    | "wild_draw4";
};

type PublicState = {
  id: string;
  status: "waiting" | "running" | "finished";
  currentColor: PublicCard["color"];
  currentValue: PublicCard["value"];
  currentPlayerId?: string;
  currentPlayerName?: string;
  discardTop?: PublicCard;
  drawCount: number;
  lastAction?: string;
  winnerId?: string;
  players: { id: string; name: string; isBot: boolean; handCount: number }[];
  youId: string;
  yourHand: PublicCard[];
  playableIds: string[];
  canStart?: boolean;
  activePlayers?: number;
  roomStarted?: boolean;
  gameSlug?: string;
};

const colorLabel: Record<PublicCard["color"], string> = {
  red: "Vermelho",
  green: "Verde",
  blue: "Azul",
  yellow: "Amarelo",
  wild: "Coringa"
};

const valueLabel: Record<PublicCard["value"], string> = {
  "0": "0",
  "1": "1",
  "2": "2",
  "3": "3",
  "4": "4",
  "5": "5",
  "6": "6",
  "7": "7",
  "8": "8",
  "9": "9",
  skip: "⏭",
  reverse: "↺",
  draw2: "+2",
  wild: "★",
  wild_draw4: "+4"
};

export function UnoGameScreen() {
  const [state, setState] = useState<PublicState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pendingWild, setPendingWild] = useState<string | null>(null);

  const loadState = async () => {
    try {
      setError(null);
      const res = await fetch(`/api/uno/state`, {
        cache: "no-store"
      });
      if (res.status === 404) {
        await fetch("/api/uno/create", { method: "POST" });
        return loadState();
      }
      if (res.status === 401) {
        throw new Error("Faça login para jogar.");
      }
      const data = (await res.json()) as PublicState;
      setState(data);
    } catch (err) {
      setError((err as Error).message ?? "Não foi possível carregar o jogo.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadState();
    const timer = setInterval(loadState, 2500);
    return () => clearInterval(timer);
  }, []);

  const playableIds = useMemo(() => new Set(state?.playableIds ?? []), [state]);

  const playCard = async (cardId: string, chosenColor?: PublicCard["color"]) => {
    try {
      setError(null);
      const res = await fetch("/api/uno/play", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cardId, chosenColor })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error ?? "Erro ao jogar");
      }
      setState(data);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const resetGame = async () => {
    setLoading(true);
    await fetch("/api/uno/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ playerName: "Ana" })
    });
    await loadState();
  };

  const drawCard = async () => {
    try {
      setError(null);
      const res = await fetch("/api/uno/draw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({})
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error ?? "Erro ao comprar");
      }
      setState(data);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  if (loading) {
    return (
      <main className="uno-screen">
        <p>Carregando partida...</p>
      </main>
    );
  }

  if (!state) {
    return (
      <main className="uno-screen">
        <p>Jogo não encontrado.</p>
      </main>
    );
  }

  const current = state.players.find((player) => player.id === state.currentPlayerId);
  const currentLabel = `${colorLabel[state.currentColor]} ou ${valueLabel[state.currentValue]}`;
  const canStart = state.canStart ?? false;
  const roomStarted = state.roomStarted ?? false;
  const canAct = canStart && roomStarted && state.currentPlayerId === state.youId && state.status === "running";

  return (
    <main className="uno-screen">
      <div className="uno-top">
        <Link href="/inicio" className="uno-icon">←</Link>
        <div className="uno-title">
          <span className="uno-badge">🚀</span>
          <strong>GALACTIC UNO</strong>
        </div>
        <button className="uno-icon" aria-label="Configurações">⚙️</button>
      </div>

      <div className="uno-players">
        {state.players.map((player) => {
          const isCurrent = player.id === state.currentPlayerId;
          return (
            <div
              key={player.id}
              className={`uno-player ${isCurrent ? "active" : ""} ${player.id === state.youId ? "me" : ""}`}
            >
              <div className="uno-avatar">{player.name[0]}</div>
              <span className="uno-count">{player.handCount}</span>
              <span className="uno-name">{player.name}</span>
              {isCurrent && (
                <span className="uno-thinking">
                  {player.isBot ? "THINKING" : player.id === state.youId ? "SUA VEZ" : "JOGANDO"}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="uno-center">
        <div
          className={`uno-draw ${canAct ? "" : "disabled"}`}
          onClick={() => canAct && drawCard()}
          role="button"
          aria-label="Comprar carta"
        >
          <div className="uno-card-back" />
          <span>{state.drawCount}</span>
        </div>
        <div className={`uno-card uno-card--${state.discardTop?.color ?? "wild"}`}>
          <span className="uno-card-value">
            {state.discardTop ? valueLabel[state.discardTop.value] : "?"}
          </span>
        </div>
      </div>

      <div className="uno-current">Atual: {currentLabel}</div>

      {!canStart && (
        <div className="uno-wait">
          Aguardando outro jogador entrar. Jogadores online: {state.activePlayers ?? 1}
        </div>
      )}
      {canStart && !roomStarted && (
        <div className="uno-wait">Aguardando o host iniciar a partida.</div>
      )}

      {error && <p className="uno-error">{error}</p>}

      <div className="uno-hand">
        {state.yourHand.map((card, index) => {
          const playable = playableIds.has(card.id);
          return (
            <button
              key={card.id}
              className={`uno-card uno-card--${card.color} ${playable ? "playable" : ""}`}
              style={{ transform: `translateX(${index * 20}px) rotate(${index * 2 - 8}deg)` }}
              onClick={() => {
                if (!playable || !canAct) return;
                if (card.color === "wild") {
                  setPendingWild(card.id);
                } else {
                  playCard(card.id);
                }
              }}
            >
              <span className="uno-card-value">{valueLabel[card.value]}</span>
            </button>
          );
        })}
      </div>

      <Button className="uno-button" variant="primary">
        UNO!
      </Button>

      {pendingWild && (
        <div className="uno-overlay">
          <div className="uno-modal">
            <p>Escolha a cor</p>
            <div className="uno-color-grid">
              {(["red", "green", "blue", "yellow"] as PublicCard["color"][]).map((color) => (
                <button
                  key={color}
                  className={`uno-color uno-card--${color}`}
                  onClick={() => {
                    playCard(pendingWild, color);
                    setPendingWild(null);
                  }}
                />
              ))}
            </div>
            <button className="secondary-button" onClick={() => setPendingWild(null)}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      {state.status === "finished" && (
        <div className="uno-overlay">
          <div className="uno-modal">
            <p>Partida finalizada</p>
            <h3>Vencedor: {state.players.find((p) => p.id === state.winnerId)?.name ?? ""}</h3>
            <div className="action-row">
              <Button className="primary-button glow" onClick={resetGame}>
                Nova partida
              </Button>
              <Link className="secondary-button" href="/inicio">
                Voltar
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="uno-footer">YOUR HAND</div>
      <div className="uno-status">
        {current ? `${current.name} jogando agora` : ""}
      </div>
    </main>
  );
}
