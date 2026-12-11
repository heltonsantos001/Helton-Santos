import meuMundoDeRecortesImg from '../assets/projects/meu-mundo-de-recortes.jpg'
import conversorImagensImg from '../assets/projects/conversor-imagens.png'
import felipeDantasLpImg from '../assets/projects/felipe-dantas-lp.jpg'
import volltaDownloadImg from '../assets/projects/vollta-download.png'
import volltaAdminDashboardImg from '../assets/projects/vollta-admin-dashboard.png'
import volltaAdminLoginImg from '../assets/projects/vollta-admin-login.png'

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'Todos' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'frontend', label: 'Front-end' },
]

/**
 * Edit this list to customize images, titles, summaries, detailed project info,
 * stack icons, and repository/demo URLs.
 * Empty `imageUrl` renders a clean image skeleton; empty `moreInfo` sections fall back to Lorem ipsum.
 */
export const PROJECTS_DATA = [
  {
    id: 'meu-mundo-de-recortes',
    number: '01',
    category: 'fullstack',
    categoryLabel: 'Full Stack',
    accent: 'sky',
    imageUrl: meuMundoDeRecortesImg,
    title: 'Meu Mundo de Recortes — Loja Digital de PDFs',
    summary:
      'E-commerce completo para venda de materiais educativos e imagens em PDF digital prontas para imprimir, com busca por tema, kits promocionais, pré-visualização e entrega digital.',
    highlights: [
      'Front-end responsivo em React, Vite, JavaScript e Tailwind CSS',
      'Back-end em Node.js e Express utilizando JavaScript e TypeScript',
      'Persistência relacional em PostgreSQL para catálogo, kits e pedidos',
    ],
    moreInfo: {
      context:
        'Loja virtual criada para facilitar a busca e compra de imagens em PDF para tarefas escolares, recortes e atividades infantis, reunindo temas, kits e categoria em inglês em um só lugar.',
      architecture:
        'Interface construída com React, Vite e Tailwind CSS conectada a uma API em Node.js com Express (JavaScript e TypeScript) e banco de dados PostgreSQL para gerenciamento de materiais, kits e carrinho.',
      deliverables:
        'Vitrine com busca por descoberta, filtros de materiais e kits, seção "Por dentro do PDF", carrinho de compras e fluxo completo de loja digital em produção.',
    },
    meta: ['Em produção', 'E-commerce de PDF Digital', 'Full Stack'],
    techs: [
      { id: 'react', name: 'React' },
      { id: 'vite', name: 'Vite' },
      { id: 'tailwindcss', name: 'Tailwind CSS' },
      { id: 'javascript', name: 'JavaScript' },
      { id: 'typescript', name: 'TypeScript' },
      { id: 'nodejs', name: 'Node.js' },
      { id: 'express', name: 'Express' },
      { id: 'postgresql', name: 'PostgreSQL' },
    ],
    repoUrl: '',
    demoUrl: 'https://meumundoderecortes.com.br/',
  },
  {
    id: 'conversor-imagens',
    number: '02',
    category: 'frontend',
    categoryLabel: 'Front-end',
    accent: 'emerald',
    imageUrl: conversorImagensImg,
    title: 'Conversão de Imagens Rápida e Eficiente',
    summary:
      'Projeto criado durante o estágio para substituir a ferramenta utilizada na empresa que possuía limite gratuito, oferecendo a toda a equipe um conversor interno ilimitado entre WEBP, PNG e JPEG.',
    highlights: [
      'Interface direta em HTML e CSS com listagem e pré-visualização das imagens selecionadas',
      'Lógica em JavaScript para seleção de formato por item (WEBP, PNG e JPEG) e disparo da conversão',
      'Substituiu a ferramenta com limite gratuito, liberando conversões ilimitadas para toda a empresa',
    ],
    moreInfo: {
      context:
        'Durante o estágio, o sistema utilizado para conversão de imagens tinha um limite gratuito que interrompia a rotina do time. Desenvolvi esta solução própria para remover essa barreira e atender toda a empresa sem limites.',
      architecture:
        'Aplicação web desenvolvida com HTML, CSS e JavaScript para seleção de imagens, exibição em cards com miniatura, escolha do formato de destino (WEBP, PNG ou JPEG) e conversão rápida.',
      deliverables:
        'Ferramenta interna funcional adotada pelos colaboradores da empresa, entregando conversões ilimitadas de forma simples e rápida.',
    },
    meta: ['Projeto de estágio', 'Uso interno ilimitado', 'Front-end'],
    techs: [
      { id: 'html', name: 'HTML' },
      { id: 'css', name: 'CSS' },
      { id: 'javascript', name: 'JavaScript' },
    ],
    repoUrl: '',
    demoUrl: 'https://conversor-five-sand.vercel.app/',
  },
  {
    id: 'felipe-dantas-lp',
    number: '03',
    category: 'frontend',
    categoryLabel: 'Front-end',
    accent: 'emerald',
    imageUrl: felipeDantasLpImg,
    title: 'Felipe Dantas — Landing Page',
    summary:
      'Landing page desenvolvida em React, Vite e Tailwind CSS para pré-candidato a deputado estadual, reunindo apresentação institucional, trajetória, missão e canais de redes sociais em uma navegação direta.',
    highlights: [
      'Interface desenvolvida em React, Vite e Tailwind CSS com identidade visual própria e leitura clara',
      'Navegação por seções (Início, Missão, Redes Sociais e Conheça) com bloco biográfico em destaque',
      'Publicação em produção na Vercel para acesso rápido e divulgação online',
    ],
    moreInfo: {
      context:
        'Landing page criada para apresentar a trajetória, formação e propósitos do pré-candidato a deputado estadual Felipe Dantas aos eleitores e visitantes.',
      architecture:
        'Interface componentizada em React com build em Vite e estilização em Tailwind CSS, estruturada com barra de navegação superior, retrato em destaque, texto de apresentação e atalhos para missão e redes sociais.',
      deliverables:
        'Página institucional publicada em produção na Vercel para apresentação pública e direcionamento aos canais do pré-candidato.',
    },
    meta: ['Em produção', 'Landing Page', 'Front-end'],
    techs: [
      { id: 'react', name: 'React' },
      { id: 'vite', name: 'Vite' },
      { id: 'tailwindcss', name: 'Tailwind CSS' },
    ],
    repoUrl: '',
    demoUrl: 'https://felipe-dantas.vercel.app/',
  },
  {
    id: 'vollta-download',
    number: '04',
    category: 'frontend',
    categoryLabel: 'Front-end',
    accent: 'sky',
    imageUrl: volltaDownloadImg,
    title: 'Vollta — Página de Download do App',
    summary:
      'Site desenvolvido em HTML, CSS e JavaScript para download de um projeto de aplicativo de assistência veicular sob demanda, apresentando a proposta do app, prévia visual em smartphone e acesso direto ao APK para Android.',
    highlights: [
      'Estrutura desenvolvida em HTML, CSS e JavaScript com foco em conversão e clareza visual',
      'Seção principal com prévia interativa da interface do aplicativo (mapa e status do guincho)',
      'Fluxo dedicado para download do APK Android com orientações de instalação para usuários',
    ],
    moreInfo: {
      context:
        'Página criada para divulgar e disponibilizar o download do aplicativo Vollta, voltado para solicitação rápida de guincho e assistência veicular sob demanda.',
      architecture:
        'Interface construída com HTML, CSS e JavaScript, combinando cabeçalho direto, chamada principal, botões de download e guia de instalação com mockup visual do aplicativo.',
      deliverables:
        'Site publicado na Vercel reunindo apresentação do aplicativo, informações do pacote Android (APK) e acesso imediato ao download.',
    },
    meta: ['Em produção', 'Download de App', 'Front-end'],
    techs: [
      { id: 'html', name: 'HTML' },
      { id: 'css', name: 'CSS' },
      { id: 'javascript', name: 'JavaScript' },
    ],
    repoUrl: '',
    demoUrl: 'https://tow-truck-download.vercel.app/',
  },
  {
    id: 'vollta-admin',
    number: '05',
    category: 'fullstack',
    categoryLabel: 'Full Stack',
    accent: 'sky',
    imageUrl: volltaAdminDashboardImg,
    imageFit: 'contain',
    images: [
      {
        src: volltaAdminDashboardImg,
        alt: 'Vollta Painel Administrativo — Dashboard em tempo real',
      },
      {
        src: volltaAdminLoginImg,
        alt: 'Vollta Painel Administrativo — Tela de login',
      },
    ],
    title: 'Vollta — Painel Administrativo',
    summary:
      'Painel administrativo completo para gerenciar toda a operação do aplicativo Vollta, centralizando prestadores, clientes, chamados, corridas, guinchos, carteira digital, saques, reembolsos, cupons e promoções.',
    highlights: [
      'Front-end em Next.js, React, TypeScript, JavaScript e Tailwind CSS com tema claro/escuro e dashboard ao vivo',
      'Gestão de operação (prestadores, clientes, chamados, corridas, guinchos e mapa) e financeiro (carteira digital, saques, reembolsos e pagamentos)',
      'Integrado a uma API back-end desenvolvida em .NET e C# com autenticação administrativa',
    ],
    moreInfo: {
      context:
        'Sistema web criado para administrar ponta a ponta toda a operação de assistência veicular e guincho do aplicativo Vollta em um único painel.',
      architecture:
        'Interface construída com Next.js, React, TypeScript, JavaScript e Tailwind CSS conectada a uma API em .NET com C# para controle operacional, financeiro e de crescimento.',
      deliverables:
        'Autenticação de administrador, dashboard com indicadores e gráficos por status, além de módulos completos de Operação, Financeiro e Crescimento.',
    },
    meta: ['Painel Admin', 'API .NET', 'Full Stack'],
    techs: [
      { id: 'nextjs', name: 'Next.js' },
      { id: 'react', name: 'React' },
      { id: 'typescript', name: 'TypeScript' },
      { id: 'tailwindcss', name: 'Tailwind CSS' },
      { id: 'javascript', name: 'JavaScript' },
      { id: 'dotnet', name: '.NET' },
      { id: 'csharp', name: 'C#' },
    ],
    repoUrl: '',
    demoUrl: '',
  },
]
