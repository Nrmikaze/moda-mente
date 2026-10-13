import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { categorias, pecas, medidas } from "@/lib/catalogo";

export const Route = createFileRoute("/produto/$slug")({
  loader: ({ params }) => {
    const peca = pecas.find((item) => item.slug === params.slug);
    if (!peca) throw notFound();
    return { peca };
  },
  head: ({ loaderData }) => {
    const nome = loaderData?.peca.nome ?? "Peça não encontrada";
    const descricao = loaderData?.peca.descricao ?? "Explore a coleção de roupas e acessórios.";
    return { meta: [
      { title: `${nome} | Coleção` },
      { name: "description", content: descricao },
      { property: "og:title", content: `${nome} | Coleção` },
      { property: "og:description", content: descricao },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  component: Detalhe,
});

function ZoomImagem({ src, alt, foco, inteiro }: { src: string; alt: string; foco?: string | undefined; inteiro?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [origem, setOrigem] = useState("50% 50%");
  const [ativo, setAtivo] = useState(false);

  const mover = (clientX: number, clientY: number) => {
    const caixa = ref.current?.getBoundingClientRect();
    if (!caixa) return;
    const x = Math.min(Math.max((clientX - caixa.left) / caixa.width, 0), 1) * 100;
    const y = Math.min(Math.max((clientY - caixa.top) / caixa.height, 0), 1) * 100;
    setOrigem(`${x}% ${y}%`);
  };

  return (
    <div
      ref={ref}
      className="cursor-zoom-in touch-none overflow-hidden rounded-md bg-muted"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setAtivo(true); }}
      onPointerLeave={() => setAtivo(false)}
      onPointerDown={(e) => { setAtivo(true); mover(e.clientX, e.clientY); }}
      onPointerUp={() => { setAtivo(false); }}
      onPointerMove={(e) => { if (e.pointerType === "mouse" || ativo) mover(e.clientX, e.clientY); }}
    >
      <img
        src={src}
        alt={alt}
        width={600}
        height={600}
        draggable={false}
        className={`aspect-square w-full select-none ${inteiro ? "object-contain" : "object-cover"} transition-transform duration-200 ease-out`}
        style={{ transformOrigin: origem, transform: ativo ? "scale(1.8)" : "scale(1)", objectPosition: foco }}
      />
    </div>
  );
}

function Detalhe() {
  const { peca } = Route.useLoaderData();
  const [tamanho, setTamanho] = useState("");
  const categoria = categorias.find((c) => c.id === peca.categoria);
  const mensagem = `Olá! Quero comprar ${peca.nome}, tamanho ${tamanho}. Pode me confirmar a disponibilidade e os detalhes?`;

  return (
    <SiteLayout>
      <div className="mx-auto max-w-6xl px-6 pt-8">
        <Link to="/produto" search={{ categoria: peca.categoria }} className="text-sm text-muted-foreground hover:text-foreground">← Voltar para {categoria?.nome}</Link>
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-12 pt-8 md:grid-cols-2 md:gap-16">
        <ZoomImagem src={peca.imagem} alt={peca.nome} foco={peca.foco} inteiro={peca.enquadramento === "inteiro"} />
        <div className="md:py-4">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{categoria?.nome}</p>
          <h1 className="mt-3 text-4xl font-semibold">{peca.nome}</h1>
          <p className="mt-6 leading-relaxed text-muted-foreground">{peca.descricao}</p>
          <p className="mt-4 text-sm text-muted-foreground"><strong className="text-foreground">Como usar:</strong> {peca.dica}</p>
          <fieldset className="mt-10">
            <legend className="text-sm font-semibold">Escolha o tamanho</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {peca.tamanhos.map((opcao) => (
                <Button key={opcao} type="button" variant={tamanho === opcao ? "default" : "outline"} aria-pressed={tamanho === opcao} onClick={() => setTamanho(opcao)} className="min-w-12">{opcao}</Button>
              ))}
            </div>
          </fieldset>
          <Button asChild={Boolean(tamanho)} size="lg" className="mt-8 w-full md:max-w-sm" disabled={!tamanho}>
            {tamanho ? <a href={`https://wa.me/5521964656323?text=${encodeURIComponent(mensagem)}`} target="_blank" rel="noreferrer">Comprar pelo WhatsApp</a> : <span>Escolha um tamanho para comprar</span>}
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">Consulte cores e disponibilidade pelo WhatsApp.</p>
        </div>
      </div>
      {peca.categoria === "feminino" && <section className="mx-auto max-w-3xl px-6 py-12">
        <h2 className="text-2xl font-semibold">Tabela de medidas femininas</h2>
        <p className="mt-2 text-sm text-muted-foreground">Medidas do corpo em centímetros.</p>
        <div className="mt-5 overflow-x-auto rounded-md ring-1 ring-border"><table className="w-full min-w-[480px] text-center text-sm"><thead className="bg-secondary"><tr>{["Tamanho", "Busto", "Cintura", "Quadril"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead><tbody>{medidas.map((r) => <tr key={r[0]} className="border-t border-border">{r.map((v, i) => <td key={i} className="p-3">{v}</td>)}</tr>)}</tbody></table></div>
      </section>}
    </SiteLayout>
  );
}