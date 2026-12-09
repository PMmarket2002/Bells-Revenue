import React from 'react';
import { Language } from '../i18n';

interface FooterProps {
  language: Language;
  onOpenImpressum: () => void;
  onOpenDatenschutz: () => void;
}

const COPY: Record<
  Language,
  {
    description: string;
    contactTitle: string;
    emailLabel: string;
    phoneLabel: string;
    impressum: string;
    privacy: string;
    copyright: string;
  }
> = {
  de: {
    description:
      'Google Ads, Landingpages und sauberes Conversion-Tracking für Heizungs-, Wärmepumpen- und Fachbetriebe in Österreich und Slowenien.',
    contactTitle: 'Kontakt',
    emailLabel: 'E-Mail:',
    phoneLabel: 'Tel:',
    impressum: 'Impressum',
    privacy: 'Datenschutzerklärung',
    copyright: '© 2026 Bell´s Revenue. Alle Rechte vorbehalten.',
  },
  si: {
    description:
      'Google Ads, pristajalne strani in natančno sledenje konverzijam za podjetja za ogrevanje, toplotne črpalke ter strokovne izvajalce v Avstriji in Sloveniji.',
    contactTitle: 'Kontakt',
    emailLabel: 'E-pošta:',
    phoneLabel: 'Tel:',
    impressum: 'Kolofon',
    privacy: 'Varstvo osebnih podatkov',
    copyright: '© 2026 Bell´s Revenue. Vse pravice pridržane.',
  },
};

export const Footer: React.FC<FooterProps> = ({
  language,
  onOpenImpressum,
  onOpenDatenschutz,
}) => {
  const t = COPY[language];

  return (
    <footer className="bg-[#122526] text-white pt-14 pb-10 border-t-4 border-[#57BBBD]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-white/10">

          {/* Brand & Short Description */}
          <div className="md:col-span-7">
            <div className="flex items-center gap-2 mb-3">
              <div className="brand-wordmark w-8 h-8 rounded-xl bg-[#57BBBD] flex items-center justify-center text-[#122526] font-['Lilita_One'] text-lg">
                B
              </div>
              <span className="brand-wordmark font-['Lilita_One'] text-2xl tracking-tight text-white">
                Bell´s <span className="text-[#FF9F1C]">Revenue</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 font-['Montserrat'] leading-relaxed max-w-md">
              {t.description}
            </p>
          </div>

          {/* Links & Contact */}
          <div className="md:col-span-5 flex flex-col md:items-end justify-between h-full">
            <div className="text-left md:text-right text-xs text-slate-300 font-['Montserrat'] space-y-1 mb-4">
              <div className="font-bold text-[#57BBBD] uppercase tracking-wider">
                {t.contactTitle}
              </div>
              <div>
                {t.emailLabel}{' '}
                <a href="mailto:pascal@bellsrevenue.com" className="hover:text-[#57BBBD] transition-colors">
                  pascal@bellsrevenue.com
                </a>
              </div>
              <div>
                {t.phoneLabel}{' '}
                <a href="tel:+38640304799" className="hover:text-[#57BBBD] transition-colors">
                  +386 40 304 799
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-5 text-xs font-semibold text-slate-300">
              <button
                type="button"
                onClick={onOpenImpressum}
                className="hover:text-[#57BBBD] transition-colors underline underline-offset-4 cursor-pointer"
              >
                {t.impressum}
              </button>
              <button
                type="button"
                onClick={onOpenDatenschutz}
                className="hover:text-[#57BBBD] transition-colors underline underline-offset-4 cursor-pointer"
              >
                {t.privacy}
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 font-['Montserrat']">
          <div>{t.copyright}</div>
        </div>

      </div>
    </footer>
  );
};
