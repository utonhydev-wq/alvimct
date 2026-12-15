import type { UnitId } from '../data/ctAlvimData';

export interface LiveBusinessStatus {
  isOpen: boolean;
  label: 'Aberto agora' | 'Fechado agora';
  detail: string;
  weekdayIndex: number; // 0=Sun, 1=Mon, ..., 6=Sat
  currentMinutes: number;
  timeFormatted: string;
}

const WEEKDAY_MAP: Record<string, number> = {
  sun: 0,
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6,
};

const IPSEP_WINDOWS: Record<number, Array<[number, number]>> = {
  1: [[18 * 60, 20 * 60]], // Segunda: 18:00-20:00
  2: [
    [6 * 60 + 30, 7 * 60 + 30],
    [18 * 60, 20 * 60],
  ], // Terça: 06:30-07:30 e 18:00-20:00
  3: [
    [10 * 60 + 30, 11 * 60 + 30],
    [18 * 60, 20 * 60],
  ], // Quarta: 10:30-11:30 e 18:00-20:00
  4: [
    [6 * 60 + 30, 7 * 60 + 30],
    [18 * 60, 20 * 60],
  ], // Quinta: 06:30-07:30 e 18:00-20:00
  5: [[10 * 60 + 30, 11 * 60 + 30]], // Sexta: 10:30-11:30
};

export function getSaoPauloClock(date: Date = new Date()): {
  weekdayIndex: number;
  hours: number;
  minutes: number;
  currentMinutes: number;
  timeFormatted: string;
} {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const weekdayStr = (parts.find((p) => p.type === 'weekday')?.value || 'mon').toLowerCase().slice(0, 3);
  const rawHour = Number(parts.find((p) => p.type === 'hour')?.value || '0');
  const hours = rawHour === 24 ? 0 : rawHour;
  const minutes = Number(parts.find((p) => p.type === 'minute')?.value || '0');

  return {
    weekdayIndex: WEEKDAY_MAP[weekdayStr] ?? 1,
    hours,
    minutes,
    currentMinutes: hours * 60 + minutes,
    timeFormatted: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`,
  };
}

/**
 * Evaluates live open/closed status in America/Sao_Paulo.
 * Without a specific unit, reflects the main CT Alvim schedule (Prazeres/Piedade: Seg–Sex 06:00–22:00).
 */
export function getLiveBusinessStatus(date: Date = new Date(), unit?: UnitId): LiveBusinessStatus {
  const clock = getSaoPauloClock(date);
  const isWeekday = clock.weekdayIndex >= 1 && clock.weekdayIndex <= 5;

  if (unit === 'ipsep') {
    const windows = IPSEP_WINDOWS[clock.weekdayIndex] || [];
    const isOpen = windows.some(([start, end]) => clock.currentMinutes >= start && clock.currentMinutes < end);
    return {
      isOpen,
      label: isOpen ? 'Aberto agora' : 'Fechado agora',
      detail: isOpen
        ? 'Unidade IPSEP em horário de aula agora'
        : isWeekday
          ? 'Unidade IPSEP fora do horário de aula no momento'
          : 'Fechado aos sábados e domingos',
      weekdayIndex: clock.weekdayIndex,
      currentMinutes: clock.currentMinutes,
      timeFormatted: clock.timeFormatted,
    };
  }

  // Prazeres / Piedade (and overall CT Alvim header badge): Seg a Sex, 06:00 às 22:00
  const isOpen = isWeekday && clock.currentMinutes >= 6 * 60 && clock.currentMinutes < 22 * 60;

  let detail: string;
  if (isOpen) {
    detail = 'Prazeres/Piedade aberto hoje até 22:00';
  } else if (!isWeekday) {
    detail = 'Retornamos segunda-feira às 06:00';
  } else if (clock.currentMinutes < 6 * 60) {
    detail = 'Abre hoje às 06:00 (Prazeres/Piedade)';
  } else {
    detail = clock.weekdayIndex === 5 ? 'Retornamos segunda-feira às 06:00' : 'Abre amanhã às 06:00';
  }

  return {
    isOpen,
    label: isOpen ? 'Aberto agora' : 'Fechado agora',
    detail,
    weekdayIndex: clock.weekdayIndex,
    currentMinutes: clock.currentMinutes,
    timeFormatted: clock.timeFormatted,
  };
}
