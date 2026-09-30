import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import { siInstagram, siGmail } from "simple-icons";

export const Route = createFileRoute("/quem-somos")({
  head: () => ({
    meta: [
      { title: "Quem Somos | Nossa História" },
      { name: "description", content: "Conheça nossa história e encontre nosso Instagram, e-mail e endereço em Nova Iguaçu." },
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
      <section className="mx-auto mt-16 max-w-5xl px-6">
        <h2 className="text-2xl font-semibold">Onde nos encontrar</h2>
        <div className="mt-5 grid gap-6 border-t border-border pt-6 text-sm sm:grid-cols-3">
          <div><h3 className="font-semibold">Instagram</h3><a className="mt-3 flex items-center gap-3 text-muted-foreground underline underline-offset-4 hover:text-foreground" href="https://www.instagram.com/mvmodass_/" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0 fill-current text-primary" role="img" aria-label="Instagram"><path d={siInstagram.path} /></svg><span>@Mvmodass_</span></a></div>
          <div><h3 className="font-semibold">E-mail</h3><a className="mt-3 flex items-center gap-3 text-muted-foreground underline underline-offset-4 hover:text-foreground" href="mailto:moniquecelestinoluiz@gmail.com"><svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0 fill-current text-primary" role="img" aria-label="Gmail"><path d={siGmail.path} /></svg><span className="break-all">moniquecelestinoluiz@gmail.com</span></a></div>
          <div><h3 className="font-semibold">Endereço</h3><p className="mt-2 text-muted-foreground">Rua Monte Agudo, 428, Comendador Soares — Nova Iguaçu</p></div>
        </div>
      </section>
    </SiteLayout>
  );
}
