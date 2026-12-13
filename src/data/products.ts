export type CategoryId = "natal" | "fe";

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  post: string;
  price: {
    amount: string;
    unit?: string;
    note?: string;
  } | null;
  features: string[];
  highlight?: string;
};

export const categories: { id: "todos" | CategoryId; label: string }[] = [
  { id: "todos", label: "Todas as peças" },
  { id: "natal", label: "Natal" },
  { id: "fe", label: "Fé & devoção" },
];

export const products: Product[] = [
  {
    id: "colecao-de-natal",
    name: "Coleção de Natal",
    category: "natal",
    subtitle: "Nove personagens para montar a sua cena",
    description:
      "Árvore, gatinho, cachorrinho, pinguim, biscoito, rena, Papai Noel, ursinho e boneco de neve. As peças podem ser levadas avulsas ou organizadas na bandeja — a composição fica por sua conta.",
    image: "/images/products/miniaturas-festivas.webp",
    alt: "Miniaturas de Natal da IINOVA 3D sobre uma bandeja clara: Papai Noel, boneco de neve, rena e árvore",
    post: "DeiICUoR4c_",
    price: {
      amount: "R$ 20",
      unit: "/ unidade",
      note: "Bandeja grátis na compra de 4 miniaturas",
    },
    features: [
      "Nove personagens diferentes",
      "Venda avulsa ou em conjunto",
      "Bandeja inclusa na compra de 4",
    ],
    highlight: "Mais pedido",
  },
  {
    id: "arvore-iluminada",
    name: "Árvore de Natal Iluminada",
    category: "natal",
    subtitle: "Luz interna e detalhes dourados",
    description:
      "Árvore natalina com iluminação interna, detalhes dourados e estrela no topo. Uma peça de presença para a mesa de centro ou para receber visitas.",
    image: "/images/products/arvore-iluminada.webp",
    alt: "Árvore de Natal de impressão 3D iluminada por dentro, com estrela amarela no topo",
    post: "DgqwRiyNZju",
    price: null,
    features: [
      "Iluminação interna",
      "Detalhes dourados e estrela no topo",
      "Tamanho e cores sob consulta",
    ],
  },
  {
    id: "casinha-iluminada",
    name: "Casinha de Natal Iluminada",
    category: "natal",
    subtitle: "Uma vila em miniatura",
    description:
      "Casinha com luz interna aquecida, telhado detalhado, janelas vazadas e pequenos pinheiros na base. Transforma qualquer canto em cena de Natal.",
    image: "/images/products/casinha-iluminada.webp",
    alt: "Casinha de Natal de impressão 3D iluminada, em miniatura, com árvore de Natal ao fundo",
    post: "Dgqv-eNtMzV",
    price: null,
    features: [
      "Luz interna aquecida",
      "Telhado, janelas e pinheiros detalhados",
      "Tamanho e cores sob consulta",
    ],
  },
  {
    id: "quebra-nozes",
    name: "Quebra-Nozes Decorativo",
    category: "natal",
    subtitle: "Tradição natalina em várias cores",
    description:
      "Quebra-nozes de mesa com acabamento detalhado e presença de sobra. Produzidos em diferentes combinações de cor, ficam bem sozinhos ou em trio.",
    image: "/images/products/quebra-nozes.webp",
    alt: "Quebra-nozes decorativos de impressão 3D em azul, vermelho e dourado",
    post: "DeiIQsiR6X5",
    price: {
      amount: "R$ 40",
      unit: "/ unidade",
      note: "Kit com 3 unidades por R$ 100",
    },
    features: [
      "Disponível em várias cores",
      "Kit com 3 por R$ 100",
      "Peça de mesa, aparador ou prateleira",
    ],
  },
  {
    id: "rena-decorativa",
    name: "Rena Decorativa",
    category: "natal",
    subtitle: "Textura canelada e base firme",
    description:
      "Rena de aproximadamente 18 cm, com textura canelada e base estável para apoiar em mesas e aparadores. Uma peça delicada para compor a decoração de fim de ano.",
    image: "/images/products/rena-decorativa.webp",
    alt: "Rena decorativa de impressão 3D com textura canelada sobre mesa de madeira",
    post: "DeiIxUKx7rO",
    price: {
      amount: "R$ 25",
      unit: "/ unidade",
      note: "Aproximadamente 18 cm",
    },
    features: [
      "18 cm de altura, aproximadamente",
      "Textura canelada",
      "Base firme para mesa",
      "Várias cores disponíveis",
    ],
  },
  {
    id: "letreiro-feliz-natal",
    name: "Letreiro Feliz Natal",
    category: "natal",
    subtitle: "Vermelho com floco de neve",
    description:
      "Letreiro tridimensional de aproximadamente 14 cm, com floco de neve aplicado. Um detalhe compacto para prateleiras, mesas de centro e composições natalinas.",
    image: "/images/products/feliz-natal.webp",
    alt: "Letreiro Feliz Natal 3D vermelho com floco de neve branco",
    post: "DeiOSanx66i",
    price: {
      amount: "R$ 30",
      unit: "/ unidade",
      note: "Aproximadamente 14 cm",
    },
    features: [
      "14 cm, aproximadamente",
      "Vermelho com floco de neve",
      "Ideal para prateleiras e mesas",
    ],
  },
  {
    id: "guirlanda-de-natal",
    name: "Guirlanda de Natal",
    category: "natal",
    subtitle: "Arvorezinhas, estrelas e laço dourado",
    description:
      "Guirlanda decorativa com miniaturas de árvores, estrelas e laço dourado. Pode ser pendurada na porta ou apoiada como centro de mesa.",
    image: "/images/products/guirlanda-natal.webp",
    alt: "Guirlanda de Natal 3D com arvorezinhas, estrelas e laço dourado",
    post: "DgqvcG0NNiW",
    price: null,
    features: [
      "Arvorezinhas, estrelas e laço dourado",
      "Para pendurar ou apoiar",
      "Cores sob consulta",
    ],
  },
  {
    id: "conjunto-feliz-natal",
    name: "Conjunto Feliz Natal",
    category: "natal",
    subtitle: "Letreiro, árvore, rena e floco",
    description:
      "Composição pronta para a mesa: letreiro Feliz Natal, árvore com estrela, rena e floco de neve sobre bandeja de apoio. Também pode ser montada com as peças que você escolher.",
    image: "/images/products/conjunto-natal.webp",
    alt: "Conjunto de Natal 3D com letreiro Feliz Natal vermelho, árvore verde, rena e floco de neve sobre bandeja",
    post: "DfdcxPzRV0d",
    price: null,
    features: [
      "Letreiro, árvore, rena e floco de neve",
      "Bandeja de apoio inclusa",
      "Composição personalizável",
    ],
  },
  {
    id: "nossa-senhora",
    name: "Nossa Senhora",
    category: "fe",
    subtitle: "Manto em textura de crochê",
    description:
      "Nossa Senhora com manto em textura de crochê, auréola dourada, bandeja combinando e porta-vela. Uma peça para deixar o cantinho de oração mais iluminado.",
    image: "/images/products/nossa-senhora.webp",
    alt: "Imagem de Nossa Senhora em impressão 3D com manto texturizado, auréola dourada e porta-vela",
    post: "DgyL8NKRGk7",
    price: null,
    features: [
      "Manto com textura de crochê",
      "Auréola dourada",
      "Bandeja e porta-vela combinando",
    ],
  },
  {
    id: "ele-vive",
    name: "Ele Vive",
    category: "fe",
    subtitle: "Letreiro com coroa de espinhos",
    description:
      "Peça decorativa em letra tridimensional, com coroa de espinhos e miniatura de Jesus. Acabamento em dourado e branco para mesas, estantes e cantinhos de fé.",
    image: "/images/products/ele-vive.webp",
    alt: "Peça decorativa Ele Vive em impressão 3D, dourada, com coroa de espinhos e miniatura de Jesus",
    post: "DgyLXJ4RmTN",
    price: null,
    features: [
      "Letreiro com coroa de espinhos",
      "Miniatura de Jesus",
      "Acabamento dourado e branco",
    ],
  },
  {
    id: "sagrada-familia",
    name: "Sagrada Família",
    category: "fe",
    subtitle: "Traço minimalista, auréolas douradas",
    description:
      "Sagrada Família de linhas limpas, com auréolas douradas e acabamento fosco. Uma peça silenciosa e elegante para presentear ou manter por perto.",
    image: "/images/products/sagrada-familia.webp",
    alt: "Sagrada Família minimalista em impressão 3D branca com auréolas douradas",
    post: "Dgn1JE2RR0D",
    price: null,
    features: [
      "Design minimalista",
      "Auréolas douradas",
      "Peça de mesa ou presente",
    ],
  },
];

export function formatPrice(price: Product["price"]): {
  main: string;
  unit?: string;
  note?: string;
} {
  if (!price) {
    return { main: "Sob orçamento", note: "Consulte disponibilidade e prazo" };
  }
  return { main: price.amount, unit: price.unit, note: price.note };
}
