type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
};

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <span className="logo-pill" style={{ width: "fit-content" }}>{eyebrow}</span>
      <h2 className="hero-title" style={{ fontSize: "clamp(2rem, 3.2vw, 3rem)" }}>{title}</h2>
      <p className="hero-subtitle">{subtitle}</p>
    </div>
  );
}
