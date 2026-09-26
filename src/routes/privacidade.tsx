import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";

export const Route = createFileRoute("/privacidade")({
  head: () => ({ meta: [
    { title: "Política de Privacidade | Atendimento e dados" },
    { name: "description", content: "Entenda como as informações enviadas à loja são usadas para atender pedidos e dúvidas." },
    { property: "og:title", content: "Política de Privacidade | Atendimento e dados" },
    { property: "og:description", content: "Informações sobre dados compartilhados no atendimento da loja." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Privacy,
});

function Privacy() {
  return <SiteLayout>
    <PageHeader eyebrow="Seus dados" title="Política de Privacidade" intro="Cuidar das suas informações também faz parte do atendimento." />
    <div className="mx-auto max-w-3xl space-y-8 px-6 leading-relaxed text-muted-foreground">
      <section><h2 className="text-xl font-semibold text-foreground">Dados que você compartilha</h2><p className="mt-2">Ao falar conosco pelo WhatsApp ou e-mail, você pode informar nome, contato, endereço para entrega e detalhes do pedido. O site não finaliza pagamentos: os detalhes da compra são combinados diretamente com a loja.</p></section>
      <section><h2 className="text-xl font-semibold text-foreground">Para que usamos esses dados</h2><p className="mt-2">Usamos as informações fornecidas para responder suas dúvidas, confirmar disponibilidade, atender pedidos, organizar entrega, trocas e eventuais comprovantes. Compartilhamos o necessário com serviços envolvidos no atendimento e na entrega, conforme a compra.</p></section>
      <section><h2 className="text-xl font-semibold text-foreground">Seus direitos</h2><p className="mt-2">Você pode pedir informações, correção ou exclusão dos dados que forneceu à loja, observadas as obrigações legais de conservação. Para fazer uma solicitação, escreva para <a className="text-foreground underline underline-offset-4" href="mailto:moniquecelestinoluiz@gmail.com">moniquecelestinoluiz@gmail.com</a> ou fale pelo <a className="text-foreground underline underline-offset-4" href="https://wa.me/5521964656323" target="_blank" rel="noreferrer">WhatsApp</a>.</p></section>
      <p className="border-t border-border pt-6 text-sm">Para saber como WhatsApp e outros serviços tratam dados em suas próprias plataformas, consulte também as políticas desses serviços.</p>
    </div>
  </SiteLayout>;
}