import React from 'react';
import { X } from 'lucide-react';
import { Language } from '../i18n';

interface LegalModalProps {
  language: Language;
  type: 'impressum' | 'datenschutz' | null;
  onClose: () => void;
}

const COPY: Record<
  Language,
  {
    closeLabel: string;
    impressum: {
      title: string;
      noticeLabel: string;
      noticeText: string;
      providerTitle: string;
      providerPlaceholder1: string;
      providerPlaceholder2: string;
      providerPlaceholder3: string;
      contactTitle: string;
      emailLabel: string;
      phoneLabel: string;
      purposeTitle: string;
      purposeText: string;
      chamberTitle: string;
      chamberText1: string;
      chamberText2: string;
      uidTitle: string;
      uidText: string;
      odrText: string;
    };
    privacy: {
      title: string;
      noticeLabel: string;
      noticeText: string;
      s1Title: string;
      s1Text: string;
      s2Title: string;
      s2Text: string;
      s3Title: string;
      s3Text: string;
      s4Title: string;
      s4Text: string;
    };
  }
> = {
  de: {
    closeLabel: 'Schließen',
    impressum: {
      title: 'Impressum',
      noticeLabel: 'Hinweis:',
      noticeText:
        'Gesetzliche Pflichtangaben gemäß § 5 ECG und Offenlegung nach § 25 Mediengesetz. Die mit eckigen Klammern markierten Angaben sind Platzhalter für die endgültigen Unternehmensdaten.',
      providerTitle: 'Diensteanbieter / Medieninhaber:',
      providerPlaceholder1: '[Vollständiger rechtlicher Firmenname oder Name des Inhabers]',
      providerPlaceholder2: '[Straße und Hausnummer]',
      providerPlaceholder3: '[PLZ und Ort, z.B. Graz, Österreich]',
      contactTitle: 'Kontakt:',
      emailLabel: 'E-Mail:',
      phoneLabel: 'Telefon:',
      purposeTitle: 'Unternehmensgegenstand:',
      purposeText:
        'Agenturdienstleistungen in den Bereichen digitales Marketing, Suchmaschinenwerbung, Erstellung von Landingpages und Unterstützung bei der vorqualifizierenden Kundenkommunikation für Handwerks- und Installationsbetriebe.',
      chamberTitle: 'Kammerzugehörigkeit & Aufsichtsbehörde:',
      chamberText1: 'Wirtschaftskammer Österreich (WKO / Fachgruppe Werbung und Marktkommunikation)',
      chamberText2: 'Gewerbebehörde: [Zuständige Bezirkshauptmannschaft bzw. Magistrat in Österreich]',
      uidTitle: 'UID-Nummer:',
      uidText: '[UID-Nummer, falls vorhanden / vergeben]',
      odrText:
        'EU-Streitschlichtung: Verbraucher haben die Möglichkeit, Beschwerden an die Online-Streitbeilegungsplattform der EU zu richten: https://ec.europa.eu/odr.',
    },
    privacy: {
      title: 'Datenschutzerklärung',
      noticeLabel: 'Hinweis:',
      noticeText:
        'Diese Datenschutzerklärung klärt über die Erhebung und Verarbeitung personenbezogener Daten auf dieser Website gemäß DSGVO und österreichischem TKG auf.',
      s1Title: '1. Verantwortliche Stelle',
      s1Text:
        'Verantwortlich für die Datenverarbeitung auf dieser Website ist Bell´s Revenue ([Inhaber/Betreiber], E-Mail: pascal@bellsrevenue.com).',
      s2Title: '2. Kontaktaufnahme über das Formular',
      s2Text:
        'Wenn Sie per Kontaktformular oder E-Mail mit uns Kontakt aufnehmen, werden Ihre angegebenen Daten (Name, Unternehmen, E-Mail-Adresse, optionale Website und Nachricht) zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.',
      s3Title: '3. Zweck und Rechtsgrundlage',
      s3Text:
        'Die Verarbeitung Ihrer Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO (zur Erfüllung vorvertraglicher Maßnahmen) sowie Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer effizienten und professionellen Kommunikation).',
      s4Title: '4. Ihre Rechte',
      s4Text:
        'Ihnen stehen grundsätzlich die Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerruf und Widerspruch zu. Wenn Sie glauben, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt, können Sie sich an die Datenschutzbehörde in Österreich (dsb.gv.at) wenden.',
    },
  },
  si: {
    closeLabel: 'Zapri',
    impressum: {
      title: 'Kolofon',
      noticeLabel: 'Opomba:',
      noticeText:
        'Obvezni zakonski podatki v skladu z avstrijskim zakonom o elektronskem poslovanju (§ 5 ECG) in zakonom o medijih (§ 25 MedienG). Podatki v oglatih oklepajih so predvideni prostori za končne podatke podjetja.',
      providerTitle: 'Ponudnik storitev / imetnik medija:',
      providerPlaceholder1: '[Polni pravni naziv podjetja ali ime nosilca]',
      providerPlaceholder2: '[Ulica in hišna številka]',
      providerPlaceholder3: '[Poštna številka in kraj, npr. Graz, Avstrija]',
      contactTitle: 'Kontakt:',
      emailLabel: 'E-pošta:',
      phoneLabel: 'Telefon:',
      purposeTitle: 'Dejavnost podjetja:',
      purposeText:
        'Agencijske storitve na področju digitalnega marketinga, spletnega oglaševanja v iskalnikih, izdelave pristajalnih strani ter podpore pri urejanju povpraševanj za obrtniška in inštalaterska podjetja.',
      chamberTitle: 'Zbornica in nadzorni organ:',
      chamberText1: 'Gospodarska zbornica Avstrije (WKO / strokovna skupina za oglaševanje in tržno komuniciranje)',
      chamberText2: 'Pristojni organ: [Pristojni upravni organ v Avstriji]',
      uidTitle: 'ID za DDV:',
      uidText: '[Davčna / ID številka za DDV, če je dodeljena]',
      odrText:
        'Reševanje sporov v EU: Potrošniki lahko pritožbe oddajo prek platforme Evropske komisije za spletno reševanje sporov: https://ec.europa.eu/odr.',
    },
    privacy: {
      title: 'Varstvo osebnih podatkov',
      noticeLabel: 'Opomba:',
      noticeText:
        'Ta izjava o varstvu osebnih podatkov pojasnjuje zbiranje in obdelavo osebnih podatkov na tej spletni strani v skladu s Splošno uredbo o varstvu podatkov (GDPR / DSGVO).',
      s1Title: '1. Upravljavec podatkov',
      s1Text:
        'Upravljavec osebnih podatkov na tej spletni strani je Bell´s Revenue ([Imetnik/upravljavec], e-pošta: pascal@bellsrevenue.com).',
      s2Title: '2. Stik prek obrazca',
      s2Text:
        'Ko z nami stopite v stik prek kontaktnega obrazca ali e-pošte, shranimo vaše vnesene podatke (ime, podjetje, e-poštni naslov, morebitno telefonsko številko ali spletno stran ter sporočilo) za namen obdelave povpraševanja in nadaljnje komunikacije. Teh podatkov ne posredujemo tretjim osebam brez vašega soglasja.',
      s3Title: '3. Namen in pravna podlaga',
      s3Text:
        'Obdelava vaših podatkov poteka na podlagi točke (b) člena 6(1) GDPR (izvajanje predpogodbenih ukrepov) ter točke (f) člena 6(1) GDPR (zakoniti interes za učinkovito in strokovno komunikacijo).',
      s4Title: '4. Vaše pravice',
      s4Text:
        'Načeloma imate pravico do dostopa, popravka, izbrisa, omejitve obdelave, prenosljivosti podatkov, preklica soglasja in ugovora. Če menite, da obdelava vaših podatkov krši predpise o varstvu podatkov, se lahko obrnete na pristojni nadzorni organ za varstvo podatkov.',
    },
  },
};

export const LegalModal: React.FC<LegalModalProps> = ({ language, type, onClose }) => {
  if (!type) return null;

  const t = COPY[language];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div
        className="bg-white rounded-[28px] max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative border-2 border-[#57BBBD]/30"
        role="dialog"
        aria-modal="true"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          aria-label={t.closeLabel}
        >
          <X className="w-5 h-5" />
        </button>

        {type === 'impressum' ? (
          <div className="space-y-5 text-sm font-['Montserrat'] text-[#122526]">
            <h3 className="font-['Lilita_One'] text-3xl text-[#122526]">
              {t.impressum.title}
            </h3>

            <div className="p-4 rounded-xl bg-[#EEF8F8] border border-[#57BBBD]/30 text-xs text-[#1F6B6F]">
              <strong>{t.impressum.noticeLabel}</strong> {t.impressum.noticeText}
            </div>

            <div className="space-y-3">
              <p>
                <strong>{t.impressum.providerTitle}</strong>
                <br />
                Bell´s Revenue
                <br />
                {t.impressum.providerPlaceholder1}
                <br />
                {t.impressum.providerPlaceholder2}
                <br />
                {t.impressum.providerPlaceholder3}
              </p>

              <p>
                <strong>{t.impressum.contactTitle}</strong>
                <br />
                {t.impressum.emailLabel} pascal@bellsrevenue.com
                <br />
                {t.impressum.phoneLabel} +386 40 304 799
              </p>

              <p>
                <strong>{t.impressum.purposeTitle}</strong>
                <br />
                {t.impressum.purposeText}
              </p>

              <p>
                <strong>{t.impressum.chamberTitle}</strong>
                <br />
                {t.impressum.chamberText1}
                <br />
                {t.impressum.chamberText2}
              </p>

              <p>
                <strong>{t.impressum.uidTitle}</strong>
                <br />
                {t.impressum.uidText}
              </p>

              <p className="text-xs text-slate-500 pt-3 border-t border-slate-200">
                {t.impressum.odrText}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-5 text-sm font-['Montserrat'] text-[#122526]">
            <h3 className="font-['Lilita_One'] text-3xl text-[#122526]">
              {t.privacy.title}
            </h3>

            <div className="p-4 rounded-xl bg-[#EEF8F8] border border-[#57BBBD]/30 text-xs text-[#1F6B6F]">
              <strong>{t.privacy.noticeLabel}</strong> {t.privacy.noticeText}
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <h4 className="font-bold text-[#122526] text-base">{t.privacy.s1Title}</h4>
              <p>{t.privacy.s1Text}</p>

              <h4 className="font-bold text-[#122526] text-base">{t.privacy.s2Title}</h4>
              <p>{t.privacy.s2Text}</p>

              <h4 className="font-bold text-[#122526] text-base">{t.privacy.s3Title}</h4>
              <p>{t.privacy.s3Text}</p>

              <h4 className="font-bold text-[#122526] text-base">{t.privacy.s4Title}</h4>
              <p>{t.privacy.s4Text}</p>
            </div>
          </div>
        )}

        <div className="mt-8 pt-4 border-t border-slate-200 text-right">
          <button
            type="button"
            onClick={onClose}
            className="btn-swoop-outline !text-sm !py-2 !px-6"
          >
            {t.closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
