"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Card, Chip, Input } from "@heroui/react";
import { TopNav } from "@/components/TopNav";
import { gameModes } from "@/lib/games";

export default function CriarPage() {
  const router = useRouter();
  const [roomName, setRoomName] = useState("");
  const [nickname, setNickname] = useState("");
  const [selectedGame, setSelectedGame] = useState(gameModes[0]?.slug ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/rooms/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gameSlug: selectedGame })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error ?? "Erro ao criar sala");
      }
      router.push("/sala");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="screen">
      <div className="particles" />
      <div className="screen-content">
        <TopNav highlight="criar" />

        <div className="screen-hero">
          <div>
            <p className="breadcrumb">MiniMundo • Criar sala</p>
            <h1 className="screen-title">Prepare o caos da noite</h1>
            <p className="screen-subtitle">
              Configure a sala e escolha o modo perfeito para o momento. Tudo em poucos cliques.
            </p>
            <div className="chip-row">
              <Chip variant="soft" color="accent">Host controla</Chip>
              <Chip variant="soft" color="success">Sem login</Chip>
              <Chip variant="soft" color="warning">Sala privada</Chip>
            </div>
          </div>

          <Card className="panel glass">
            <Card.Content className="panel-content">
              <p className="panel-title">Configuração rápida</p>
              <div className="form-grid">
                <div className="field">
                  <label>Nome da sala</label>
                  <Input
                    className="field-input"
                    placeholder="Ex: Festa Neon"
                    value={roomName}
                    onChange={(event) => setRoomName(event.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Seu apelido</label>
                  <Input
                    className="field-input"
                    placeholder="Como você quer aparecer"
                    value={nickname}
                    onChange={(event) => setNickname(event.target.value)}
                  />
                </div>
              </div>
              <div className="inline-actions">
                <Button className="secondary-button" variant="outline">
                  Modo rápido
                </Button>
                <Button
                  className="primary-button glow"
                  onClick={handleCreate}
                  isDisabled={loading || !selectedGame}
                >
                  {loading ? "Criando..." : "Criar sala"}
                </Button>
              </div>
              {error && <p className="intro-error">{error}</p>}
              <p className="field-note">
                Já tem código? <Link href="/entrar">Entrar em sala</Link>.
              </p>
            </Card.Content>
          </Card>
        </div>

        <Card className="panel">
          <Card.Content className="panel-content">
            <p className="panel-title">Escolha um modo inicial</p>
            <div className="screen-grid">
              {gameModes.map((mode) => (
                <button
                  type="button"
                  key={mode.slug}
                  className={`mode-option ${selectedGame === mode.slug ? "selected" : ""}`}
                  aria-pressed={selectedGame === mode.slug}
                  onClick={() => setSelectedGame(mode.slug)}
                >
                  <div>
                    <p className="mode-title">{mode.title}</p>
                    <p className="mode-lead">{mode.tagline}</p>
                  </div>
                  <span className="secondary-button">
                    {selectedGame === mode.slug ? "Selecionado" : "Selecionar"}
                  </span>
                </button>
              ))}
            </div>
          </Card.Content>
        </Card>

        <div className="screen-grid">
          <Card className="panel">
            <Card.Content className="panel-content">
              <p className="panel-title">Controles do host</p>
              <ul className="bullet-list">
                <li>Ativa e pausa a rodada quando quiser.</li>
                <li>Escolhe modo clássico ou rápido.</li>
                <li>Gerencia quem entra na sala.</li>
              </ul>
            </Card.Content>
          </Card>
          <Card className="panel">
            <Card.Content className="panel-content">
              <p className="panel-title">Configurações sugeridas</p>
              <ul className="bullet-list">
                <li>Limite de 12 pessoas para manter o ritmo.</li>
                <li>Ativar sons e vibração para maior imersão.</li>
                <li>Use o modo local se todos estão no mesmo lugar.</li>
              </ul>
            </Card.Content>
          </Card>
        </div>
      </div>
    </main>
  );
}
