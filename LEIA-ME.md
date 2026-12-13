# Salão & Boutique — site de salão de beleza (demonstração da Crivo)

Site ilustrativo de um salão de beleza: serviços com preço, equipe, agendamento online em três passos e uma boutique de produtos com sacola. Foi criado pela [Crivo Sistemas](https://crivosistemas.com.br) para mostrar como seria um site sob medida para esse tipo de negócio.

O salão, as profissionais, os depoimentos, os produtos e os preços são fictícios. Os agendamentos e a sacola são só de demonstração: nada é enviado nem cobrado.

## Como rodar

Precisa do Node 22 ou mais novo.

```
npm install
npm run dev
```

Abra http://localhost:3000. Outros comandos:

| Comando | O que faz |
|---|---|
| `npm run build` | gera o site estático na pasta `out/` |
| `npm run lint` | confere o código com o ESLint |

Para publicar numa subpasta (GitHub Pages, por exemplo), faça o build com `BASE_PATH=/nome-do-repositorio`.

## Como está organizado

| Pasta | Conteúdo |
|---|---|
| `app/salao/components/sections/` | as seções da página: topo, serviços, equipe, boutique, galeria, depoimentos e encerramento |
| `app/salao/components/booking/` e `cart/` | o agendamento e a sacola |
| `app/salao/data/salonData.ts` | os dados fictícios: serviços, profissionais e produtos |
| `app/salao/salao.css` | paleta (ameixa e rosé), fontes e estilos próprios |
| `app/crivo/` | a faixa "Crivo studio" e o botão de volta para o site da Crivo |
| `public/imagens/salao/` | as fotos da página |

Feito com Next.js 16, React 19, TypeScript e Tailwind 4. As animações usam Motion e GSAP (ScrollTrigger), e a rolagem suave é do Lenis.

## De onde veio

Esta demonstração nasceu dentro da landing da Crivo (pasta `app/demonstracoes/salao/` do repositório `crivo-landing-page`) e foi separada para um repositório próprio em 13/12/2026. A versão que aparece no site continua sendo a da landing; mudanças feitas lá não chegam aqui sozinhas.

Na landing, os links "Voltar aos projetos" e "Conversar com a Crivo" levam a seções da própria página. Aqui eles apontam para https://crivosistemas.com.br. Para trocar o endereço, defina `NEXT_PUBLIC_CRIVO_URL`.

## Imagens

As fotos são ilustrativas e foram preparadas para esta demonstração. Nenhuma pessoa ou marca mostrada é cliente real.
