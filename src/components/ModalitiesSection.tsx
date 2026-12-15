import React from 'react';
import { MODALITIES, buildWhatsAppUrl } from '../data/ctAlvimData';
import { WhatsAppIcon } from './Icons';
import { Reveal } from './Reveal';

const BEAM_DELAY_CLASSES = ['beam-delay-0', 'beam-delay-1', 'beam-delay-2'] as const;

export const ModalitiesSection: React.FC = () => {
  return (
    <section
      id="modalidades"
      className="scroll-mt-16 border-b border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#12100E] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A1715] dark:text-[#F5F2EE] [text-wrap:balance]">
              Modalidades para iniciantes, esportistas e atletas
            </h2>
            <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#575049] dark:text-[#B8B0A6]">
              Treinos conduzidos por professores experientes com foco em técnica, condicionamento físico e evolução contínua no tatame.
            </p>
          </div>
        </Reveal>

        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
          {MODALITIES.map((modality, idx) => (
            <Reveal key={modality.id} delayMs={idx * 70} className="h-full">
              <article className="relative flex h-full flex-col justify-between rounded-2xl border border-[#E7E2DA] dark:border-white/[0.08] bg-white dark:bg-[#1B1815] p-6 sm:p-7">
                {/* Exclusive 1.5px pure CSS Border Beam — ONLY on these 3 main modality cards */}
                <div className="beam-mask" aria-hidden="true">
                  <div className={`beam-spinner ${BEAM_DELAY_CLASSES[idx]}`} />
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-[#EFEAE2] dark:border-white/[0.07] pb-4">
                    <h3 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#1A1715] dark:text-[#F5F2EE]">
                      {modality.name}
                    </h3>
                    <span className="font-display text-sm font-bold text-[#F26513] dark:text-[#FF7A2F] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Clean unboxed metadata lines */}
                  <dl className="mt-4 space-y-1.5 text-xs sm:text-[13px]">
                    <div className="flex flex-wrap gap-x-1.5">
                      <dt className="font-semibold text-[#1A1715] dark:text-[#F5F2EE]">Faixa etária:</dt>
                      <dd className="text-[#575049] dark:text-[#B8B0A6]">{modality.ageRange}</dd>
                    </div>
                    <div className="flex flex-wrap gap-x-1.5">
                      <dt className="font-semibold text-[#1A1715] dark:text-[#F5F2EE]">Onde treinar:</dt>
                      <dd className="text-[#F26513] dark:text-[#FF7A2F] font-medium">{modality.unitsLabel}</dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-sm leading-relaxed text-[#575049] dark:text-[#B8B0A6]">
                    {modality.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#EFEAE2] dark:border-white/[0.07] pt-4 text-xs sm:text-[13px] text-[#575049] dark:text-[#B8B0A6]">
                    {modality.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#F26513] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href={buildWhatsAppUrl(modality.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full min-h-[44px] rounded-xl bg-[#1A1715] hover:bg-[#F26513] dark:bg-[#F26513] dark:hover:bg-[#EA580C] px-5 py-3.5 text-sm font-semibold text-white text-center leading-snug box-border overflow-hidden transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26513]"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Agendar {modality.name}</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
