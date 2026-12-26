# Vice Mapa — Mapa Interativo Completo de GTA 6 (Leonida)

Mapa interativo gratuito e aberto de **Leonida e Vice City (GTA VI)** em **Português (Brasil)**, com mais de **11.200** localizações, colecionáveis, cofres (com senhas), veículos de destaque, eventos aleatórios, lojas, pontos de pesca/caça, capturas de tela, rotas passo a passo, busca rápida (`Ctrl+K` / `/`), régua de distância, suporte offline (PWA) e alternância de mapa **Dia / Noite**.

## Recursos

- **Interface e catálogo em `pt-BR` por padrão** (com seletor de idioma no menu `⋯` para Inglês, Espanhol, etc.).
- **Mais de 11.260 pontos** em mais de **50 categorias** (cartas colecionáveis, cofres, flamingos, meteoritos, WAiNK, lojas, veículos, esportes, caça, pesca, operações de gangues, segredos).
- **8.700+ capturas de tela**, limites de bairros/condados, estradas, ferrovias e locais correspondentes na vida real.
- **Checklist de 100% e progresso compartilhável** salvo localmente no navegador (`localStorage`), sem contas ou rastreadores.

## Fontes abertas e atribuições

Este projeto combina e traduz/adapta exclusivamente dados e código de projetos abertos licenciados:

- **[Open GTA 6 Map (`fbritoferreira/gta6`)](https://github.com/fbritoferreira/gta6)** — Mapa base em MapLibre GL, tiles, locais, estradas, distritos, capturas de tela e traduções comunitárias sob licença **[CC BY 4.0](LICENSE)**. Alterações realizadas neste repositório: padrão da interface configurado para `pt-BR`, remoção de telemetria (`ga.js`), inclusão de marcadores comunitários ausentes, correção de termos `pt-BR` e publicação direcionada no GitHub Pages.
- **[GTADB.org](https://map.gtadb.org)** (`rolux/gtadb.org`) — Tiles base de Leonida (`CC BY 4.0`).
- **[Leonida-Map-Tracker (`dimouch-design/Leonida-Map-Tracker`)](https://github.com/dimouch-design/Leonida-Map-Tracker)** — Marcadores comunitários extras e referências cruzadas (`MIT License`).
- **[Lucide Icons](https://lucide.dev)** — Ícones sob licença `ISC` (ver `public/icons/LICENSE`).

> Projeto independente feito por fãs, sem vínculo ou afiliação com a Rockstar Games ou Take-Two Interactive.

## Desenvolvimento local

```bash
pnpm install
pnpm dev
```

Build e validação completa:

```bash
pnpm lint
pnpm format:check
pnpm test
pnpm build
```
