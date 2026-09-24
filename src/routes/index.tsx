import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import hero from "@/assets/hero.jpg";
import fem from "@/assets/cat-feminino.jpg";
import inf from "@/assets/cat-infantil.jpg";
import bas from "@/assets/cat-basicos.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MV MODAS — Moda que atravessa gerações" },
      { name: "description", content: "Moda feminina e infantil com peças atemporais, leves e cheias de estilo. Para você e para os pequenos." },
      { property: "og:title", content: "MV MODAS — Moda que atravessa gerações" },
      { property: "og:description", content: "Peças atemporais para mulheres e crianças." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const cats = [
  { img: fem, title: "Feminino", text: "Vestidos, blusas e conjuntos que vão do café da manhã ao happy hour sem perder o charme." },
  { img: inf, title: "Infantil", text: "Conforto para brincar, estilo para arrasar. Roupinhas que acompanham cada aventura." },
  { img: bas, title: "Básicos Atemporais", text: "As peças-coringa que você vai usar hoje, amanhã e daqui a cinco anos. Sem prazo de validade." },
];

function Home() {
  return (
    <SiteLayout>
      <section className="relative">
        <img src={hero} alt="Mãe e filha com looks MV MODAS" width={1600} height={1008} className="h-[78vh] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/20 to-transparent" />
        <div className="absolute inset-0 mx-auto flex max-w-6xl items-center px-6">
          <div className="max-w-lg text-background">
            <p className="text-xs uppercase tracking-[0.25em]">Nova coleção</p>
            <h1 className="mt-4 text-5xl font-semibold leading-tight md:text-6xl">Tendência que passa. Estilo que fica.</h1>
            <p className="mt-4 text-lg opacity-90">Peças atemporais para você e para os pequenos — do jeitinho que a vida pede.</p>
            <Link to="/produto" className="mt-8 inline-block rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground transition hover:opacity-90">
              Quero ver a coleção
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-center text-4xl font-semibold">Escolha seu estilo</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {cats.map((c) => (
            <Link to="/produto" key={c.title} className="group">
              <div className="overflow-hidden rounded-2xl">
                <img src={c.img} alt={c.title} loading="lazy" width={800} height={1008} className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <h3 className="mt-4 text-2xl font-semibold">{c.title}</h3>
              <p className="mt-1 text-muted-foreground">{c.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 text-center md:grid-cols-3">
          {[["Frete grátis", "Em compras acima de R$ 299"], ["1ª troca grátis", "Até 30 dias, sem burocracia"], ["Até 6x sem juros", "No cartão, com pix com desconto"]].map(([t, d]) => (
            <div key={t}>
              <p className="font-display text-2xl font-semibold">{t}</p>
              <p className="mt-1 text-secondary-foreground/80">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
