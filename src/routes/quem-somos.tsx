import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";

export const Route = createFileRoute("/quem-somos")({
  head: () => ({
    meta: [
      { title: "Quem Somos | Nossa História" },
      { name: "description", content: "Conheça nossa história: moda leve e atemporal para mulheres e crianças." },
      { property: "og:title", content: "Quem Somos | Nossa História" },
      { property: "og:description", content: "Nossa história, missão e valores." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Nossa história" title="Moda que atravessa gerações" />
      <div className="mx-auto max-w-2xl space-y-5 px-6 text-lg leading-relaxed text-muted-foreground">
        <p>Nossa loja nasceu de uma ideia simples: e se as roupas que a gente ama durassem mais que uma estação? Cansadas de tendências que somem em semanas, decidimos criar um lugar onde estilo e atemporalidade andam de mãos dadas.</p>
        <p>Aqui, mãe, filha, tia e sobrinha encontram peças que conversam entre si — leves, confortáveis e cheias de personalidade. Roupas para viver a vida real: o trabalho, a escola, o passeio de domingo e aquela festa que ninguém quer perder.</p>
        <p>Cada peça é escolhida a dedo, pensando em tecido, caimento e em quanto tempo ela vai continuar linda no seu armário.</p>
      </div>
      <div className="mx-auto mt-16 grid max-w-5xl gap-6 px-6 md:grid-cols-3">
        {[
          ["Missão", "Vestir mulheres e crianças com peças atemporais, que unem conforto, estilo e durabilidade."],
          ["Visão", "Ser a loja favorita das famílias que querem se vestir bem sem seguir modinhas passageiras."],
          ["Valores", "Qualidade acima de quantidade, atendimento próximo e respeito ao seu estilo — e ao seu bolso."],
        ].map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-card p-8 shadow-sm ring-1 ring-border">
            <h2 className="text-2xl font-semibold text-primary">{t}</h2>
            <p className="mt-3 text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </SiteLayout>
  );
}
