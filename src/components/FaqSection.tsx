import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/ctAlvimData';
import { PlusIcon } from './Icons';
import { Reveal } from './Reveal';

export const FaqSection: React.FC = () => {
  // Mandatory rule: ALL items start closed on page load (initial state null, never 0)
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      className="scroll-mt-16 border-b border-[#E7E2DA] dark:border-white/[0.08] bg-white dark:bg-[#161310] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-left sm:text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A1715] dark:text-[#F5F2EE]">
              Dúvidas Frequentes
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#575049] dark:text-[#B8B0A6]">
              Respostas diretas sobre aulas experimentais, idades mínimas, planos, descontos, Wellhub e horários.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 divide-y divide-[#E7E2DA] dark:divide-white/[0.08] rounded-2xl border border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#1B1815]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id} className="px-5 sm:px-6">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full min-h-[60px] items-center justify-between gap-4 py-4 sm:py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26513] rounded-lg"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#1A1715] dark:text-[#F5F2EE] leading-snug">
                    {item.question}
                  </span>

                  {/* Circular toggle button with orange inline SVG + rotating smoothly 45deg to × (NEVER chevrons) */}
                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#F26513] bg-[#F26513]/10 text-[#F26513] dark:text-[#FF7A2F]'
                        : 'border-[#DDD6CC] dark:border-white/[0.15] bg-white dark:bg-[#12100E] text-[#F26513] dark:text-[#FF7A2F]'
                    }`}
                  >
                    <PlusIcon
                      className={`h-4 w-4 transition-transform duration-200 ease-out ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    className="pb-5 pr-10 text-sm leading-relaxed text-[#575049] dark:text-[#B8B0A6]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
