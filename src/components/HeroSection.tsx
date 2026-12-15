import React from 'react';
import { ASSETS, BRAND, buildWhatsAppUrl } from '../data/ctAlvimData';
import { CornerBrackets, GoogleStarIcon, WhatsAppIcon } from './Icons';

export const HeroSection: React.FC = () => {
  const heroWhatsappHref = buildWhatsAppUrl(
    'Olá! Gostaria de agendar uma aula experimental no CT Alvim.'
  );

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#12100E]"
    >
      {/* Subtle architectural background texture + editorial hairline guides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden ct-grid-pattern opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F26513]/35 to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-12 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
          {/* Mobile Compact Circular Emblem (first fold friendly) */}
          <div className="flex justify-center lg:hidden">
            <div className="hero-emblem-float">
              <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-full aspect-square overflow-hidden border-2 border-[#F26513]/35 dark:border-[#FF7A2F]/40 bg-[#12100E] shadow-sm">
                <img
                  src={ASSETS.logo}
                  alt="Emblema oficial do CT Alvim — Centro de Treinamento"
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Left / Main Copy Column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <h1 className="font-display text-[clamp(2.35rem,6vw,4.35rem)] font-extrabold leading-[0.98] tracking-tight text-[#1A1715] dark:text-[#F5F2EE] [text-wrap:balance]">
              Disciplina, Evolução e Resultados no{' '}
              <span className="text-[#F26513] dark:text-[#FF7A2F]">Tatame</span>
            </h1>

            <p className="mt-3.5 mx-auto lg:mx-0 max-w-xl text-[15px] sm:text-[17px] leading-relaxed text-[#575049] dark:text-[#B8B0A6]">
              Muay Thai, Jiu-Jitsu e Judô Kids com estrutura organizada, equipamentos novos e professores experientes nas unidades Prazeres/Piedade e IPSEP.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
              <a
                href={heroWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] rounded-xl bg-[#F26513] hover:bg-[#EA580C] px-5 py-3.5 text-sm sm:text-[15px] font-semibold text-white text-center leading-snug box-border overflow-hidden transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26513] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#12100E]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Agendar aula no WhatsApp</span>
              </a>

              <a
                href="#horarios"
                className="flex items-center justify-center gap-2 w-full sm:w-auto min-h-[48px] rounded-xl border border-[#DDD6CC] dark:border-white/[0.12] bg-white dark:bg-[#1B1815] hover:border-[#F26513] dark:hover:border-[#FF7A2F] px-5 py-3.5 text-sm sm:text-[15px] font-semibold text-[#1A1715] dark:text-[#F5F2EE] text-center leading-snug box-border overflow-hidden transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26513]"
              >
                <span>Ver horários e planos</span>
              </a>
            </div>

            {/* Real Micro-Social Proof (clean single-line unboxed typographic strip) */}
            <div className="mt-6 pt-4 border-t border-[#E7E2DA] dark:border-white/[0.08] flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1.5 text-xs sm:text-[13px] font-medium text-[#575049] dark:text-[#B8B0A6]">
              <span className="inline-flex items-center gap-1.5 text-[#1A1715] dark:text-[#F5F2EE] font-semibold">
                <GoogleStarIcon className="w-4 h-4 text-[#F26513]" />
                <span>Nota {BRAND.ratingScore} no Google</span>
                <span className="font-normal text-[#6E665E] dark:text-[#9B9288] tabular-nums">
                  ({BRAND.totalReviews} avaliações)
                </span>
              </span>
              <span aria-hidden="true" className="text-[#C8BFB3] dark:text-white/20">
                •
              </span>
              <span>2 Unidades</span>
              <span aria-hidden="true" className="text-[#C8BFB3] dark:text-white/20">
                •
              </span>
              <span>Aceita Wellhub (Basic+)</span>
            </div>
          </div>

          {/* Right / Desktop Featured Circular Emblem Showcase */}
          <div className="hidden lg:flex lg:col-span-5 justify-center">
            <div className="relative flex flex-col items-center justify-center rounded-3xl border border-[#E7E2DA] dark:border-white/[0.08] bg-white dark:bg-[#1B1815] px-10 py-10 w-full max-w-[380px]">
              <CornerBrackets />

              {/* Subtle 1px editorial crosshair accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-1/2 h-px bg-[#E7E2DA]/70 dark:bg-white/[0.05]"
              />

              {/* Outer wrapper with organic float — NEVER transform/scale directly on <img> */}
              <div className="hero-emblem-float relative z-10">
                <div className="h-52 w-52 rounded-full aspect-square overflow-hidden border-2 border-[#F26513]/30 dark:border-[#FF7A2F]/35 bg-[#12100E] shadow-sm">
                  <img
                    src={ASSETS.logo}
                    alt="Emblema oficial do CT Alvim — Centro de Treinamento"
                    loading="eager"
                    decoding="sync"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="relative z-10 mt-5 text-center">
                <p className="font-display text-lg font-bold tracking-wide text-[#1A1715] dark:text-[#F5F2EE]">
                  {BRAND.fullName}
                </p>
                <p className="mt-1 text-xs font-medium text-[#6E665E] dark:text-[#B8B0A6]">
                  {BRAND.slogan}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
