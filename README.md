<div align="center">

<h1>Laboratório São Lucas — Redesign Web Experience</h1>

<p>
  <strong>Qualidade, tecnologia e acolhimento para uma vida mais saudável.</strong><br />
  Redesign completo do site institucional do Laboratório São Lucas (Teresópolis/RJ), evoluindo a presença digital do site legado em <a href="https://saolucas.net/site/">saolucas.net/site</a> para uma arquitetura moderna em React + TypeScript em container de <code>1440px</code>, tipografia <strong>Manrope</strong> e Motion UI.
</p>

<p>
  <strong>Português</strong> · <a href="./README.en.md">English</a>
</p>

<p>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-26347A?style=for-the-badge&logo=react&logoColor=2BB0ED" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-Strict-26347A?style=for-the-badge&logo=typescript&logoColor=2BB0ED" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-26347A?style=for-the-badge&logo=tailwindcss&logoColor=2BB0ED" alt="Tailwind CSS v4" /></a>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-8-26347A?style=for-the-badge&logo=vite&logoColor=FFFFFF" alt="Vite" /></a>
  <a href="https://motion.dev/"><img src="https://img.shields.io/badge/Motion-12-26347A?style=for-the-badge&logo=framer&logoColor=FFFFFF" alt="Motion" /></a>
  <a href="https://www.figma.com/"><img src="https://img.shields.io/badge/Figma-Prototype-26347A?style=for-the-badge&logo=figma&logoColor=2BB0ED" alt="Figma" /></a>
</p>

<p>
  <a href="#contexto-do-redesign">Contexto do Redesign</a> ·
  <a href="#antes-vs-depois">Antes vs. Depois</a> ·
  <a href="#do-figma-ao-código">Do Figma ao Código</a> ·
  <a href="#stack--performance">Stack & Performance</a> ·
  <a href="#executando-localmente">Executando Localmente</a>
</p>

</div>

---

## Contexto do Redesign

O **Laboratório São Lucas** atua em Teresópolis/RJ desde 1980 em medicina diagnóstica, atendendo pacientes presenciais, coleta domiciliar e convênios. Este projeto de portfólio nasce como um **redesign completo do site anterior oficial ([saolucas.net/site](https://saolucas.net/site/))**, originalmente construído em WordPress/Divi.

A proposta foi modernizar a experiência visual e a velocidade de navegação sem perder o patrimônio informativo da marca:
- **Home redesenhada em `1440px`:** estruturada a partir do protótipo navegável no Figma, destacando equipe, história (+40 anos de experiência), atalhos rápidos de serviço, convênios aceitos em marquee contínuo, unidades e avaliações reais do Google.
- **Preservação integral do conteúdo oficial:** migração completa das páginas de `Sobre nós`, `Unidades`, `Coleta domiciliar`, `Convênios` (15 planos aceitos), `Resultados` (portais LisNet e Shift) e do **Manual de Exames completo ([saolucas.net/site/exames/](https://saolucas.net/site/exames/))**, com **370 exames laboratoriais** indexados de A a V.

---

## Antes vs. Depois

| Dimensão | Site Legado (`saolucas.net/site/`) | Novo Redesign (`React + Vite + Tailwind v4`) |
| :--- | :--- | :--- |
| **Plataforma & Stack** | WordPress + Divi builder com carregamento acoplado de página inteira | SPA em **React 19 + TypeScript + Vite 8** com code splitting (`React.lazy` em `/exames`) |
| **Catálogo de Exames** | Página única estática de 700 KB com 370 exames empilhados sem filtro instantâneo | Página dedicada `/exames` com **busca em tempo real**, **índice A–V**, acordes acessíveis e tabela estruturada (*Material, Sinônimo, Método, Prazo, Coleta, Interpretação e Referência*) |
| **Hierarquia Visual & Largura** | Layout WordPress clássico com blocos fragmentados | Grade consistente em **`1440px`**, tipografia única **Manrope**, alto contraste e fotografia real das unidades e equipe |
| **Fluxos de Conversão** | Links simples sem validação prévia | Formulário validado de coleta domiciliar com mensagem formatada pronta para WhatsApp e modal interativo acessível (`Esc` e foco) |
| **Unidades & Convênios** | Listagem textual com unidade legada desatualizada | Destaque visual limpo para as duas unidades ativas (**Matriz** e **Shopping Várzea**) + carrossel contínuo com os 15 convênios aceitos |

---

## Do Figma ao Código

### Paleta de Cores

| Token | Hex | Aplicação na Interface |
| :--- | :--- | :--- |
| **Royal Indigo** | `#26347A` | Hero principal, barra de navegação e cabeçalhos internos |
| **Midnight Navy** | `#081130` | Faixa superior da seção *Veja como podemos ajudar* e superfícies escuras |
| **Sky Cyan** | `#2BB0ED` | Botões primários, kickers editoriais, ícones de serviço e setas direcionais |
| **Ice Blue** | `#E1F2FE` | Cards de navegação rápida com alto contraste para leitura |
| **WhatsApp Green** | `#1A9E52` | Botão flutuante e links diretos com ícone oficial do WhatsApp |

### Tipografia e Decisões Visuais

- **Família tipográfica única:** fonte **Manrope** (`300` a `800`) carregada via Google Fonts e configurada em `@theme` (`--font-sans` e `--font-display`) no `src/index.css`.
- **Container de `1440px`:** todas as seções, páginas internas e barra de navegação utilizam `max-w-[1440px]`.
- **Composição técnica HTML/CSS:** o recorte da fotografia institucional com o bloco **+40 anos de experiência** na seção *Sobre nós* é construído diretamente em HTML, CSS e `<clipPath>` SVG vetorial para nitidez em qualquer resolução.
- **Alinhamento numérico (`tabular-nums`):** aplicado em telefones, horários, registros profissionais e valores de referência dos exames.

---

## Stack & Performance

### Tecnologias e Ferramentas

- **Interface & Rotas:** React 19 + TypeScript com navegação SPA sincronizada à URL (`/`, `/sobre`, `/unidades`, `/exames`, `/coleta-domiciliar`, `/convenios`, `/resultados`).
- **Estilização:** Tailwind CSS v4 (`@tailwindcss/vite`) com tokens tipográficos em `src/index.css`.
- **Animações:** Motion (`motion/react`) respeitando `prefers-reduced-motion` (`<MotionConfig reducedMotion="user">`).
- **Qualidade & Testes:** funções puras de roteamento, filtro de exames/convênios e validação isoladas em `src/data/saoLucasData.ts` e verificadas com `node:test` (`npm test`).

### Estrutura de Pastas

```text
laboratorio-sao-lucas/
├── src/
│   ├── assets/sao-lucas/          # Logos oficiais, fotos da equipe/unidades e 15 convênios
│   ├── components/
│   │   ├── pages/                 # Páginas internas (Sobre, Unidades, Exames, Coleta, Convênios, Resultados)
│   │   ├── AboutSection.tsx       # Seção Sobre Nós com recorte SVG vetorial +40 anos em HTML/CSS
│   │   ├── FloatingWhatsApp.tsx   # Botão flutuante Fale conosco
│   │   ├── Footer.tsx             # Rodapé institucional, atalhos e horários
│   │   ├── HeroSection.tsx        # Hero 1440px com foto em altura total e CTA WhatsApp
│   │   ├── InsurancesSection.tsx  # Carrossel automático contínuo de convênios
│   │   ├── InteractiveModal.tsx   # Modal acessível para dicas, contato e detalhes da unidade
│   │   ├── Navbar.tsx             # Barra fixa 1440px com menu mobile
│   │   ├── ParallaxReveal.tsx     # Wrapper sutil de entrada por rolagem (Motion UI)
│   │   ├── SaoLucasLogo.tsx       # Renderização da logomarca oficial
│   │   ├── ServicesSection.tsx    # Cards "Veja como podemos ajudar"
│   │   ├── TestimonialsSection.tsx# Avaliações de pacientes no Google
│   │   ├── UnitsSection.tsx       # Cards Matriz e Shopping Várzea na Home
│   │   └── WhatsAppIcon.tsx       # Ícone vetorial oficial do WhatsApp
│   ├── data/
│   │   ├── examsManual.ts         # 370 exames migrados de saolucas.net/site/exames/ (A–V)
│   │   ├── saoLucasData.ts        # Catálogo, rotas, unidades, convênios e validações puras
│   │   └── saoLucasData.test.ts   # Testes unitários (node:test)
│   ├── App.tsx                    # Roteamento, lazy-loading de /exames e modais
│   └── index.css                  # Tokens Tailwind v4, Manrope e regras de animação
├── index.html
├── LICENSE
├── metadata.json
├── package.json
├── README.md
└── README.en.md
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
