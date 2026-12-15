import React from 'react';
import { Language } from '../i18n';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onCtaClick: () => void;
}

const COPY: Record<
  Language,
  {
    homeAria: string;
    switcherAria: string;
    ctaPrefix: string;
    ctaMain: string;
  }
> = {
  de: {
    homeAria: 'Bell´s Revenue Startseite',
    switcherAria: 'Sprache wählen',
    ctaPrefix: 'Kostenloses\u00A0',
    ctaMain: 'Erstgespräch anfragen',
  },
  si: {
    homeAria: 'Bell´s Revenue domača stran',
    switcherAria: 'Izberite jezik',
    ctaPrefix: 'Brezplačni\u00A0',
    ctaMain: 'uvodni posvet',
  },
};

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  onCtaClick,
}) => {
  const t = COPY[language];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#122526]/10">
      <div className="max-w-[1240px] mx-auto px-2.5 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-1.5 sm:gap-3 relative">
        {/* Brand Logo (Left) */}
        <a
          href="#"
          aria-label={t.homeAria}
          className="inline-flex items-center justify-center shrink-0 transition-opacity hover:opacity-85"
        >
          <img
            src="/assets/aistudio/Turquoise_B_Growth_Chart_Logo_48766138.png"
            alt="Bell´s Revenue"
            className="h-9 w-9 sm:h-12 sm:w-12 lg:h-14 lg:w-14 object-contain"
          />
        </a>

        {/* Centered Brand Wordmark */}
        <a
          href="#"
          className="inline-flex items-center group text-decoration-none shrink-0 lg:absolute lg:left-1/2 lg:-translate-x-1/2"
          aria-label={t.homeAria}
        >
          <span className="brand-wordmark font-['Lilita_One'] text-[15px] sm:text-2xl lg:text-3xl tracking-tight text-[#122526] leading-none transition-opacity group-hover:opacity-85 whitespace-nowrap">
            Bell´s <span className="text-[#FF9F1C]">Revenue</span>
          </span>
        </a>

        {/* Right Controls: DE / SI language switch + CTA button */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={t.switcherAria}
            className="inline-flex items-center rounded-full bg-[#EEF8F8] border border-[#57BBBD]/40 p-0.5 font-['Montserrat']"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('de')}
              aria-pressed={language === 'de'}
              className={`px-1.5 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-bold transition-colors cursor-pointer ${
                language === 'de'
                  ? 'bg-[#122526] text-white shadow-xs'
                  : 'text-[#122526]/70 hover:text-[#122526]'
              }`}
            >
              DE
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('si')}
              aria-pressed={language === 'si'}
              className={`px-1.5 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-bold transition-colors cursor-pointer ${
                language === 'si'
                  ? 'bg-[#122526] text-white shadow-xs'
                  : 'text-[#122526]/70 hover:text-[#122526]'
              }`}
            >
              SI
            </button>
          </div>

          <button
            type="button"
            onClick={onCtaClick}
            className="btn-swoop-primary !text-[11px] sm:!text-base !py-1.5 sm:!py-2.5 !px-2.5 sm:!px-6 !rounded-full shadow-md whitespace-nowrap"
          >
            <span className="hidden sm:inline">{t.ctaPrefix}</span>
            {t.ctaMain}
          </button>
        </div>
      </div>
    </header>
  );
};
