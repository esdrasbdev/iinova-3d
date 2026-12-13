# IINOVA 3D — site institucional

Site da **IINOVA 3D** (_iinova_3d_), ateliê de impressão 3D. Conteúdo, fotos e preços
publicados foram extraídos apenas do perfil oficial no Instagram
([@iinova_3d](https://www.instagram.com/iinova_3d/)) e dos canais oficiais divulgados
na bio. Nenhum produto, preço, endereço ou serviço foi inventado.

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # checagem de tipos + build de produção em dist/
npm run preview  # serve o build em http://localhost:4173
npm run assets   # reprocessa as imagens originais (Sharp) a partir de research/ig
```

Requisitos: Node 20+.

## Estrutura

- `src/App.tsx` — composição da página (ordem das seções).
- `src/components/` — Header, Hero, About, Catalog + ProductCard/ProductModal,
  CustomOrders, InstagramGallery, Differentials, QuoteCta, Contact, Footer, mais os
  utilitários de movimento `Reveal`, `Tilt`, `Magnetic` e `LayerStack`.
- `src/data/products.ts` — catálogo real (nomes, descrições, preços publicados,
  shortcodes dos posts de origem).
- `src/data/instagram.ts` — 13 publicações reais usadas na galeria.
- `src/lib/contact.ts` — links e mensagens de WhatsApp/Instagram.
- `src/index.css` — tokens de cor, tipografia e utilitários do design system.
- `public/images/` — imagens otimizadas em WebP/PNG (produtos, galeria, hero, marca).
- `scripts/prepare-assets.mjs` — pipeline de recorte/otimização (Sharp).
- `research/ig/` — imagens originais baixadas do Instagram (não vão para o build).

## Conteúdo e links oficiais

- WhatsApp: `https://wa.me/message/UA4V5U7KS67NM1` (redireciona para +55 88 92167-0797).
  Os botões com mensagem usam `https://wa.me/5588921670797?text=...` para preservar o
  texto pré-preenchido.
- Instagram: `https://www.instagram.com/iinova_3d/`.
- Preços exibidos são os publicados pelo ateliê no Instagram; o restante aparece como
  “Sob orçamento”.

## Antes de publicar

1. Trocar o domínio de exemplo `iinova3d.com.br` em `index.html` (canonical, Open Graph,
   JSON-LD), `public/robots.txt` e `public/sitemap.xml`.
2. Publicar apenas a pasta `dist/` (gerada por `npm run build`).
3. Opcional: validar Open Graph e o rich result de Organization depois do deploy.

## Acessibilidade e SEO

- HTML semântico, skip link, foco visível, menu e modal com `Escape` e trap de foco,
  textos alternativos reais e contraste AA.
- Movimento: parallax e inclinação 3D só respondem a mouse (pointer fino); a
  `MotionConfig reducedMotion="user"` e o bloco `prefers-reduced-motion` desligam
  parallax, loops e brilhos para quem pede menos animação.
- Lighthouse (build de produção): Acessibilidade 100, Boas práticas 100, SEO 100.
