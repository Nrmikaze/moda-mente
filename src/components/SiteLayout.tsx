import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const nav = [
  { to: "/", label: "Início" },
  { to: "/produto", label: "Produto" },
  { to: "/quem-somos", label: "Quem Somos" },
  { to: "/trocas", label: "Trocas" },
  { to: "/entrega", label: "Entrega" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-primary py-2 text-center text-xs text-primary-foreground">
        Frete grátis acima de R$ 299 · 1ª troca por nossa conta 💛
      </div>
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link to="/" className="font-display text-2xl font-semibold tracking-tight">
            MV <span className="text-primary">MODAS</span>
          </Link>
          <nav className="flex flex-wrap gap-5 text-sm">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="text-muted-foreground hover:text-foreground"
                activeProps={{ className: "text-primary font-medium" }} activeOptions={{ exact: true }}>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="mt-24 border-t border-border bg-muted">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-3">
          <div>
            <p className="font-display text-xl font-semibold">MV MODAS</p>
            <p className="mt-2 text-sm text-muted-foreground">Estilo que atravessa gerações. Para você e para os pequenos.</p>
          </div>
          <div className="text-sm">
            <p className="font-medium">Ajuda</p>
            <ul className="mt-2 space-y-1 text-muted-foreground">
              <li><Link to="/trocas">Trocas e devoluções</Link></li>
              <li><Link to="/entrega">Prazo de entrega</Link></li>
              <li><Link to="/quem-somos">Quem somos</Link></li>
            </ul>
          </div>
          <div className="text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Fale com a gente</p>
            <p className="mt-2">WhatsApp: (00) 00000-0000</p>
            <p>contato@mvmodas.com.br</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="mx-auto max-w-3xl px-6 pb-8 pt-16 text-center">
      <p className="text-xs uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h1 className="mt-3 text-4xl font-semibold md:text-5xl">{title}</h1>
      {intro && <p className="mt-4 text-lg text-muted-foreground">{intro}</p>}
    </section>
  );
}
