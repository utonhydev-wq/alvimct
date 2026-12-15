import React, { useEffect, useState } from 'react';
import { ASSETS, BRAND, buildWhatsAppUrl } from '../data/ctAlvimData';
import type { LiveBusinessStatus } from '../utils/businessHours';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon, WhatsAppIcon } from './Icons';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  liveStatus: LiveBusinessStatus;
}

const NAV_LINKS = [
  { href: '#modalidades', label: 'Modalidades' },
  { href: '#horarios', label: 'Horários' },
  { href: '#planos', label: 'Planos' },
  { href: '#estrutura', label: 'Estrutura' },
  { href: '#unidades', label: 'Unidades' },
  { href: '#duvidas', label: 'Dúvidas' },
] as const;

export const Header: React.FC<HeaderProps> = ({ isDark, onToggleTheme, liveStatus }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    'Olá! Vim pelo site do CT Alvim e gostaria de agendar uma aula experimental.'
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#12100E] pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Circular Logo + Full Brand Name (never truncated) + Live Status Badge */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <a
            href="#inicio"
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26513] rounded-lg"
            aria-label="CT Alvim — Início"
          >
            <span className="h-9 w-9 rounded-full aspect-square overflow-hidden border border-[#E7E2DA] dark:border-white/15 bg-[#12100E] shrink-0 block">
              <img
                src={ASSETS.logo}
                alt="Logo oficial CT Alvim"
                loading="eager"
                decoding="sync"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </span>
            <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1A1715] dark:text-[#F5F2EE] whitespace-nowrap shrink-0">
              {BRAND.name}
            </span>
          </a>

          <span
            title={liveStatus.detail}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-normal whitespace-nowrap shrink-0 border ${
              liveStatus.isOpen
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700/60'
                : 'bg-[#F1ECE4] text-[#575049] border-[#DFD8CE] dark:bg-[#231F1B] dark:text-[#D1C9C0] dark:border-white/10'
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                liveStatus.isOpen ? 'bg-emerald-600 dark:bg-emerald-400' : 'bg-[#8A8076] dark:bg-[#9B9288]'
              }`}
            />
            {liveStatus.label}
          </span>
        </div>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#575049] dark:text-[#B8B0A6]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#1A1715] dark:hover:text-[#F5F2EE] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26513] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Desktop WhatsApp CTA + Dark Mode Button (md+) | Mobile Menu Trigger (< md) */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center gap-2 rounded-xl bg-[#F26513] hover:bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26513] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#12100E]"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
            title={isDark ? 'Tema claro' : 'Tema escuro'}
            className="hidden md:inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7E2DA] dark:border-white/[0.1] bg-white dark:bg-[#1B1815] text-[#1A1715] dark:text-[#F5F2EE] hover:border-[#F26513]/60 transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26513]"
          >
            {isDark ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
          </button>

          {/* Tablet / Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-[#E7E2DA] dark:border-white/[0.1] bg-white dark:bg-[#1B1815] text-[#1A1715] dark:text-[#F5F2EE] transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26513]"
          >
            {mobileMenuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown Menu (Dark Mode Toggle at Top on Mobile) */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#12100E] px-4 pt-3 pb-5"
        >
          {/* Dark mode toggle at the top of mobile menu (< md) */}
          <div className="md:hidden pb-3 mb-3 border-b border-[#E7E2DA] dark:border-white/[0.08]">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex items-center justify-between w-full min-h-[44px] rounded-xl border border-[#E7E2DA] dark:border-white/[0.1] bg-white dark:bg-[#1B1815] px-4 py-2.5 text-sm font-semibold text-[#1A1715] dark:text-[#F5F2EE]"
            >
              <span className="flex items-center gap-2.5">
                {isDark ? (
                  <SunIcon className="w-5 h-5 text-[#FF7A2F]" />
                ) : (
                  <MoonIcon className="w-5 h-5 text-[#F26513]" />
                )}
                <span>{isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro'}</span>
              </span>
              <span className="text-xs font-medium text-[#6E665E] dark:text-[#B8B0A6]">
                {isDark ? 'Escuro' : 'Claro'}
              </span>
            </button>
          </div>

          <nav aria-label="Menu mobile" className="grid grid-cols-2 gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center min-h-[44px] rounded-xl px-3.5 py-2 text-sm font-semibold text-[#1A1715] dark:text-[#F5F2EE] hover:bg-[#EFEAE2] dark:hover:bg-[#1B1815] transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-3 border-t border-[#E7E2DA] dark:border-white/[0.08]">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2.5 w-full min-h-[44px] rounded-xl bg-[#F26513] hover:bg-[#EA580C] px-5 py-3.5 text-sm font-semibold text-white text-center leading-snug box-border overflow-hidden transition-colors duration-150"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Agendar aula no WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
