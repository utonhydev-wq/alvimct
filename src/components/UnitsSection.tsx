import React from 'react';
import { BRAND, UNITS, buildWhatsAppUrl } from '../data/ctAlvimData';
import { useLiveStatus } from '../hooks/useLiveStatus';
import { ExternalArrowIcon, GoogleStarIcon, MapsPinIcon, WhatsAppIcon } from './Icons';
import { Reveal } from './Reveal';

export const UnitsSection: React.FC = () => {
  const prazeresStatus = useLiveStatus('prazeres');
  const ipsepStatus = useLiveStatus('ipsep');

  const statusByUnit = {
    prazeres: prazeresStatus,
    ipsep: ipsepStatus,
  } as const;

  return (
    <section
      id="unidades"
      className="scroll-mt-16 border-b border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#12100E] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A1715] dark:text-[#F5F2EE]">
              Unidades, Localização e Avaliações
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#575049] dark:text-[#B8B0A6]">
              Escolha a unidade mais próxima da sua rotina. Ambas avaliadas com nota máxima de 5,0 estrelas no Google.
            </p>
          </div>
        </Reveal>

        <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {UNITS.map((unit, idx) => {
            const status = statusByUnit[unit.id];
            return (
              <Reveal key={unit.id} delayMs={idx * 80} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E7E2DA] dark:border-white/[0.08] bg-white dark:bg-[#1B1815] p-4 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 border-b border-[#EFEAE2] dark:border-white/[0.08] pb-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-2xl sm:text-[26px] font-bold leading-snug text-[#1A1715] dark:text-[#F5F2EE]">
                          {unit.name}
                        </h3>
                        <p className="mt-1 text-xs sm:text-[13px] font-medium text-[#6E665E] dark:text-[#9B9288] tracking-normal">
                          {unit.subtitle}
                        </p>
                      </div>

                      {/* Real Google 5.0 rating */}
                      <div className="flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#1A1715] dark:text-[#F5F2EE] tracking-normal">
                        <GoogleStarIcon className="w-4 h-4 text-[#F26513]" />
                        <span className="tabular-nums">{unit.rating}</span>
                        <span className="font-normal text-[#6E665E] dark:text-[#9B9288] tabular-nums">
                          ({unit.reviewCount} avaliações)
                        </span>
                      </div>
                    </div>

                    {/* Live status line */}
                    <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-semibold tracking-normal">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 border shrink-0 ${
                          status.isOpen
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700/60'
                            : 'bg-[#F1ECE4] text-[#575049] border-[#DFD8CE] dark:bg-[#231F1B] dark:text-[#D1C9C0] dark:border-white/10'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            status.isOpen ? 'bg-emerald-600 dark:bg-emerald-400' : 'bg-[#8A8076]'
                          }`}
                        />
                        {status.label}
                      </span>
                      <span className="font-normal text-[#6E665E] dark:text-[#9B9288] leading-snug">
                        {status.detail}
                      </span>
                    </div>

                    {/* Address & Hours */}
                    <dl className="mt-5 space-y-3.5 text-sm">
                      <div>
                        <dt className="font-semibold text-[#1A1715] dark:text-[#F5F2EE]">Endereço</dt>
                        <dd className="mt-0.5 leading-relaxed text-[#575049] dark:text-[#B8B0A6]">
                          {unit.address}
                        </dd>
                      </div>

                      <div>
                        <dt className="font-semibold text-[#1A1715] dark:text-[#F5F2EE]">Horários</dt>
                        <dd className="mt-1 space-y-0.5 text-[#575049] dark:text-[#B8B0A6]">
                          {unit.hoursDetail.map((line) => (
                            <p key={line} className="tabular-nums">
                              {line}
                            </p>
                          ))}
                        </dd>
                      </div>

                      <div>
                        <dt className="font-semibold text-[#1A1715] dark:text-[#F5F2EE]">Modalidades</dt>
                        <dd className="mt-0.5 leading-relaxed text-[#575049] dark:text-[#B8B0A6]">
                          {unit.modalitiesText}
                        </dd>
                      </div>

                      {unit.wellhubNote && (
                        <div className="pt-1 text-xs font-semibold text-[#F26513] dark:text-[#FF7A2F]">
                          {unit.wellhubNote}
                        </div>
                      )}
                    </dl>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <a
                      href={unit.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full min-h-[44px] rounded-xl border border-[#DDD6CC] dark:border-white/[0.12] bg-[#FAF8F5] dark:bg-[#12100E] hover:border-[#F26513] px-4 py-3 text-sm font-semibold text-[#1A1715] dark:text-[#F5F2EE] text-center leading-snug box-border overflow-hidden transition-colors duration-150"
                    >
                      <MapsPinIcon className="w-4 h-4 text-[#F26513]" />
                      <span>Como chegar no Maps</span>
                    </a>

                    <a
                      href={buildWhatsAppUrl(unit.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full min-h-[44px] rounded-xl bg-[#F26513] hover:bg-[#EA580C] px-4 py-3 text-sm font-semibold text-white text-center leading-snug box-border overflow-hidden transition-colors duration-150"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Falar com a unidade</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Google Review Invitation Block */}
        <Reveal delayMs={140}>
          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-[#E7E2DA] dark:border-white/[0.08] bg-white dark:bg-[#1B1815] p-6 sm:p-7">
            <div>
              <div className="flex items-center gap-1 text-[#F26513]" aria-label="Avaliação 5 de 5 estrelas no Google">
                <GoogleStarIcon className="w-4 h-4" />
                <GoogleStarIcon className="w-4 h-4" />
                <GoogleStarIcon className="w-4 h-4" />
                <GoogleStarIcon className="w-4 h-4" />
                <GoogleStarIcon className="w-4 h-4" />
                <span className="ml-2 text-xs font-bold text-[#1A1715] dark:text-[#F5F2EE] tabular-nums">
                  5,0 no Google · 28 avaliações em Prazeres/Piedade + 17 no IPSEP
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#1A1715] dark:text-[#F5F2EE]">
                Já treina no CT Alvim? Deixe sua avaliação no Google
              </h3>
              <p className="mt-1 text-sm text-[#575049] dark:text-[#B8B0A6]">
                Sua experiência no tatame ajuda novos alunos e famílias a conhecerem nosso trabalho.
              </p>
            </div>

            <a
              href={BRAND.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full sm:w-auto min-h-[46px] rounded-xl border border-[#1A1715] dark:border-white/20 bg-[#1A1715] hover:bg-[#F26513] hover:border-[#F26513] dark:bg-[#F26513] dark:hover:bg-[#EA580C] dark:border-[#F26513] px-5 py-3 text-sm font-semibold text-white text-center leading-snug box-border overflow-hidden transition-colors duration-150 shrink-0"
            >
              <span>Avaliar no Google</span>
              <ExternalArrowIcon className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
