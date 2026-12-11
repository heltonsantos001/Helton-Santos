<div align="center">

# Helton Santos — Portfólio

**Computer Engineering Student & Full Stack Developer**  
*Construindo experiências através da tecnologia.*

![React](https://img.shields.io/badge/React-19-0D1017?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-8-0D1017?style=for-the-badge&logo=vite&logoColor=646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0D1017?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![Motion](https://img.shields.io/badge/Motion-Animations-0D1017?style=for-the-badge&logo=framer&logoColor=white)

<br />

<img src="./docs/preview.jpg" alt="Apresentação do Portfólio de Helton Santos" width="100%" />

</div>

---

## Sobre o Projeto

Este repositório contém o código-fonte do meu **portfólio pessoal**, desenvolvido para apresentar minha trajetória na área de tecnologia, minha formação em **Engenharia da Computação**, os projetos que construí (Full Stack e Front-end) e minha participação em eventos da comunidade tech em Recife.

O layout combina estética editorial minimalista, suporte completo a **tema claro e escuro** e animações fluidas focadas em responsividade para desktop e mobile.

---

## Seções e Funcionalidades

- **Barra de Navegação & Tema (`Navbar`)**  
  Cabeçalho fixo translúcido com alternância de tema claro/escuro persistida em `localStorage` e menu mobile animado que fecha automaticamente ao rolar a página.

- **Apresentação (`Hero` & `SpotlightPortrait`)**  
  Seção inicial com retrato em destaque, efeito de spotlight interativo, camadas de profundidade com ícones de tecnologias e plano de fundo geométrico (`ArchitecturalBackdrop`).

- **Sobre Mim & Stack Técnica (`About` & `StackExplorer`)**  
  Resumo da formação em Engenharia da Computação (6º período) e visão organizada das ferramentas com que trabalho:
  - **Back-end & APIs:** `.NET`, `C#`, `Java`, `Python`, `Node.js`
  - **Front-end:** `React`, `JavaScript`, `TypeScript`, `Tailwind CSS`, `Vite`
  - **Dados & Infraestrutura:** `PostgreSQL`, `MySQL`, `Docker`, `Linux`, `AWS`, `Git`

- **Projetos (`Projects`)**  
  Vitrine interativa com filtro por categoria (**Todos**, **Full Stack** e **Front-end**), carrossel de telas e abas detalhando contexto, arquitetura e entregas:
  - **01 — Meu Mundo de Recortes:** E-commerce Full Stack de PDFs digitais (`React`, `Vite`, `Tailwind CSS`, `Node.js`, `Express`, `TypeScript`, `PostgreSQL`).
  - **02 — Conversão de Imagens Rápida e Eficiente:** Ferramenta web para conversão ilimitada entre `WEBP`, `PNG` e `JPEG` (`HTML`, `CSS`, `JavaScript`).
  - **03 — Felipe Dantas — Landing Page:** Página institucional responsiva (`React`, `Vite`, `Tailwind CSS`).
  - **04 — Vollta — Página de Download do App:** Landing page dedicada ao download do aplicativo Android (`HTML`, `CSS`, `JavaScript`).
  - **05 — Vollta — Painel Administrativo:** Dashboard administrativo operacional e financeiro integrado a API `.NET` (`Next.js`, `React`, `TypeScript`, `Tailwind CSS`, `.NET`, `C#`).

- **Eventos de Tecnologia (`Events`)**  
  Galeria interativa com troca de eventos, navegação por miniaturas, suporte a gestos touch no mobile e modal em tela cheia (`EventGalleryModal`) reunindo registros do **DevFast — GDG Recife 2026**, **GGTI Conectar 2024** e **REC'n'Play**.

- **Contato (`Footer`)**  
  Cópia rápida de e-mail com feedback visual, atalho direto para WhatsApp e links para redes sociais.

---

## Tecnologias Utilizadas

| Tecnologia | Finalidade |
| --- | --- |
| **React 19** | Construção da interface componentizada |
| **Vite 8** | Bundler e servidor de desenvolvimento |
| **Tailwind CSS v4** | Estilização utilitária e suporte a Dark Mode |
| **Motion** | Transições, revelação de seções e animações interativas |
| **Lucide React** | Iconografia da interface |
| **ESLint** | Padronização e análise estática do código |

---

## Estrutura do Projeto

```text
portfolio/
├── docs/
│   └── preview.jpg          # Imagem de apresentação usada no README
├── public/
│   ├── favicon.png          # Favicon circular com retrato
│   ├── apple-touch-icon.png # Ícone para dispositivos Apple
│   └── icons.svg
├── src/
│   ├── assets/              # Imagens de perfil, projetos e eventos
│   ├── components/          # Componentes de UI (Navbar, Hero, About, Projects, Events, Footer)
│   ├── data/                # Dados estruturados (projects.js, events.js, contact.js)
│   ├── hooks/               # Hook de gerenciamento de tema (useTheme.js)
│   ├── sections/            # Seções principais da página
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

---

## Como Executar Localmente

### Pré-requisitos

- **Node.js** (versão LTS recomendada)
- **npm**

### Passo a passo

```bash
# 1. Clone o repositório
git clone <url-do-repositorio>

# 2. Acesse a pasta do projeto
cd portfolio

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

### Scripts Disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor local de desenvolvimento com Vite |
| `npm run build` | Gera o build otimizado de produção na pasta `dist/` |
| `npm run preview` | Visualiza localmente o build de produção |
| `npm run lint` | Executa o ESLint em todo o projeto |

---

## Contato

- **Localização:** Recife, PE — Brasil
- **E-mail:** [heltonsanto001@gmail.com](mailto:heltonsanto001@gmail.com)
- **GitHub:** [@heltonsantos001](https://github.com/heltonsantos001)
- **LinkedIn:** [in/helton-santos001](https://www.linkedin.com/in/helton-santos001/)
- **Instagram:** [@heltonsantos05](https://www.instagram.com/heltonsantos05/)
- **TikTok:** [@heltonsantos.dev](https://www.tiktok.com/@heltonsantos.dev)
