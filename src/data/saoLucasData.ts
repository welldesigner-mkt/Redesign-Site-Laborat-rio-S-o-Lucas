export type PageRoute =
  | 'home'
  | 'sobre'
  | 'unidades'
  | 'exames'
  | 'coleta-domiciliar'
  | 'convenios'
  | 'resultados';

export type ModalKind = 'exames' | 'dicas' | 'contato' | 'unidade';

export interface NavItem {
  id: string;
  label: string;
  action:
    | { type: 'route'; route: PageRoute }
    | { type: 'modal'; modal: Exclude<ModalKind, 'unidade'> };
}

export interface ServiceCard {
  id: string;
  title: string;
  icon: 'clipboard' | 'home' | 'mapPin' | 'heartPulse' | 'creditCard';
  imageSrc: string;
  imageAlt: string;
  action:
    | { type: 'route'; route: PageRoute }
    | { type: 'modal'; modal: Exclude<ModalKind, 'unidade'> };
}

export interface InsurancePartner {
  id: string;
  name: string;
  logoSrc: string;
  category: 'Nacional' | 'Regional' | 'Corporativo';
}

export interface LabUnit {
  id: string;
  name: string;
  imageSrc?: string;
  imageAlt: string;
  address: string;
  neighborhood: string;
  hoursWeek: string;
  hoursSat: string;
  phone: string;
  description: string;
  highlights: string[];
}

export interface GoogleReview {
  id: string;
  author: string;
  initials: string;
  avatarBg: string;
  avatarSrc: string;
  relativeDate: string;
  rating: number;
  text: string;
}

export interface ExamItem {
  id: string;
  name: string;
  category: 'Rotina' | 'Hormonal' | 'Cardiologia' | 'Preventivo';
  fasting: string;
  turnaround: string;
  prepTip: string;
}

export interface HealthTip {
  id: string;
  title: string;
  summary: string;
  guidance: string;
}

export interface CompanyValue {
  title: string;
  description: string;
}

export const WHATSAPP_NUMBER = '5521989210646';
export const WHATSAPP_DEFAULT_URL =
  'https://api.whatsapp.com/send?phone=5521989210646&text=Ol%C3%A1!%20Gostaria%20de%20mais%20informa%C3%A7%C3%B5es.';
export const WHATSAPP_COLETA_URL =
  'https://api.whatsapp.com/send?phone=5521989210646&text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20de%20coleta%20domiciliar.';
export const INSTAGRAM_URL = 'https://www.instagram.com/laboratorio.saolucas/';
export const YOUTUBE_URL = 'https://www.youtube.com/@laboratoriosaolucas8173/shorts';
export const LISNET_PORTAL_URL = 'https://saolucas.lisnet.com.br/laudos/';
export const SHIFT_PORTAL_URL =
  'https://saolucasteresopolis.shiftcloud.com.br/shift/lis/saolucasteresopolis/elis/s01.iu.web.Login.cls';

export const LOGO_WHITE = '/src/assets/sao-lucas/logo-rodape.png';
export const LOGO_DARK = '/src/assets/sao-lucas/logo-escuro.png';
export const HERO_IMAGE = '/src/assets/sao-lucas/hero-equipe.jpg';
export const ABOUT_HOME_IMAGE = '/src/assets/sao-lucas/sobre-recepcao.jpg';
export const ABOUT_IMAGE = '/src/assets/sao-lucas/sobre.png';
export const VIVIANE_IMAGE = '/src/assets/sao-lucas/viviane-maciel.jpg';
export const COLETA_IMAGE = '/src/assets/sao-lucas/card-coleta.jpg';

export const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  sobre: '/sobre',
  unidades: '/unidades',
  exames: '/exames',
  'coleta-domiciliar': '/coleta-domiciliar',
  convenios: '/convenios',
  resultados: '/resultados',
};

export function parseRouteFromPath(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '').replace(/\.html$/i, '') || '/';
  switch (clean) {
    case '/sobre':
      return 'sobre';
    case '/unidades':
      return 'unidades';
    case '/exames':
      return 'exames';
    case '/coleta-domiciliar':
      return 'coleta-domiciliar';
    case '/convenios':
      return 'convenios';
    case '/resultados':
      return 'resultados';
    default:
      return 'home';
  }
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'sobre', label: 'Sobre nós', action: { type: 'route', route: 'sobre' } },
  { id: 'unidades', label: 'Unidades', action: { type: 'route', route: 'unidades' } },
  { id: 'exames', label: 'Exames', action: { type: 'route', route: 'exames' } },
  { id: 'dicas', label: 'Dicas', action: { type: 'modal', modal: 'dicas' } },
  {
    id: 'coleta',
    label: 'Coleta Domiciliar',
    action: { type: 'route', route: 'coleta-domiciliar' },
  },
  { id: 'resultados', label: 'Resultados', action: { type: 'route', route: 'resultados' } },
  { id: 'convenios', label: 'Convênios', action: { type: 'route', route: 'convenios' } },
];

export const SERVICE_CARDS: ServiceCard[] = [
  {
    id: 'resultados',
    title: 'Resultados de Exames',
    icon: 'clipboard',
    imageSrc: '/src/assets/sao-lucas/card-resultados.jpg',
    imageAlt: 'Biomédica analisando amostras no microscópio do Laboratório São Lucas',
    action: { type: 'route', route: 'resultados' },
  },
  {
    id: 'coleta',
    title: 'Coleta Domiciliar',
    icon: 'home',
    imageSrc: '/src/assets/sao-lucas/card-coleta.jpg',
    imageAlt: 'Profissional do Laboratório São Lucas ao lado do carro de coleta domiciliar',
    action: { type: 'route', route: 'coleta-domiciliar' },
  },
  {
    id: 'unidades',
    title: 'Nossas unidades',
    icon: 'mapPin',
    imageSrc: '/src/assets/sao-lucas/card-unidades.jpg',
    imageAlt: 'Recepção da unidade Matriz do Laboratório São Lucas',
    action: { type: 'route', route: 'unidades' },
  },
  {
    id: 'exames',
    title: 'Exames',
    icon: 'heartPulse',
    imageSrc: '/src/assets/sao-lucas/card-exames.jpg',
    imageAlt: 'Profissional de saúde com tubo de coleta de sangue para análise clínica',
    action: { type: 'route', route: 'exames' },
  },
  {
    id: 'convenios',
    title: 'Convênios',
    icon: 'creditCard',
    imageSrc: '/src/assets/sao-lucas/card-convenios.jpg',
    imageAlt: 'Médico cumprimentando paciente representando nossos convênios aceitos',
    action: { type: 'route', route: 'convenios' },
  },
];

export const INSURANCES: InsurancePartner[] = [
  {
    id: 'sulamerica',
    name: 'SulAmérica',
    logoSrc: '/src/assets/sao-lucas/convenios/sulamerica.png',
    category: 'Nacional',
  },
  {
    id: 'porto',
    name: 'Porto Seguro',
    logoSrc: '/src/assets/sao-lucas/convenios/porto-seguro.png',
    category: 'Nacional',
  },
  {
    id: 'amil',
    name: 'Amil',
    logoSrc: '/src/assets/sao-lucas/convenios/amil.png',
    category: 'Nacional',
  },
  {
    id: 'cartao-do-bem',
    name: 'Cartão do Bem',
    logoSrc: '/src/assets/sao-lucas/convenios/cartao-do-bem.png',
    category: 'Regional',
  },
  {
    id: 'saf',
    name: 'SAF Assistência Familiar',
    logoSrc: '/src/assets/sao-lucas/convenios/saf.png',
    category: 'Regional',
  },
  {
    id: 'bradesco',
    name: 'Bradesco Saúde',
    logoSrc: '/src/assets/sao-lucas/convenios/bradesco-saude.png',
    category: 'Nacional',
  },
  {
    id: 'br',
    name: 'BR / Petrobras',
    logoSrc: '/src/assets/sao-lucas/convenios/br-petrobras.png',
    category: 'Corporativo',
  },
  {
    id: 'cassi',
    name: 'CASSI',
    logoSrc: '/src/assets/sao-lucas/convenios/cassi.png',
    category: 'Corporativo',
  },
  {
    id: 'caixa',
    name: 'Saúde Caixa',
    logoSrc: '/src/assets/sao-lucas/convenios/saude-caixa.png',
    category: 'Corporativo',
  },
  {
    id: 'caberj',
    name: 'Caberj Integral Saúde',
    logoSrc: '/src/assets/sao-lucas/convenios/caberj-integral-saude.png',
    category: 'Regional',
  },
  {
    id: 'intermedica',
    name: 'NotreDame Intermédica',
    logoSrc: '/src/assets/sao-lucas/convenios/intermedica.png',
    category: 'Nacional',
  },
  {
    id: 'rs',
    name: 'Convênio RS (2S Saúde)',
    logoSrc: '/src/assets/sao-lucas/convenios/rs.png',
    category: 'Regional',
  },
  {
    id: 'marinha',
    name: 'Marinha do Brasil',
    logoSrc: '/src/assets/sao-lucas/convenios/marinha-do-brasil.png',
    category: 'Corporativo',
  },
  {
    id: 'cac',
    name: 'CAC — Servidores da CEDAE',
    logoSrc: '/src/assets/sao-lucas/convenios/cac-cedae.png',
    category: 'Corporativo',
  },
  {
    id: 'pmerj',
    name: 'PMERJ',
    logoSrc: '/src/assets/sao-lucas/convenios/pmerj.png',
    category: 'Corporativo',
  },
];

export const OFFICIAL_UNITS: LabUnit[] = [
  {
    id: 'matriz',
    name: 'Matriz',
    imageSrc: '/src/assets/sao-lucas/unidades/matriz.jpg',
    imageAlt: 'Fachada e estacionamento da unidade Matriz do Laboratório São Lucas',
    address: 'Teresópolis – RJ',
    neighborhood: 'Centro / Reta',
    hoursWeek: 'Segunda a sexta: 07h às 15h30',
    hoursSat: 'Sábado: atendimento na unidade Várzea Shopping',
    phone: '(21) 2742-5684',
    description:
      'Nossa sede técnica, onde fica o laboratório de análises clínicas. É aqui que a maior parte dos exames é processada, com o rigor dos programas de qualidade da SBAC e da SBPC.',
    highlights: ['Sede técnica própria', 'Programas de qualidade SBAC e SBPC', 'Coleta geral e infantil'],
  },
  {
    id: 'shopping-varzea',
    name: 'Várzea Shopping',
    imageSrc: '/src/assets/sao-lucas/unidades/shopping.jpg',
    imageAlt: 'Recepção da unidade do Laboratório São Lucas no Várzea Shopping',
    address: 'Teresópolis – RJ',
    neighborhood: 'Várzea Shopping',
    hoursWeek: 'Segunda a sexta: 07h às 15h30',
    hoursSat: 'Sábado: 07h às 10h20',
    phone: '(21) 2742-5684',
    description:
      'Unidade de atendimento e coleta dentro do Várzea Shopping, pensada para quem precisa de praticidade — com estacionamento e acesso fácil.',
    highlights: ['Estacionamento e acesso fácil', 'Atendimento aos sábados (07h às 10h20)', 'Entrega ágil de laudos'],
  },
];

export const HOME_UNIT_CARDS: LabUnit[] = [
  {
    ...OFFICIAL_UNITS[0],
  },
  {
    ...OFFICIAL_UNITS[1],
    name: 'Shopping Várzea',
  },
];

export const COMPANY_VALUES: CompanyValue[] = [
  { title: 'Ética', description: 'Atuamos com honestidade e integridade.' },
  {
    title: 'Responsabilidade',
    description: 'Assumimos desafios e entregamos resultados com atitude de dono.',
  },
  {
    title: 'Qualidade de vida',
    description: 'Valorizamos o bem-estar e a satisfação de nossos colaboradores.',
  },
  {
    title: 'Comprometimento',
    description: 'Trabalhamos juntos por metas e resultados sustentáveis.',
  },
  {
    title: 'Acolhimento',
    description: 'Fazemos diferença na vida das pessoas através do cuidado e da empatia.',
  },
  {
    title: 'Excelência',
    description: 'Buscamos aprimoramento constante em tudo o que fazemos.',
  },
];

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'luciana',
    author: 'Luciana Szaz',
    initials: 'LS',
    avatarBg: '#27357C',
    avatarSrc: '/src/assets/sao-lucas/reviews/luciana.jpg',
    relativeDate: 'um mês atrás',
    rating: 5,
    text: 'Satisfação geral, desde recepção até a coleta do material. Parabéns pessoal São Lucas da reta.',
  },
  {
    id: 'thais',
    author: 'Thais Lima',
    initials: 'TL',
    avatarBg: '#174B94',
    avatarSrc: '/src/assets/sao-lucas/reviews/thais.jpg',
    relativeDate: 'dois meses atrás',
    rating: 5,
    text: 'Atendimento de excelência! Rapidez para realização de exames e resultados entregues na data prevista ou até antes. E recebemos todo o suporte que precisamos até pelo WhatsApp.',
  },
  {
    id: 'jackeline',
    author: 'Jackeline Fé',
    initials: 'JF',
    avatarBg: '#2BB0ED',
    avatarSrc: '/src/assets/sao-lucas/reviews/jackeline.jpg',
    relativeDate: 'três meses atrás',
    rating: 5,
    text: 'Atendimento super rápido, local limpo e organizado, os atendentes super educados e atenciosos tanto pelo SUS quanto particular',
  },
];

export const EXAMS_CATALOG: ExamItem[] = [
  {
    id: 'hemograma',
    name: 'Hemograma Completo',
    category: 'Rotina',
    fasting: 'Jejum não obrigatório',
    turnaround: 'Mesmo dia',
    prepTip: 'Evite exercícios físicos intensos 24 horas antes da coleta.',
  },
  {
    id: 'glicemia',
    name: 'Glicemia em Jejum',
    category: 'Rotina',
    fasting: 'Jejum de 8 a 12 horas',
    turnaround: 'Mesmo dia',
    prepTip: 'Água pode ser ingerida moderadamente durante o jejum.',
  },
  {
    id: 'lipidograma',
    name: 'Colesterol Total e Frações (Lipidograma)',
    category: 'Cardiologia',
    fasting: 'Jejum de 8 a 12 horas (conforme pedido médico)',
    turnaround: 'Mesmo dia',
    prepTip: 'Evite bebidas alcoólicas nas 72 horas que antecedem o exame.',
  },
  {
    id: 'tsh',
    name: 'TSH e T4 Livre (Tireoide)',
    category: 'Hormonal',
    fasting: 'Jejum de 4 horas recomendado',
    turnaround: '1 dia útil',
    prepTip: 'Informe medicamentos hormonais em uso contínuo no momento da ficha.',
  },
  {
    id: 'vitamina-d',
    name: 'Vitamina D (25-Hidroxi)',
    category: 'Preventivo',
    fasting: 'Jejum de 4 horas',
    turnaround: '2 dias úteis',
    prepTip: 'Coleta rápida em todas as unidades e na coleta domiciliar.',
  },
  {
    id: 'eas',
    name: 'Urina Tipo I (EAS) e Urocultura',
    category: 'Rotina',
    fasting: 'Sem necessidade de jejum',
    turnaround: '1 a 3 dias úteis',
    prepTip: 'Preferencialmente primeira urina da manhã em frasco estéril fornecido pelo laboratório.',
  },
];

export const HEALTH_TIPS: HealthTip[] = [
  {
    id: 'jejum',
    title: 'Como funciona o jejum para exames?',
    summary: 'Nem todo exame exige 12 horas sem comer — água pura é permitida.',
    guidance:
      'Para glicemia e perfil lipídico, o jejum padrão varia de 8 a 12 horas. Beba água normalmente para manter a hidratação e facilitar a punção venosa.',
  },
  {
    id: 'medicamentos',
    title: 'Posso tomar meus remédios de uso contínuo?',
    summary: 'Não suspenda medicações sem orientação do seu médico.',
    guidance:
      'Informe à nossa equipe na recepção todos os medicamentos e suplementos utilizados nas últimas 48 horas para correta interpretação do laudo.',
  },
  {
    id: 'coleta-casa',
    title: 'Quando optar pela Coleta Domiciliar?',
    summary: 'Conforto e segurança para idosos, gestantes, crianças e rotinas corridas.',
    guidance:
      'Nossa equipe vai até sua residência em Teresópolis e região com o mesmo rigor técnico das unidades.',
  },
];

export function filterExams(
  exams: ExamItem[],
  query: string,
  category: 'Todos' | ExamItem['category'] = 'Todos',
): ExamItem[] {
  const normalized = query.trim().toLowerCase();
  return exams.filter((exam) => {
    const matchesCategory = category === 'Todos' || exam.category === category;
    if (!matchesCategory) return false;
    if (!normalized) return true;
    return (
      exam.name.toLowerCase().includes(normalized) ||
      exam.category.toLowerCase().includes(normalized) ||
      exam.prepTip.toLowerCase().includes(normalized)
    );
  });
}

export interface SearchableManualExam {
  name: string;
  letter: string;
  material?: string;
  sinonimo?: string;
  metodo?: string;
}

export function filterManualExams<T extends SearchableManualExam>(
  exams: T[],
  query: string,
  letter: string = 'A',
): T[] {
  const normalized = query.trim().toLowerCase();
  if (normalized) {
    return exams.filter(
      (exam) =>
        exam.name.toLowerCase().includes(normalized) ||
        (exam.sinonimo?.toLowerCase().includes(normalized) ?? false) ||
        (exam.material?.toLowerCase().includes(normalized) ?? false) ||
        (exam.metodo?.toLowerCase().includes(normalized) ?? false),
    );
  }
  if (letter === 'Todas') return exams;
  return exams.filter((exam) => exam.letter === letter);
}

export function filterInsurances(insurances: InsurancePartner[], query: string): InsurancePartner[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return insurances;
  return insurances.filter(
    (item) =>
      item.name.toLowerCase().includes(normalized) ||
      item.category.toLowerCase().includes(normalized),
  );
}

export interface HomeCollectionPayload {
  name: string;
  phone: string;
  email?: string;
  address: string;
  notes?: string;
}

export function validateHomeCollection(data: HomeCollectionPayload): string | null {
  if (data.name.trim().length < 3) {
    return 'Informe o nome completo do paciente.';
  }
  const digits = data.phone.replace(/\D/g, '');
  if (digits.length < 10) {
    return 'Informe um WhatsApp ou telefone válido com DDD.';
  }
  if (data.email && data.email.trim().length > 0 && !data.email.includes('@')) {
    return 'Informe um e-mail válido ou deixe em branco.';
  }
  if (data.address.trim().length < 3) {
    return 'Informe o endereço da coleta (rua, número, bairro e cidade).';
  }
  return null;
}

export function buildHomeCollectionWhatsAppUrl(data: HomeCollectionPayload): string {
  const lines = [
    'Olá! Gostaria de solicitar um orçamento de coleta domiciliar.',
    `Nome: ${data.name.trim()}`,
    `Telefone/WhatsApp: ${data.phone.trim()}`,
    data.email?.trim() ? `E-mail: ${data.email.trim()}` : '',
    `Endereço: ${data.address.trim()}`,
    data.notes?.trim() ? `Exames / Observações: ${data.notes.trim()}` : '',
  ].filter(Boolean);
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(lines.join('\n'))}`;
}

export interface ContactFormPayload {
  name: string;
  contact: string;
  message: string;
}

export function validateContactForm(data: ContactFormPayload): string | null {
  if (data.name.trim().length < 2) {
    return 'Informe seu nome.';
  }
  if (data.contact.trim().length < 5) {
    return 'Informe um telefone, WhatsApp ou e-mail válido.';
  }
  if (data.message.trim().length < 5) {
    return 'Escreva brevemente como podemos ajudar.';
  }
  return null;
}
