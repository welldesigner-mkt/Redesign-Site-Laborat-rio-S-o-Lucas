<div align="center">

<p align="right">
  <strong>🇧🇷 Português</strong> · <a href="./README.en.md">🇺🇸 English Version</a>
</p>

<a href="https://saolucaslaboratorios.netlify.app/" target="_blank" rel="noreferrer">
  <img src="./.github/assets/readme-banner.png" alt="Laboratório São Lucas — Redesign Web Desktop e Mobile" width="100%" />
</a>

<br /><br />

# Laboratório São Lucas | Redesign & Front-End Case Study

**Qualidade, tecnologia e acolhimento para uma vida mais saudável — agora em uma arquitetura web moderna de `1440px`, com busca instantânea em 361 exames laboratoriais.**

<p>
  <a href="https://saolucaslaboratorios.netlify.app/" target="_blank" rel="noreferrer">
    <img src="https://img.shields.io/badge/Acessar_Site_Publicado_%E2%86%97-2BB0ED?style=for-the-badge&logo=netlify&logoColor=081130" alt="Acessar site publicado em saolucaslaboratorios.netlify.app" />
  </a>
  <a href="https://saolucas.net/site/" target="_blank" rel="noreferrer">
    <img src="https://img.shields.io/badge/Site_Legado_(Refer%C3%AAncia)_%E2%86%97-141F48?style=for-the-badge&logo=wordpress&logoColor=2BB0ED" alt="Site Legado saolucas.net/site" />
  </a>
</p>

<p>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-081130?style=for-the-badge&logo=react&logoColor=2BB0ED" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-Strict-081130?style=for-the-badge&logo=typescript&logoColor=2BB0ED" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-081130?style=for-the-badge&logo=tailwindcss&logoColor=2BB0ED" alt="Tailwind CSS v4" /></a>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-8-081130?style=for-the-badge&logo=vite&logoColor=FFFFFF" alt="Vite" /></a>
  <a href="https://motion.dev/"><img src="https://img.shields.io/badge/Motion-12-081130?style=for-the-badge&logo=framer&logoColor=FFFFFF" alt="Motion" /></a>
  <a href="https://www.figma.com/"><img src="https://img.shields.io/badge/Figma-Prototype-081130?style=for-the-badge&logo=figma&logoColor=2BB0ED" alt="Figma" /></a>
</p>

<p>
  <a href="#contexto-e-problema-resolvido">Contexto</a> ·
  <a href="#preview-em-execução">Preview em Execução</a> ·
  <a href="#antes-vs-depois">Antes vs. Depois</a> ·
  <a href="#do-figma-ao-código">Do Figma ao Código</a> ·
  <a href="#stack--performance">Stack & Performance</a> ·
  <a href="#executando-localmente">Execução</a>
</p>

</div>

> **Contexto de Portfólio:** Este projeto é um **redesign completo do site oficial anterior do Laboratório São Lucas ([saolucas.net/site](https://saolucas.net/site/))**, construído originalmente em WordPress/Divi. Todos os ativos visuais reais (equipe, unidades e 15 convênios) e o manual clínico com 361 exames higienizados e estruturados foram preservados e migrados para uma SPA moderna em React + TypeScript.

---

## Contexto e Problema Resolvido

O **Laboratório São Lucas** atua em Teresópolis (RJ) desde 1980 em medicina diagnóstica, atendendo pacientes presenciais, coleta domiciliar e 15 convênios médicos.

**O que este redesign resolve em relação ao site legado:**

- **Transforma uma parede de texto em um catálogo visual pesquisável:** o manual oficial de **361 exames laboratoriais** ([saolucas.net/site/exames/](https://saolucas.net/site/exames/)) deixou de ser uma página estática pesada sem filtro para se tornar uma interface em grade de 3 colunas com busca em tempo real, atalhos populares, filtros rápidos (`Todos`, `Sem jejum`, `Com jejum`, `Sangue`, `Urina`), cópia rápida do preparo e modal clínico estruturado.
- **Unifica a navegação em `1440px`:** barra superior fixa e limpa com 6 rotas essenciais (`Sobre nós`, `Unidades`, `Exames`, `Coleta Domiciliar`, `Resultados` e `Convênios`), atalho direto para **Ver resultados** no Hero e seção de **Perguntas Frequentes (FAQ)** na Home.
- **Destaca os pontos de atendimento ativos:** evidencia em cards amplos as duas unidades em Teresópolis (**Matriz** e **Shopping Várzea**) com endereço completo, links diretos para **Google Maps** e marquee automático contínuo dos 15 convênios aceitos.
- **Valida o agendamento de coleta domiciliar:** formulário com validação tipada que monta automaticamente a mensagem formatada para envio direto pelo WhatsApp oficial.

---

## Preview em Execução

### Novo Redesign (`React 19 + Tailwind v4 · 1440px`)

Navegação fluida pela Home, carrossel contínuo de convênios, destaque das unidades, busca em tempo real no catálogo `/exames` e abertura das orientações clínicas completas:

<div align="center">
  <a href="https://saolucaslaboratorios.netlify.app/" target="_blank" rel="noreferrer">
    <img src="./.github/assets/sao-lucas-demo.gif" alt="Demonstração em vídeo do novo site do Laboratório São Lucas: Home, busca de exames e modal de preparo" width="100%" />
  </a>
</div>

### Site Legado de Origem (`saolucas.net/site/`)

Registro visual do site WordPress/Divi original utilizado como ponto de partida para o projeto de redesign, evidenciando o layout anterior e a lista estática de exames sem filtro:

<div align="center">
  <img src="./.github/assets/legacy-demo.gif" alt="Navegação no site legado em WordPress (saolucas.net/site/) e na página estática de exames" width="100%" />
</div>

---

## Antes vs. Depois

Comparativo direto lado a lado entre a versão anterior publicada em produção (`WordPress / Divi`) e o novo redesign construído a partir do protótipo no **Figma**:

<div align="center">
  <img src="./.github/assets/antes-vs-depois.png" alt="Comparativo visual lado a lado entre o site legado saolucas.net/site e o novo redesign em React 19" width="100%" />
</div>

| Dimensão | Site Legado (`saolucas.net/site/`) | Novo Redesign (`React 19 + Vite 8 + Tailwind v4`) |
| :--- | :--- | :--- |
| **Arquitetura** | WordPress + Divi com carregamento acoplado de página única | SPA em **React 19 + TypeScript** com *code splitting* (`React.lazy` em `/exames`) |
| **Manual de Exames** | 370 linhas empilhadas em texto corrido sem busca instantânea | Catálogo higienizado (**361 exames**), grade visual de **3 colunas**, busca com atalhos, filtros rápidos e modal com **Copiar preparo** |
| **Grid & Tipografia** | Blocos WordPress fragmentados e múltiplas fontes | Grid uniforme em **`1440px`**, tipografia única **Manrope** (`300–800`), FAQ acessível e `tabular-nums` |
| **Unidades & Convênios** | Listagem textual com referência desatualizada de unidade | Cards em destaque para **Matriz** e **Shopping Várzea** com links para **Google Maps** + marquee contínuo dos **15 convênios** |
| **Conversão & WhatsApp** | Links simples sem estruturação de pedido | Formulário validado de coleta domiciliar com payload formatado para WhatsApp |

---

## Do Figma ao Código

### Catálogo Visual de Exames (`/exames`)

<div align="center">
  <a href="https://saolucaslaboratorios.netlify.app/" target="_blank" rel="noreferrer">
    <img src="./.github/assets/exames-preview.png" alt="Catálogo visual de exames laboratoriais com campo de busca em destaque e grade em 3 colunas" width="100%" />
  </a>
</div>

### Paleta de Cores

| Token | Hex | Aplicação na Interface |
| :--- | :--- | :--- |
| **Royal Indigo** | `#26347A` | Hero principal, barra de navegação fixa e cabeçalhos internos |
| **Midnight Navy** | `#081130` | Faixa superior da seção *Veja como podemos ajudar* e contrastes escuros |
| **Sky Cyan** | `#2BB0ED` | Botões primários, realces interativos e setas direcionais |
| **Ice Blue** | `#E1F2FE` | Cards de serviços e ícones clínicos com leitura em alto contraste |
| **WhatsApp Green** | `#1A9E52` | Botão flutuante e ações diretas com ícone vetorial oficial |

### Decisões de Interface & Engenharia

- **Tipografia única (`Manrope`):** aplicada globalmente em `--font-sans` e `--font-display` via `@theme` no `src/index.css`, mantendo legibilidade em títulos e formulários (`≥ 16px` em inputs móveis para evitar zoom automático no iOS).
- **Composição vetorial em HTML/CSS:** o recorte da fotografia institucional com o bloco **+40 anos de experiência** na Home usa `<clipPath>` SVG vetorial e HTML semântico para nitidez em qualquer resolução.
- **Motion UI acessível:** transições em `cubic-bezier(0.16, 1, 0.3, 1)` inspiradas no padrão NuvemUP e encapsuladas em `<MotionConfig reducedMotion="user">`.
- **Arquitetura enxuta e manutenção:** TypeScript em modo `strict`, remoção de código legado sem uso, foco restaurado com fundo `inert` e bloqueio de rolagem nos modais (`Esc` para fechar), além de rewrites SPA para deploy estático.

---

## Stack & Performance

### Tecnologias e Ferramentas

- **Interface & Rotas:** React 19 + TypeScript sincronizado via History API (`/`, `/sobre`, `/unidades`, `/exames`, `/coleta-domiciliar`, `/convenios`, `/resultados`).
- **Estilização:** Tailwind CSS v4 (`@tailwindcss/vite`) com tokens centralizados em `src/index.css`.
- **Animações:** Motion (`motion/react`) respeitando `prefers-reduced-motion`.
- **Qualidade & Testes:** funções puras de roteamento, filtro de exames/convênios e validação de formulários testadas via `node:test` (`npm test`).

### Estrutura de Pastas

```text
laboratorio-sao-lucas/
├── .github/
│   └── assets/                        # Banner desktop/mobile, comparativo Antes vs Depois e GIFs
├── public/
│   └── _redirects                     # Fallback SPA para Netlify / Cloudflare Pages
├── src/
│   ├── assets/sao-lucas/              # Logos oficiais, fotos da equipe/unidades e 15 convênios
│   ├── components/
│   │   ├── pages/                     # SobrePage, UnidadesPage, ExamesPage, ColetaPage, ConveniosPage, ResultadosPage
│   │   ├── AboutSection.tsx           # História e composição vetorial HTML/CSS "+40 anos"
│   │   ├── FaqSection.tsx             # Acordeão acessível de Perguntas Frequentes na Home
│   │   ├── FloatingWhatsApp.tsx       # Botão flutuante com ícone vetorial oficial
│   │   ├── Footer.tsx                 # Rodapé institucional, atalhos e horários
│   │   ├── HeroSection.tsx            # Hero 1440px com CTAs de agendamento e resultados
│   │   ├── InsurancesSection.tsx      # Marquee contínuo automático dos 15 convênios
│   │   ├── InteractiveModal.tsx       # Modal acessível (contato e detalhes das unidades com Maps)
│   │   ├── Navbar.tsx                 # Barra fixa 1440px e menu mobile acessível
│   │   ├── ParallaxReveal.tsx         # Animações sutis de entrada com suporte a reduced-motion
│   │   ├── SaoLucasLogo.tsx           # Logomarca oficial do laboratório
│   │   ├── ServicesSection.tsx        # Cards interativos "Veja como podemos ajudar"
│   │   ├── TestimonialsSection.tsx    # Avaliações verificadas de pacientes no Google
│   │   ├── UnitsSection.tsx           # Cards Matriz e Shopping Várzea com endereço na Home
│   │   └── WhatsAppIcon.tsx           # Ícone SVG oficial do WhatsApp
│   ├── data/
│   │   ├── examsManual.ts             # 361 exames laboratoriais higienizados de saolucas.net/site/exames/
│   │   ├── saoLucasData.ts            # Rotas, unidades, Maps, FAQ, filtros e validações puras
│   │   └── saoLucasData.test.ts       # Testes unitários (node:test)
│   ├── hooks/
│   │   └── useDialogA11y.ts           # Bloqueio de rolagem, inert, Esc e restauração de foco
│   ├── App.tsx                        # Orquestração de rotas, lazy-loading de /exames e modais
│   └── index.css                      # Tokens Tailwind v4, Manrope e transições
├── index.html
├── LICENSE
├── package.json
├── README.md
├── README.en.md
├── tsconfig.json
└── vercel.json                        # Rewrite SPA para deploy na Vercel
```

### Executando Localmente

```bash
# Instalar dependências
npm install

# Rodar servidor de desenvolvimento (http://localhost:3000)
npm run dev

# Verificar tipagem, rodar testes unitários e gerar build de produção
npm run lint
npm test
npm run build
```

---

## Licença

Projeto pessoal de portfólio sob licença [`MIT`](./LICENSE).
