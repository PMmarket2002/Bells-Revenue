import React from 'react';
import { Check, Info } from 'lucide-react';
import { Language } from '../i18n';

interface PackagesProps {
  language: Language;
  onSelectPackage: (pkg: 'BASIC' | 'ADVANCED' | 'PREMIUM') => void;
}

const COPY: Record<
  Language,
  {
    heading: string;
    subtitle: string;
    offerNote: string;
    cta: string;
    basic: {
      eyebrow: string;
      desc: string;
      bullets: [string, string, string, string];
    };
    advanced: {
      badge: string;
      eyebrow: string;
      desc: string;
      bullet1Before: string;
      bullet1After: string;
      bulletsRest: [string, string, string];
    };
    premium: {
      eyebrow: string;
      desc: string;
      bullet1Before: string;
      bullet1After: string;
      bulletsRest: [string, string, string];
    };
    transparency: {
      leftTitle: string;
      leftDesc: string;
      rightTitle: string;
      rightDesc: string;
    };
  }
> = {
  de: {
    heading: 'Drei klare Pakete für Ihren Bedarf.',
    subtitle:
      'Jedes Unternehmen hat unterschiedliche Ziele. Sie erhalten ein transparentes Angebot, das zu Ihrem Bedarf und dem gewünschten Leistungsumfang passt.',
    offerNote: 'Individuelles Angebot nach Leistungsumfang',
    cta: 'Kostenloses Erstgespräch anfragen',
    basic: {
      eyebrow: 'Sichtbarkeit & Anfragen',
      desc: 'Der klare Einstieg für regionale Sichtbarkeit und direkte Kundenanfragen.',
      bullets: [
        'Erstellung einer mobiloptimierten Landingpage inkludiert',
        'Google-Ads-Kampagne (Setup & laufende Betreuung)',
        'Conversion-Tracking für Formulare & Anrufklicks',
        'Follow-up-Automatisierung optional ergänzbar',
      ],
    },
    advanced: {
      badge: 'Empfohlen für Betriebe',
      eyebrow: 'Inkl. Follow-up-Automatisierung',
      desc: 'Alles aus BASIC plus strukturierte Erstantwort und Vorab-Erfassung Ihrer Anfragen.',
      bullet1Before: 'Alle Leistungen aus ',
      bullet1After: ' (inkl. Landingpage & Tracking)',
      bulletsRest: [
        'Laufende Kampagnenoptimierung auf Suchbegriffe',
        'Follow-up-Automatisierung & sofortige Erstbestätigung',
        'Vorab-Abfrage von Projektdaten & geordnete Übergabe',
      ],
    },
    premium: {
      eyebrow: 'Erweiterte Daten & Optimierung',
      desc: 'Für Betriebe, die Anfragen nach Qualität bewerten und Kampagnen eng begleiten lassen möchten.',
      bullet1Before: 'Alle Leistungen aus ',
      bullet1After: ' inkludiert',
      bulletsRest: [
        'Erweitertes Conversion-Tracking & Qualitätsauswertung',
        'Rückkopplung geeigneter Anfragen in die Gebotssteuerung',
        'Fortlaufende Weiterentwicklung von Anzeigen & Landingpage',
      ],
    },
    transparency: {
      leftTitle: 'Werbebudget direkt an Google:',
      leftDesc:
        'Ihr monatliches Klickbudget legen Sie selbst fest und bezahlen es direkt über Ihr eigenes Google-Ads-Konto.',
      rightTitle: 'Klare Angebotsstruktur:',
      rightDesc:
        'Einmalige Einrichtung (Landingpage, Setup, Tracking) und laufende Betreuung werden im individuellen Angebot getrennt ausgewiesen.',
    },
  },
  si: {
    heading: 'Trije jasni paketi za vaše potrebe.',
    subtitle:
      'Vsako podjetje ima različne cilje. Pripravimo vam pregledno ponudbo, prilagojeno vašim potrebam in želenemu obsegu storitev.',
    offerNote: 'Individualna ponudba glede na obseg storitev',
    cta: 'Zahtevajte brezplačni uvodni posvet',
    basic: {
      eyebrow: 'Vidnost in povpraševanja',
      desc: 'Jasen vstopni paket za regionalno vidnost in neposredna povpraševanja strank.',
      bullets: [
        'Vključena izdelava mobilno optimizirane pristajalne strani',
        'Google Ads kampanja (nastavitev in sprotno upravljanje)',
        'Sledenje konverzijam za obrazce in klike za klic',
        'Avtomatizacija povratnih sporočil opcijsko na voljo',
      ],
    },
    advanced: {
      badge: 'Priporočeno za podjetja',
      eyebrow: 'Vključno z avtomatizacijo odzivov',
      desc: 'Vse iz paketa BASIC ter strukturiran prvi odgovor in predhoden zajem povpraševanj.',
      bullet1Before: 'Vse storitve iz paketa ',
      bullet1After: ' (vklj. pristajalna stran in sledenje)',
      bulletsRest: [
        'Sprotna optimizacija kampanj glede na iskalne pojme',
        'Avtomatizacija nadaljnjega stika in takojšnja potrditev',
        'Predhoden zajem podatkov o projektu in urejena predaja',
      ],
    },
    premium: {
      eyebrow: 'Napredni podatki in optimizacija',
      desc: 'Za podjetja, ki želijo povpraševanja vrednotiti po kakovosti in imeti tesno sprotno optimizacijo.',
      bullet1Before: 'Vse storitve iz paketov ',
      bullet1After: ' vključene',
      bulletsRest: [
        'Napredno sledenje konverzijam in ocena kakovosti stikov',
        'Povratna povezava kakovostnih povpraševanj v strategijo ponudb',
        'Nenehni razvoj oglasov in pristajalne strani',
      ],
    },
    transparency: {
      leftTitle: 'Oglaševalski proračun neposredno Googlu:',
      leftDesc:
        'Svoj mesečni proračun za klike določite sami in ga plačujete neposredno prek lastnega Google Ads računa.',
      rightTitle: 'Jasna struktura ponudbe:',
      rightDesc:
        'Enkratna vzpostavitev (pristajalna stran, nastavitev, sledenje) in sprotno upravljanje sta v individualni ponudbi ločeno prikazana.',
    },
  },
};

export const Packages: React.FC<PackagesProps> = ({ language, onSelectPackage }) => {
  const t = COPY[language];

  return (
    <section
      id="packages"
      className="py-20 lg:py-28 bg-[#122526] text-white relative overflow-hidden border-y-4 border-[#57BBBD]"
    >
      {/* Decorative ambient teal glow */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#57BBBD]/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#FF9F1C]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-white mb-3">
            {t.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#EEF8F8]/85 font-['Montserrat'] leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* 3 Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-10">

          {/* 1. BASIC */}
          <div className="rounded-[32px] bg-white/5 border border-white/15 p-8 flex flex-col justify-between hover:border-[#57BBBD] transition-all">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#57BBBD] mb-2 font-['Montserrat']">
                {t.basic.eyebrow}
              </div>
              <h3 className="font-['Lilita_One'] text-3xl text-white mb-2">
                BASIC
              </h3>
              <p className="text-sm text-slate-300 font-['Montserrat'] mb-6">
                {t.basic.desc}
              </p>

              <div className="text-sm font-semibold text-[#FF9F1C] pb-6 mb-6 border-b border-white/10 font-['Montserrat']">
                {t.offerNote}
              </div>

              <ul className="space-y-3.5 text-sm text-slate-200 font-['Montserrat'] mb-8">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#57BBBD] shrink-0 mt-0.5" />
                  <span>{t.basic.bullets[0]}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#57BBBD] shrink-0 mt-0.5" />
                  <span>{t.basic.bullets[1]}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#57BBBD] shrink-0 mt-0.5" />
                  <span>{t.basic.bullets[2]}</span>
                </li>
                <li className="flex items-start gap-2.5 text-slate-400">
                  <span className="w-4 text-center shrink-0 font-bold">–</span>
                  <span>{t.basic.bullets[3]}</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectPackage('BASIC')}
              className="btn-swoop-outline !text-white !border-white/30 hover:!border-white !w-full !text-base !py-3"
            >
              {t.cta}
            </button>
          </div>

          {/* 2. ADVANCED (Flagship Highlight) */}
          <div className="rounded-[36px] bg-[#57BBBD] text-[#122526] p-8 sm:p-10 flex flex-col justify-between shadow-2xl relative border-4 border-white lg:-translate-y-2">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FF9F1C] text-[#122526] font-['Lilita_One'] text-xs uppercase px-4 py-1 rounded-full shadow-md tracking-wider whitespace-nowrap">
              {t.advanced.badge}
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#1F6B6F] mb-2 font-['Montserrat']">
                {t.advanced.eyebrow}
              </div>
              <h3 className="font-['Lilita_One'] text-3xl sm:text-4xl text-[#122526] mb-2">
                ADVANCED
              </h3>
              <p className="text-sm text-[#122526]/85 font-['Montserrat'] mb-6">
                {t.advanced.desc}
              </p>

              <div className="text-sm font-bold text-[#122526] pb-6 mb-6 border-b border-[#122526]/15 font-['Montserrat']">
                {t.offerNote}
              </div>

              <ul className="space-y-3.5 text-sm text-[#122526] font-medium font-['Montserrat'] mb-8">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#122526] shrink-0 mt-0.5" />
                  <span>
                    {t.advanced.bullet1Before}
                    <strong>BASIC</strong>
                    {t.advanced.bullet1After}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#122526] shrink-0 mt-0.5" />
                  <span>{t.advanced.bulletsRest[0]}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#122526] shrink-0 mt-0.5" />
                  <span>{t.advanced.bulletsRest[1]}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#122526] shrink-0 mt-0.5" />
                  <span>{t.advanced.bulletsRest[2]}</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectPackage('ADVANCED')}
              className="btn-swoop-primary !w-full shadow-lg !text-base !py-3.5"
            >
              {t.cta}
            </button>
          </div>

          {/* 3. PREMIUM */}
          <div className="rounded-[32px] bg-white/5 border border-white/15 p-8 flex flex-col justify-between hover:border-[#57BBBD] transition-all">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#57BBBD] mb-2 font-['Montserrat']">
                {t.premium.eyebrow}
              </div>
              <h3 className="font-['Lilita_One'] text-3xl text-white mb-2">
                PREMIUM
              </h3>
              <p className="text-sm text-slate-300 font-['Montserrat'] mb-6">
                {t.premium.desc}
              </p>

              <div className="text-sm font-semibold text-[#FF9F1C] pb-6 mb-6 border-b border-white/10 font-['Montserrat']">
                {t.offerNote}
              </div>

              <ul className="space-y-3.5 text-sm text-slate-200 font-['Montserrat'] mb-8">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#57BBBD] shrink-0 mt-0.5" />
                  <span>
                    {t.premium.bullet1Before}
                    <strong>BASIC &amp; ADVANCED</strong>
                    {t.premium.bullet1After}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#57BBBD] shrink-0 mt-0.5" />
                  <span>{t.premium.bulletsRest[0]}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#57BBBD] shrink-0 mt-0.5" />
                  <span>{t.premium.bulletsRest[1]}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#57BBBD] shrink-0 mt-0.5" />
                  <span>{t.premium.bulletsRest[2]}</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectPackage('PREMIUM')}
              className="btn-swoop-outline !text-white !border-white/30 hover:!border-white !w-full !text-base !py-3"
            >
              {t.cta}
            </button>
          </div>

        </div>

        {/* Commercial Transparency Box */}
        <div className="rounded-2xl bg-white/5 border border-white/15 p-5 sm:p-6 max-w-4xl mx-auto font-['Montserrat']">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#FF9F1C] shrink-0 mt-0.5" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-200 leading-relaxed">
              <div>
                <strong className="text-white block mb-0.5">{t.transparency.leftTitle}</strong>
                {t.transparency.leftDesc}
              </div>
              <div>
                <strong className="text-white block mb-0.5">{t.transparency.rightTitle}</strong>
                {t.transparency.rightDesc}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

