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
  { slug: "roupa-infantil-1", nome: "Roupa Infantil", categoria: "infantil", imagem: inf1.url, tamanhos: ["2", "4", "6", "8", "10"], descricao: "Conjuntinho preto com regata canelada e detalhe de amarração na lateral, confortável para brincar e passear com muito estilo.", dica: "Vai bem com tênis ou sandalinha." },
  { slug: "roupa-infantil-2", nome: "Roupa Infantil", categoria: "infantil", imagem: inf2.url, tamanhos: ["2", "4", "6", "8", "10"], descricao: "Vestidinho vermelho com botõezinhos dourados e alças delicadas, perfeito para celebrações e dias especiais.", dica: "Combine com sandalinha vermelha para um look encantador." },
  { slug: "roupa-infantil-3", nome: "Roupa Infantil", categoria: "infantil", imagem: inf3.url, tamanhos: ["2", "4", "6", "8", "10"], descricao: "Macacão estampado em tom coral com capas nos ombros e cintinho, cheio de personalidade para o dia a dia.", dica: "Use com sapatilha ou tênis claro." },
  { slug: "roupa-infantil-4", nome: "Roupa Infantil", categoria: "infantil", imagem: inf4.url, tamanhos: ["2", "4", "6", "8", "10", "12"], descricao: "Conjunto alegre com blusinha de estampa divertida e pantalona listrada, livre para correr e brincar à vontade.", dica: "Fica lindo com tênis branco." },
  { slug: "bolsa-anandra-1", nome: "Bolsa Anandra", categoria: "acessorios", grupo: "Bolsas", imagem: bolsa1.url, tamanhos: ["Único"], descricao: "Bolsa em couro caramelo com alças longas, bolso frontal com zíper e acabamento em dois tons. Espaçosa para a rotina.", dica: "Dá um ponto de cor aos looks neutros." },
  { slug: "bolsa-anandra-2", nome: "Bolsa Anandra", categoria: "acessorios", grupo: "Bolsas", imagem: bolsa2.url, tamanhos: ["Único"], descricao: "Bolsa preta estruturada com costuras em contraste e detalhes de fivela, elegante do trabalho ao passeio.", dica: "Combine com jeans ou alfaiataria." },
  { slug: "bolsa-anandra-3", nome: "Bolsa Anandra", categoria: "acessorios", grupo: "Bolsas", imagem: bolsa3.url, tamanhos: ["Único"], descricao: "Bolsa transversal em couro vinho com dois bolsos com zíper e alça ajustável, prática para levar o essencial.", dica: "Aposte em looks leves para passear." },
  { slug: "bolsa-anandra-4", nome: "Bolsa Anandra", categoria: "acessorios", grupo: "Bolsas", imagem: bolsa4.url, tamanhos: ["Único"], descricao: "Bolsa compacta em tom areia com fecho dourado e alça transversal, delicada e versátil para qualquer ocasião.", dica: "Leve com vestido ou conjunto de alfaiataria." },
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