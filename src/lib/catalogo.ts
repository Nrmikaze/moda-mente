import fem1 from "@/assets/products/feminino-1.jpg";
import fem2 from "@/assets/products/feminino-2.jpg";
import fem3 from "@/assets/products/feminino-3.jpg";
import fem4 from "@/assets/products/feminino-4.jpg";
import inf1 from "@/assets/products/infantil-1.jpg";
import inf2 from "@/assets/products/infantil-2.jpg";
import inf3 from "@/assets/products/infantil-3.jpg";
import inf4 from "@/assets/products/infantil-4.jpg";
import acc1 from "@/assets/products/acessorios-1.jpg";
import acc2 from "@/assets/products/acessorios-2.jpg";
import acc3 from "@/assets/products/acessorios-3.jpg";
import acc4 from "@/assets/products/acessorios-4.jpg";

export const categorias = [
  { id: "feminino", nome: "Feminino", chamada: "Peças para acompanhar todos os seus momentos." },
  { id: "infantil", nome: "Infantil", chamada: "Looks para brincar, passear e criar memórias." },
  { id: "acessorios", nome: "Acessórios", chamada: "Os detalhes que completam o seu look." },
] as const;

export type Categoria = (typeof categorias)[number]["id"];

type Peca = {
  slug: string;
  nome: string;
  categoria: Categoria;
  imagem: string;
  tamanhos: string[];
  descricao: string;
  dica: string;
};

export const pecas: Peca[] = [
  { slug: "vestido-midi-preto", nome: "Vestido Midi Preto", categoria: "feminino", imagem: fem1, tamanhos: ["P", "M", "G", "GG"], descricao: "Uma silhueta leve e elegante para usar do dia à noite. A modelagem midi combina com produções casuais ou mais arrumadas.", dica: "Combine com sapatilhas durante o dia ou salto para sair." },
  { slug: "camisa-branca", nome: "Camisa Branca", categoria: "feminino", imagem: fem2, tamanhos: ["P", "M", "G", "GG"], descricao: "Um clássico versátil para compor looks com personalidade. Vai bem com peças de alfaiataria ou jeans.", dica: "Use aberta como sobreposição ou por dentro da calça." },
  { slug: "blazer-preto", nome: "Blazer Preto", categoria: "feminino", imagem: fem3, tamanhos: ["P", "M", "G", "GG"], descricao: "A terceira peça que transforma o visual sem esforço, com uma proposta elegante e fácil de combinar.", dica: "Experimente com uma camiseta básica e calça reta." },
  { slug: "cardigan-claro", nome: "Cardigan Claro", categoria: "feminino", imagem: fem4, tamanhos: ["P", "M", "G", "GG"], descricao: "Um toque delicado para os dias em que você quer se sentir confortável sem abrir mão do estilo.", dica: "Fica lindo com saia midi ou jeans." },
  { slug: "vestido-infantil-claro", nome: "Vestido Infantil Claro", categoria: "infantil", imagem: inf1, tamanhos: ["2", "4", "6", "8", "10"], descricao: "Um vestido cheio de movimento para acompanhar as pequenas em dias de passeio e celebração.", dica: "Combine com sapatilhas para um look delicado." },
  { slug: "conjunto-listrado", nome: "Conjunto Listrado", categoria: "infantil", imagem: inf2, tamanhos: ["2", "4", "6", "8", "10", "12"], descricao: "Uma combinação descomplicada para acompanhar as brincadeiras e descobertas de todos os dias.", dica: "Vai bem com tênis para passeios ao ar livre." },
  { slug: "jardineira-jeans", nome: "Jardineira Jeans", categoria: "infantil", imagem: inf3, tamanhos: ["2", "4", "6", "8", "10", "12"], descricao: "Um visual divertido e prático, perfeito para montar combinações diferentes ao longo do ano.", dica: "Use com camiseta clara e tênis." },
  { slug: "blusa-e-saia-infantil", nome: "Blusa e Saia Infantil", categoria: "infantil", imagem: inf4, tamanhos: ["2", "4", "6", "8", "10", "12"], descricao: "Uma proposta delicada para ocasiões especiais e momentos para guardar na memória.", dica: "Complete com sapatilhas ou tênis." },
  { slug: "bolsa-preta", nome: "Bolsa Preta", categoria: "acessorios", imagem: acc1, tamanhos: ["Único"], descricao: "Uma bolsa de linhas clássicas para levar o essencial e finalizar diferentes produções.", dica: "Combine com peças claras para criar contraste." },
  { slug: "argolas-douradas", nome: "Argolas Douradas", categoria: "acessorios", imagem: acc2, tamanhos: ["Único"], descricao: "Um detalhe luminoso que acompanha looks do dia a dia ou de ocasiões especiais.", dica: "Use com o cabelo preso para destacar as argolas." },
  { slug: "cinto-preto", nome: "Cinto Preto", categoria: "acessorios", imagem: acc3, tamanhos: ["P", "M", "G"], descricao: "Um acabamento elegante para marcar a cintura e dar um toque extra ao visual.", dica: "Experimente sobre vestidos ou com calças de cintura alta." },
  { slug: "laco-de-cabelo", nome: "Laço de Cabelo", categoria: "acessorios", imagem: acc4, tamanhos: ["Único"], descricao: "O toque delicado para arrematar penteados e trazer charme às produções.", dica: "Fica lindo com rabo de cavalo ou meio preso." },
];

export const medidas = [
  ["P", "84–88", "68–72", "92–96"],
  ["M", "89–93", "73–77", "97–101"],
  ["G", "94–99", "78–83", "102–107"],
  ["GG", "100–105", "84–89", "108–113"],
];