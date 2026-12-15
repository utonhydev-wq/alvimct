import React from 'react';
import { ASSETS, BRAND, UNITS, buildWhatsAppUrl } from '../data/ctAlvimData';
import { InstagramIcon, MapsPinIcon, WhatsAppIcon } from './Icons';

export const Footer: React.FC = () => {
  const whatsappHref = buildWhatsAppUrl(
    'Olá! Vim pelo rodapé do site do CT Alvim e gostaria de falar com a equipe.'
  );

  return (
    <footer className="bg-[#FAF8F5] dark:bg-[#12100E] pt-14 pb-[calc(7rem+env(safe-area-inset-bottom))] sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a href="#inicio" className="inline-flex items-center gap-3">
              <span className="h-11 w-11 rounded-full aspect-square overflow-hidden border border-[#E7E2DA] dark:border-white/15 bg-[#12100E] shrink-0 block">
                <img
                  src={ASSETS.logo}
                  alt="Logo CT Alvim"
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </span>
              <div>
                <span className="block font-display text-2xl font-bold text-[#1A1715] dark:text-[#F5F2EE] leading-none">
                  {BRAND.fullName}
                </span>
                <span className="mt-1 block text-xs font-medium text-[#F26513] dark:text-[#FF7A2F]">
                  {BRAND.slogan}
                </span>
              </div>
            </a>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#575049] dark:text-[#B8B0A6]">
              {BRAND.presentation}
            </p>

            {/* Official Contact Links */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] rounded-xl border border-[#DDD6CC] dark:border-white/[0.12] bg-white dark:bg-[#1B1815] hover:border-[#F26513] px-3.5 py-2 text-sm font-semibold text-[#1A1715] dark:text-[#F5F2EE] transition-colors duration-150"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#F26513]" />
                <span className="tabular-nums">{BRAND.phoneDisplay}</span>
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] rounded-xl border border-[#DDD6CC] dark:border-white/[0.12] bg-white dark:bg-[#1B1815] hover:border-[#F26513] px-3.5 py-2 text-sm font-semibold text-[#1A1715] dark:text-[#F5F2EE] transition-colors duration-150"
              >
                <InstagramIcon className="w-4 h-4 text-[#F26513]" />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-bold text-[#1A1715] dark:text-[#F5F2EE]">
              Navegação
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#575049] dark:text-[#B8B0A6]">
              <li>
                <a href="#modalidades" className="hover:text-[#F26513] transition-colors">
                  Modalidades
                </a>
              </li>
              <li>
                <a href="#horarios" className="hover:text-[#F26513] transition-colors">
                  Quadro de Horários
                </a>
              </li>
              <li>
                <a href="#planos" className="hover:text-[#F26513] transition-colors">
                  Planos e Descontos
                </a>
              </li>
              <li>
                <a href="#estrutura" className="hover:text-[#F26513] transition-colors">
                  Conheça o Espaço
                </a>
              </li>
              <li>
                <a href="#unidades" className="hover:text-[#F26513] transition-colors">
                  Unidades e Avaliações
                </a>
              </li>
              <li>
                <a href="#duvidas" className="hover:text-[#F26513] transition-colors">
                  Dúvidas Frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Units Addresses */}
          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-bold text-[#1A1715] dark:text-[#F5F2EE]">
              Endereços
            </h3>
            <div className="mt-3 space-y-4 text-sm text-[#575049] dark:text-[#B8B0A6]">
              {UNITS.map((unit) => (
                <div key={unit.id}>
                  <p className="font-semibold text-[#1A1715] dark:text-[#F5F2EE]">{unit.name}</p>
                  <p className="mt-0.5 leading-relaxed">{unit.address}</p>
                  <a
                    href={unit.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F26513] dark:text-[#FF7A2F] hover:underline"
                  >
                    <MapsPinIcon className="w-3.5 h-3.5" />
                    <span>Abrir no Google Maps</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#E7E2DA] dark:border-white/[0.08] pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#6E665E] dark:text-[#9B9288]">
          <p>
            © {new Date().getFullYear()} {BRAND.fullName}. Todos os direitos reservados.
          </p>
          <p>Liderança técnica: Prof. {BRAND.leader} · {BRAND.instagramHandle}</p>
        </div>
      </div>
    </footer>
  );
};
