export type PageRoute =
  | 'home'
  | 'sobre'
  | 'unidades'
  | 'exames'
  | 'coleta-domiciliar'
  | 'convenios'
  | 'resultados';

export type ModalKind = 'contato' | 'unidade';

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
  mapsUrl: string;
  hoursWeek: string;
  hoursSat: string;
  phone: string;
  description: string;
  highlights: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GoogleReview {
  id: string;
  author: string;
  avatarSrc: string;
  relativeDate: string;
  rating: number;
  text: string;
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
export const WHATSAPP_RESULTADOS_AJUDA_URL =
  'https://api.whatsapp.com/send?phone=5521989210646&text=Ol%C3%A1!%20Preciso%20de%20ajuda%20para%20acessar%20meus%20resultados%20de%20exames%20(login%20ou%20senha).';
export const INSTAGRAM_URL = 'https://www.instagram.com/laboratorio.saolucas/';
export const YOUTUBE_URL = 'https://www.youtube.com/@laboratoriosaolucas8173/shorts';
export const LISNET_PORTAL_URL = 'https://saolucas.lisnet.com.br/laudos/';
export const SHIFT_PORTAL_URL =
  'https://saolucasteresopolis.shiftcloud.com.br/shift/lis/saolucasteresopolis/elis/s01.iu.web.Login.cls';

export const LOGO_WHITE = '/src/assets/sao-lucas/logo-rodape.png';
export const LOGO_DARK = '/src/assets/sao-lucas/logo-escuro.png';
export const HERO_IMAGE = '/src/assets/sao-lucas/hero-equipe.jpg';
export const ABOUT_HOME_IMAGE = '/src/assets/sao-lucas/sobre-recepcao.jpg';
export const ABOUT_IMAGE = '/src/assets/sao-lucas/sobre.webp';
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

export const ROUTE_TITLES: Record<PageRoute, string> = {
  home: 'Laboratório São Lucas — Análises Clínicas em Teresópolis',
  sobre: 'Sobre nós — Laboratório São Lucas',
  unidades: 'Unidades — Laboratório São Lucas',
  exames: 'Exames Laboratoriais — Laboratório São Lucas',
  'coleta-domiciliar': 'Coleta Domiciliar — Laboratório São Lucas',
  convenios: 'Convênios Atendidos — Laboratório São Lucas',
  resultados: 'Resultados de Exame — Laboratório São Lucas',
};

export const POPULAR_EXAM_QUERIES = [
  'Hemograma',
  'Vitamina D',
  'Glicose',
  'TSH',
  'Urina',
] as const;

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
    address: 'Rua Tenente Luiz Meireles, 170 – Várzea (em frente ao Ginásio Pedrão), Teresópolis – RJ',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rua+Tenente+Luiz+Meireles,+170+-+Varzea,+Teresopolis+-+RJ',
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
    address: 'Av. Lúcio Meira, 670, Sala 9 (sobreloja) – Várzea, Teresópolis – RJ',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Av.+Lucio+Meira,+670,+Sala+9+-+Varzea,+Teresopolis+-+RJ',
    hoursWeek: 'Segunda a sexta: 07h às 15h30',
    hoursSat: 'Sábado: 07h às 10h20',
    phone: '(21) 2742-5684',
    description:
      'Unidade de atendimento e coleta dentro do Várzea Shopping, pensada para quem precisa de praticidade — com estacionamento e acesso fácil.',
    highlights: ['Estacionamento e acesso fácil', 'Atendimento aos sábados (07h às 10h20)', 'Entrega ágil de laudos'],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'agendamento',
    question: 'Preciso agendar horário para fazer meus exames de rotina?',
    answer:
      'Na maioria dos exames de sangue, urina e fezes, o atendimento nas unidades Matriz e Várzea Shopping é feito por ordem de chegada dentro do horário de coleta. Para coleta domiciliar ou exames com preparo diferenciado, entre em contato pelo WhatsApp antes de ir.',
  },
  {
    id: 'pedido-medico',
    question: 'É obrigatório levar pedido médico?',
    answer:
      'Para atendimento por convênio médico, o pedido médico vigente é indispensável. Em exames particulares de rotina, nossa recepção pode orientar diretamente sobre os exames disponíveis e prazos.',
  },
  {
    id: 'jejum',
    question: 'Todos os exames de sangue exigem jejum de 8 a 12 horas?',
    answer:
      'Não. Diversas análises, como Hemograma, TSH e vários marcadores hormonais, dispensam jejum ou solicitam apenas intervalo leve de 3 a 4 horas. Confira a orientação específica no nosso catálogo de exames ou com nossa equipe pelo WhatsApp.',
  },
  {
    id: 'sabados',
    question: 'Qual unidade atende aos sábados e quais são os horários?',
    answer:
      'Aos sábados, realizamos atendimento exclusivamente na unidade Várzea Shopping (Av. Lúcio Meira, 670, Sala 9), das 07h às 10h20. De segunda a sexta-feira, tanto a Matriz quanto o Várzea Shopping funcionam das 07h às 15h30.',
  },
  {
    id: 'coleta-domiciliar',
    question: 'Como funciona a coleta domiciliar em Teresópolis?',
    answer:
      'Nossa equipe realiza a coleta no conforto da sua casa ou trabalho mediante agendamento prévio. Basta preencher a solicitação na página de Coleta Domiciliar ou enviar seu pedido médico pelo WhatsApp para receber o orçamento.',
  },
  {
    id: 'resultados-online',
    question: 'Como acesso meus resultados de exames pela internet?',
    answer:
      'Na página Resultados, escolha o portal indicado no seu protocolo de atendimento (LISNet ou Shift Cloud) e informe seu login e senha recebidos na recepção. Caso tenha perdido o acesso, nossa equipe envia uma segunda via pelo WhatsApp.',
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
    avatarSrc: '/src/assets/sao-lucas/reviews/luciana.jpg',
    relativeDate: 'um mês atrás',
    rating: 5,
    text: 'Satisfação geral, desde recepção até a coleta do material. Parabéns pessoal São Lucas da reta.',
  },
  {
    id: 'thais',
    author: 'Thais Lima',
    avatarSrc: '/src/assets/sao-lucas/reviews/thais.jpg',
    relativeDate: 'dois meses atrás',
    rating: 5,
    text: 'Atendimento de excelência! Rapidez para realização de exames e resultados entregues na data prevista ou até antes. E recebemos todo o suporte que precisamos até pelo WhatsApp.',
  },
  {
    id: 'jackeline',
    author: 'Jackeline Fé',
    avatarSrc: '/src/assets/sao-lucas/reviews/jackeline.jpg',
    relativeDate: 'três meses atrás',
    rating: 5,
    text: 'Atendimento super rápido, local limpo e organizado, os atendentes super educados e atenciosos tanto pelo SUS quanto particular',
  },
];

export type ExamCategoryFilter = 'all' | 'no-fasting' | 'fasting' | 'blood' | 'urine';

export const EXAM_CATEGORY_FILTERS: ReadonlyArray<{ id: ExamCategoryFilter; label: string }> = [
  { id: 'all', label: 'Todos' },
  { id: 'no-fasting', label: 'Sem jejum' },
  { id: 'fasting', label: 'Com jejum' },
  { id: 'blood', label: 'Sangue' },
  { id: 'urine', label: 'Urina' },
];

export interface SearchableManualExam {
  name: string;
  letter: string;
  material?: string;
  sinonimo?: string;
  metodo?: string;
  coleta?: string;
  resultado?: string;
}

export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

const NO_FASTING_REGEX = /jejum\s+(?:n[aã]o\s+(?:necess[aá]rio|obrigat[oó]rio)|dispens)/i;

export function examMatchesCategoryFilter(
  exam: Pick<SearchableManualExam, 'material' | 'coleta'>,
  category: ExamCategoryFilter,
): boolean {
  if (category === 'all') return true;
  const coleta = exam.coleta ?? '';
  const material = exam.material ?? '';

  switch (category) {
    case 'no-fasting':
      return NO_FASTING_REGEX.test(coleta);
    case 'fasting':
      return /jejum/i.test(coleta) && !NO_FASTING_REGEX.test(coleta);
    case 'blood':
      return /soro|sangue|plasma/i.test(material);
    case 'urine':
      return /urina/i.test(material);
  }
}

export function filterManualExams<T extends SearchableManualExam>(
  exams: T[],
  query: string,
  letter: string = 'A',
  category: ExamCategoryFilter = 'all',
): T[] {
  const normalized = normalizeSearchText(query);
  const categoryFiltered =
    category === 'all' ? exams : exams.filter((exam) => examMatchesCategoryFilter(exam, category));

  if (normalized) {
    return categoryFiltered.filter(
      (exam) =>
        normalizeSearchText(exam.name).includes(normalized) ||
        (exam.sinonimo ? normalizeSearchText(exam.sinonimo).includes(normalized) : false) ||
        (exam.material ? normalizeSearchText(exam.material).includes(normalized) : false) ||
        (exam.metodo ? normalizeSearchText(exam.metodo).includes(normalized) : false),
    );
  }
  if (letter === 'Todas') return categoryFiltered;
  return categoryFiltered.filter((exam) => exam.letter === letter);
}

export function filterInsurances(insurances: InsurancePartner[], query: string): InsurancePartner[] {
  const normalized = normalizeSearchText(query);
  if (!normalized) return insurances;
  return insurances.filter(
    (item) =>
      normalizeSearchText(item.name).includes(normalized) ||
      normalizeSearchText(item.category).includes(normalized),
  );
}

export function extractExamPrepSummary(coleta?: string): string | null {
  if (!coleta) return null;
  const trimmed = coleta.trim();
  if (!trimmed) return null;

  const exactJejum = trimmed.match(
    /jejum\s+(?:não\s+(?:necessário|obrigatório)|(?:obrigatório|desejável|recomendado|mínimo)\s*(?:de\s+)?\d+(?:\s*a\s*\d+)?\s*(?:horas?|h)|(?:de\s+)?\d+(?:\s*a\s*\d+)?\s*(?:horas?|h))/i,
  );
  if (exactJejum) {
    const label = exactJejum[0].trim();
    return label.charAt(0).toUpperCase() + label.slice(1);
  }

  const fallbackJejum = trimmed.match(/jejum[^.;\n]{0,36}/i);
  if (fallbackJejum) {
    const label = fallbackJejum[0].trim().replace(/[.,;:]+$/, '');
    return label.charAt(0).toUpperCase() + label.slice(1);
  }

  return 'Ver orientações de preparo';
}

export function buildExamPrepClipboardText(exam: {
  name: string;
  material?: string;
  resultado?: string;
  coleta?: string;
}): string {
  return [
    `Exame: ${exam.name.trim()}`,
    exam.material ? `Material: ${exam.material.trim()}` : '',
    exam.resultado ? `Prazo de resultado: ${exam.resultado.trim()}` : '',
    exam.coleta ? `Orientações de coleta e preparo:\n${exam.coleta.trim()}` : '',
    'Laboratório São Lucas — Teresópolis/RJ · WhatsApp: (21) 98921-0646',
  ]
    .filter(Boolean)
    .join('\n\n');
}

export function buildExamWhatsAppUrl(examName: string): string {
  const cleaned = examName.trim();
  const message = cleaned
    ? `Olá! Gostaria de informações e agendamento para o exame: ${cleaned}.`
    : 'Olá! Gostaria de informações e agendamento de exames.';
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;
}

export function formatBrazilPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  }
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export interface HomeCollectionPayload {
  name: string;
  phone: string;
  email?: string;
  address: string;
  notes?: string;
}

export type HomeCollectionFieldErrors = Partial<Record<keyof HomeCollectionPayload, string>>;

export function validateHomeCollectionFields(
  data: HomeCollectionPayload,
): HomeCollectionFieldErrors {
  const errors: HomeCollectionFieldErrors = {};
  if (data.name.trim().length < 3) {
    errors.name = 'Informe o nome completo do paciente.';
  }
  const digits = data.phone.replace(/\D/g, '');
  if (digits.length < 10) {
    errors.phone = 'Informe um WhatsApp ou telefone válido com DDD.';
  }
  if (data.email && data.email.trim().length > 0 && !data.email.includes('@')) {
    errors.email = 'Informe um e-mail válido ou deixe em branco.';
  }
  if (data.address.trim().length < 3) {
    errors.address = 'Informe o endereço da coleta (rua, número, bairro e cidade).';
  }
  return errors;
}

export function validateHomeCollection(data: HomeCollectionPayload): string | null {
  const errors = validateHomeCollectionFields(data);
  return errors.name ?? errors.phone ?? errors.email ?? errors.address ?? null;
}

export function buildHomeCollectionMessageText(data: HomeCollectionPayload): string {
  return [
    'Olá! Gostaria de solicitar um orçamento de coleta domiciliar.',
    `Nome: ${data.name.trim()}`,
    `Telefone/WhatsApp: ${data.phone.trim()}`,
    data.email?.trim() ? `E-mail: ${data.email.trim()}` : '',
    `Endereço: ${data.address.trim()}`,
    data.notes?.trim() ? `Exames / Observações: ${data.notes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildHomeCollectionWhatsAppUrl(data: HomeCollectionPayload): string {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    buildHomeCollectionMessageText(data),
  )}`;
}

export interface ContactFormPayload {
  name: string;
  contact: string;
  message: string;
}

export type ContactFieldErrors = Partial<Record<keyof ContactFormPayload, string>>;

export function validateContactFormFields(data: ContactFormPayload): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  if (data.name.trim().length < 2) {
    errors.name = 'Informe seu nome.';
  }
  if (data.contact.trim().length < 5) {
    errors.contact = 'Informe um telefone, WhatsApp ou e-mail válido.';
  }
  if (data.message.trim().length < 5) {
    errors.message = 'Escreva brevemente como podemos ajudar.';
  }
  return errors;
}

export function validateContactForm(data: ContactFormPayload): string | null {
  const errors = validateContactFormFields(data);
  return errors.name ?? errors.contact ?? errors.message ?? null;
}

export function buildContactMessageText(data: ContactFormPayload): string {
  return [
    'Olá! Gostaria de atendimento / agendamento no Laboratório São Lucas.',
    `Nome: ${data.name.trim()}`,
    `Contato: ${data.contact.trim()}`,
    `Mensagem: ${data.message.trim()}`,
  ].join('\n');
}

export function buildContactWhatsAppUrl(data: ContactFormPayload): string {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    buildContactMessageText(data),
  )}`;
}
