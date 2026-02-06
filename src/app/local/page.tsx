"use client";

import Link from "next/link";
import { Button, Card, Chip, Input } from "@heroui/react";
import { TopNav } from "@/components/TopNav";

export default function LocalPage() {
  return (
    <main className="screen">
      <div className="particles" />
      <div className="screen-content">
        <TopNav />

        <div className="screen-hero">
          <div>
            <p className="breadcrumb">MiniMundo • Jogar local</p>
            <h1 className="screen-title">Todo mundo no mesmo lugar</h1>
            <p className="screen-subtitle">
              Perfeito para festas presenciais. Um celular vira o placar e o resto joga junto.
            </p>
            <div className="chip-row">
              <Chip variant="soft" color="success">Sem internet</Chip>
              <Chip variant="soft" color="accent">Rápido de iniciar</Chip>
            </div>
          </div>
          <Card className="panel glass">
            <Card.Content className="panel-content">
              <p className="panel-title">Configuração local</p>
              <div className="form-grid">
                <div className="field">
                  <label>Nome da mesa</label>
                  <Input className="field-input" placeholder="Ex: Sala da piscina" />
                </div>
                <div className="field">
                  <label>Quantas pessoas?</label>
                  <Input className="field-input" placeholder="Ex: 8" />
                </div>
              </div>
              <Button className="primary-button glow">Iniciar no mesmo lugar</Button>
              <p className="field-note">
                Prefere online? <Link href="/criar">Crie uma sala privada</Link>.
              </p>
            </Card.Content>
          </Card>
        </div>

        <div className="screen-grid">
          <Card className="panel">
            <Card.Content className="panel-content">
              <p className="panel-title">Fluxo ideal</p>
              <ul className="bullet-list">
                <li>Escolha um modo rápido para aquecer a galera.</li>
                <li>Use o celular principal como narrador e cronômetro.</li>
                <li>Troque o celular de mão em mão entre rodadas.</li>
              </ul>
            </Card.Content>
          </Card>
          <Card className="panel">
            <Card.Content className="panel-content">
              <p className="panel-title">Extras que funcionam melhor</p>
              <div className="chip-row">
                <Chip variant="soft" color="warning">Mímica</Chip>
                <Chip variant="soft" color="accent">Quem Sou Eu</Chip>
                <Chip variant="soft" color="success">Desenho</Chip>
              </div>
              <p className="panel-note">
                No modo local, o caos é ainda mais rápido — perfeito para grupos grandes.
              </p>
            </Card.Content>
          </Card>
        </div>
      </div>
    </main>
  );
}
