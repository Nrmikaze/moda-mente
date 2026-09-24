import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import logo from "@/assets/mv-modas-logo.png.asset.json";

const nav = [
  { to: "/", label: "Início" },
  { to: "/produto", label: "Coleção" },
  { to: "/quem-somos", label: "Quem Somos" },
  { to: "/trocas", label: "Trocas" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-primary py-2 text-center text-xs text-primary-foreground">
        Moda feminina e infantil para todos os momentos
      </div>
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link to="/" className="flex items-center gap-3 font-display text-2xl font-semibold">
            <img src={logo.url} alt="Logo MV Modas Multimarcas" className="h-14 w-20 object-contain" />
            <span>MV <span className="text-primary">MODAS</span></span>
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
              <li><Link to="/quem-somos">Quem somos</Link></li>
            </ul>
          </div>
          <div className="text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Fale com a gente</p>
            <div className="mt-2 space-y-1">
              <p><a href="https://wa.me/5521964656323" target="_blank" rel="noreferrer" className="hover:text-foreground">WhatsApp: (21) 96465-6323</a></p>
              <p><a href="mailto:moniquecelestinoluiz@gmail.com" className="break-all hover:text-foreground">E-mail: moniquecelestinoluiz@gmail.com</a></p>
              <p><a href="https://www.instagram.com/mvmodass_/" target="_blank" rel="noreferrer" className="hover:text-foreground">Instagram: @Mvmodass_</a></p>
              <p>Rua Monte Agudo, 428, Comendador Soares — Nova Iguaçu</p>
            </div>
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
