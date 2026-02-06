"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Button,
  Card,
  Chip,
  Input
} from "@heroui/react";
import { SectionHeader } from "@/components/SectionHeader";
import { ambience, extras, modes, rooms } from "@/lib/data";

export default function Home() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError("Digite um nome válido.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
        credentials: "include"
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error ?? "Erro no login");
      }
      router.push("/inicio");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <div className="particles" />
      <section className="intro-screen">
        <div className="intro-grid" />
        <div className="intro-content">
          <div className="floating-icon dice" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="floating-icon pad" aria-hidden="true">
            🎮
          </div>

          <div className="logo-stack">
            <span className="logo-mini">Mini</span>
            <span className="logo-mundo">Mundo</span>
          </div>
          <div className="status-pill">
            <span className="status-dot" />
            ONLINE &amp; CAÓTICO
          </div>

          <Card className="intro-card">
            <Card.Content className="intro-card-body">
              <p className="intro-label">Quem é você?</p>
              <div className="input-wrap">
                <span className="intro-emoji" aria-hidden="true">🙂</span>
                <Input
                  placeholder="Como a galera te chama?"
                  className="intro-input"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </div>
              {error && <p className="intro-error">{error}</p>}
              <Button
                className="enter-button"
                onClick={handleLogin}
                isDisabled={loading || name.trim().length < 2}
                variant="primary"
              >
                {loading ? "Entrando..." : "Entrar na festa"} <span aria-hidden="true">🚀</span>
              </Button>
            </Card.Content>
          </Card>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <SectionHeader
            eyebrow="Fácil de entrar"
            title="Tudo em 3 passos"
            subtitle="Sem login, sem demora. A experiência é direta e feita para a galera entrar e jogar em segundos."
          />
          <div className="timeline">
            <div className="timeline-item">
              <h4>1. Crie ou entre</h4>
              <p>Escolha um nome, avatar e um código privado.</p>
            </div>
            <div className="timeline-item">
              <h4>2. Convide geral</h4>
              <p>Compartilhe o código em qualquer chat ou chamada de vídeo.</p>
            </div>
            <div className="timeline-item">
              <h4>3. Caos ativado</h4>
              <p>O host inicia e o jogo segue com narrador automático.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Mini-jogos"
            title="Modos que entregam diversão rápida"
            subtitle="Cada modo nasce para gerar histórias épicas e momentos caóticos. Tudo casual, social e com aquele ritmo de festa."
          />
          <div className="mode-grid">
            {modes.map((mode) => (
              <div key={mode.title} className="mode-card">
                <div className="mode-title">{mode.title}</div>
                <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>{mode.description}</p>
                <div className="mode-tags">
                  {mode.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <SectionHeader
              eyebrow="Multiplayer"
              title="Salas privadas com vibração social"
              subtitle="MiniMundo funciona localmente ou online, sempre com foco em interação humana e reações rápidas."
            />
            <div className="badge-row" style={{ marginTop: 18 }}>
              {rooms.map((room) => (
                <span className="badge" key={room.label}>
                  <strong>{room.label}</strong> — {room.detail}
                </span>
              ))}
            </div>
          </div>
          <div className="glass" style={{ padding: 24, borderRadius: 24 }}>
            <Card className="glass">
              <Card.Header>
                <div>
                  <p style={{ fontWeight: 700 }}>Lobby em tempo real</p>
                  <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                    Sincronização instantânea + chat de reações
                  </p>
                </div>
              </Card.Header>
              <Card.Content style={{ display: "grid", gap: 14 }}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <Chip color="accent" variant="soft">Emojis flutuantes</Chip>
                  <Chip color="default" variant="soft">Telas imersivas</Chip>
                  <Chip color="success" variant="soft">Modo local</Chip>
                  <Chip color="warning" variant="soft">Modo online</Chip>
                </div>
                <div style={{ display: "grid", gap: 8 }}>
                  <p style={{ fontWeight: 600 }}>Reações rápidas</p>
                  <div style={{ display: "flex", gap: 8, fontSize: "1.4rem" }}>
                    <span>😂</span>
                    <span>😱</span>
                    <span>🔥</span>
                    <span>😈</span>
                    <span>👏</span>
                  </div>
                </div>
              </Card.Content>
            </Card>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <SectionHeader
              eyebrow="Som e feedback"
              title="Cada rodada com impacto sensorial"
              subtitle="Sons curtinhos, vibrações e micro-animações aumentam a sensação de presença."
            />
            <div className="timeline" style={{ marginTop: 18 }}>
              {ambience.map((item) => (
                <div className="timeline-item" key={item.title}>
                  <h4>{item.title}</h4>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="glass" style={{ padding: 24, borderRadius: 24 }}>
            <Card className="glass">
              <Card.Header>
                <div>
                  <p style={{ fontWeight: 700 }}>Mix de festa</p>
                  <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                    Equilíbrio entre clima noturno e diversão leve
                  </p>
                </div>
              </Card.Header>
              <Card.Content style={{ display: "grid", gap: 16 }}>
                <div className="progress">
                  <span style={{ width: "78%" }} />
                </div>
                <div style={{ display: "grid", gap: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Ambiente neon</span>
                    <span style={{ color: "var(--muted)" }}>On</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Vibração</span>
                    <span style={{ color: "var(--muted)" }}>Moderada</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Música</span>
                    <span style={{ color: "var(--muted)" }}>Opcional</span>
                  </div>
                </div>
              </Card.Content>
            </Card>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Extras"
            title="Mais jogos para noites longas"
            subtitle="Combine modos ou peça um mix aleatório para manter o caos vivo até o último meme."
          />
          <div className="mode-grid">
            {extras.map((extra) => (
              <Card key={extra} className="glass">
                <Card.Content style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: "1.4rem" }}>🎲</span>
                  <div>
                    <p style={{ fontWeight: 700 }}>{extra}</p>
                    <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                      Rápido, social e perfeito para a galera.
                    </p>
                  </div>
                </Card.Content>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div>
              <span className="logo-pill">MiniMundo</span>
              <h2 className="hero-title" style={{ fontSize: "clamp(2rem, 3.2vw, 3rem)" }}>
                Um app. Vários jogos. Muitas histórias.
              </h2>
              <p className="hero-subtitle">
                Ideal para festas, encontros, chamadas de vídeo ou noites improvisadas.
              </p>
            </div>
            <div className="hero-cta">
              <Button className="primary-button glow" size="lg">
                Abrir MiniMundo
              </Button>
              <Button className="secondary-button" size="lg" variant="outline">
                Ver modos
              </Button>
            </div>
            <div className="badge-row">
              <span className="badge">Mobile-first</span>
              <span className="badge">Sem login obrigatório</span>
              <span className="badge">Caótico & social</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container" style={{ display: "grid", gap: 10 }}>
          <strong>MiniMundo</strong>
          <p>Um mundo de jogos, uma noite inteira de caos.</p>
          <p>Feito para grupos de amigos que querem rir rápido e jogar sem complicação.</p>
        </div>
      </footer>

      <div className="floating-actions">
        <Button className="primary-button glow" size="lg">
          Criar sala
        </Button>
        <Button className="secondary-button" size="lg" variant="outline">
          Entrar em sala
        </Button>
      </div>
    </main>
  );
}
