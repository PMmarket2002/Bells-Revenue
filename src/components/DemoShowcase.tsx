import React from 'react';
import installerImg from '../assets/images/installer_heatpump_austria_1792449411609.jpg';
import { ExternalLink, CheckCircle2, Smartphone, ShieldCheck } from 'lucide-react';
import { Language } from '../i18n';
import { BackgroundPattern } from './BackgroundPattern';

export const DEMO_URL = 'https://demo.bellsrevenue.com';

interface DemoShowcaseProps {
  language: Language;
}

const COPY: Record<
  Language,
  {
    badge: string;
    heading: string;
    description: string;
    bullets: [string, string, string];
    cta: string;
    imageAlt: string;
    previewLabel: string;
    previewTitle: string;
    liveLink: string;
  }
> = {
  de: {
    badge: 'Arbeitsprobe · Demo-Landingpage',
    heading: 'Damit aus Online-Suchen echte Anfragen werden.',
    description:
      'Von der Google-Suche bis zur Anfrage: Wir stimmen Ihre Anzeigen und Landingpage aufeinander ab. So finden Interessenten schneller die passenden Informationen und können einfacher Kontakt aufnehmen.',
    bullets: [
      'Gezielte Landingpage für eine konkrete Leistung – etwa Wärmepumpe oder Heizungstausch',
      'Übersichtlicher Aufbau Ihres Angebots für Smartphone und Desktop',
      'Klarer Weg zum Anfrageformular als Teil eines abgestimmten Ablaufs (eigene Arbeitsprobe)',
    ],
    cta: 'Demo für Heizungsbetriebe ansehen',
    imageAlt: 'Arbeitsprobe einer Landingpage für Heizungs- und Wärmepumpeninstallateure',
    previewLabel: 'Live-Arbeitsprobe · Heizung & Wärmepumpe',
    previewTitle: 'Angebotsaufbau & Anfrageweg im Einsatz',
    liveLink: 'Live öffnen →',
  },
  si: {
    badge: 'Delovni vzorec · Demo pristajalna stran',
    heading: 'Da iz spletnih iskanj nastanejo prava povpraševanja.',
    description:
      'Od iskanja na Googlu do povpraševanja: vaše oglase in pristajalno stran uskladimo med seboj. Tako potencialne stranke hitreje najdejo prave informacije in lažje stopijo v stik z vami.',
    bullets: [
      'Ciljana pristajalna stran za konkretno storitev – na primer toplotne črpalke ali menjavo ogrevanja',
      'Pregledna predstavitev vaše ponudbe za telefon in računalnik',
      'Jasna pot do kontaktnega obrazca kot del usklajenega poteka (lasten delovni vzorec)',
    ],
    cta: 'Oglejte si demo za ogrevalna podjetja',
    imageAlt: 'Delovni vzorec pristajalne strani za monterje ogrevanja in toplotnih črpalk',
    previewLabel: 'Aktivni delovni vzorec · Ogrevanje in toplotne črpalke',
    previewTitle: 'Predstavitev ponudbe in pot do povpraševanja v praksi',
    liveLink: 'Odpri v živo →',
  },
};

export const DemoShowcase: React.FC<DemoShowcaseProps> = ({ language }) => {
  const t = COPY[language];

  return (
    <section
      id="demo-landingpage"
      className="py-16 lg:py-24 bg-[#57BBBD] text-[#122526] border-t-2 border-[#122526]/10 relative overflow-hidden"
    >
      <BackgroundPattern variant="teal" />
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="rounded-[36px] bg-white border-4 border-white shadow-2xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left: Description & CTA */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF8F8] border border-[#57BBBD]/40 text-xs font-bold text-[#1F6B6F] font-['Montserrat']">
                <span>{t.badge}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-['Lilita_One'] text-[#122526] leading-tight">
                {t.heading}
              </h2>

              <p className="text-sm sm:text-base text-[#122526]/85 font-['Montserrat'] leading-relaxed">
                {t.description}
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#122526]/85 font-['Montserrat'] font-medium">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#43A4AA] shrink-0 mt-0.5" />
                  <span>{t.bullets[0]}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Smartphone className="w-4 h-4 text-[#43A4AA] shrink-0 mt-0.5" />
                  <span>{t.bullets[1]}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#43A4AA] shrink-0 mt-0.5" />
                  <span>{t.bullets[2]}</span>
                </li>
              </ul>

              <div className="pt-2">
                <a
                  href={DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-swoop-primary !text-base !py-3.5 !px-7 shadow-lg inline-flex items-center gap-2"
                >
                  <span>{t.cta}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right: Lightweight Preview Card */}
            <div className="lg:col-span-6">
              <div className="rounded-[28px] overflow-hidden border-2 border-slate-200 bg-[#F8F8F8] shadow-lg">
                {/* Simulated Browser Chrome */}
                <div className="bg-[#122526] px-4 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#57BBBD]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF9F1C]" />
                  </div>
                  <span className="text-[11px] text-slate-300 font-mono truncate max-w-[220px] sm:max-w-none">
                    demo.bellsrevenue.com
                  </span>
                </div>

                {/* Preview Image */}
                <img
                  src={installerImg}
                  alt={t.imageAlt}
                  className="w-full h-56 sm:h-64 object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                {/* Preview Card Footer */}
                <div className="p-4 sm:p-5 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#43A4AA] font-['Montserrat']">
                      {t.previewLabel}
                    </div>
                    <div className="text-sm font-bold text-[#122526] font-['Montserrat']">
                      {t.previewTitle}
                    </div>
                  </div>
                  <a
                    href={DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#122526] underline underline-offset-4 hover:text-[#43A4AA] shrink-0 font-['Montserrat']"
                  >
                    {t.liveLink}
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
