export type UnitId = 'prazeres' | 'ipsep';

export interface ModalityInfo {
  id: 'muay-thai' | 'jiu-jitsu' | 'judo-kids';
  name: string;
  ageRange: string;
  unitsLabel: string;
  summary: string;
  highlights: string[];
  whatsappMessage: string;
}

export interface ScheduleClass {
  id: string;
  unit: UnitId;
  time: string;
  period: 'Manhã' | 'Tarde' | 'Noite';
  days: string;
  daysNormalized: string[];
  modality: string;
  category: 'Muay Thai' | 'Jiu-Jitsu Kids' | 'Jiu-Jitsu Adulto' | 'Jiu-Jitsu Feminino' | 'Judô Kids';
  instructor: string;
  ageNote: string;
}

export interface PromoPlan {
  id: string;
  frequency: string;
  price: string;
  periodLabel: string;
  badge?: string;
  whatsappMessage: string;
}

export interface RegularPlanRow {
  id: string;
  frequency: string;
  note?: string;
  mensal: string;
  semestral: string;
  anual: string;
  whatsappMessage: string;
}

export interface IpsepPlan {
  id: string;
  name: string;
  price: string;
  unitSuffix: string;
  highlight?: string;
  badge?: string;
  whatsappMessage: string;
}

export interface UnitInfo {
  id: UnitId;
  name: string;
  shortName: string;
  subtitle: string;
  address: string;
  mapsUrl: string;
  hoursSummary: string;
  hoursDetail: string[];
  modalitiesText: string;
  rating: string;
  reviewCount: number;
  wellhubNote?: string;
  whatsappMessage: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const ASSETS = {
  logo: '/assets/aistudio/logo_luta_61db463e.jpg',
  video: '/assets/aistudio/alvimct_1795962862_4041151371226354698_5760434793_7f2c8d31.mp4',
} as const;

export const BRAND = {
  name: 'CT Alvim',
  fullName: 'CT Alvim — Centro de Treinamento',
  slogan: 'Disciplina • Evolução • Resultados',
  presentation:
    'Centro de treinamento de artes marciais e lutas com ambiente arejado, equipamentos novos, estrutura organizada e professores experientes — ideal tanto para iniciantes e esportistas quanto para atletas.',
  leader: 'Luciano Alvim',
  phoneDisplay: '(81) 99189-9972',
  whatsappBase: 'https://wa.me/5581991899972',
  instagramUrl: 'https://www.instagram.com/alvimct/',
  instagramHandle: '@alvimct',
  googleReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJo7t0HgDhqgcRV759uyWlnxE',
  ratingScore: '5,0',
  totalReviews: 45,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const MODALITIES: ModalityInfo[] = [
  {
    id: 'muay-thai',
    name: 'Muay Thai',
    ageRange: 'A partir de 12 anos e adulto',
    unitsLabel: 'Prazeres / Piedade e IPSEP',
    summary:
      'Treinamento técnico de golpes, condicionamento físico intenso e disciplina para iniciantes, esportistas e atletas, com turmas pela manhã, tarde e noite.',
    highlights: [
      'Acompanhamento de perto com o Prof. Luciano Alvim e equipe',
      'Sacos de pancada profissionais e equipamentos novos',
      'Disponível nas duas unidades (Cajueiro Seco e IPSEP)',
    ],
    whatsappMessage: 'Olá! Gostaria de agendar uma aula experimental de Muay Thai no CT Alvim.',
  },
  {
    id: 'jiu-jitsu',
    name: 'Jiu-Jitsu',
    ageRange: 'Infantil (6+), Adulto e Turma Exclusiva Feminina',
    unitsLabel: 'Unidade Prazeres / Piedade',
    summary:
      'Arte suave ensinada com metodologia progressiva, foco em técnica, defesa pessoal e respeito no tatame, com horários dedicados para crianças, adultos e mulheres.',
    highlights: [
      'Jiu-Jitsu Kids (6+) com a Prof. Dayana',
      'Jiu-Jitsu Adulto com o Prof. Pedro',
      'Turma exclusiva Feminina às terças e quintas (21h às 22h)',
    ],
    whatsappMessage: 'Olá! Gostaria de agendar uma aula experimental de Jiu-Jitsu na Unidade Prazeres/Piedade do CT Alvim.',
  },
  {
    id: 'judo-kids',
    name: 'Judô Kids',
    ageRange: 'Infantil a partir de 5 anos',
    unitsLabel: 'Unidade Prazeres / Piedade',
    summary:
      'Iniciação marcial segura e educativa voltada ao desenvolvimento motor, equilíbrio, concentração e valores de respeito para crianças a partir de 5 anos.',
    highlights: [
      'Aulas às terças e quintas, das 18h às 19h',
      'Conduzido pelo Prof. Paulo em ambiente familiar',
      'Tatame amplo, limpo e organizado para o público infantil',
    ],
    whatsappMessage: 'Olá! Gostaria de informações e agendamento de aula experimental de Judô Kids no CT Alvim.',
  },
];

export const SCHEDULE_CLASSES: ScheduleClass[] = [
  // Unidade Prazeres / Piedade
  {
    id: 'pr-0600-mt',
    unit: 'prazeres',
    time: '06:00 às 07:00',
    period: 'Manhã',
    days: 'Seg / Qua / Sex',
    daysNormalized: ['segunda', 'quarta', 'sexta'],
    modality: 'Muay Thai',
    category: 'Muay Thai',
    instructor: 'Prof. Luciano',
    ageNote: '12+ e adulto',
  },
  {
    id: 'pr-1630-jjk',
    unit: 'prazeres',
    time: '16:30 às 17:30',
    period: 'Tarde',
    days: 'Seg / Qua / Sex',
    daysNormalized: ['segunda', 'quarta', 'sexta'],
    modality: 'Jiu-Jitsu Kids',
    category: 'Jiu-Jitsu Kids',
    instructor: 'Prof. Dayana',
    ageNote: 'A partir de 6 anos',
  },
  {
    id: 'pr-1730-mt',
    unit: 'prazeres',
    time: '17:30 às 18:30',
    period: 'Tarde',
    days: 'Seg / Qua / Sex',
    daysNormalized: ['segunda', 'quarta', 'sexta'],
    modality: 'Muay Thai',
    category: 'Muay Thai',
    instructor: 'Prof. Luciano',
    ageNote: '12+ e adulto',
  },
  {
    id: 'pr-1800-judo',
    unit: 'prazeres',
    time: '18:00 às 19:00',
    period: 'Noite',
    days: 'Ter / Qui',
    daysNormalized: ['terca', 'quinta'],
    modality: 'Judô Kids',
    category: 'Judô Kids',
    instructor: 'Prof. Paulo',
    ageNote: 'A partir de 5 anos',
  },
  {
    id: 'pr-1830-jja',
    unit: 'prazeres',
    time: '18:30 às 20:00',
    period: 'Noite',
    days: 'Seg / Qua / Sex',
    daysNormalized: ['segunda', 'quarta', 'sexta'],
    modality: 'Jiu-Jitsu Adulto',
    category: 'Jiu-Jitsu Adulto',
    instructor: 'Prof. Pedro',
    ageNote: 'Adulto',
  },
  {
    id: 'pr-1930-mt',
    unit: 'prazeres',
    time: '19:30 às 20:30',
    period: 'Noite',
    days: 'Ter / Qui',
    daysNormalized: ['terca', 'quinta'],
    modality: 'Muay Thai',
    category: 'Muay Thai',
    instructor: 'Prof. Máximo',
    ageNote: '12+ e adulto',
  },
  {
    id: 'pr-2000-mt',
    unit: 'prazeres',
    time: '20:00 às 21:00',
    period: 'Noite',
    days: 'Seg / Qua / Sex',
    daysNormalized: ['segunda', 'quarta', 'sexta'],
    modality: 'Muay Thai',
    category: 'Muay Thai',
    instructor: 'Prof. Breno',
    ageNote: '12+ e adulto',
  },
  {
    id: 'pr-2100-jjf',
    unit: 'prazeres',
    time: '21:00 às 22:00',
    period: 'Noite',
    days: 'Ter / Qui',
    daysNormalized: ['terca', 'quinta'],
    modality: 'Jiu-Jitsu Feminino',
    category: 'Jiu-Jitsu Feminino',
    instructor: 'Prof. Dayana',
    ageNote: 'Turma exclusiva feminina',
  },

  // Unidade IPSEP (Muay Thai)
  {
    id: 'ip-0630-mt',
    unit: 'ipsep',
    time: '06:30 às 07:30',
    period: 'Manhã',
    days: 'Ter / Qui',
    daysNormalized: ['terca', 'quinta'],
    modality: 'Muay Thai',
    category: 'Muay Thai',
    instructor: 'Prof. Luciano',
    ageNote: '12+ e adulto',
  },
  {
    id: 'ip-1030-mt',
    unit: 'ipsep',
    time: '10:30 às 11:30',
    period: 'Manhã',
    days: 'Qua / Sex',
    daysNormalized: ['quarta', 'sexta'],
    modality: 'Muay Thai',
    category: 'Muay Thai',
    instructor: 'Prof. Luciano',
    ageNote: '12+ e adulto',
  },
  {
    id: 'ip-1800-mt-sq',
    unit: 'ipsep',
    time: '18:00 às 19:00',
    period: 'Noite',
    days: 'Seg / Qua',
    daysNormalized: ['segunda', 'quarta'],
    modality: 'Muay Thai',
    category: 'Muay Thai',
    instructor: 'Instrutor João Pedro',
    ageNote: '12+ e adulto',
  },
  {
    id: 'ip-1800-mt-tq',
    unit: 'ipsep',
    time: '18:00 às 19:00',
    period: 'Noite',
    days: 'Ter / Qui',
    daysNormalized: ['terca', 'quinta'],
    modality: 'Muay Thai',
    category: 'Muay Thai',
    instructor: 'Prof. Luciano',
    ageNote: '12+ e adulto',
  },
  {
    id: 'ip-1900-mt',
    unit: 'ipsep',
    time: '19:00 às 20:00',
    period: 'Noite',
    days: 'Seg / Ter / Qua / Qui',
    daysNormalized: ['segunda', 'terca', 'quarta', 'quinta'],
    modality: 'Muay Thai',
    category: 'Muay Thai',
    instructor: 'Prof. Luciano',
    ageNote: '12+ e adulto',
  },
];

export const PRAZERES_PROMO_PLANS: PromoPlan[] = [
  {
    id: 'promo-2x',
    frequency: '2 aulas na semana',
    price: 'R$ 99,90',
    periodLabel: '/mês',
    whatsappMessage:
      'Olá! Tenho interesse no Plano Promocional Trimestral (2 aulas na semana — R$ 99,90/mês) na Unidade Prazeres/Piedade.',
  },
  {
    id: 'promo-3x',
    frequency: '3 aulas na semana',
    price: 'R$ 119,90',
    periodLabel: '/mês',
    badge: 'Mais escolhido',
    whatsappMessage:
      'Olá! Tenho interesse no Plano Promocional Trimestral (3 aulas na semana — R$ 119,90/mês) na Unidade Prazeres/Piedade.',
  },
  {
    id: 'promo-livre',
    frequency: 'Horário livre',
    price: 'R$ 139,90',
    periodLabel: '/mês',
    whatsappMessage:
      'Olá! Tenho interesse no Plano Promocional Trimestral (Horário livre — R$ 139,90/mês) na Unidade Prazeres/Piedade.',
  },
];

export const PRAZERES_PROMO_CONDITIONS =
  'Valores promocionais válidos durante os três meses, somente para pagamentos do valor integral do plano (à vista) ou via recorrência no cartão de crédito. Não cumulativo com descontos familiares ou de modalidades adicionais. Após o trimestre, o aluno poderá escolher uma das opções de planos regulares do CT Alvim.';

export const PRAZERES_REGULAR_PLANS: RegularPlanRow[] = [
  {
    id: 'reg-2x',
    frequency: '2 aulas na semana',
    mensal: 'R$ 149,90',
    semestral: 'R$ 129,90/mês',
    anual: 'R$ 109,90/mês',
    whatsappMessage:
      'Olá! Gostaria de contratar um Plano Regular (2 aulas na semana) na Unidade Prazeres/Piedade do CT Alvim.',
  },
  {
    id: 'reg-3x',
    frequency: '3 aulas na semana',
    mensal: 'R$ 169,90',
    semestral: 'R$ 149,90/mês',
    anual: 'R$ 129,90/mês',
    whatsappMessage:
      'Olá! Gostaria de contratar um Plano Regular (3 aulas na semana) na Unidade Prazeres/Piedade do CT Alvim.',
  },
  {
    id: 'reg-livre',
    frequency: 'Horário livre',
    note: 'Acesso a todos os horários disponíveis da modalidade contratada',
    mensal: 'R$ 189,90',
    semestral: 'R$ 169,90/mês',
    anual: 'R$ 149,90/mês',
    whatsappMessage:
      'Olá! Gostaria de contratar o Plano Regular Horário Livre na Unidade Prazeres/Piedade do CT Alvim.',
  },
];

export const IPSEP_PLANS: IpsepPlan[] = [
  {
    id: 'ipsep-livre',
    name: 'Horário livre',
    price: 'R$ 120,00',
    unitSuffix: '/mês',
    badge: 'Melhor custo-benefício',
    highlight: 'Acesso a todos os horários disponíveis da Unidade IPSEP + 1 acesso no mês na Unidade Cajueiro Seco.',
    whatsappMessage: 'Olá! Gostaria de contratar o plano Horário Livre (R$ 120,00/mês) na Unidade IPSEP do CT Alvim.',
  },
  {
    id: 'ipsep-3x',
    name: '3 aulas na semana',
    price: 'R$ 100,00',
    unitSuffix: '/mês',
    whatsappMessage: 'Olá! Gostaria de contratar o plano 3 aulas na semana (R$ 100,00/mês) na Unidade IPSEP do CT Alvim.',
  },
  {
    id: 'ipsep-2x',
    name: '2 aulas na semana',
    price: 'R$ 80,00',
    unitSuffix: '/mês',
    whatsappMessage: 'Olá! Gostaria de contratar o plano 2 aulas na semana (R$ 80,00/mês) na Unidade IPSEP do CT Alvim.',
  },
  {
    id: 'ipsep-1x',
    name: '1 aula na semana',
    price: 'R$ 60,00',
    unitSuffix: '/mês',
    whatsappMessage: 'Olá! Gostaria de contratar o plano 1 aula na semana (R$ 60,00/mês) na Unidade IPSEP do CT Alvim.',
  },
  {
    id: 'ipsep-avulsa',
    name: 'Aulas avulsas',
    price: 'R$ 25,00',
    unitSuffix: '/aula',
    highlight: 'Ideal para quem deseja treinar pontualmente sem mensalidade.',
    whatsappMessage: 'Olá! Gostaria de agendar uma aula avulsa (R$ 25,00) na Unidade IPSEP do CT Alvim.',
  },
];

export const FACILITY_HIGHLIGHTS = [
  {
    number: '01',
    title: 'Dois tatames amplos',
    description:
      'Espaço principal de 8m × 6m e segundo tatame de 8m × 5m (em expansão para 8m × 6m), oferecendo conforto e segurança para turmas simultâneas.',
  },
  {
    number: '02',
    title: 'Equipamentos novos e sacos profissionais',
    description:
      'Sacos de pancada profissionais, aparadores e estrutura organizada para evoluir a técnica desde a primeira aula.',
  },
  {
    number: '03',
    title: 'Lojinha interna no CT',
    description:
      'Roupas, shorts de Muay Thai, rashguards e acessórios de treino disponíveis diretamente na recepção para sua praticidade.',
  },
  {
    number: '04',
    title: 'Ambiente arejado e estrutura completa',
    description:
      'Banheiros organizados, ótima circulação de ar e atmosfera familiar conduzida pelo Prof. Luciano Alvim e professores experientes.',
  },
] as const;

export const UNITS: UnitInfo[] = [
  {
    id: 'prazeres',
    name: 'Unidade Prazeres / Piedade',
    shortName: 'Prazeres / Piedade',
    subtitle: 'Cajueiro Seco • Jaboatão dos Guararapes',
    address: 'R. Prof. Severiano Tolentino, 661 - Cajueiro Seco, Jaboatão dos Guararapes - PE, 54310-275',
    mapsUrl: 'https://maps.app.goo.gl/f5Z7nXchokF3Qsb28',
    hoursSummary: 'Segunda a Sexta, das 06:00 às 22:00',
    hoursDetail: ['Seg a Sex: 06:00 às 22:00', 'Sábado e Domingo: Fechado'],
    modalitiesText: 'Muay Thai (12+ e adulto), Jiu-Jitsu (Kids 6+, Adulto e Feminino) e Judô Kids (5+)',
    rating: '5,0',
    reviewCount: 28,
    wellhubNote: 'Aceita Wellhub (a partir do plano Basic+)',
    whatsappMessage: 'Olá! Gostaria de informações sobre os treinos na Unidade Prazeres / Piedade (Cajueiro Seco) do CT Alvim.',
  },
  {
    id: 'ipsep',
    name: 'Unidade IPSEP',
    shortName: 'IPSEP',
    subtitle: 'Alvim Muay Thai • Recife',
    address: 'R. Abdias Cabral de Moura, 403 - Ipsep, Recife - PE, 51350-390',
    mapsUrl: 'https://maps.google.com/maps?cid=8098524448522387969',
    hoursSummary: 'Turmas de Segunda a Sexta (Manhã e Noite)',
    hoursDetail: [
      'Segunda: 18:00–20:00',
      'Terça e Quinta: 06:30–07:30 e 18:00–20:00',
      'Quarta: 10:30–11:30 e 18:00–20:00',
      'Sexta: 10:30–11:30',
      'Sábado e Domingo: Fechado',
    ],
    modalitiesText: 'Muay Thai (a partir de 12 anos e adulto)',
    rating: '5,0',
    reviewCount: 17,
    whatsappMessage: 'Olá! Gostaria de informações sobre os treinos de Muay Thai na Unidade IPSEP do CT Alvim.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'aula-experimental',
    question: 'Como funciona para agendar uma aula experimental?',
    answer:
      'Basta chamar no nosso WhatsApp (81) 99189-9972 informando a unidade de interesse (Prazeres/Piedade ou IPSEP), a modalidade e o horário desejado. Nossa equipe orienta você sobre tudo que levar para começar, mesmo que nunca tenha treinado lutas antes.',
  },
  {
    id: 'idades-minimas',
    question: 'Quais são as idades mínimas para cada modalidade?',
    answer:
      'No Judô Kids, recebemos crianças a partir de 5 anos. No Jiu-Jitsu Infantil, a partir de 6 anos (além das turmas Adulto e exclusiva Feminina). Já no Muay Thai, as turmas recebem alunos a partir de 12 anos e adultos.',
  },
  {
    id: 'promo-vs-regular',
    question: 'Qual a diferença entre o Plano Promocional Trimestral e os Planos Regulares em Prazeres/Piedade?',
    answer:
      'O Plano Promocional de Lançamento (vagas limitadas) tem contrato trimestral para 1 modalidade, com valores especiais de R$ 99,90/mês (2x), R$ 119,90/mês (3x) ou R$ 139,90/mês (Horário livre), válido mediante pagamento integral à vista ou recorrência no cartão de crédito, sem acúmulo com descontos familiares ou multimodalidade. Após os 3 meses, você escolhe livremente entre os Planos Regulares (Mensal, Semestral ou Anual).',
  },
  {
    id: 'descontos-familia',
    question: 'Como funcionam os descontos para famílias e para mais de uma modalidade?',
    answer:
      'Na Unidade Prazeres/Piedade, ao treinar mais de uma modalidade você paga integral na 1ª, tem 10% de desconto na 2ª e 15% na 3ª modalidade adicional. No Desconto Família: 2 pessoas ganham 5% por pessoa, 3 pessoas ganham 10% por pessoa e 4 ou mais pessoas ganham 15% por pessoa. Os dois benefícios não se acumulam — aplicamos sempre a condição mais vantajosa para você.',
  },
  {
    id: 'wellhub',
    question: 'O CT Alvim aceita Wellhub (antigo Gympass)?',
    answer:
      'Sim! Aceitamos Wellhub a partir do plano Basic+ na Unidade Prazeres/Piedade (Cajueiro Seco). Basta fazer o check-in no aplicativo Wellhub antes da aula e confirmar sua vaga com a recepção.',
  },
  {
    id: 'lojinha-equipamentos',
    question: 'Preciso já ter luvas ou kimono? Vocês vendem equipamentos no local?',
    answer:
      'Não precisa comprar nada antes de experimentar. Além disso, a Unidade Prazeres/Piedade conta com uma lojinha interna equipada com roupas, shorts de Muay Thai, rashguards e acessórios de treino para quando você quiser montar seu kit.',
  },
  {
    id: 'horarios-unidades',
    question: 'Quais os dias e horários de funcionamento das duas unidades?',
    answer:
      'A Unidade Prazeres/Piedade funciona de Segunda a Sexta, das 06:00 às 22:00. A Unidade IPSEP possui turmas de Muay Thai na Segunda (18h–20h), Terça e Quinta (06h30–07h30 e 18h–20h), Quarta (10h30–11h30 e 18h–20h) e Sexta (10h30–11h30). Ambas ficam fechadas aos sábados e domingos.',
  },
];
