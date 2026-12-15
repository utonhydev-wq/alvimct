import { BRAND, buildWhatsAppUrl } from '../data/ctAlvimData';
import { getLiveBusinessStatus } from './businessHours';
import { normalizeText } from './scheduleFilter';

export interface ChatResponse {
  text: string;
  whatsappLabel?: string;
  whatsappUrl?: string;
}

export const QUICK_CHIPS = ['Horários', 'Planos', 'Unidades', 'Modalidades'] as const;

export function getAssistantReply(rawInput: string, now: Date = new Date()): ChatResponse {
  const q = normalizeText(rawInput);
  const statusPrazeres = getLiveBusinessStatus(now, 'prazeres');
  const statusIpsep = getLiveBusinessStatus(now, 'ipsep');

  // 1. Live status / open now
  if (
    q.includes('aberto') ||
    q.includes('fechado') ||
    q.includes('funcionando agora') ||
    q.includes('abre') ||
    q.includes('sabado') ||
    q.includes('domingo')
  ) {
    return {
      text: `Agora (${statusPrazeres.timeFormatted}, horário de Brasília):\n• Prazeres / Piedade: ${statusPrazeres.label} (Seg a Sex, 06:00 às 22:00).\n• IPSEP: ${statusIpsep.label} (turmas em horários específicos de Seg a Sex).\nAos sábados e domingos ambas as unidades ficam fechadas.`,
      whatsappLabel: 'Agendar aula no WhatsApp',
      whatsappUrl: buildWhatsAppUrl('Olá! Vim pelo site do CT Alvim e gostaria de agendar uma aula experimental.'),
    };
  }

  // 2. Wellhub / Gympass
  if (q.includes('wellhub') || q.includes('gympass') || q.includes('totalpass') || q.includes('corporativo')) {
    return {
      text: 'Aceitamos Wellhub (a partir do plano Basic+) na Unidade Prazeres / Piedade (Cajueiro Seco). Basta fazer o check-in no app Wellhub e confirmar sua aula com nossa equipe!',
      whatsappLabel: 'Confirmar via Wellhub',
      whatsappUrl: buildWhatsAppUrl('Olá! Tenho Wellhub (Basic+) e gostaria de agendar uma aula na Unidade Prazeres/Piedade.'),
    };
  }

  // 3. Descontos (Família / Multimodalidade)
  if (
    q.includes('desconto') ||
    q.includes('familia') ||
    q.includes('casal') ||
    q.includes('duas modalidade') ||
    q.includes('mais de uma') ||
    q.includes('multimodalidade')
  ) {
    return {
      text: 'Na Unidade Prazeres / Piedade temos dois benefícios especiais (não cumulativos entre si — aplicamos sempre o mais vantajoso):\n• Multimodalidade: 1ª integral, 2ª com 10% OFF e 3ª com 15% OFF.\n• Família: 2 pessoas (5%/pessoa), 3 pessoas (10%/pessoa) e 4+ pessoas (15%/pessoa).',
      whatsappLabel: 'Simular desconto no WhatsApp',
      whatsappUrl: buildWhatsAppUrl('Olá! Gostaria de simular um plano com desconto família ou multimodalidade na Unidade Prazeres/Piedade.'),
    };
  }

  // 4. Planos / Valores / Preços
  if (
    q.includes('plano') ||
    q.includes('preco') ||
    q.includes('valor') ||
    q.includes('mensal') ||
    q.includes('trimestral') ||
    q.includes('promoc') ||
    q.includes('avulsa') ||
    q.includes('quanto custa') ||
    q.includes('mensalidade')
  ) {
    if (q.includes('ipsep')) {
      return {
        text: 'Planos Unidade IPSEP (Muay Thai):\n• Horário livre: R$ 120,00/mês (+ 1 acesso no mês em Cajueiro Seco)\n• 3x/semana: R$ 100,00/mês\n• 2x/semana: R$ 80,00/mês\n• 1x/semana: R$ 60,00/mês\n• Aula avulsa: R$ 25,00',
        whatsappLabel: 'Contratar plano IPSEP',
        whatsappUrl: buildWhatsAppUrl('Olá! Gostaria de contratar um plano de Muay Thai na Unidade IPSEP do CT Alvim.'),
      };
    }

    return {
      text: 'Temos opções nas duas unidades:\n• Prazeres / Piedade — Promo Trimestral (vagas limitadas): 2x R$ 99,90/mês | 3x R$ 119,90/mês | Livre R$ 139,90/mês (à vista ou recorrência no cartão). Regulares a partir de R$ 109,90/mês no anual.\n• IPSEP (Muay Thai): 1x R$ 60 | 2x R$ 80 | 3x R$ 100 | Livre R$ 120/mês (+1 acesso/mês em Cajueiro Seco) | Avulsa R$ 25.',
      whatsappLabel: 'Ver melhor plano no WhatsApp',
      whatsappUrl: buildWhatsAppUrl('Olá! Gostaria de tirar dúvidas sobre os planos do CT Alvim e fazer minha matrícula.'),
    };
  }

  // 5. Horários específicos ou gerais
  if (
    q.includes('horario') ||
    q.includes('hora') ||
    q.includes('grade') ||
    q.includes('turma') ||
    q.includes('dia') ||
    q.includes('manha') ||
    q.includes('noite') ||
    q.includes('tarde')
  ) {
    if (q.includes('ipsep')) {
      return {
        text: 'Horários Unidade IPSEP (Muay Thai):\n• 06:30–07:30 (Ter/Qui) — Prof. Luciano\n• 10:30–11:30 (Qua/Sex) — Prof. Luciano\n• 18:00–19:00 (Seg/Qua: Inst. João Pedro | Ter/Qui: Prof. Luciano)\n• 19:00–20:00 (Seg a Qui) — Prof. Luciano',
        whatsappLabel: 'Agendar aula no IPSEP',
        whatsappUrl: buildWhatsAppUrl('Olá! Quero agendar uma aula de Muay Thai na Unidade IPSEP.'),
      };
    }

    return {
      text: `Prazeres / Piedade (Seg a Sex, 06h–22h — ${statusPrazeres.label}):\n• Muay Thai: 06h, 17h30 e 20h (Seg/Qua/Sex); 19h30 (Ter/Qui)\n• Jiu-Jitsu: Kids 16h30 e Adulto 18h30 (Seg/Qua/Sex); Feminino 21h (Ter/Qui)\n• Judô Kids: 18h (Ter/Qui)\nIPSEP (Muay Thai): 06h30 (Ter/Qui), 10h30 (Qua/Sex), 18h e 19h (Seg a Qui).`,
      whatsappLabel: 'Reservar horário no WhatsApp',
      whatsappUrl: buildWhatsAppUrl('Olá! Vi os horários no site e gostaria de reservar minha aula experimental no CT Alvim.'),
    };
  }

  // 6. Professores
  if (
    q.includes('professor') ||
    q.includes('luciano') ||
    q.includes('dayana') ||
    q.includes('paulo') ||
    q.includes('pedro') ||
    q.includes('maximo') ||
    q.includes('breno') ||
    q.includes('joao pedro')
  ) {
    return {
      text: 'Nossa equipe de professores:\n• Prof. Luciano Alvim (liderança e Muay Thai em Prazeres e IPSEP)\n• Prof. Dayana (Jiu-Jitsu Kids e Jiu-Jitsu Feminino)\n• Prof. Pedro (Jiu-Jitsu Adulto)\n• Prof. Paulo (Judô Kids)\n• Prof. Máximo e Prof. Breno (Muay Thai em Prazeres)\n• Instrutor João Pedro (Muay Thai no IPSEP)',
      whatsappLabel: 'Falar com a equipe',
      whatsappUrl: buildWhatsAppUrl('Olá! Gostaria de falar com a equipe do CT Alvim sobre as turmas.'),
    };
  }

  // 7. Unidades / Endereços / Localização
  if (
    q.includes('unidade') ||
    q.includes('endereco') ||
    q.includes('onde fica') ||
    q.includes('localizacao') ||
    q.includes('mapa') ||
    q.includes('cajueiro') ||
    q.includes('piedade') ||
    q.includes('prazeres') ||
    q.includes('ipsep')
  ) {
    return {
      text: 'Temos 2 unidades (ambas nota 5,0 no Google):\n• Prazeres / Piedade (Cajueiro Seco): R. Prof. Severiano Tolentino, 661 - Jaboatão dos Guararapes/PE (Muay Thai, Jiu-Jitsu, Judô Kids e Wellhub Basic+).\n• IPSEP (Alvim Muay Thai): R. Abdias Cabral de Moura, 403 - Ipsep, Recife/PE (Muay Thai).',
      whatsappLabel: 'Tirar dúvida sobre unidades',
      whatsappUrl: buildWhatsAppUrl('Olá! Gostaria de saber qual unidade do CT Alvim é melhor para o meu treino.'),
    };
  }

  // 8. Modalidades e idades mínimas
  if (
    q.includes('modalidade') ||
    q.includes('muay') ||
    q.includes('jiu') ||
    q.includes('judo') ||
    q.includes('kids') ||
    q.includes('infantil') ||
    q.includes('crianca') ||
    q.includes('feminino') ||
    q.includes('mulher') ||
    q.includes('idade')
  ) {
    return {
      text: 'Modalidades e idades mínimas no CT Alvim:\n• Muay Thai: a partir de 12 anos e adulto (Prazeres/Piedade e IPSEP).\n• Jiu-Jitsu: Kids a partir de 6 anos, Adulto e turma exclusiva Feminina (Prazeres/Piedade).\n• Judô Kids: infantil a partir de 5 anos (Prazeres/Piedade).',
      whatsappLabel: 'Agendar aula experimental',
      whatsappUrl: buildWhatsAppUrl('Olá! Quero saber mais sobre as modalidades do CT Alvim e marcar uma aula experimental.'),
    };
  }

  // 9. Estrutura / Lojinha / Equipamentos / Experimental
  if (
    q.includes('loja') ||
    q.includes('lojinha') ||
    q.includes('equipamento') ||
    q.includes('luva') ||
    q.includes('short') ||
    q.includes('rashguard') ||
    q.includes('tatame') ||
    q.includes('estrutura')
  ) {
    return {
      text: 'A Unidade Prazeres / Piedade possui 2 tatames amplos (8m×6m e 8m×5m em expansão para 8m×6m), equipamentos novos, sacos de pancada profissionais, banheiros, espaço arejado e lojinha interna com roupas, shorts de Muay Thai, rashguards e acessórios.',
      whatsappLabel: 'Conhecer o espaço',
      whatsappUrl: buildWhatsAppUrl('Olá! Gostaria de agendar uma visita para conhecer a estrutura do CT Alvim.'),
    };
  }

  // 10. Aula experimental / Matrícula / Contato
  if (
    q.includes('experimental') ||
    q.includes('agendar') ||
    q.includes('matricula') ||
    q.includes('comecar') ||
    q.includes('iniciante') ||
    q.includes('whatsapp') ||
    q.includes('telefone') ||
    q.includes('contato')
  ) {
    return {
      text: `Atendemos iniciantes, esportistas e atletas! Para agendar sua aula experimental ou tirar dúvidas diretas, fale no WhatsApp oficial ${BRAND.phoneDisplay}. No momento a Unidade Prazeres/Piedade está: ${statusPrazeres.label.toLowerCase()}.`,
      whatsappLabel: 'Agendar pelo WhatsApp',
      whatsappUrl: buildWhatsAppUrl('Olá! Sou iniciante e gostaria de agendar uma aula experimental no CT Alvim.'),
    };
  }

  // Fallback grounded exclusively in real data
  return {
    text: `Posso ajudar com informações oficiais do CT Alvim: horários das unidades Prazeres/Piedade e IPSEP, planos promocionais e regulares, descontos família/multimodalidade, Wellhub (Basic+), modalidades e idades mínimas. Toque em um dos tópicos abaixo ou fale direto no WhatsApp ${BRAND.phoneDisplay}.`,
    whatsappLabel: 'Falar no WhatsApp',
    whatsappUrl: buildWhatsAppUrl('Olá! Vim pelo site do CT Alvim e gostaria de mais informações.'),
  };
}
