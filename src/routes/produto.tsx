import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import feminino from "@/assets/cat-feminino.jpg";
import infantil from "@/assets/cat-infantil.jpg";

export const Route = createFileRoute("/produto")({
  head: () => ({
    meta: [
      { title: "Coleção Feminina e Infantil — MV MODAS" },
      { name: "description", content: "Conheça a coleção de roupas femininas e infantis da MV MODAS e compre pelo WhatsApp." },
      { property: "og:title", content: "Coleção Feminina e Infantil — MV MODAS" },
      { property: "og:description", content: "Looks femininos e infantis para todos os momentos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Produto,
});

const medidas = [
  ["P", "84–88", "68–72", "92–96"],
  ["M", "89–93", "73–77", "97–101"],
  ["G", "94–99", "78–83", "102–107"],
  ["GG", "100–105", "84–89", "108–113"],
];

const pecas = [
  { nome: "Vestido Midi", categoria: "Feminino", imagem: feminino, tamanhos: "P · M · G · GG" },
  { nome: "Conjunto Feminino", categoria: "Feminino", imagem: feminino, tamanhos: "P · M · G" },
  { nome: "Vestido Infantil", categoria: "Infantil", imagem: infantil, tamanhos: "2 · 4 · 6 · 8 · 10" },
  { nome: "Conjunto Infantil", categoria: "Infantil", imagem: infantil, tamanhos: "2 · 4 · 6 · 8 · 10 · 12" },
];

function whatsappLink(nome: string) {
  return `https://wa.me/5521964656323?text=${encodeURIComponent(`Olá! Gostaria de comprar: ${nome}. Pode me ajudar?`)}`;
}

function Produto() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-16 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-primary">Feminino e infantil</p>
        <h1 className="mt-3 text-4xl font-semibold md:text-5xl">Nossa coleção</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">Escolha sua peça favorita e fale com a gente pelo WhatsApp para conferir cores, detalhes e disponibilidade.</p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-2 lg:grid-cols-4">
        {pecas.map((peca) => (
          <article key={peca.nome} className="overflow-hidden rounded-lg bg-card ring-1 ring-border">
            <img src={peca.imagem} alt={peca.nome} width={800} height={1008} className="aspect-[4/5] w-full object-cover" />
            <div className="p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-primary">{peca.categoria}</p>
              <h2 className="mt-2 text-xl font-semibold">{peca.nome}</h2>
              <p className="mt-2 text-sm text-muted-foreground">Tamanhos: {peca.tamanhos}</p>
              <Button asChild className="mt-5 w-full">
                <a href={whatsappLink(peca.nome)} target="_blank" rel="noreferrer">Comprar pelo WhatsApp</a>
              </Button>
            </div>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="text-center text-3xl font-semibold">Tabela de medidas femininas</h2>
        <p className="mt-2 text-center text-muted-foreground">Medidas do corpo em centímetros.</p>
        <div className="mt-6 overflow-x-auto rounded-lg ring-1 ring-border">
          <table className="w-full min-w-[520px] text-center text-sm">
            <thead className="bg-secondary"><tr>{["Tamanho", "Busto", "Cintura", "Quadril"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
            <tbody>{medidas.map((r) => <tr key={r[0]} className="border-t border-border">{r.map((c, i) => <td key={i} className="p-3">{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground">Para medidas infantis ou ajuda com o tamanho, fale com a gente pelo WhatsApp.</p>
        <div className="mt-6 flex justify-center">
          <Button asChild size="lg">
            <a href="https://wa.me/5521964656323?text=Ol%C3%A1%21%20Preciso%20de%20ajuda%20para%20escolher%20o%20tamanho." target="_blank" rel="noreferrer">Tirar dúvida pelo WhatsApp</a>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
