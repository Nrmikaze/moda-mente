import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, Phone, Store } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { categorias, pecas, medidas, gruposAcessorios, type Categoria } from "@/lib/catalogo";
import { atendimento, horarioLegivel } from "@/lib/atendimento";

export const Route = createFileRoute("/produto/")({
  validateSearch: (search: Record<string, unknown>) => ({
    categoria: categorias.some((c) => c.id === search["categoria"]) ? search["categoria"] as Categoria : undefined,
  }),
  head: () => ({ meta: [
    { title: "Coleção Feminina, Infantil e Acessórios" },
    { name: "description", content: "Explore roupas femininas, infantis, bolsas, joias e sapatos. Escolha a sua peça favorita e consulte os tamanhos." },
    { property: "og:title", content: "Coleção Feminina, Infantil e Acessórios" },
    { property: "og:description", content: "Peças femininas, infantis e acessórios para todos os momentos." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Colecao,
});

function Colecao() {
  const { categoria: categoriaBusca } = Route.useSearch();
  const categoria = categoriaBusca;
  const secoes = [
    { titulo: "Feminino adulto", itens: pecas.filter((p) => p.categoria === "feminino") },
    { titulo: "Infantil", itens: pecas.filter((p) => p.categoria === "infantil") },
    ...gruposAcessorios.map((grupo) => ({ titulo: grupo, itens: pecas.filter((p) => p.grupo === grupo) })),
  ].filter((secao) => !categoria || (categoria === "acessorios" ? gruposAcessorios.some((grupo) => grupo === secao.titulo) : secao.titulo === (categoria === "feminino" ? "Feminino adulto" : "Infantil")));

  const produtoCard = (peca: (typeof pecas)[number]) => (
    <article key={peca.slug} className="min-w-0">
      <Link to="/produto/$slug" params={{ slug: peca.slug }} className="relative block overflow-hidden rounded-md bg-muted">
        <img src={peca.imagem} alt={peca.nome} loading="lazy" width={600} height={600} className={`aspect-square w-full ${peca.enquadramento === "inteiro" ? "object-contain" : "object-cover"} transition-transform duration-300 hover:scale-105`} style={peca.foco ? { objectPosition: peca.foco } : undefined} />
      </Link>
      <p className="mt-4 text-xs uppercase text-muted-foreground">{peca.grupo ?? categorias.find((c) => c.id === peca.categoria)?.nome}</p>
      <h2 className="mt-1 text-lg font-semibold leading-snug">{peca.nome}</h2>
      <Button asChild className="mt-4 w-full"><Link to="/produto/$slug" params={{ slug: peca.slug }}>Consultar</Link></Button>
    </article>
  );

  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-6 pb-8 pt-12 md:pt-16">
        <p className="text-xs uppercase tracking-[0.2em] text-primary">Peças para viver</p>
        <h1 className="mt-3 text-4xl font-semibold md:text-5xl">Nossa coleção</h1>
        <p className="mt-4 max-w-xl text-muted-foreground">Encontre o que combina com você e com os pequenos.</p>
        <div className="mt-8 flex flex-wrap gap-2" aria-label="Filtrar coleção">
          <Button asChild variant={!categoria ? "default" : "outline"}><Link to="/produto" search={{ categoria: undefined }}>Tudo</Link></Button>
          {categorias.map((c) => (
            <Button asChild key={c.id} variant={categoria === c.id ? "default" : "outline"}><Link to="/produto" search={{ categoria: c.id }}>{c.nome}</Link></Button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-14 px-6">
        {secoes.map((secao) => <div key={secao.titulo || "colecao"}>
           <h2 className="mb-6 border-b border-border pb-3 text-2xl font-semibold">{secao.titulo}</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 md:gap-x-6">
            {secao.itens.map(produtoCard)}
          </div>
        </div>)}
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        {categoria === "infantil" || categoria === "acessorios" ? (
          <div className="rounded-md ring-1 ring-border p-6 md:p-8">
            <h2 className="text-center text-3xl font-semibold">Central de atendimento</h2>
            <p className="mt-2 text-center text-muted-foreground">Qualquer dúvida, é só chamar a gente.</p>
            <div className="mt-8 grid gap-4">
              <div className="flex items-start gap-4 rounded-md bg-secondary p-4">
                <MessageCircle className="mt-0.5 shrink-0 text-primary" aria-hidden />
                <div>
                  <p className="font-medium">Atendimento online</p>
                  <p className="text-sm text-muted-foreground">Disponível 24h via WhatsApp.</p>
                  <a className="mt-1 inline-block text-sm text-primary hover:underline" href="https://wa.me/5521964656323" target="_blank" rel="noreferrer">Conversar no WhatsApp</a>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-md bg-secondary p-4">
                <Store className="mt-0.5 shrink-0 text-primary" aria-hidden />
                <div>
                  <p className="font-medium">Atendimento presencial</p>
                  <ul className="text-sm text-muted-foreground">
                    {atendimento.presencial.map((h) => (
                      <li key={h.dias}>{h.dias}, das {horarioLegivel(h.abertura)} às {horarioLegivel(h.fechamento)}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-md bg-secondary p-4">
                <Phone className="mt-0.5 shrink-0 text-primary" aria-hidden />
                <div>
                  <p className="font-medium">Telefone</p>
                  <a href="tel:+5521964656323" className="text-sm text-muted-foreground hover:text-foreground">(21) 96465-6323</a>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <h2 className="text-center text-3xl font-semibold">Tabela de medidas femininas</h2>
            <p className="mt-2 text-center text-muted-foreground">Medidas do corpo em centímetros. Para medidas infantis ou acessórios, fale com a gente.</p>
            <div className="mt-6 overflow-x-auto rounded-md ring-1 ring-border">
              <table className="w-full min-w-[520px] text-center text-sm">
                <thead className="bg-secondary"><tr>{["Tamanho", "Busto", "Cintura", "Quadril"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
                <tbody>{medidas.map((r) => <tr key={r[0]} className="border-t border-border">{r.map((c, i) => <td key={i} className="p-3">{c}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </>
        )}
        <div className="mt-12 space-y-4 border-t border-border pt-8 text-muted-foreground leading-relaxed">
          <h2 className="text-2xl font-semibold text-foreground">Temos muito mais para você!</h2>
          <p>As peças apresentadas em nosso site são apenas uma amostra de algumas das roupas disponíveis em nossa loja. Temos muito mais opções de modelos, tamanhos, cores e estilos esperando por você!</p>
          <p>Para conhecer todos os itens disponíveis, basta entrar em contato conosco pelo WhatsApp, entrar em nosso Instagram ou visitar nossa loja pessoalmente. Nossa equipe estará à disposição para informar sobre as peças, disponibilidade e demais detalhes.</p>
          <p>Entre em contato pelo WhatsApp ou venha nos visitar e confira tudo o que temos para oferecer!</p>
          <Button asChild><a href="https://wa.me/5521964656323" target="_blank" rel="noreferrer">Fale pelo WhatsApp</a></Button>
        </div>
      </section>
    </SiteLayout>
  );
}