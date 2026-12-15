import React, { useState } from 'react';
import {
  IPSEP_PLANS,
  PRAZERES_PROMO_CONDITIONS,
  PRAZERES_PROMO_PLANS,
  PRAZERES_REGULAR_PLANS,
  buildWhatsAppUrl,
  type UnitId,
} from '../data/ctAlvimData';
import { WhatsAppIcon } from './Icons';
import { Reveal } from './Reveal';

export const PlansSection: React.FC = () => {
  const [unit, setUnit] = useState<UnitId>('prazeres');

  return (
    <section
      id="planos"
      className="scroll-mt-16 border-b border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#12100E] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A1715] dark:text-[#F5F2EE]">
                Planos e Condições Comerciais
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#575049] dark:text-[#B8B0A6]">
                Valores transparentes para você escolher a frequência ideal e começar a treinar com acompanhamento profissional.
              </p>
            </div>

            {/* Unit Switcher */}
            <div
              role="tablist"
              aria-label="Selecionar unidade para planos"
              className="inline-grid grid-cols-2 rounded-xl border border-[#E7E2DA] dark:border-white/[0.08] bg-white dark:bg-[#1B1815] p-1 w-full md:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={unit === 'prazeres'}
                onClick={() => setUnit('prazeres')}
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
                onClick={() => setUnit('ipsep')}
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

        {unit === 'prazeres' ? (
          <div className="mt-9 space-y-8">
            {/* 1. Plano Promocional — Condição Especial de Lançamento */}
            <div className="rounded-2xl border border-[#F26513]/40 dark:border-[#FF7A2F]/40 bg-white dark:bg-[#1B1815] p-5 sm:p-7">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-[#EFEAE2] dark:border-white/[0.08] pb-4">
                <div>
                  <h3 className="font-display text-2xl sm:text-[28px] font-bold text-[#1A1715] dark:text-[#F5F2EE]">
                    Plano Promocional — Condição Especial de Lançamento
                  </h3>
                  <p className="mt-1 text-sm text-[#575049] dark:text-[#B8B0A6]">
                    Contrato Trimestral · 1 modalidade à escolha · Unidade Prazeres / Piedade
                  </p>
                </div>
                <span className="self-start sm:self-center text-xs font-bold text-[#F26513] dark:text-[#FF7A2F] uppercase tracking-wider">
                  Vagas limitadas
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                {PRAZERES_PROMO_PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    className={`flex flex-col justify-between rounded-xl border p-4 sm:p-5 ${
                      plan.badge
                        ? 'border-[#F26513] bg-[#FFF8F3] dark:bg-[#251B14]'
                        : 'border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#12100E]'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h4 className="min-w-0 flex-1 text-base font-bold leading-snug text-[#1A1715] dark:text-[#F5F2EE] tracking-normal">
                          {plan.frequency}
                        </h4>
                        {plan.badge && (
                          <span className="shrink-0 text-right text-xs font-bold text-[#F26513] dark:text-[#FF7A2F]">
                            {plan.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-3 flex items-baseline gap-1">
                        <span className="font-display text-4xl font-extrabold text-[#1A1715] dark:text-[#F5F2EE] tabular-nums">
                          {plan.price}
                        </span>
                        <span className="text-sm font-medium text-[#6E665E] dark:text-[#9B9288]">
                          {plan.periodLabel}
                        </span>
                      </p>
                      <p className="mt-1 text-xs text-[#6E665E] dark:text-[#9B9288]">
                        Trimestral · 1 modalidade à escolha
                      </p>
                    </div>

                    <a
                      href={buildWhatsAppUrl(plan.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-5 flex items-center justify-center gap-2 w-full min-h-[44px] rounded-xl px-4 py-3 text-sm font-semibold text-center leading-snug box-border overflow-hidden transition-colors duration-150 ${
                        plan.badge
                          ? 'bg-[#F26513] hover:bg-[#EA580C] text-white'
                          : 'bg-[#1A1715] hover:bg-[#F26513] dark:bg-[#2A2520] dark:hover:bg-[#F26513] text-white'
                      }`}
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Garantir vaga promocional</span>
                    </a>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[#6E665E] dark:text-[#9B9288]">
                <strong className="text-[#1A1715] dark:text-[#F5F2EE]">Condições:</strong>{' '}
                {PRAZERES_PROMO_CONDITIONS}
              </p>
            </div>

            {/* 2. Planos Regulares */}
            <div className="rounded-2xl border border-[#E7E2DA] dark:border-white/[0.08] bg-white dark:bg-[#1B1815] p-5 sm:p-7">
              <div className="border-b border-[#EFEAE2] dark:border-white/[0.08] pb-4">
                <h3 className="font-display text-2xl sm:text-[26px] font-bold text-[#1A1715] dark:text-[#F5F2EE]">
                  Planos Regulares — Prazeres / Piedade
                </h3>
                <p className="mt-1 text-sm text-[#575049] dark:text-[#B8B0A6]">
                  Opções flexíveis no Mensal, Semestral ou Anual para escolher conforme sua rotina de treinos.
                </p>
              </div>

              {/* Mobile Stacked Cards */}
              <div className="mt-5 space-y-4 md:hidden">
                {PRAZERES_REGULAR_PLANS.map((row) => (
                  <div
                    key={row.id}
                    className="rounded-xl border border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#12100E] p-4"
                  >
                    <h4 className="text-base font-bold leading-snug text-[#1A1715] dark:text-[#F5F2EE] tracking-normal">
                      {row.frequency}
                    </h4>
                    {row.note && (
                      <p className="mt-1 text-xs leading-relaxed text-[#6E665E] dark:text-[#9B9288] tracking-normal">
                        {row.note}
                      </p>
                    )}

                    <dl className="mt-3 divide-y divide-[#E7E2DA] dark:divide-white/[0.07] border-t border-[#E7E2DA] dark:border-white/[0.07] text-sm">
                      <div className="flex items-baseline justify-between gap-4 py-2.5">
                        <dt className="min-w-0 flex-1 text-xs font-medium text-[#6E665E] dark:text-[#9B9288] tracking-normal">
                          Plano Mensal
                        </dt>
                        <dd className="shrink-0 text-right font-bold text-[#1A1715] dark:text-[#F5F2EE] tabular-nums">
                          {row.mensal}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-2.5">
                        <dt className="min-w-0 flex-1 text-xs font-medium text-[#6E665E] dark:text-[#9B9288] tracking-normal">
                          Plano Semestral
                        </dt>
                        <dd className="shrink-0 text-right font-bold text-[#1A1715] dark:text-[#F5F2EE] tabular-nums">
                          {row.semestral}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-2.5 pb-1">
                        <dt className="min-w-0 flex-1 text-xs font-semibold text-[#F26513] dark:text-[#FF7A2F] tracking-normal">
                          Plano Anual
                        </dt>
                        <dd className="shrink-0 text-right font-bold text-[#F26513] dark:text-[#FF7A2F] tabular-nums">
                          {row.anual}
                        </dd>
                      </div>
                    </dl>

                    <a
                      href={buildWhatsAppUrl(row.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 flex items-center justify-center gap-2 w-full min-h-[44px] rounded-xl border border-[#DDD6CC] dark:border-white/[0.12] bg-white dark:bg-[#1B1815] hover:border-[#F26513] px-4 py-2.5 text-sm font-semibold text-[#1A1715] dark:text-[#F5F2EE] text-center leading-snug box-border overflow-hidden transition-colors duration-150"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#F26513]" />
                      <span>Escolher este plano</span>
                    </a>
                  </div>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="mt-5 hidden md:block overflow-hidden rounded-xl border border-[#E7E2DA] dark:border-white/[0.08]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#231F1B] text-xs font-semibold text-[#575049] dark:text-[#B8B0A6]">
                      <th className="py-3.5 px-5">Frequência</th>
                      <th className="py-3.5 px-5">Mensal</th>
                      <th className="py-3.5 px-5">Semestral</th>
                      <th className="py-3.5 px-5 text-[#F26513] dark:text-[#FF7A2F]">Anual</th>
                      <th className="py-3.5 px-5 text-right">Matrícula</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7E2DA] dark:divide-white/[0.07] text-sm">
                    {PRAZERES_REGULAR_PLANS.map((row) => (
                      <tr key={row.id} className="bg-white dark:bg-[#1B1815]">
                        <td className="py-4 px-5">
                          <span className="font-bold text-[#1A1715] dark:text-[#F5F2EE]">
                            {row.frequency}
                          </span>
                          {row.note && (
                            <span className="block text-xs text-[#6E665E] dark:text-[#9B9288] mt-0.5">
                              {row.note}
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-5 font-semibold text-[#1A1715] dark:text-[#F5F2EE] tabular-nums whitespace-nowrap">
                          {row.mensal}
                        </td>
                        <td className="py-4 px-5 font-semibold text-[#1A1715] dark:text-[#F5F2EE] tabular-nums whitespace-nowrap">
                          {row.semestral}
                        </td>
                        <td className="py-4 px-5 font-bold text-[#F26513] dark:text-[#FF7A2F] tabular-nums whitespace-nowrap">
                          {row.anual}
                        </td>
                        <td className="py-4 px-5 text-right whitespace-nowrap">
                          <a
                            href={buildWhatsAppUrl(row.whatsappMessage)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DDD6CC] dark:border-white/[0.12] bg-[#FAF8F5] dark:bg-[#12100E] hover:bg-[#F26513] hover:border-[#F26513] hover:text-white px-3.5 py-2 text-xs font-semibold text-[#1A1715] dark:text-[#F5F2EE] transition-colors duration-150"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5" />
                            <span>Contratar</span>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3. Descontos Especiais (Multimodalidade & Família) + Wellhub */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#E7E2DA] dark:border-white/[0.08] bg-white dark:bg-[#1B1815] p-4 sm:p-6">
                <h3 className="font-display text-2xl font-bold text-[#1A1715] dark:text-[#F5F2EE]">
                  Mais de uma modalidade
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#575049] dark:text-[#B8B0A6] tracking-normal">
                  Combine Muay Thai, Jiu-Jitsu e outras turmas com condição progressiva:
                </p>
                <ul className="mt-4 divide-y divide-[#EFEAE2] dark:divide-white/[0.07] text-sm">
                  <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 first:pt-1">
                    <span className="min-w-0 flex-1 leading-snug text-[#575049] dark:text-[#B8B0A6] tracking-normal">
                      1ª modalidade
                    </span>
                    <span className="shrink-0 text-right font-semibold text-[#1A1715] dark:text-[#F5F2EE] tracking-normal">
                      Preço integral
                    </span>
                  </li>
                  <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                    <span className="min-w-0 flex-1 leading-snug text-[#575049] dark:text-[#B8B0A6] tracking-normal">
                      2ª modalidade adicional
                    </span>
                    <span className="shrink-0 text-right font-bold text-[#F26513] dark:text-[#FF7A2F] tabular-nums tracking-normal">
                      10% de desconto
                    </span>
                  </li>
                  <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 last:pb-0">
                    <span className="min-w-0 flex-1 leading-snug text-[#575049] dark:text-[#B8B0A6] tracking-normal">
                      3ª modalidade adicional
                    </span>
                    <span className="shrink-0 text-right font-bold text-[#F26513] dark:text-[#FF7A2F] tabular-nums tracking-normal">
                      15% de desconto
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E7E2DA] dark:border-white/[0.08] bg-white dark:bg-[#1B1815] p-4 sm:p-6">
                <h3 className="font-display text-2xl font-bold text-[#1A1715] dark:text-[#F5F2EE]">
                  Desconto para famílias
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#575049] dark:text-[#B8B0A6] tracking-normal">
                  Traga filhos, cônjuge ou familiares para treinar juntos no CT Alvim:
                </p>
                <ul className="mt-4 divide-y divide-[#EFEAE2] dark:divide-white/[0.07] text-sm">
                  <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 first:pt-1">
                    <span className="min-w-0 flex-1 leading-snug text-[#575049] dark:text-[#B8B0A6] tracking-normal">
                      1 pessoa
                    </span>
                    <span className="shrink-0 text-right font-semibold text-[#1A1715] dark:text-[#F5F2EE] tracking-normal">
                      Preço normal
                    </span>
                  </li>
                  <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                    <span className="min-w-0 flex-1 leading-snug text-[#575049] dark:text-[#B8B0A6] tracking-normal">
                      2 pessoas
                    </span>
                    <span className="shrink-0 text-right font-bold text-[#F26513] dark:text-[#FF7A2F] tabular-nums tracking-normal">
                      5% por pessoa
                    </span>
                  </li>
                  <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                    <span className="min-w-0 flex-1 leading-snug text-[#575049] dark:text-[#B8B0A6] tracking-normal">
                      3 pessoas
                    </span>
                    <span className="shrink-0 text-right font-bold text-[#F26513] dark:text-[#FF7A2F] tabular-nums tracking-normal">
                      10% por pessoa
                    </span>
                  </li>
                  <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 last:pb-0">
                    <span className="min-w-0 flex-1 leading-snug text-[#575049] dark:text-[#B8B0A6] tracking-normal">
                      4 ou mais pessoas
                    </span>
                    <span className="shrink-0 text-right font-bold text-[#F26513] dark:text-[#FF7A2F] tabular-nums tracking-normal">
                      15% por pessoa
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#6E665E] dark:text-[#9B9288]">
              <strong className="text-[#1A1715] dark:text-[#F5F2EE]">Regra de descontos:</strong> O desconto familiar não é acumulado com o desconto por contratação de modalidades adicionais; aplica-se sempre o benefício mais vantajoso.
            </p>

            {/* Wellhub Corporate Benefit Bar */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-[#E7E2DA] dark:border-white/[0.08] bg-white dark:bg-[#1B1815] p-5 sm:p-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#1A1715] dark:text-[#F5F2EE]">
                  Benefício Corporativo Wellhub
                </h3>
                <p className="mt-1 text-sm text-[#575049] dark:text-[#B8B0A6]">
                  Aceitamos <strong className="text-[#1A1715] dark:text-[#F5F2EE]">Wellhub a partir do plano Basic+</strong> na Unidade Prazeres/Piedade (Cajueiro Seco).
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  'Olá! Tenho Wellhub (a partir do Basic+) e gostaria de agendar minha aula na Unidade Prazeres/Piedade.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] rounded-xl bg-[#F26513] hover:bg-[#EA580C] px-5 py-3 text-sm font-semibold text-white text-center leading-snug box-border overflow-hidden transition-colors duration-150 shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Treinar com Wellhub</span>
              </a>
            </div>
          </div>
        ) : (
          /* Unidade IPSEP (Muay Thai) */
          <div className="mt-9">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {IPSEP_PLANS.map((plan) => (
                <article
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 sm:p-6 ${
                    plan.badge
                      ? 'border-[#F26513] bg-[#FFF8F3] dark:bg-[#251B14] sm:col-span-2 lg:col-span-1'
                      : 'border-[#E7E2DA] dark:border-white/[0.08] bg-white dark:bg-[#1B1815]'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="min-w-0 flex-1 font-display text-2xl font-bold leading-snug text-[#1A1715] dark:text-[#F5F2EE]">
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span className="shrink-0 text-right text-xs font-bold text-[#F26513] dark:text-[#FF7A2F]">
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <p className="mt-4 flex items-baseline gap-1">
                      <span className="font-display text-4xl font-extrabold text-[#1A1715] dark:text-[#F5F2EE] tabular-nums">
                        {plan.price}
                      </span>
                      <span className="text-sm font-medium text-[#6E665E] dark:text-[#9B9288]">
                        {plan.unitSuffix}
                      </span>
                    </p>

                    <p className="mt-2 text-xs font-medium text-[#6E665E] dark:text-[#9B9288]">
                      Unidade IPSEP · Muay Thai (12+ e adulto)
                    </p>

                    {plan.highlight && (
                      <p className="mt-3 border-t border-[#E7E2DA] dark:border-white/[0.08] pt-3 text-sm leading-relaxed text-[#575049] dark:text-[#B8B0A6]">
                        {plan.highlight}
                      </p>
                    )}
                  </div>

                  <a
                    href={buildWhatsAppUrl(plan.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-6 flex items-center justify-center gap-2 w-full min-h-[44px] rounded-xl px-5 py-3 text-sm font-semibold text-center leading-snug box-border overflow-hidden transition-colors duration-150 ${
                      plan.badge
                        ? 'bg-[#F26513] hover:bg-[#EA580C] text-white'
                        : 'bg-[#1A1715] hover:bg-[#F26513] dark:bg-[#2A2520] dark:hover:bg-[#F26513] text-white'
                    }`}
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Contratar no WhatsApp</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
