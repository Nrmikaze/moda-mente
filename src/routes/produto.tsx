import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import img from "@/assets/cat-feminino.jpg";

export const Route = createFileRoute("/produto")({
  head: () => ({
    meta: [
      { title: "Vestido Midi Aurora — MV MODAS" },
      { name: "description", content: "Vestido midi em viscose com caimento fluido. Leve, fresquinho e atemporal." },
      { property: "og:title", content: "Vestido Midi Aurora — MV MODAS" },
      { property: "og:description", content: "O vestido que combina com tudo, em qualquer estação." },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Produto,
});

const medidas = [
  ["P", "84–88", "68–72", "92–96", "120"],
  ["M", "89–93", "73–77", "97–101", "122"],
  ["G", "94–99", "78–83", "102–107", "124"],
  ["GG", "100–105", "84–89", "108–113", "126"],
];

function Produto() {
  return (
    <SiteLayout>
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-12 md:grid-cols-2">
        <img src={img} alt="Vestido Midi Aurora" width={800} height={1008} className="w-full rounded-2xl object-cover" />
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-primary">Feminino · Vestidos</p>
          <h1 className="mt-2 text-4xl font-semibold">Vestido Midi Aurora</h1>
          <p className="mt-3 text-2xl">R$ 189,90 <span className="text-base text-muted-foreground">ou 6x de R$ 31,65</span></p>
          <p className="mt-6 text-lg text-muted-foreground">Sabe aquele vestido que você coloca e já se sente pronta? É ele. Leve, fresquinho e com um caimento que abraça sem apertar — daqueles que ficam lindos hoje e daqui a muitos verões.</p>
          <div className="mt-6 flex gap-2">
            {["P", "M", "G", "GG"].map((t) => (
              <button key={t} className="h-12 w-12 rounded-full ring-1 ring-border hover:bg-secondary">{t}</button>
            ))}
          </div>
          <button className="mt-6 w-full rounded-full bg-primary py-4 font-medium text-primary-foreground hover:opacity-90">Quero o meu</button>

          <div className="mt-10 space-y-5">
            <div><h2 className="text-xl font-semibold">Material</h2><p className="text-muted-foreground">100% viscose com toque macio e respirável. Não amassa fácil e seca rapidinho.</p></div>
            <div><h2 className="text-xl font-semibold">Caimento</h2><p className="text-muted-foreground">Modelagem fluida, alças com babado e saia em camadas. Comprimento midi. A modelo veste P e tem 1,70 m.</p></div>
            <div><h2 className="text-xl font-semibold">Como usar</h2><p className="text-muted-foreground">Com rasteira e cesto de palha no fim de semana; com salto e brinco grande no jantar; com tênis e jaqueta jeans no frio.</p></div>
          </div>

          <h2 className="mt-10 text-xl font-semibold">Tabela de medidas (cm)</h2>
          <div className="mt-3 overflow-hidden rounded-2xl ring-1 ring-border">
            <table className="w-full text-center text-sm">
              <thead className="bg-secondary"><tr>{["Tam.", "Busto", "Cintura", "Quadril", "Compr."].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
              <tbody>{medidas.map((r) => <tr key={r[0]} className="border-t border-border">{r.map((c, i) => <td key={i} className="p-3">{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Na dúvida entre P e M, mande mensagem — respondemos rapidinho. 💛</p>
        </div>
      </div>
    </SiteLayout>
  );
}
