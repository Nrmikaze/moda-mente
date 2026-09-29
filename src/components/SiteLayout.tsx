import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Star } from "lucide-react";
import logo from "@/assets/mv-logo-preta.png.asset.json";
import { PaymentMarks, SecureMark } from "@/components/PaymentMarks";

const nav = [
  { to: "/", label: "Início" },
  { to: "/produto", label: "Coleção" },
  { to: "/quem-somos", label: "Quem Somos" },
  { to: "/trocas", label: "Trocas" },
  { to: "/ajuda", label: "Atendimento" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link to="/" aria-label="Página inicial" className="flex items-center">
            <img src={logo.url} alt="Logo da loja" className="h-16 w-24 object-contain" />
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
            <img src={logo.url} alt="Logo da loja" loading="lazy" className="h-20 w-28 object-contain" />
            <p className="mt-2 text-sm text-muted-foreground">Estilo que atravessa gerações. Para você e para os pequenos.</p>
          </div>
          <div className="text-sm">
            <p className="font-medium">Ajuda</p>
            <ul className="mt-2 space-y-1 text-muted-foreground">
              <li><Link to="/trocas">Trocas e devoluções</Link></li>
              <li><Link to="/quem-somos">Quem somos</Link></li>
              <li><Link to="/ajuda">Atendimento</Link></li>
              <li><Link to="/privacidade">Privacidade</Link></li>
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
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 border-t border-border px-6 py-6 text-sm">
          <div>
            <div className="flex items-center gap-2" aria-label="5 estrelas, 139 avaliações informadas pela loja">
              <span className="flex gap-0.5 text-primary" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={17} fill="currentColor" />)}</span>
              <span className="font-medium">5 estrelas · 139 avaliações</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Avaliações informadas pela loja</p>
          </div>
          <PaymentMarks />
          <SecureMark />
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
