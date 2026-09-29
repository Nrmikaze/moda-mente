import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { categorias, pecas, medidas, gruposAcessorios, type Categoria } from "@/lib/catalogo";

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
  const lista = categoria ? pecas.filter((p) => p.categoria === categoria) : pecas;
  const secoes = categoria === "acessorios"
    ? gruposAcessorios.map((grupo) => ({ titulo: grupo, itens: lista.filter((p) => (p.grupo ?? "Outros acessórios") === grupo) }))
    : [{ titulo: "", itens: lista }];

  const produtoCard = (peca: (typeof pecas)[number]) => (
    <article key={peca.slug} className="min-w-0">
      <Link to="/produto/$slug" params={{ slug: peca.slug }} className="block overflow-hidden rounded-md bg-muted">
        <img src={peca.imagem} alt={peca.nome} loading="lazy" width={600} height={600} className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-105" />
      </Link>
      <p className="mt-4 text-xs uppercase text-muted-foreground">{peca.grupo ?? categorias.find((c) => c.id === peca.categoria)?.nome}</p>
      <h2 className="mt-1 text-lg font-semibold leading-snug">{peca.nome}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{peca.tamanhos.length === 1 ? "Tamanho único" : `Tamanhos ${peca.tamanhos.join(" · ")}`}</p>
      <Button asChild className="mt-4 w-full"><Link to="/produto/$slug" params={{ slug: peca.slug }}>QUERO ESSE</Link></Button>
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
          {secao.titulo && <h2 className="mb-6 border-b border-border pb-3 text-2xl font-semibold">{secao.titulo}</h2>}
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 md:gap-x-6">
            {secao.itens.map(produtoCard)}
          </div>
        </div>)}
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="text-center text-3xl font-semibold">Tabela de medidas femininas</h2>
        <p className="mt-2 text-center text-muted-foreground">Medidas do corpo em centímetros. Para medidas infantis ou acessórios, fale com a gente.</p>
        <div className="mt-6 overflow-x-auto rounded-md ring-1 ring-border">
          <table className="w-full min-w-[520px] text-center text-sm">
            <thead className="bg-secondary"><tr>{["Tamanho", "Busto", "Cintura", "Quadril"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
            <tbody>{medidas.map((r) => <tr key={r[0]} className="border-t border-border">{r.map((c, i) => <td key={i} className="p-3">{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>
    </SiteLayout>
  );
}