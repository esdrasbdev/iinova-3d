export type InstagramPost = {
  image: string;
  alt: string;
  caption: string;
  href: string;
};

const post = (code: string) => `https://www.instagram.com/p/${code}/`;

export const instagramPosts: InstagramPost[] = [
  {
    image: "/images/instagram/post-casinha.webp",
    alt: "Casinha de Natal iluminada da IINOVA 3D ao lado de uma árvore de Natal",
    caption: "Casinha iluminada",
    href: post("Dgqv-eNtMzV"),
  },
  {
    image: "/images/instagram/post-nossa-senhora.webp",
    alt: "Nossa Senhora com manto texturizado, auréola dourada e porta-vela",
    caption: "Nossa Senhora",
    href: post("DgyL8NKRGk7"),
  },
  {
    image: "/images/instagram/post-quebra-nozes.webp",
    alt: "Quebra-nozes decorativos em azul, vermelho e dourado",
    caption: "Quebra-nozes",
    href: post("DeiIQsiR6X5"),
  },
  {
    image: "/images/instagram/post-arvore.webp",
    alt: "Árvore de Natal iluminada com detalhes dourados e estrela",
    caption: "Árvore iluminada",
    href: post("DgqwRiyNZju"),
  },
  {
    image: "/images/instagram/post-sagrada-familia.webp",
    alt: "Sagrada Família branca com auréolas douradas",
    caption: "Sagrada Família",
    href: post("Dgn1JE2RR0D"),
  },
  {
    image: "/images/instagram/post-conjunto.webp",
    alt: "Conjunto Feliz Natal com letreiro, árvore, rena e floco de neve",
    caption: "Conjunto Feliz Natal",
    href: post("DfdcxPzRV0d"),
  },
  {
    image: "/images/instagram/post-ele-vive.webp",
    alt: "Peça decorativa Ele Vive dourada com coroa de espinhos",
    caption: "Ele Vive",
    href: post("DgyLXJ4RmTN"),
  },
  {
    image: "/images/instagram/post-guirlanda.webp",
    alt: "Guirlanda de Natal com arvorezinhas, estrelas e laço dourado",
    caption: "Guirlanda",
    href: post("DgqvcG0NNiW"),
  },
  {
    image: "/images/instagram/post-miniaturas.webp",
    alt: "Coleção de miniaturas de Natal da IINOVA 3D",
    caption: "Coleção de Natal",
    href: post("DeiICUoR4c_"),
  },
  {
    image: "/images/instagram/post-envio.webp",
    alt: "Papai Noel com presente, campanha de envio para todo o Brasil",
    caption: "Enviamos para todo o Brasil",
    href: post("DeiHw3Rx9jx"),
  },
  {
    image: "/images/instagram/post-feliz-natal.webp",
    alt: "Letreiro Feliz Natal vermelho com floco de neve",
    caption: "Letreiro Feliz Natal",
    href: post("DeiOSanx66i"),
  },
  {
    image: "/images/instagram/post-religiosos.webp",
    alt: "Miniaturas religiosas colecionáveis da IINOVA 3D",
    caption: "Miniaturas religiosas",
    href: post("DgU6b1Ux_5I"),
  },
];
