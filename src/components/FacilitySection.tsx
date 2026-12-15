import React, { useEffect, useRef, useState } from 'react';
import { ASSETS, BRAND, FACILITY_HIGHLIGHTS, buildWhatsAppUrl } from '../data/ctAlvimData';
import { CornerBrackets, PauseIcon, PlayIcon, WhatsAppIcon } from './Icons';
import { Reveal } from './Reveal';

export const FacilitySection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControlsBriefly, setShowControlsBriefly] = useState(false);

  const visitHref = buildWhatsAppUrl(
    'Olá! Vi o vídeo do espaço no site e gostaria de agendar uma visita para conhecer o CT Alvim.'
  );

  const clearHideTimer = () => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  const revealPauseBriefly = () => {
    clearHideTimer();
    setShowControlsBriefly(true);
    hideTimerRef.current = window.setTimeout(() => {
      setShowControlsBriefly(false);
      hideTimerRef.current = null;
    }, 1500);
  };

  useEffect(() => {
    return () => clearHideTimer();
  }, []);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused || video.ended) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
      revealPauseBriefly();
    } else {
      clearHideTimer();
      setShowControlsBriefly(false);
      video.pause();
    }
  };

  const handleVideoPlay = () => {
    setIsPlaying(true);
    revealPauseBriefly();
  };

  const handleVideoPauseOrEnd = () => {
    clearHideTimer();
    setIsPlaying(false);
    setShowControlsBriefly(false);
  };

  const isButtonVisible = !isPlaying || showControlsBriefly;

  return (
    <section
      id="estrutura"
      className="scroll-mt-16 border-b border-[#E7E2DA] dark:border-white/[0.08] bg-white dark:bg-[#161310] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Real Vertical Video Showcase with Central Play / Pause Button */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[340px] rounded-3xl border border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#1B1815] p-3">
              <CornerBrackets />

              <div className="group relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-[#12100E]">
                <video
                  ref={videoRef}
                  src={`${ASSETS.video}#t=0.1`}
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={handleVideoPlay}
                  onPause={handleVideoPauseOrEnd}
                  onEnded={handleVideoPauseOrEnd}
                  aria-label="Vídeo real da inauguração e estrutura do CT Alvim apresentado pelo Prof. Luciano Alvim"
                  className="h-full w-full object-cover"
                >
                  Seu navegador não suporta a reprodução de vídeo.
                </video>

                {/* Upper/Middle Tap Zone — toggles Play/Pause without blocking bottom native controls */}
                <div
                  onClick={handleTogglePlay}
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 bottom-14 z-10 cursor-pointer"
                />

                {/* Central Circular Play / Pause Button (zero backdrop-filter blur, GPU opacity+transform only) */}
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo'}
                  aria-pressed={isPlaying}
                  className={`absolute left-1/2 top-1/2 z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#12100E]/75 text-white shadow-lg hover:bg-[#F26513] hover:border-[#F26513] active:bg-[#EA580C] focus-visible:opacity-100 focus-visible:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26513] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12100E] transition-[opacity,transform,background-color,border-color] duration-200 ease-out motion-reduce:transition-none ${
                    isButtonVisible
                      ? 'opacity-100 scale-100 pointer-events-auto'
                      : 'opacity-0 scale-95 pointer-events-none md:group-hover:opacity-100 md:group-hover:scale-100 md:group-hover:pointer-events-auto'
                  }`}
                >
                  {isPlaying ? (
                    <PauseIcon className="w-7 h-7" />
                  ) : (
                    <PlayIcon className="w-7 h-7" />
                  )}
                </button>
              </div>

              <div className="mt-3 px-1.5 pb-1 text-center">
                <p className="text-xs font-semibold text-[#1A1715] dark:text-[#F5F2EE] tracking-normal">
                  Prof. {BRAND.leader} apresentando o espaço
                </p>
                <p className="mt-0.5 text-[11px] text-[#6E665E] dark:text-[#9B9288] tracking-normal">
                  Unidade Prazeres / Piedade (Cajueiro Seco)
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: Real Physical Structure Highlights */}
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A1715] dark:text-[#F5F2EE] [text-wrap:balance]">
                Conheça o Espaço
              </h2>
              <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#575049] dark:text-[#B8B0A6] tracking-normal">
                {BRAND.presentation}
              </p>
            </Reveal>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FACILITY_HIGHLIGHTS.map((item, idx) => (
                <Reveal key={item.number} delayMs={idx * 60}>
                  <article className="h-full rounded-2xl border border-[#E7E2DA] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#1B1815] p-4 sm:p-5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-lg font-bold text-[#F26513] dark:text-[#FF7A2F] tabular-nums shrink-0">
                        {item.number}.
                      </span>
                      <h3 className="font-display text-xl font-bold text-[#1A1715] dark:text-[#F5F2EE] leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#575049] dark:text-[#B8B0A6] tracking-normal">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delayMs={180}>
              <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href={visitHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full sm:w-auto sm:shrink-0 min-h-[46px] rounded-xl bg-[#F26513] hover:bg-[#EA580C] px-5 py-3.5 text-sm font-semibold text-white text-center leading-snug box-border overflow-hidden transition-colors duration-150"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Agendar visita no espaço</span>
                </a>
                <p className="text-xs sm:text-[13px] text-[#6E665E] dark:text-[#9B9288] tracking-normal">
                  Liderança do Prof. <strong className="text-[#1A1715] dark:text-[#F5F2EE]">{BRAND.leader}</strong> · Ambiente organizado e familiar
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
