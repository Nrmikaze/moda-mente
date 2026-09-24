import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";

export const Route = createFileRoute("/trocas")({
  head: () => ({
    meta: [
      { title: "Trocas e Devoluções — MV MODAS" },
      { name: "description", content: "Política de trocas e devoluções da MV MODAS: primeira troca grátis em até 30 dias." },
      { property: "og:title", content: "Trocas e Devoluções — MV MODAS" },
      { property: "og:description", content: "Troque sem complicação em até 30 dias." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Trocas,
});

const itens = [
  ["Prazo", "Você tem até 7 dias corridos após o recebimento para desistir da compra (direito de arrependimento) e até 30 dias para trocar por outro tamanho, cor ou modelo."],
  ["Condições", "A peça deve estar sem sinais de uso, sem lavagem, com etiqueta presa e na embalagem original. Peças íntimas e de moda praia só são trocadas por defeito, por higiene."],
  ["Primeira troca grátis", "A primeira troca de cada pedido é por nossa conta. A partir da segunda, o frete de envio fica com você."],
  ["Como solicitar", "Chame a gente no WhatsApp ou e-mail com o número do pedido. Enviamos o código de postagem e as instruções em até 1 dia útil."],
  ["Reembolso", "Em caso de devolução, o valor é estornado na mesma forma de pagamento em até 10 dias úteis após recebermos a peça. Se preferir, você recebe um vale-compras na hora."],
  ["Produto com defeito", "Recebeu algo com defeito? Pedimos desculpas! Troca ou reembolso integral em até 90 dias, com frete totalmente por nossa conta."],
];

function Trocas() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Políticas" title="Trocas e Devoluções" intro="Não serviu? Não amou? Tudo bem — trocar aqui é simples." />
      <div className="mx-auto max-w-3xl space-y-4 px-6">
        {itens.map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-card p-6 ring-1 ring-border">
            <h2 className="text-xl font-semibold">{t}</h2>
            <p className="mt-2 text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </SiteLayout>
  );
}
