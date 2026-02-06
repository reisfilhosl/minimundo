import Link from "next/link";

type TopNavProps = {
  highlight?: string;
};

export function TopNav({ highlight }: TopNavProps) {
  return (
    <div className="top-nav">
      <Link className="nav-logo" href="/">MiniMundo</Link>
      <div className="nav-links">
        <Link href="/jogos" className={highlight === "jogos" ? "active" : ""}>
          Mini-jogos
        </Link>
        <Link href="/criar" className={highlight === "criar" ? "active" : ""}>
          Criar sala
        </Link>
        <Link href="/entrar" className={highlight === "entrar" ? "active" : ""}>
          Entrar
        </Link>
      </div>
    </div>
  );
}
