# Kelvin Tech Store

Loja virtual de hardware, peças, PCs gamer, upgrades e assistência técnica em **Santarém - PA**, publicada com **GitHub Pages** (`https://kelvinmaycon07-hue.github.io/kelvin-tech-store/`).

## Funcionalidades

- **Catálogo interativo:** listagem de produtos e serviços com filtros por categoria e barra de pesquisa em tempo real.
- **Modal de detalhes:** visualização completa do item antes de adicionar ao carrinho.
- **Carrinho lateral (*drawer*):** ajuste de quantidades, cálculo de subtotal, entrega local estimada (**R$ 15,00**) ou retirada, e envio direto do pedido para o **WhatsApp**.
- **Tema claro / escuro:** alternância com fundo preto absoluto no modo escuro (`#000000`) e suporte a modo claro.
- **Identidade visual:** logotipo no cabeçalho e favicon configurado via `img/logo.png?v=2`.

## Estrutura do projeto

- `index.html` — estrutura da página, *head* com favicon, secção *hero*, catálogo, carrinho e modais.
- `style.css` — variáveis de tema, *layout* responsivo e camadas (`z-index`) do carrinho e dos modais.
- `script.js` — dados do catálogo, filtros, pesquisa, gestão do carrinho e integração com WhatsApp.
- `img/` — logotipo (`logo.png`), banner (`hero-pc.jpg`) e imagens dos produtos/serviços.

## Como executar localmente

1. Clona ou descarrega o repositório:
   ```bash
   git clone [https://github.com/kelvinmaycon07-hue/kelvin-tech-store.git](https://github.com/kelvinmaycon07-hue/kelvin-tech-store.git)