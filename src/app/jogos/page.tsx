"use client";

import Link from "next/link";
import { Button, Card, Chip } from "@heroui/react";
import { TopNav } from "@/components/TopNav";
import { gameModes } from "@/lib/games";

export default function JogosPage() {
  return (
    <main className="screen">
      <div className="particles" />
      <div className="screen-content">
        <TopNav highlight="jogos" />
        <div className="screen-hero">
          <div>
            <p className="breadcrumb">MiniMundo • Mini-jogos</p>
            <h1 className="screen-title">Escolha o caos da noite</h1>
            <p className="screen-subtitle">
              Modos rápidos, visuais imersivos e uma vibe leve para a galera jogar sem pressão.
            </p>
          </div>
          <Card className="panel glass">
            <Card.Content className="panel-content">
              <p className="panel-title">Destaques do app</p>
              <div className="chip-row">
                <Chip variant="soft" color="accent">Sem login</Chip>
                <Chip variant="soft" color="success">Mobile-first</Chip>
                <Chip variant="soft" color="warning">Caótico & social</Chip>
              </div>
              <Link href="/criar" className="primary-button glow">
                Criar sala agora
              </Link>
            </Card.Content>
          </Card>
        </div>

        <div className="screen-grid">
          {gameModes.map((mode) => (
            <Card key={mode.slug} className="mode-card">
              <Card.Content className="panel-content">
                <div className="mode-title">{mode.title}</div>
                <p className="mode-lead">{mode.tagline}</p>
                <div className="chip-row">
                  {mode.tags.map((tag) => (
                    <Chip key={tag} variant="soft" color="accent">
                      {tag}
                    </Chip>
                  ))}
                </div>
                <Link href={`/jogos/${mode.slug}`} className="secondary-button">
                  Ver detalhes
                </Link>
              </Card.Content>
            </Card>
          ))}
        </div>

        <div className="inline-actions">
          <Button className="secondary-button" variant="outline">
            Jogar local
          </Button>
          <Button className="primary-button glow">Criar sala</Button>
        </div>
      </div>
    </main>
  );
}
