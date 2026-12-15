import { SCHEDULE_CLASSES, type ScheduleClass, type UnitId } from '../data/ctAlvimData';

export type ScheduleFilterOption = {
  id: string;
  label: string;
};

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function getUnitFilterOptions(unit: UnitId): ScheduleFilterOption[] {
  if (unit === 'prazeres') {
    return [
      { id: 'all', label: 'Todas' },
      { id: 'Muay Thai', label: 'Muay Thai' },
      { id: 'Jiu-Jitsu', label: 'Jiu-Jitsu' },
      { id: 'Jiu-Jitsu Feminino', label: 'Feminino' },
      { id: 'Kids', label: 'Infantil / Kids' },
      { id: 'Judô Kids', label: 'Judô Kids' },
    ];
  }

  return [
    { id: 'all', label: 'Todos os horários' },
    { id: 'Manhã', label: 'Manhã' },
    { id: 'Noite', label: 'Noite' },
    { id: 'Luciano', label: 'Prof. Luciano' },
    { id: 'João Pedro', label: 'Inst. João Pedro' },
  ];
}

export function filterScheduleClasses(
  unit: UnitId,
  query: string,
  activeFilter: string,
  classes: ScheduleClass[] = SCHEDULE_CLASSES
): ScheduleClass[] {
  const normalizedQuery = normalizeText(query);

  return classes.filter((item) => {
    if (item.unit !== unit) return false;

    // Filter pill check
    if (activeFilter !== 'all') {
      if (unit === 'prazeres') {
        if (activeFilter === 'Jiu-Jitsu') {
          if (!item.category.startsWith('Jiu-Jitsu')) return false;
        } else if (activeFilter === 'Kids') {
          if (item.category !== 'Jiu-Jitsu Kids' && item.category !== 'Judô Kids') return false;
        } else if (item.category !== activeFilter) {
          return false;
        }
      } else {
        if (activeFilter === 'Manhã' || activeFilter === 'Noite') {
          if (item.period !== activeFilter) return false;
        } else if (!normalizeText(item.instructor).includes(normalizeText(activeFilter))) {
          return false;
        }
      }
    }

    // Search query check (accent-insensitive across professor, modality, days, period, time, ageNote)
    if (normalizedQuery.length > 0) {
      const searchable = normalizeText(
        [
          item.modality,
          item.instructor,
          item.days,
          item.daysNormalized.join(' '),
          item.period,
          item.time,
          item.ageNote,
        ].join(' ')
      );
      const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
      const matchesAllTokens = tokens.every((token) => searchable.includes(token));
      if (!matchesAllTokens) return false;
    }

    return true;
  });
}
