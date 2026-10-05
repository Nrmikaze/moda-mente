import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import hero from "@/assets/hero.jpg";
import fem from "@/assets/products/conjunto-dia-de-sol.jpg.asset.json";
import inf from "@/assets/products/roupa-infantil-2.png.asset.json";
import bas from "@/assets/products/bolsa-anandra-1.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Moda que atravessa gerações | Feminino e Infantil" },
      { name: "description", content: "Moda feminina e infantil com peças atemporais, leves e cheias de estilo. Para você e para os pequenos." },
      { property: "og:title", content: "Moda que atravessa gerações | Feminino e Infantil" },
      { property: "og:description", content: "Peças atemporais para mulheres e crianças." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const cats = [
  { img: fem.url, title: "Feminino", text: "Vestidos, blusas e conjuntos que vão do café da manhã ao happy hour sem perder o charme." },
  { img: inf.url, title: "Infantil", text: "Conforto para brincar, estilo para arrasar. Roupinhas que acompanham cada aventura." },
  { img: bas.url, title: "Acessórios", text: "Detalhes que transformam o look e deixam cada produção ainda mais especial." },
];

function Home() {
  return (
    <SiteLayout>
      <section className="relative">
        <img src={hero} alt="Mãe e filha com looks coordenados" width={1600} height={1008} className="h-[78vh] w-full object-cover saturate-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/20 to-transparent" />
        <div className="absolute inset-0 mx-auto flex max-w-6xl items-center px-6">
          <div className="max-w-lg text-background">
            <p className="text-xs uppercase tracking-[0.25em]">MV Modas</p>
            <h1 className="mt-4 text-5xl font-semibold leading-tight md:text-6xl">Tendência que passa. Estilo que fica.</h1>
            <p className="mt-4 text-lg opacity-90">Peças atemporais para você e para os pequenos — do jeitinho que a vida pede.</p>
            <Button asChild size="lg" className="mt-8"><Link to="/produto" search={{ categoria: undefined }}>Ver coleção</Link></Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-center text-4xl font-semibold">Escolha seu estilo</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {cats.map((c) => (
            <Link to="/produto" search={{ categoria: c.title === "Feminino" ? "feminino" : c.title === "Infantil" ? "infantil" : "acessorios" }} key={c.title} className="group">
              <div className="overflow-hidden rounded-2xl">
                 <img src={c.img} alt={c.title} loading="lazy" width={600} height={600} className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <h3 className="mt-4 text-2xl font-semibold">{c.title}</h3>
              <p className="mt-1 text-muted-foreground">{c.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-muted">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <p className="font-display text-2xl font-semibold">Até 6x sem juros</p>
          <p className="mt-1 text-muted-foreground">Mais facilidade para renovar seus looks</p>
        </div>
      </section>
    </SiteLayout>
  );
}
