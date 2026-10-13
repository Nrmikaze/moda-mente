import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { medidas } from "@/lib/catalogo";
import { atendimento, horarioLegivel } from "@/lib/atendimento";

export const Route = createFileRoute("/ajuda")({
  head: () => ({ meta: [
    { title: "Central de Atendimento | Dúvidas sobre sua compra" },
    { name: "description", content: "Atendimento online pelo WhatsApp e atendimento presencial na loja. Tire dúvidas sobre compras, tamanhos e políticas." },
    { property: "og:title", content: "Central de Atendimento | Dúvidas sobre sua compra" },
    { property: "og:description", content: "Encontre respostas sobre compras, tamanhos, pagamentos e atendimento." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Help,
});

const whatsapp = "https://wa.me/5521964656323";
const assuntos = [
  ["como-comprar", "Como comprar?"],
  ["tamanho", "Como escolher o tamanho certo?"],
  ["pagamento", "Formas de Pagamento"],
  ["trocas", "Política de Trocas e Devoluções"],
  ["privacidade", "Política de Privacidade"],
  ["nota-fiscal", "Nota Fiscal"],
] as const;

function Help() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Estamos por aqui" title="Central de Atendimento" intro="Encontre o que precisa para escolher sua próxima peça." />
      <div className="mx-auto max-w-4xl px-6">
        <section className="mb-8 grid gap-5 border-y border-border py-7 sm:grid-cols-3" aria-label="Horário e telefone do atendimento">
          <div><h2 className="font-semibold">Atendimento online</h2><p className="mt-2 text-muted-foreground">Disponível {atendimento.online.horasDisponiveis}h via {atendimento.online.canal}</p></div>
          <div><h2 className="font-semibold">Atendimento presencial</h2>{atendimento.presencial.map((periodo) => <p key={periodo.dias} className="mt-2 text-muted-foreground">{periodo.dias}, das {horarioLegivel(periodo.abertura)} às {horarioLegivel(periodo.fechamento)}</p>)}</div>
          <div><h2 className="font-semibold">Telefone</h2><a className="mt-2 inline-block text-muted-foreground underline underline-offset-4 hover:text-foreground" href="tel:+5521964656323">21-964656323</a></div>
        </section>
        <nav aria-label="Assuntos da central de atendimento" className="grid gap-x-6 gap-y-3 border-y border-border py-6 sm:grid-cols-2">
          {assuntos.map(([id, nome]) => <a key={id} href={`#${id}`} className="text-sm underline underline-offset-4 hover:text-muted-foreground">{nome}</a>)}
        </nav>
        <div className="divide-y divide-border">
          <section id="como-comprar" className="scroll-mt-32 py-9">
            <h2 className="text-2xl font-semibold">Como comprar?</h2>
            <p className="mt-3 text-muted-foreground">Explore a coleção, escolha sua peça e toque em “Consultar”. Na página do produto, selecione o tamanho e toque em “Comprar pelo WhatsApp”. A conversa com a loja já vai com a peça e o tamanho escolhidos; por lá, confirmamos disponibilidade e combinamos o pagamento.</p>
            <Button asChild variant="outline" className="mt-5"><Link to="/produto" search={{ categoria: undefined }}>Ver coleção</Link></Button>
          </section>
          <section id="tamanho" className="scroll-mt-32 py-9">
            <h2 className="text-2xl font-semibold">Como escolher o tamanho certo?</h2>
            <p className="mt-3 text-muted-foreground">Compare suas medidas de busto, cintura e quadril com a tabela feminina abaixo. São medidas do corpo, em centímetros. Para peças infantis ou acessórios, confirme as medidas da peça com a gente pelo WhatsApp antes de comprar.</p>
            <div className="mt-5 overflow-x-auto rounded-md ring-1 ring-border"><table className="w-full min-w-[480px] text-center text-sm"><thead className="bg-secondary"><tr>{["Tamanho", "Busto", "Cintura", "Quadril"].map((nome) => <th key={nome} className="p-3">{nome}</th>)}</tr></thead><tbody>{medidas.map((linha) => <tr key={linha[0]} className="border-t border-border">{linha.map((valor, i) => <td key={i} className="p-3">{valor}</td>)}</tr>)}</tbody></table></div>
          </section>
          <section id="pagamento" className="scroll-mt-32 py-9">
            <h2 className="text-2xl font-semibold">Formas de Pagamento</h2>
            <p className="mt-3 text-muted-foreground">Aceitamos Pix e cartões de crédito e débito. A compra é combinada diretamente pelo WhatsApp; confirme as bandeiras aceitas e as condições de parcelamento com a loja antes de finalizar.</p>
          </section>
          <section id="trocas" className="scroll-mt-32 py-9">
            <h2 className="text-2xl font-semibold">Política de Trocas e Devoluções</h2>
            <p className="mt-3 text-muted-foreground">Consulte os prazos, condições e orientações para solicitar uma troca ou devolução.</p>
            <Button asChild variant="outline" className="mt-5"><Link to="/trocas">Ver política de trocas</Link></Button>
          </section>
          <section id="privacidade" className="scroll-mt-32 py-9">
            <h2 className="text-2xl font-semibold">Política de Privacidade</h2>
            <p className="mt-3 text-muted-foreground">Saiba como seus dados são usados no atendimento e como falar com a loja sobre privacidade.</p>
            <Button asChild variant="outline" className="mt-5"><Link to="/privacidade">Ver política de privacidade</Link></Button>
          </section>
          <section id="nota-fiscal" className="scroll-mt-32 py-9">
            <h2 className="text-2xl font-semibold">Nota Fiscal</h2>
            <p className="mt-3 text-muted-foreground">Precisa de nota fiscal ou comprovante da sua compra? Fale com a gente pelo WhatsApp antes de finalizar o pedido para confirmar os dados e a documentação disponível.</p>
          </section>
        </div>
        <div className="border-t border-border py-10"><h2 className="text-2xl font-semibold">Ainda tem dúvidas?</h2><p className="mt-2 text-muted-foreground">A gente conversa com você pelo WhatsApp.</p><Button asChild className="mt-5"><a href={whatsapp} target="_blank" rel="noreferrer">Falar com a loja</a></Button></div>
      </div>
    </SiteLayout>
  );
}