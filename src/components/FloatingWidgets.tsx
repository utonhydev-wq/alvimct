import React, { useEffect, useRef, useState } from 'react';
import { ASSETS, buildWhatsAppUrl } from '../data/ctAlvimData';
import type { LiveBusinessStatus } from '../utils/businessHours';
import { QUICK_CHIPS, getAssistantReply } from '../utils/chatAssistant';
import { ChatSupportIcon, CloseIcon, SendIcon, WhatsAppIcon } from './Icons';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  whatsappLabel?: string;
  whatsappUrl?: string;
}

interface FloatingWidgetsProps {
  liveStatus: LiveBusinessStatus;
}

export const FloatingWidgets: React.FC<FloatingWidgetsProps> = ({ liveStatus }) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Olá! Sou o atendimento rápido do CT Alvim. Pergunte sobre horários, planos, descontos, Wellhub ou escolha um tópico abaixo.',
    },
  ]);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, chatOpen]);

  useEffect(() => {
    if (!chatOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setChatOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chatOpen]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const reply = getAssistantReply(trimmed, new Date());
    const timestamp = Date.now();

    setMessages((prev) => [
      ...prev,
      { id: `u-${timestamp}`, sender: 'user', text: trimmed },
      {
        id: `a-${timestamp + 1}`,
        sender: 'assistant',
        text: reply.text,
        whatsappLabel: reply.whatsappLabel,
        whatsappUrl: reply.whatsappUrl,
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const floatingWhatsappHref = buildWhatsAppUrl(
    'Olá! Vim pelo site do CT Alvim e gostaria de mais informações sobre as aulas.'
  );

  return (
    <>
      {/* Compact Rounded Chat Window anchored directly above WhatsApp */}
      {chatOpen && (
        <section
          role="dialog"
          aria-label="Atendimento rápido CT Alvim"
          className="fixed right-3 sm:right-5 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-[60] w-[min(86vw,325px)] sm:w-[330px] max-h-[min(390px,calc(100dvh-10.5rem))] flex flex-col overflow-hidden origin-bottom-right rounded-[24px] border border-[#DFD8CE] dark:border-white/[0.12] bg-white dark:bg-[#1B1815] shadow-xl"
        >
          {/* Fixed Header */}
          <div className="shrink-0 flex items-center justify-between gap-2 border-b border-[#EFEAE2] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#12100E] px-3.5 py-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="h-8 w-8 rounded-full aspect-square overflow-hidden border border-[#E7E2DA] dark:border-white/15 bg-[#12100E] shrink-0 block">
                <img
                  src={ASSETS.logo}
                  alt="CT Alvim"
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#1A1715] dark:text-[#F5F2EE] truncate">
                  Atendimento CT Alvim
                </p>
                <p className="text-[11px] font-medium text-[#6E665E] dark:text-[#B8B0A6] truncate">
                  {liveStatus.label} · {liveStatus.timeFormatted}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Fechar janela de atendimento"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#575049] dark:text-[#B8B0A6] hover:bg-[#EFEAE2] dark:hover:bg-white/10 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26513]"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Messages Area + 4 Quick Chips directly below last message */}
          <div
            ref={scrollContainerRef}
            className="flex-1 min-h-0 overflow-y-auto chat-scroll px-3.5 py-3 space-y-2.5"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3 py-2 text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-[#F26513] text-white rounded-br-md'
                      : 'bg-[#F5F1EB] dark:bg-[#24201C] text-[#1A1715] dark:text-[#F5F2EE] rounded-bl-md'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.whatsappUrl && msg.whatsappLabel && (
                  <a
                    href={msg.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 rounded-xl bg-[#1A1715] hover:bg-[#F26513] dark:bg-[#F26513] dark:hover:bg-[#EA580C] px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-150"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>{msg.whatsappLabel}</span>
                  </a>
                )}
              </div>
            ))}

            {/* 4 Quick Chips INSIDE the scrollable message area right below the last message */}
            <div className="grid grid-cols-2 gap-1.5 w-full pt-1">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessage(chip)}
                  className="min-h-[36px] rounded-xl border border-[#DDD6CC] dark:border-white/[0.12] bg-[#FAF8F5] dark:bg-[#12100E] hover:border-[#F26513] hover:text-[#F26513] dark:hover:text-[#FF7A2F] px-2.5 py-1.5 text-xs font-semibold text-[#1A1715] dark:text-[#F5F2EE] whitespace-nowrap overflow-hidden text-ellipsis box-border transition-colors duration-150"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Fixed Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 flex items-center gap-2 border-t border-[#EFEAE2] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#12100E] px-3 py-2"
          >
            <label htmlFor="ct-assistant-input" className="sr-only">
              Digite sua dúvida sobre o CT Alvim
            </label>
            <input
              ref={inputRef}
              id="ct-assistant-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pergunte sobre horários, planos..."
              className="flex-1 min-w-0 rounded-xl border border-[#DDD6CC] dark:border-white/[0.12] bg-white dark:bg-[#1B1815] px-3 py-2 text-[16px] sm:text-[13px] text-[#1A1715] dark:text-[#F5F2EE] placeholder:text-[#7D746B] dark:placeholder:text-[#8E857B] focus:border-[#F26513] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Enviar mensagem"
              disabled={!input.trim()}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F26513] hover:bg-[#EA580C] disabled:opacity-45 text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26513]"
            >
              <SendIcon className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Bottom-Right Vertical Stack: Assistant Button (hidden while open) + Floating WhatsApp */}
      <div className="fixed right-3 sm:right-5 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 flex flex-col items-end gap-3">
        {!chatOpen && (
          <button
            type="button"
            onClick={() => setChatOpen(true)}
            aria-label="Abrir atendimento rápido CT Alvim"
            title="Atendimento rápido CT Alvim"
            className="flex h-13 w-13 items-center justify-center rounded-full border border-[#E7E2DA] dark:border-white/[0.14] bg-[#1A1715] dark:bg-[#F26513] text-white shadow-lg hover:bg-[#F26513] dark:hover:bg-[#EA580C] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26513] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#12100E]"
          >
            <ChatSupportIcon className="w-6 h-6" />
          </button>
        )}

        <div className="relative">
          <span
            aria-hidden="true"
            className="whatsapp-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
          />
          <a
            href={floatingWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Conversar no WhatsApp oficial do CT Alvim"
            title="Falar no WhatsApp"
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#12100E]"
          >
            <WhatsAppIcon className="w-7 h-7" />
          </a>
        </div>
      </div>
    </>
  );
};
