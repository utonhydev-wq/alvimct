import React, { useMemo, useState } from 'react';
import { buildWhatsAppUrl, type UnitId } from '../data/ctAlvimData';
import { filterScheduleClasses, getUnitFilterOptions } from '../utils/scheduleFilter';
import { CloseIcon, SearchIcon, WhatsAppIcon } from './Icons';
import { Reveal } from './Reveal';

export const ScheduleSection: React.FC = () => {
  const [unit, setUnit] = useState<UnitId>('prazeres');
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filterOptions = useMemo(() => getUnitFilterOptions(unit), [unit]);

  const filteredClasses = useMemo(
    () => filterScheduleClasses(unit, query, activeFilter),
    [unit, query, activeFilter]
  );

  const handleSwitchUnit = (nextUnit: UnitId) => {
    setUnit(nextUnit);
    setActiveFilter('all');
    setQuery('');
  };

  const unitLabel = unit === 'prazeres' ? 'Prazeres / Piedade (Cajueiro Seco)' : 'IPSEP';

  return (
    <section
      id="horarios"
      className="scroll-mt-16 border-b border-[#E7E2DA] dark:border-white/[0.08] bg-white dark:bg-[#161310] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A1715] dark:text-[#F5F2EE]">
                Quadro de Horários
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#575049] dark:text-[#B8B0A6]">
                Escolha a unidade, filtre por modalidade ou busque pelo professor e reserve sua aula direto no WhatsApp.
              </p>
            </div>

            {/* Unit Switcher */}
            <div
              role="tablist"
              aria-label="Selecionar unidade para horários"
              className="inline-grid grid-cols-2 rounded-xl border border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#12100E] p-1 w-full md:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={unit === 'prazeres'}
                onClick={() => handleSwitchUnit('prazeres')}
                className={`min-h-[44px] rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap ${
                  unit === 'prazeres'
                    ? 'bg-[#F26513] text-white'
                    : 'text-[#575049] dark:text-[#B8B0A6] hover:text-[#1A1715] dark:hover:text-[#F5F2EE]'
                }`}
              >
                Prazeres / Piedade
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={unit === 'ipsep'}
                onClick={() => handleSwitchUnit('ipsep')}
                className={`min-h-[44px] rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap ${
                  unit === 'ipsep'
                    ? 'bg-[#F26513] text-white'
                    : 'text-[#575049] dark:text-[#B8B0A6] hover:text-[#1A1715] dark:hover:text-[#F5F2EE]'
                }`}
              >
                Unidade IPSEP
              </button>
            </div>
          </div>
        </Reveal>

        {/* Search Input + Circular Filter Buttons directly below (mt-3, flex-wrap, no forced horizontal scroll) */}
        <div className="mt-7 rounded-2xl border border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#1B1815] p-4 sm:p-5">
          <div className="relative">
            <label htmlFor="schedule-search" className="sr-only">
              Buscar por professor, modalidade ou dia da semana
            </label>
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6E665E] dark:text-[#9B9288]" />
            <input
              id="schedule-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                unit === 'prazeres'
                  ? 'Buscar por professor (Luciano, Dayana, Pedro...), modalidade ou dia...'
                  : 'Buscar por professor (Luciano, João Pedro) ou dia (segunda, terça...)'
              }
              className="w-full min-h-[46px] rounded-xl border border-[#DDD6CC] dark:border-white/[0.1] bg-white dark:bg-[#12100E] pl-10 pr-10 py-2.5 text-[16px] sm:text-sm text-[#1A1715] dark:text-[#F5F2EE] placeholder:text-[#7D746B] dark:placeholder:text-[#8E857B] focus:border-[#F26513] focus:outline-none focus:ring-2 focus:ring-[#F26513]/25"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpar busca de horários"
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full text-[#6E665E] hover:text-[#1A1715] dark:text-[#B8B0A6] dark:hover:text-white"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filtrar turmas"
            className="mt-3 flex flex-wrap items-center gap-2"
          >
            {filterOptions.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  aria-pressed={isSelected}
                  className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs sm:text-[13px] font-semibold border transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#F26513] text-white border-[#F26513]'
                      : 'bg-white dark:bg-[#12100E] text-[#575049] dark:text-[#B8B0A6] border-[#DDD6CC] dark:border-white/[0.1] hover:border-[#F26513] hover:text-[#1A1715] dark:hover:text-[#F5F2EE]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Meta */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px] text-[#6E665E] dark:text-[#9B9288]">
          <span>
            Unidade <strong className="text-[#1A1715] dark:text-[#F5F2EE]">{unitLabel}</strong> ·{' '}
            <span className="tabular-nums">
              {filteredClasses.length} {filteredClasses.length === 1 ? 'turma encontrada' : 'turmas encontradas'}
            </span>
          </span>
          <span>Sábado e Domingo: Fechado</span>
        </div>

        {/* Empty State */}
        {filteredClasses.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#1B1815] p-8 text-center">
            <p className="text-base font-semibold text-[#1A1715] dark:text-[#F5F2EE]">
              Nenhuma turma encontrada para este filtro.
            </p>
            <p className="mt-1 text-sm text-[#575049] dark:text-[#B8B0A6]">
              Limpe a busca ou troque de unidade para ver todos os horários disponíveis.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveFilter('all');
              }}
              className="mt-4 inline-flex items-center justify-center min-h-[44px] rounded-xl bg-[#F26513] hover:bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150"
            >
              Mostrar todos os horários
            </button>
          </div>
        ) : (
          <>
            {/* Mobile Organized Cards (< md) */}
            <div className="mt-5 grid grid-cols-1 gap-3.5 md:hidden">
              {filteredClasses.map((item) => {
                const bookHref = buildWhatsAppUrl(
                  `Olá! Quero reservar uma aula de ${item.modality} (${item.days}, ${item.time}, ${item.instructor}) na Unidade ${unitLabel}.`
                );
                return (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#1B1815] p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-xl font-bold leading-snug text-[#1A1715] dark:text-[#F5F2EE]">
                          {item.modality}
                        </p>
                        <p className="mt-1 text-xs font-medium leading-snug text-[#6E665E] dark:text-[#B8B0A6] tracking-normal">
                          {item.instructor} · {item.ageNote}
                        </p>
                      </div>
                      <span className="shrink-0 text-right text-xs font-semibold text-[#F26513] dark:text-[#FF7A2F] tracking-normal">
                        {item.period}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-[#E7E2DA] dark:border-white/[0.07] pt-3 text-sm tracking-normal">
                      <span className="shrink-0 font-bold text-[#1A1715] dark:text-[#F5F2EE] tabular-nums">
                        {item.time}
                      </span>
                      <span className="min-w-0 text-right font-medium text-[#575049] dark:text-[#B8B0A6]">
                        {item.days}
                      </span>
                    </div>

                    <a
                      href={bookHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3.5 flex items-center justify-center gap-2 w-full min-h-[44px] rounded-xl border border-[#DDD6CC] dark:border-white/[0.12] bg-white dark:bg-[#12100E] hover:border-[#F26513] px-4 py-2.5 text-sm font-semibold text-[#1A1715] dark:text-[#F5F2EE] text-center leading-snug box-border overflow-hidden transition-colors duration-150"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#F26513]" />
                      <span>Reservar neste horário</span>
                    </a>
                  </article>
                );
              })}
            </div>

            {/* Desktop Clean Editorial Table (md+) */}
            <div className="mt-5 hidden md:block overflow-hidden rounded-2xl border border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#1B1815]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E7E2DA] dark:border-white/[0.08] bg-[#F3EFE9] dark:bg-[#231F1B] text-xs font-semibold text-[#575049] dark:text-[#B8B0A6]">
                    <th className="py-3.5 px-5">Horário</th>
                    <th className="py-3.5 px-5">Dias</th>
                    <th className="py-3.5 px-5">Modalidade</th>
                    <th className="py-3.5 px-5">Professor</th>
                    <th className="py-3.5 px-5 text-right">Reserva</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E2DA] dark:divide-white/[0.07] text-sm">
                  {filteredClasses.map((item) => {
                    const bookHref = buildWhatsAppUrl(
                      `Olá! Quero reservar uma aula de ${item.modality} (${item.days}, ${item.time}, ${item.instructor}) na Unidade ${unitLabel}.`
                    );
                    return (
                      <tr
                        key={item.id}
                        className="bg-white dark:bg-[#1B1815] hover:bg-[#FAF8F5] dark:hover:bg-[#221E1A] transition-colors duration-150"
                      >
                        <td className="py-4 px-5 font-bold text-[#1A1715] dark:text-[#F5F2EE] tabular-nums whitespace-nowrap">
                          {item.time}
                          <span className="ml-2 text-xs font-medium text-[#6E665E] dark:text-[#9B9288]">
                            ({item.period})
                          </span>
                        </td>
                        <td className="py-4 px-5 font-medium text-[#575049] dark:text-[#B8B0A6] whitespace-nowrap">
                          {item.days}
                        </td>
                        <td className="py-4 px-5">
                          <span className="font-semibold text-[#1A1715] dark:text-[#F5F2EE]">
                            {item.modality}
                          </span>
                          <span className="block text-xs text-[#6E665E] dark:text-[#9B9288]">
                            {item.ageNote}
                          </span>
                        </td>
                        <td className="py-4 px-5 font-medium text-[#575049] dark:text-[#B8B0A6] whitespace-nowrap">
                          {item.instructor}
                        </td>
                        <td className="py-4 px-5 text-right whitespace-nowrap">
                          <a
                            href={bookHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DDD6CC] dark:border-white/[0.12] bg-[#FAF8F5] dark:bg-[#12100E] hover:bg-[#F26513] hover:border-[#F26513] hover:text-white px-3.5 py-2 text-xs font-semibold text-[#1A1715] dark:text-[#F5F2EE] transition-colors duration-150"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5" />
                            <span>Reservar</span>
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
