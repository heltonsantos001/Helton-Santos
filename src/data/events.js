import photo01 from '../assets/events/devfast-gdg-recife-2026/01-totem-devfest.webp'
import photo02 from '../assets/events/devfast-gdg-recife-2026/02-auditorio-abertura.webp'
import photo03 from '../assets/events/devfast-gdg-recife-2026/03-porto-digital.webp'
import photo04 from '../assets/events/devfast-gdg-recife-2026/04-comunidade-entrada.webp'
import photo05 from '../assets/events/devfast-gdg-recife-2026/05-mural-recife.webp'
import photo06 from '../assets/events/devfast-gdg-recife-2026/06-networking-corredor.webp'
import photo07 from '../assets/events/devfast-gdg-recife-2026/07-networking-externo.webp'
import photo08 from '../assets/events/devfast-gdg-recife-2026/08-palestra-1bit-llms.webp'
import photo09 from '../assets/events/devfast-gdg-recife-2026/09-palestra-orquestracao-agents.webp'
import photo10 from '../assets/events/devfast-gdg-recife-2026/10-palestra-sala-gdg.webp'
import photo11 from '../assets/events/devfast-gdg-recife-2026/11-totem-programacao.webp'
import ggti01 from '../assets/events/ggti-conectar-2024/01-backdrop-ggti-conecta.webp'
import ggti02 from '../assets/events/ggti-conectar-2024/02-painel-evento.webp'
import ggti03 from '../assets/events/ggti-conectar-2024/03-registro-credencial.webp'
import ggti04 from '../assets/events/ggti-conectar-2024/04-retrato-backdrop.webp'
import recnplay01 from '../assets/events/recnplay/01-portal-recnplay.webp'
import recnplay02 from '../assets/events/recnplay/02-entrada-festival.webp'
import recnplay03 from '../assets/events/recnplay/03-boas-vindas-porto-digital.webp'
import recnplay04 from '../assets/events/recnplay/04-marco-zero-recife.webp'
import recnplay05 from '../assets/events/recnplay/05-ponte-bairro-do-recife.webp'
import recnplay06 from '../assets/events/recnplay/06-cultura-inovacao.webp'

/**
 * Edit this list to add real technology events:
 * - `images`: optional array of event photos (`{ src, alt }` or image paths/URLs).
 * - `imageUrl`: single cover photo fallback (when `images` and `imageUrl` are empty, renders an image skeleton).
 * - `title`: event title.
 * - `description`: event description.
 * - `tag`: optional short badge label (e.g. 'Palestra', 'Workshop', 'Comunidade').
 * - `date`: optional date string (when empty, renders a compact skeleton pill).
 * - `location`: optional venue/city string (when empty, renders a compact skeleton bar).
 */
export const EVENTS_DATA = [
  {
    id: 'devfast-gdg-recife-2026',
    number: '01',
    tag: 'Comunidade GDG',
    date: '2026',
    location: 'Porto Digital, Recife - PE',
    imageUrl: photo01,
    images: [
      {
        src: photo01,
        alt: 'Helton Santos ao lado do totem do DevFest Recife promovido pelo Google Developer Groups',
      },
      {
        src: photo02,
        alt: 'Auditório com telão de abertura do DevFest Recife - PE Google Developer Groups',
      },
      {
        src: photo03,
        alt: 'Painel do Porto Digital no espaço do evento em Recife',
      },
      {
        src: photo04,
        alt: 'Helton Santos com participantes e criadores de conteúdo na entrada do evento',
      },
      {
        src: photo05,
        alt: 'Helton Santos com participante em frente ao mural ilustrado de Recife',
      },
      {
        src: photo06,
        alt: 'Networking nos corredores do evento no Porto Digital',
      },
      {
        src: photo07,
        alt: 'Registro de networking na área externa do evento',
      },
      {
        src: photo08,
        alt: 'Palestra sobre 1-bit LLMs rodando no navegador',
      },
      {
        src: photo09,
        alt: 'Palestra sobre orquestração de agents com Kubernetes, MCP Tools e observabilidade',
      },
      {
        src: photo10,
        alt: 'Apresentação em uma das trilhas do evento do GDG Recife',
      },
      {
        src: photo11,
        alt: 'Helton Santos ao lado do totem com a programação do DevFest Recife, PE',
      },
    ],
    title: 'DevFast - GDG Google developer Groups Recife 2026',
    description:
      'Participação no evento do Google Developer Groups Recife no Porto Digital, com palestras sobre LLMs no navegador, orquestração de agentes, engenharia de software e muito networking com a comunidade local.',
  },
  {
    id: 'ggti-conectar-2024',
    number: '02',
    tag: 'GGTI-PE / Evento Tech',
    date: 'Nov 2024',
    location: 'Novotel Recife Marina, Recife - PE',
    imageUrl: ggti01,
    images: [
      {
        src: ggti01,
        alt: 'Helton Santos em frente ao painel do GGTI Conecta 2024 em Recife',
      },
      {
        src: ggti02,
        alt: 'Helton Santos ao lado do painel completo de patrocinadores e realização do GGTI Conecta 2024',
      },
      {
        src: ggti03,
        alt: 'Helton Santos exibindo a credencial do evento GGTI Conecta 2024',
      },
      {
        src: ggti04,
        alt: 'Registro fotográfico no backdrop oficial do GGTI Conecta 2024 no Recife',
      },
    ],
    title: 'GGTI Conectar 2024',
    description:
      'Encontro anual promovido pelo GGTI-PE (Grupo de Gestores de Tecnologia da Informação de Pernambuco) no Recife, reunindo líderes, gestores e especialistas de TI na edição de 20 anos do grupo para debates sobre transformação digital, inteligência artificial, cibersegurança, computação quântica e networking.',
  },
  {
    id: 'recnplay',
    number: '03',
    tag: 'Festival Porto Digital',
    date: 'Outubro',
    location: 'Bairro do Recife, Recife - PE',
    imageUrl: recnplay01,
    images: [
      {
        src: recnplay01,
        alt: "Helton Santos em frente ao portal principal do festival REC'n'Play no Bairro do Recife",
      },
      {
        src: recnplay02,
        alt: "Entrada do REC'n'Play com público circulando pelo ecossistema do Porto Digital",
      },
      {
        src: recnplay03,
        alt: "Helton Santos celebrando no portal de boas-vindas do REC'n'Play no Recife Antigo",
      },
      {
        src: recnplay04,
        alt: 'Helton Santos no Marco Zero com o Parque das Esculturas ao fundo durante o festival',
      },
      {
        src: recnplay05,
        alt: "Estandarte oficial do REC'n'Play na ponte de acesso ao Bairro do Recife ao entardecer",
      },
      {
        src: recnplay06,
        alt: "Intervenção cultural combinando tradição pernambucana e inovação no REC'n'Play",
      },
    ],
    title: "REC'n'Play",
    description:
      'Festival gratuito de tecnologia, inovação, cultura e negócios realizado pelo Porto Digital em parceria com o Sebrae-PE no Bairro do Recife, reunindo palestras, workshops, experiências interativas e conexões por todo o Recife Antigo.',
  },
]
