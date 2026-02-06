"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Card, Chip, Input } from "@heroui/react";
import { TopNav } from "@/components/TopNav";

export default function EntrarPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    const trimmed = name.trim();
    const normalizedCode = code.replace(/[^A-Z0-9]/g, "").toUpperCase();
    if (trimmed.length < 2) {
      setError("Digite um nome válido.");
      return;
    }
    if (normalizedCode.length < 3) {
      setError("Informe o código da sala.");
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
      const joinRes = await fetch("/api/rooms/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: normalizedCode, name: trimmed }),
        credentials: "include"
      });
      const joinData = await joinRes.json();
      if (!joinRes.ok) {
        throw new Error(joinData?.error ?? "Não foi possível entrar na sala");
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
        <TopNav highlight="entrar" />

        <div className="screen-hero">
          <div>
            <p className="breadcrumb">MiniMundo • Entrar em sala</p>
            <h1 className="screen-title">Entra rápido e sem login</h1>
            <p className="screen-subtitle">
              Só precisa do seu nome e do código da sala. Em segundos você já está na rodada.
            </p>
            <div className="chip-row">
              <Chip variant="soft" color="success">Convite privado</Chip>
              <Chip variant="soft" color="accent">Zero burocracia</Chip>
            </div>
          </div>

          <Card className="panel glass">
            <Card.Content className="panel-content">
              <p className="panel-title">Dados da sua entrada</p>
              <div className="form-grid">
                <div className="field">
                  <label>Seu nome</label>
                  <Input
                    className="field-input"
                    placeholder="Como a galera te chama?"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Código da sala</label>
                  <Input
                    className="field-input"
                    placeholder="Ex: 9X2Y"
                    value={code}
                    onChange={(event) =>
                      setCode(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))
                    }
                  />
                </div>
              </div>
              {error && <p className="intro-error">{error}</p>}
              <Button
                className="enter-button"
                onClick={handleLogin}
                isDisabled={loading || name.trim().length < 2 || code.trim().length < 3}
              >
                {loading ? "Entrando..." : "Entrar na festa"}
              </Button>
              <p className="field-note">
                Ainda não tem sala? <Link href="/criar">Crie uma agora</Link>.
              </p>
            </Card.Content>
          </Card>
        </div>

        <div className="screen-grid">
          <Card className="panel">
            <Card.Content className="panel-content">
              <p className="panel-title">O que acontece quando você entra</p>
              <ul className="bullet-list">
                <li>Escolhe um avatar simples e mostra suas reações.</li>
                <li>Entra no lobby em tempo real com a galera.</li>
                <li>O host inicia quando todos estiverem prontos.</li>
              </ul>
            </Card.Content>
          </Card>
          <Card className="panel">
            <Card.Content className="panel-content">
              <p className="panel-title">Dicas rápidas</p>
              <ul className="bullet-list">
                <li>Use fones para o som imersivo dos mini-jogos.</li>
                <li>Ative vibração para a roleta ficar melhor.</li>
                <li>Se cair, reentre com o mesmo código.</li>
              </ul>
            </Card.Content>
          </Card>
        </div>
      </div>
    </main>
  );
}
