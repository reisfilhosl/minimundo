"use client";

import Link from "next/link";
import { Button, Card, Chip } from "@heroui/react";
import type { GameMode } from "@/lib/games";
import { TopNav } from "./TopNav";

export function GameModeScreen({ game }: { game: GameMode }) {
  return (
    <main className="screen">
      <div className="particles" />
      <div className="screen-content">
        <TopNav highlight="jogos" />

        <div className="screen-hero">
          <div>
            <p className="breadcrumb">Mini-jogos • {game.title}</p>
            <h1 className="screen-title">{game.title}</h1>
            <p className="screen-subtitle">{game.tagline}</p>
            <p className="screen-lead">{game.summary}</p>
            <div className="chip-row">
              {game.tags.map((tag) => (
                <Chip key={tag} variant="soft" color="accent">
                  {tag}
                </Chip>
              ))}
            </div>
          </div>
          <Card className="panel glass">
            <Card.Content className="panel-content">
              <p className="panel-title">Resumo rápido</p>
              <div className="stat-list">
                <div>
                  <span className="stat-label">Duração</span>
                  <strong>{game.duration}</strong>
                </div>
                <div>
                  <span className="stat-label">Jogadores</span>
                  <strong>{game.players}</strong>
                </div>
                <div>
                  <span className="stat-label">Energia</span>
                  <strong>{game.energy}</strong>
                </div>
              </div>
              <div className="inline-actions">
                <Link href="/criar" className="primary-button glow">
                  Criar sala
                </Link>
                <Link href="/local" className="secondary-button">
                  Jogar local
                </Link>
              </div>
            </Card.Content>
          </Card>
        </div>

        <div className="screen-grid">
          <Card className="panel">
            <Card.Content className="panel-content">
              <p className="panel-title">O que torna esse modo especial</p>
              <ul className="bullet-list">
                {game.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card.Content>
          </Card>
          <Card className="panel">
            <Card.Content className="panel-content">
              <p className="panel-title">Regras rápidas</p>
              <ul className="bullet-list">
                {game.rules.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card.Content>
          </Card>
          <Card className="panel">
            <Card.Content className="panel-content">
              <p className="panel-title">Clima e vibe</p>
              <div className="chip-row">
                {game.vibes.map((item) => (
                  <Chip key={item} variant="soft" color="success">
                    {item}
                  </Chip>
                ))}
              </div>
              <p className="panel-note">
                Lembrete: MiniMundo é sobre histórias e zoeira leve — sem
                ranking pesado.
              </p>
              <Button className="secondary-button" variant="outline">
                Ver todos os modos
              </Button>
            </Card.Content>
          </Card>
        </div>
      </div>
    </main>
  );
}
