import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";

export const Route = createFileRoute("/entrega")({
  head: () => ({
    meta: [
      { title: "Prazo de Entrega — MV MODAS" },
      { name: "description", content: "Prazos de envio e entrega da MV MODAS para todo o Brasil, com frete grátis acima de R$ 299." },
      { property: "og:title", content: "Prazo de Entrega — MV MODAS" },
      { property: "og:description", content: "Entregamos para todo o Brasil." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Entrega,
});

const regioes = [
  ["Sudeste", "3 a 6 dias úteis"],
  ["Sul", "4 a 7 dias úteis"],
  ["Centro-Oeste", "5 a 8 dias úteis"],
  ["Nordeste", "6 a 10 dias úteis"],
  ["Norte", "8 a 12 dias úteis"],
];

function Entrega() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Políticas" title="Prazo de Entrega" intro="Seu look novo a caminho, do nosso cantinho até a sua porta." />
      <div className="mx-auto max-w-3xl space-y-8 px-6 text-muted-foreground">
        <p><strong className="text-foreground">Preparação:</strong> pedidos aprovados até as 14h são separados e enviados em até 2 dias úteis. Pagamentos por boleto são confirmados em até 3 dias úteis.</p>
        <div className="overflow-hidden rounded-2xl ring-1 ring-border">
          <table className="w-full text-left">
            <thead className="bg-secondary text-secondary-foreground">
              <tr><th className="p-4">Região</th><th className="p-4">Prazo estimado (após envio)</th></tr>
            </thead>
            <tbody>
              {regioes.map(([r, p]) => (
                <tr key={r} className="border-t border-border bg-card"><td className="p-4 text-foreground">{r}</td><td className="p-4">{p}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p><strong className="text-foreground">Frete grátis</strong> em compras acima de R$ 299 para todo o Brasil.</p>
        <p><strong className="text-foreground">Rastreio:</strong> assim que o pedido sair, você recebe o código por e-mail e WhatsApp.</p>
        <p><strong className="text-foreground">Atrasos:</strong> em datas especiais (Black Friday, Natal, Dia das Mães) os prazos podem aumentar um pouquinho. Se algo sair do previsto, avisamos você antes.</p>
      </div>
    </SiteLayout>
  );
}
