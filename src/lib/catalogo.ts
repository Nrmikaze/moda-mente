import conjSol from "@/assets/products/conjunto-dia-de-sol.jpg.asset.json";
import vestCharme from "@/assets/products/vestido-charme-branco.jpg.asset.json";
import conjPaixao from "@/assets/products/conjunto-paixao.jpg.asset.json";
import vestEncanto from "@/assets/products/vestido-encanto.jpg.asset.json";
import inf1 from "@/assets/products/roupa-infantil-1.png.asset.json";
import inf2 from "@/assets/products/roupa-infantil-2.png.asset.json";
import inf3 from "@/assets/products/roupa-infantil-3.png.asset.json";
import inf4 from "@/assets/products/roupa-infantil-4.png.asset.json";
import bolsa1 from "@/assets/products/bolsa-anandra-1.png.asset.json";
import bolsa2 from "@/assets/products/bolsa-anandra-2.png.asset.json";
import bolsa3 from "@/assets/products/bolsa-anandra-3.png.asset.json";
import bolsa4 from "@/assets/products/bolsa-anandra-4.png.asset.json";
import joia1 from "@/assets/products/joias-1.jpg";
import joia2 from "@/assets/products/joias-2.jpg";
import joia3 from "@/assets/products/joias-3.jpg";
import joia4 from "@/assets/products/joias-4.jpg";
import sapato1 from "@/assets/products/sapatos-1.jpg";
import sapato2 from "@/assets/products/sapatos-2.jpg";
import sapato3 from "@/assets/products/sapatos-3.jpg";
import sapato4 from "@/assets/products/sapatos-4.jpg";

export const categorias = [
  { id: "feminino", nome: "Feminino", chamada: "Peças para acompanhar todos os seus momentos." },
  { id: "infantil", nome: "Infantil", chamada: "Looks para brincar, passear e criar memórias." },
  { id: "acessorios", nome: "Acessórios", chamada: "Os detalhes que completam o seu look." },
] as const;

export type Categoria = (typeof categorias)[number]["id"];
export const gruposAcessorios = ["Bolsas", "Joias", "Sapatos"] as const;

type Peca = {
  slug: string;
  nome: string;
  categoria: Categoria;
  grupo?: (typeof gruposAcessorios)[number];
  imagem: string;
  foco?: string;
  tamanhos: string[];
  descricao: string;
  dica: string;
};

export const pecas: Peca[] = [
  { slug: "conjunto-dia-de-sol", nome: "Conjunto Dia de Sol", categoria: "feminino", imagem: conjSol.url, tamanhos: ["P", "M", "G", "GG"], descricao: "Cropped tomara-que-caia com saia de amarração na lateral, em branco. O conjunto certo para brilhar em dias quentes, do passeio ao fim de tarde.", dica: "Use com clog ou sandália rasteira e acessórios dourados." },
  { slug: "vestido-charme-branco", nome: "Vestido Charme Branco", categoria: "feminino", imagem: vestCharme.url, tamanhos: ["P", "M", "G", "GG"], descricao: "Vestido curto branco com decote halter e recorte na cintura, aquele modelo que veste bem e chama atenção sem esforço.", dica: "Fica lindo com bolsa dourada e sandália de salto fino." },
  { slug: "conjunto-paixao", nome: "Conjunto Paixão", categoria: "feminino", imagem: conjPaixao.url, foco: "center 30%", tamanhos: ["P", "M", "G", "GG"], descricao: "Top em decote halter com detalhe dourado e saia longa sirene em vermelho. Uma produção pronta para ocasiões especiais.", dica: "Complete com braceletes dourados e sandália de tiras." },
  { slug: "vestido-encanto", nome: "Vestido Encanto", categoria: "feminino", imagem: vestEncanto.url, tamanhos: ["P", "M", "G", "GG"], descricao: "Vestido midi vermelho em tricô canelado, com costas em amarração cruzada e fenda discreta. Elegante do jantar à festa.", dica: "Use com sandália de amarração e bolsa de palha." },
  { slug: "vestido-infantil-claro", nome: "Vestido Infantil Claro", categoria: "infantil", imagem: inf1, tamanhos: ["2", "4", "6", "8", "10"], descricao: "Um vestido cheio de movimento para acompanhar as pequenas em dias de passeio e celebração.", dica: "Combine com sapatilhas para um look delicado." },
  { slug: "conjunto-listrado", nome: "Conjunto Listrado", categoria: "infantil", imagem: inf2, tamanhos: ["2", "4", "6", "8", "10", "12"], descricao: "Uma combinação descomplicada para acompanhar as brincadeiras e descobertas de todos os dias.", dica: "Vai bem com tênis para passeios ao ar livre." },
  { slug: "jardineira-jeans", nome: "Jardineira Jeans", categoria: "infantil", imagem: inf3, tamanhos: ["2", "4", "6", "8", "10", "12"], descricao: "Um visual divertido e prático, perfeito para montar combinações diferentes ao longo do ano.", dica: "Use com camiseta clara e tênis." },
  { slug: "blusa-e-saia-infantil", nome: "Blusa e Saia Infantil", categoria: "infantil", imagem: inf4, tamanhos: ["2", "4", "6", "8", "10", "12"], descricao: "Uma proposta delicada para ocasiões especiais e momentos para guardar na memória.", dica: "Complete com sapatilhas ou tênis." },
  { slug: "bolsa-de-ombro-preta", nome: "Bolsa de Ombro Preta", categoria: "acessorios", grupo: "Bolsas", imagem: bolsa1, tamanhos: ["Único"], descricao: "Bolsa estruturada preta com fecho dourado, feita para acompanhar produções do dia à noite.", dica: "Combine com jeans ou alfaiataria." },
  { slug: "bolsa-transversal-clara", nome: "Bolsa Transversal Clara", categoria: "acessorios", grupo: "Bolsas", imagem: bolsa2, tamanhos: ["Único"], descricao: "Modelo compacto em tom claro com textura trançada e alça transversal para levar o essencial.", dica: "Aposte em looks leves para passear." },
  { slug: "bolsa-sacola-vinho", nome: "Bolsa Sacola Vinho", categoria: "acessorios", grupo: "Bolsas", imagem: bolsa3, tamanhos: ["Único"], descricao: "Bolsa espaçosa em tom vinho, com alças longas e visual elegante para a rotina.", dica: "Dá um ponto de cor aos looks neutros." },
  { slug: "bolsa-de-mao-taupe", nome: "Bolsa de Mão Taupe", categoria: "acessorios", grupo: "Bolsas", imagem: bolsa4, tamanhos: ["Único"], descricao: "Bolsa de mão compacta em tom neutro, com estrutura delicada e acabamento versátil.", dica: "Leve com vestido ou conjunto de alfaiataria." },
  { slug: "brincos-argolas-douradas", nome: "Brincos de Argola Dourados", categoria: "acessorios", grupo: "Joias", imagem: joia1, tamanhos: ["Único"], descricao: "Argolas douradas com linhas esculturais que iluminam o rosto sem esforço.", dica: "Use com cabelo preso para destacar o acessório." },
  { slug: "colar-de-perolas", nome: "Colar de Pérolas", categoria: "acessorios", grupo: "Joias", imagem: joia2, tamanhos: ["Único"], descricao: "Colar delicado com pérolas e corrente fina para dar um toque clássico à produção.", dica: "Combine com gola aberta ou camisa branca." },
  { slug: "pulseira-de-elos", nome: "Pulseira de Elos", categoria: "acessorios", grupo: "Joias", imagem: joia3, tamanhos: ["Único"], descricao: "Pulseira dourada de elos para acompanhar tanto looks simples quanto ocasiões especiais.", dica: "Use sozinha ou com outras pulseiras finas." },
  { slug: "colar-pingente-prateado", nome: "Colar com Pingente Prateado", categoria: "acessorios", grupo: "Joias", imagem: joia4, tamanhos: ["Único"], descricao: "Corrente prateada com pingente discreto para um brilho sutil no dia a dia.", dica: "Fica bonito com decotes e camisetas lisas." },
  { slug: "sapatilha-preta", nome: "Sapatilha Preta", categoria: "acessorios", grupo: "Sapatos", imagem: sapato1, tamanhos: ["34", "35", "36", "37", "38", "39"], descricao: "Sapatilha preta de visual clássico, com laço discreto e silhueta versátil.", dica: "Vai bem com vestidos, saias e jeans." },
  { slug: "sandalia-clara", nome: "Sandália Clara", categoria: "acessorios", grupo: "Sapatos", imagem: sapato2, tamanhos: ["34", "35", "36", "37", "38", "39"], descricao: "Sandália clara de salto baixo e tiras delicadas para passeios e ocasiões especiais.", dica: "Combine com vestido midi ou calça de linho." },
  { slug: "mocassim-vinho", nome: "Mocassim Vinho", categoria: "acessorios", grupo: "Sapatos", imagem: sapato3, tamanhos: ["34", "35", "36", "37", "38", "39"], descricao: "Mocassim em tom vinho com linhas clássicas e personalidade para o cotidiano.", dica: "Experimente com calça reta e camisa." },
  { slug: "tenis-branco", nome: "Tênis Branco", categoria: "acessorios", grupo: "Sapatos", imagem: sapato4, tamanhos: ["34", "35", "36", "37", "38", "39"], descricao: "Tênis branco de desenho minimalista para acompanhar produções casuais.", dica: "Fica ótimo com jeans ou vestido." },
];

export const medidas = [
  ["P", "80–86", "62–68", "88–94"],
  ["M", "87–94", "69–76", "95–102"],
  ["G", "95–102", "77–84", "103–110"],
  ["GG", "103–110", "85–92", "111–118"],
  ["XGG", "111–118", "93–100", "119–126"],
  ["XXGG", "119–126", "101–108", "127–134"],
];