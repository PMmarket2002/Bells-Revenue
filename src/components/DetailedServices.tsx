import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Search,
  CheckCircle2,
  RotateCcw,
  Mail,
  Reply,
  MapPin,
  Phone,
  Calendar,
  Workflow,
  FileText,
  MessageSquare,
  CalendarCheck,
  UserCheck,
  Bell,
  ChevronRight,
  Clock,
  AlertCircle,
} from 'lucide-react';
import thermoHausImg from '../assets/images/austrian_modern_residence_1792449412123.jpg';
import { Language } from '../i18n';

interface DetailedServicesProps {
  language: Language;
}

const BUILDER_DEFAULTS: Record<
  Language,
  {
    company: string;
    service: string;
    location: string;
    benefit: string;
    cta: string;
  }
> = {
  de: {
    company: 'Wagner Heizung & Wärmepumpe',
    service: 'Wärmepumpe & Heizungstausch',
    location: 'Graz & Steiermark',
    benefit: 'Vor-Ort-Check & transparentes Angebot',
    cta: 'Kostenloses Angebot anfordern',
  },
  si: {
    company: 'Kovač Ogrevanje & Toplotne črpalke',
    service: 'Toplotna črpalka in menjava ogrevanja',
    location: 'Maribor & Štajerska',
    benefit: 'Ogled na lokaciji in jasna ponudba',
    cta: 'Zahtevajte brezplačno ponudbo',
  },
};

const COPY: Record<
  Language,
  {
    s1: {
      bubble: string;
      heading: string;
      subtitle: string;
      builderTitle: string;
      formHeader: string;
      formHint: string;
      labels: {
        company: string;
        service: string;
        location: string;
        benefit: string;
        cta: string;
      };
      placeholders: {
        company: string;
        service: string;
        location: string;
        benefit: string;
        cta: string;
      };
      previewHintTitle: string;
      previewHintDesktop: string;
      previewHintMobile: string;
      previewHintRest: string;
      browserUrl: string;
      sslBadge: string;
      fallbackCompany: string;
      fallbackLocation: string;
      fallbackService: string;
      fallbackServiceTitle: string;
      fallbackBenefit: string;
      fallbackOrt: string;
      fallbackCta: string;
      specialistPrefix: string;
      heroPrefix: string;
      heroDescPrefix: string;
      benefitLabel: string;
      formBoxTitle: string;
      projectPrefix: string;
      locationPrefix: string;
      previewFootnote: string;
      footerLine: string;
    };
    s2: {
      bubble: string;
      heading: string;
      subtitle: string;
      journeyIntro: string;
      steps: [
        { title: string; desc: string },
        { title: string; desc: string },
        { title: string; desc: string },
        { title: string; desc: string },
      ];
      desktopQueryStep0: string;
      desktopQueryOther: string;
      mobileQuery: string;
      tabs: {
        all: string;
        images: string;
        maps: string;
        shopping: string;
        videos: string;
        news: string;
      };
      schematicLabel: string;
      step0: {
        title: string;
        badge: string;
        desc: string;
        boxLabel: string;
        query: string;
        note: string;
      };
      step1: {
        title: string;
        badge: string;
        desc: string;
        adBrand: string;
        adUrlDesktop: string;
        adUrlMobile: string;
        sponsored: string;
        adTitleDesktop: string;
        adTitleMobile: string;
        adDescDesktop: string;
        adDescMobile: string;
        sitelinksDesktop: [string, string];
        sitelinksMobile: [string, string];
        callBadgeDesktop: string;
        callHintDesktop: string;
        callBadgeMobile: string;
        callHintMobile: string;
      };
      step2: {
        title: string;
        badge: string;
        desc: string;
        brandName: string;
        brandTag: string;
        pageBadge: string;
        heroEyebrow: string;
        heroHeadline: string;
        heroBody: string;
        trustPoints: [string, string, string];
        ctaLabel: string;
        ctaSub: string;
        imageAlt: string;
        bottomNote: string;
      };
      step3: {
        title: string;
        badge: string;
        desc: string;
        inboxHeader: string;
        demoBadge: string;
        subjectLabel: string;
        subjectText: string;
        receivedLabel: string;
        receivedTime: string;
        fromLabel: string;
        fromValue: string;
        replyButton: string;
        callButton: string;
        fields: {
          nameLabel: string;
          nameValue: string;
          emailLabel: string;
          emailValue: string;
          phoneLabel: string;
          phoneValue: string;
          locationLabel: string;
          locationValue: string;
          typeLabel: string;
          typeValue: string;
          timelineLabel: string;
          timelineValue: string;
          descLabel: string;
          descValue: string;
        };
        inboxFootnote: string;
        bottomNote: string;
      };
      back: string;
      next: string;
      stepCounterPrefix: string;
      stepCounterMid: string;
      footerLine: string;
    };
    s3: {
      bubble: string;
      heading: string;
      subtitle: string;
      architectureLabel: string;
      flowNodes: [
        { id: number; label: string; sub: string },
        { id: number; label: string; sub: string },
        { id: number; label: string; sub: string },
        { id: number; label: string; sub: string },
        { id: number; label: string; sub: string },
      ];
      processSteps: [
        { num: string; title: string; summary: string; mechanism: string },
        { num: string; title: string; summary: string; mechanism: string },
        { num: string; title: string; summary: string; mechanism: string },
        { num: string; title: string; summary: string; mechanism: string },
        { num: string; title: string; summary: string; mechanism: string },
      ];
      workspaceTitle: string;
      workspaceDemoTag: string;
      filterLabels: { all: string; booked: string; manual: string };
      tableHeaders: { lead: string; topic: string; source: string; status: string };
      statuses: {
        newLead: string;
        replySent: string;
        inProgress: string;
        booked: string;
        manualNeeded: string;
      };
      leads: Array<{
        id: string;
        name: string;
        region: string;
        topic: string;
        source: string;
        time: string;
        statusKey: 'newLead' | 'replySent' | 'inProgress' | 'booked' | 'manualNeeded';
        note: string;
      }>;
      chatTitle: string;
      chatSubtitle: string;
      chatSenderLead: string;
      chatSenderAi: string;
      chatMessages: {
        formTag: string;
        formPayload: string;
        msg1Time: string;
        msg1Text: string;
        msg2Time: string;
        msg2Text: string;
        msg3Time: string;
        msg3Text: string;
        msg4Time: string;
        msg4Text: string;
        msg5Time: string;
        msg5Text: string;
      };
      calendarTitle: string;
      calendarProvider: string;
      calendarMonth: string;
      calendarPendingText: string;
      calendarBookedTitle: string;
      calendarBookedTime: string;
      calendarBookedMeta: string;
      calendarSlotFree1: string;
      calendarSlotFree2: string;
      manualQueueTitle: string;
      manualQueueLead: string;
      manualQueueReason: string;
      manualQueueAction: string;
      followupTitle: string;
      followupItem1: string;
      followupItem2: string;
      demoDisclaimer: string;
      prevStep: string;
      nextStep: string;
      footerLine: string;
    };
    s4: {
      bubble: string;
      heading: string;
      subtitle: string;
      eyebrow: string;
      cardTitle: string;
      cardBadge: string;
      demoTag: string;
      cardA: {
        title: string;
        mainValue: string;
        mainSub: string;
        budgetLabel: string;
        budgetVal: string;
        leadsLabel: string;
        leadsVal: string;
        resultLabel: string;
        resultVal: string;
        desc: string;
      };
      cardB: {
        title: string;
        badge: string;
        visitorsLabel: string;
        visitorsVal: string;
        funnelArrow: string;
        leadsLabel: string;
        leadsVal: string;
        desc: string;
      };
      cardC: {
        title: string;
        badge: string;
        fitLabel: string;
        fitVal: string;
        unfitLabel: string;
        unfitVal: string;
        desc: string;
        note: string;
      };
      cardD: {
        title: string;
        badge: string;
        stages: [
          { label: string; count: string },
          { label: string; count: string },
          { label: string; count: string },
          { label: string; count: string },
        ];
        desc: string;
      };
      footnote: string;
      footerLine: string;
    };
    s5: {
      heading: string;
      subtitle: string;
      intro: string;
      stages: [
        { id: 'analysieren'; num: string; title: string; desc: string },
        { id: 'anpassen'; num: string; title: string; desc: string },
        { id: 'messen'; num: string; title: string; desc: string },
        { id: 'verfeinern'; num: string; title: string; desc: string },
      ];
      phaseLabels: [string, string, string, string];
      details: {
        analysieren: {
          title: string;
          desc: string;
          boxTitle: string;
          bullets: [string, string, string];
        };
        anpassen: {
          title: string;
          desc: string;
          boxTitle: string;
          bullets: [string, string, string];
        };
        messen: {
          title: string;
          desc: string;
          boxTitle: string;
          bullets: [string, string, string];
        };
        verfeinern: {
          title: string;
          desc: string;
          boxTitle: string;
          text: string;
        };
      };
      footerLine: string;
    };
    s6: {
      heading: string;
      subtitle: string;
      eyebrow: string;
      modules: [
        { step: string; title: string; desc: string },
        { step: string; title: string; desc: string },
        { step: string; title: string; desc: string },
        { step: string; title: string; desc: string },
        { step: string; title: string; desc: string },
      ];
      feedbackTitle: string;
      feedbackDesc: string;
      feedbackBadge: string;
      flexibilityStrong: string;
      flexibilityRest: string;
    };
  }
> = {
  de: {
    s1: {
      bubble: '„Was passiert eigentlich nach dem Klick?“',
      heading: 'Aus Besuchern werden Anfragen.',
      subtitle:
        'Der Ablauf bleibt bewusst einfach: Ein Interessent kommt auf die Landingpage, füllt das kurze Formular aus und Sie erhalten Kontaktdaten samt Anliegen – so wissen Sie genau, wer sich gemeldet hat, und können direkt Kontakt aufnehmen.',
      builderTitle: 'Passen Sie die Landingpage interaktiv an Ihren Betrieb an',
      formHeader: 'Ihre Betriebsdaten eintragen',
      formHint: 'Tippen zum Testen',
      labels: {
        company: 'Unternehmensname:',
        service: 'Angebot / Gewerk:',
        location: 'Region / Einzugsgebiet:',
        benefit: 'Hauptvorteil für Kunden:',
        cta: 'Button-Aufschrift (CTA):',
      },
      placeholders: {
        company: 'z.B. Meisterbetrieb Schmidt',
        service: 'z.B. Badsanierung & Sanitär',
        location: 'z.B. Wien & Umland',
        benefit: 'z.B. Festpreisgarantie & 24h Vor-Ort',
        cta: 'z.B. Kostenloses Angebot anfordern',
      },
      previewHintTitle: 'Beispiel-Vorschau:',
      previewHintDesktop: 'rechts',
      previewHintMobile: 'unten',
      previewHintRest:
        ' in Echtzeit, wie Ihre Angaben in einer fokussierten Landingpage sofort Vertrauen stiften.',
      browserUrl: 'https://ihre-domain.at/angebot',
      sslBadge: '✓ SSL-gesichert',
      fallbackCompany: 'Ihr Meisterbetrieb',
      fallbackLocation: 'Ihre Region',
      fallbackService: 'Ihre Leistung',
      fallbackServiceTitle: 'qualitative Facharbeit',
      fallbackBenefit: 'Faire Festpreise & termingerechte Fertigstellung',
      fallbackOrt: 'Vor Ort',
      fallbackCta: 'Jetzt unverbindlich anfragen',
      specialistPrefix: 'Spezialist für ',
      heroPrefix: 'Ihr zuverlässiger Partner für ',
      heroDescPrefix:
        'Wir begleiten Sie von der ersten unverbindlichen Beratung bis zur sauberen Übergabe direkt in ',
      benefitLabel: 'Ihr Kunden-Vorteil',
      formBoxTitle: 'Unverbindliche Anfrage in 1 Minute:',
      projectPrefix: 'Projekt: ',
      locationPrefix: 'Ort: ',
      previewFootnote:
        '*Dies ist eine interaktive Vorschau. Bell´s Revenue baut jede Landingpage individuell, professionell getextet und technisch schlüsselfertig für Ihren Betrieb.',
      footerLine:
        'Ein geordneter Weg, Anfragen zu sammeln und den Überblick über neue Kontakte zu behalten.',
    },
    s2: {
      bubble: '„Wie finden mich Kunden in meiner Region?“',
      heading: 'Seien Sie sichtbar, wenn Kunden nach Ihrer Leistung suchen.',
      subtitle:
        'Mit Google Ads erreichen Sie Menschen genau dann, wenn diese aktiv nach einer Heizung, Wärmepumpe oder Fachleistung in Ihrer Region suchen.',
      journeyIntro: 'Von der Google-Suche zur Anfrage: Klicken Sie durch die 4 Schritte',
      steps: [
        { title: '1. Sichtbarkeit', desc: 'Aktive Google-Suche' },
        { title: '2. Gezielte Werbung', desc: 'Relevante Besucher' },
        { title: '3. Landingpage', desc: 'ThermoHaus-Zielseite' },
        { title: '4. E-Mail-Anfrage', desc: 'Direkt im Posteingang' },
      ],
      desktopQueryStep0: 'wärmepumpe einbauen graz angebote preise',
      desktopQueryOther: 'wärmepumpe installateur graz',
      mobileQuery: 'wärmepumpe installateur graz',
      tabs: {
        all: 'Alle',
        images: 'Bilder',
        maps: 'Maps',
        shopping: 'Shopping',
        videos: 'Videos',
        news: 'News',
      },
      schematicLabel: 'Beispiel-Suchansicht (schematische Darstellung)',
      step0: {
        title: 'Schritt 1 – Sichtbarkeit: Aktive Suche auf Google',
        badge: 'Konkreter Bedarf',
        desc: 'Potenzielle Kunden suchen bei Google aktiv nach einer passenden Dienstleistung – zum Beispiel einem Heizungstausch oder einer Wärmepumpe in ihrer Region.',
        boxLabel: 'Typische Google-Suchanfrage:',
        query: 'wärmepumpe einbauen graz angebote preise',
        note: 'Sie erreichen genau Personen in Ihrem Einzugsgebiet, die bereits nach einem Fachbetrieb suchen.',
      },
      step1: {
        title: 'Schritt 2 – Gezielte Werbung: Relevante Besucher gewinnen',
        badge: 'Google Ads',
        desc: 'Google Ads bringt genau diese Suchenden über klare Anzeigen mit regionalem Bezug auf die passende Seite Ihres Betriebs.',
        adBrand: 'Ihr Heizungsbetrieb',
        adUrlDesktop: 'https://www.ihr-betrieb.at/waermepumpe',
        adUrlMobile: 'ihr-betrieb.at',
        sponsored: 'Gesponsert',
        adTitleDesktop: 'Wärmepumpe & Heizungstausch Graz | Regionaler Fachbetrieb',
        adTitleMobile: 'Wärmepumpe & Heizungstausch Graz | Fachbetrieb',
        adDescDesktop:
          'Fachgerechte Planung & Montage Ihrer neuen Wärmepumpe. Persönliche Vor-Ort-Beratung und klares Angebot anfragen.',
        adDescMobile:
          'Planung & Montage Ihrer neuen Wärmepumpe. Persönliche Vor-Ort-Beratung und Angebot anfragen.',
        sitelinksDesktop: ['✓ Kostenlose Vor-Ort-Beratung', '✓ Heizungstausch & Service'],
        sitelinksMobile: ['✓ Vor-Ort-Beratung', '✓ Heizungstausch'],
        callBadgeDesktop: '📞 Telefonische Beratung',
        callHintDesktop: 'Direkt anrufen oder online anfragen',
        callBadgeMobile: '📞 Direkt anrufen',
        callHintMobile: 'oder Formular nutzen',
      },
      step2: {
        title: 'Schritt 3 – Dedizierte Landingpage (Demo ThermoHaus)',
        badge: 'Beispiel-Zielseite',
        desc: 'Nach dem Klick auf Ihre Anzeige landen Interessenten nicht auf einer unübersichtlichen Startseite, sondern auf einer fokussierten Landingpage – hier am Beispiel von ThermoHaus.',
        brandName: 'ThermoHaus',
        brandTag: 'Heizung & Wärmepumpen · Österreich',
        pageBadge: 'Statische Seiten-Vorschau',
        heroEyebrow: 'Wärmepumpen & Heizungstausch in Ihrer Region',
        heroHeadline: 'Moderne Wärmepumpe für Ihr Zuhause – sauber geplant und fachgerecht montiert.',
        heroBody:
          'Sie planen den Umstieg auf eine Wärmepumpe oder möchten Ihre alte Heizung tauschen? ThermoHaus begleitet Hausbesitzer in Österreich von der Vor-Ort-Besichtigung bis zur schlüsselfertigen Umsetzung.',
        trustPoints: [
          'Persönliche Vor-Ort-Beratung',
          'Klare Angebotslegung ohne Umwege',
          'Umsetzung für Ein- & Mehrfamilienhäuser',
        ],
        ctaLabel: 'Jetzt unverbindliche Beratung anfragen',
        ctaSub: 'Kurzes Anfrageformular · Für Smartphone & Desktop optimiert',
        imageAlt: 'Modernes österreichisches Einfamilienhaus mit Wärmepumpe – Demo-Vorschau für ThermoHaus',
        bottomNote: 'Statische Demo-Darstellung einer spezialisierten Landingpage zur Umwandlung von Besuchern in konkrete Anfragen.',
      },
      step3: {
        title: 'Schritt 4 – Strukturierte Anfrage direkt im Posteingang',
        badge: 'Beispiel-E-Mail',
        desc: 'Sobald ein Besucher das Formular auf der Landingpage absendet, erhält Ihr Betrieb alle Kontaktdaten und das konkrete Anliegen direkt per E-Mail – so behalten Sie den Überblick und können ohne Umwege persönlich zurückrufen oder schreiben.',
        inboxHeader: 'Posteingang · ThermoHaus (Beispiel-Postfach)',
        demoBadge: 'Beispielhafte Demonstrationsdaten',
        subjectLabel: 'Betreff:',
        subjectText: 'Neue Anfrage – Wärmepumpeninstallation',
        receivedLabel: 'Eingegangen:',
        receivedTime: '14.05.2026, 14:28 Uhr',
        fromLabel: 'Von:',
        fromValue: 'Markus Hofer <markus.hofer@beispiel-mail.at>',
        replyButton: 'Antworten',
        callButton: 'Anrufen',
        fields: {
          nameLabel: 'Interessent',
          nameValue: 'Markus Hofer (Beispieldaten)',
          emailLabel: 'E-Mail-Adresse',
          emailValue: 'markus.hofer@beispiel-mail.at',
          phoneLabel: 'Telefonnummer',
          phoneValue: '+43 664 123 45 67',
          locationLabel: 'Ort / PLZ',
          locationValue: '8045 Graz (Steiermark)',
          typeLabel: 'Gewünschte Dienstleistung',
          typeValue: 'Neue Wärmepumpe für ein Einfamilienhaus',
          timelineLabel: 'Gewünschter Zeitraum',
          timelineValue: 'Umsetzung in ca. 3–4 Monaten (Sommer / Herbst)',
          descLabel: 'Kurze Projektbeschreibung',
          descValue:
            'Wir möchten unsere bestehende Ölheizung im Einfamilienhaus (ca. 165 m², Baujahr 1998, Fußbodenheizung vorhanden) durch eine Luft-Wasser-Wärmepumpe ersetzen und bitten um eine Besichtigung vor Ort.',
        },
        inboxFootnote:
          'Visuelle Demo-Ansicht des E-Mail-Eingangs (auf dieser Demonstrationsseite ist kein echter Live-Versand für ThermoHaus aktiv).',
        bottomNote: 'So erhält Ihr Betrieb alle wichtigen Projektdaten geordnet und kann direkt mit dem Interessenten Kontakt aufnehmen.',
      },
      back: 'Zurück',
      next: 'Weiter',
      stepCounterPrefix: 'Schritt ',
      stepCounterMid: ' von 4',
      footerLine: 'Planbare Sichtbarkeit für genau die Leistungen, die Sie anbieten.',
    },
    s3: {
      bubble: 'Nach der Anfrage (je nach Paket & Einrichtung)',
      heading: 'Weniger manuelle Arbeit. Besser organisierte Anfragen.',
      subtitle:
        'Mit dem Eingang einer Anfrage ist die Arbeit noch nicht getan. Je nach vereinbartem Umfang und passender Einrichtung unterstützt das System Ihren Betrieb dabei, neue Anfragen sofort zu beantworten, häufige Fragen zu klären, Zusatzinformationen einzusammeln und Interessenten zur Terminwahl zu führen. Jeder Kontakt erhält einen klaren Status, bestätigte Termine lassen sich mit Ihrem Kalender verbinden und Sonderfälle werden für den persönlichen Rückruf markiert – für weniger manuelle Arbeit und besseren Überblick.',
      architectureLabel: 'Datenfluss im System (klicken Sie durch die 5 Stufen)',
      flowNodes: [
        { id: 1, label: 'Anzeige & Formular', sub: 'Anfrage erfassen' },
        { id: 2, label: 'Sofort-Antwort', sub: 'Bestätigung & Fragen' },
        { id: 3, label: 'AI-Qualifizierung', sub: 'Bedarf & Terminwahl' },
        { id: 4, label: 'Lead-Übersicht', sub: 'Status & Google Calendar' },
        { id: 5, label: 'Nachverfolgung', sub: 'Erinnerung & Auswertung' },
      ],
      processSteps: [
        {
          num: '01',
          title: 'Neue Anfrage',
          summary:
            'Ein Besucher sendet das Kontaktformular auf der Landingpage ab. Das System erfasst Kontaktdaten, Projektbeschreibung und verfügbare Herkunftsdaten.',
          mechanism: 'Datenbasis: Formular-Eingang + Kampagnen-Quelle',
        },
        {
          num: '02',
          title: 'Sofortige Rückmeldung',
          summary:
            'Eine automatische Bestätigung geht direkt heraus. In erweiterten Setups beantwortet ein AI-Assistent häufige Fragen und erfasst fehlende Eckdaten.',
          mechanism: 'Reaktion: Sofortbestätigung / konfigurierbarer AI-Dialog',
        },
        {
          num: '03',
          title: 'Qualifizierung & Terminfindung',
          summary:
            'Der AI-Assistent klärt wichtige Eckdaten im Dialog und unterstützt bei der Terminwahl. Bei Kalender-Anbindung prüft er freie Zeiten und trägt den Termin nach Bestätigung ein.',
          mechanism: 'Abgleich: Verfügbarkeit prüfen → Termin bestätigen',
        },
        {
          num: '04',
          title: 'Strukturierte Lead-Übersicht',
          summary:
            'Jeder Lead erhält einen eindeutigen Status. Vereinbarte Termine landen optional im Google Calendar; Sonderfälle bleiben für den persönlichen Rückruf markiert.',
          mechanism: 'Ordnung: Status-Tracking + Warteschlange für manuellen Kontakt',
        },
        {
          num: '05',
          title: 'Nachverfolgung & Ergebnisse',
          summary:
            'Erinnerungen und Folgeschritte lassen sich gezielt auslösen. Rückmeldungen zu gewonnenen Aufträgen helfen dabei, den Erfolg der Anzeigen real zu bewerten.',
          mechanism: 'Übersicht: Offene Fälle, Termine & Kampagnen-Feedback',
        },
      ],
      workspaceTitle: 'Lead- & Termin-Übersicht',
      workspaceDemoTag: 'Beispieldaten · Systemvorschau',
      filterLabels: { all: 'Alle (5)', booked: 'Termine', manual: 'Manueller Kontakt' },
      tableHeaders: {
        lead: 'Interessent',
        topic: 'Anliegen & Region',
        source: 'Quelle',
        status: 'Aktueller Status',
      },
      statuses: {
        newLead: 'Neue Anfrage',
        replySent: 'Rückmeldung gesendet',
        inProgress: 'Gespräch läuft',
        booked: 'Termin vereinbart',
        manualNeeded: 'Manueller Kontakt nötig',
      },
      leads: [
        {
          id: 'lead-1',
          name: 'Markus Hofer',
          region: '8045 Graz',
          topic: 'Luft-Wasser-Wärmepumpe (165 m²)',
          source: 'Google Ads',
          time: '14:28',
          statusKey: 'booked',
          note: 'Do, 21.05. · 10:00 Uhr bestätigt',
        },
        {
          id: 'lead-2',
          name: 'Sabine Gruber',
          region: '4020 Linz',
          topic: 'Heizungstausch Mehrfamilienhaus (Sonderlösung)',
          source: 'Google Ads',
          time: '13:45',
          statusKey: 'manualNeeded',
          note: 'Techniker-Rückruf erforderlich',
        },
        {
          id: 'lead-3',
          name: 'Thomas Krenn',
          region: '9020 Klagenfurt',
          topic: 'Ölheizung ersetzen · Einfamilienhaus',
          source: 'Google Ads',
          time: '12:10',
          statusKey: 'inProgress',
          note: 'AI fragt Baujahr & Heizkörper ab',
        },
        {
          id: 'lead-4',
          name: 'Elena Novak',
          region: '5020 Salzburg',
          topic: 'Neubau Wärmepumpe & Fußbodenheizung',
          source: 'Meta Ads',
          time: '11:04',
          statusKey: 'replySent',
          note: 'Erstbestätigung automatisch zugestellt',
        },
        {
          id: 'lead-5',
          name: 'Lukas Bauer',
          region: '1190 Wien',
          topic: 'Wartung & Effizienzcheck Wärmepumpe',
          source: 'Google Ads',
          time: '09:52',
          statusKey: 'newLead',
          note: 'Über Landingpage-Formular eingegangen',
        },
      ],
      chatTitle: 'Dialog-Ablauf: Markus Hofer',
      chatSubtitle: 'Konfigurierbarer AI-Assistent',
      chatSenderLead: 'Interessent',
      chatSenderAi: 'AI-Assistent',
      chatMessages: {
        formTag: 'Formular übermittelt · Quelle: Google Ads',
        formPayload:
          'Wärmepumpe · 8045 Graz · „Möchten unsere Ölheizung tauschen, ca. 165 m², Fußbodenheizung vorhanden.“',
        msg1Time: '14:28',
        msg1Text:
          'Vielen Dank für Ihre Anfrage bei ThermoHaus. Für die Vorbereitung: Wann ist der Heizungstausch geplant und passt ein Vor-Ort-Termin nächste Woche?',
        msg2Time: '14:30',
        msg2Text:
          'Umsetzung gerne im Sommer. Nächste Woche wäre mir Donnerstagvormittag am liebsten. Ist eine Förderung in der Steiermark möglich?',
        msg3Time: '14:30',
        msg3Text:
          'Ja, je nach Anlage sind Bundes- und Landesförderungen prüfbar. Im Kalender ist Donnerstag, 21.05. um 10:00 Uhr frei – soll ich diesen Termin für die Besichtigung vormerken?',
        msg4Time: '14:31',
        msg4Text: 'Ja, Donnerstag 10:00 Uhr passt perfekt.',
        msg5Time: '14:31',
        msg5Text:
          'Termin für Do, 21.05. um 10:00 Uhr vorgemerkt. Eine Bestätigung sowie eine Erinnerung vor dem Termin wurden eingeplant.',
      },
      calendarTitle: 'Termin- & Kalenderansicht',
      calendarProvider: 'Google Calendar (optional)',
      calendarMonth: 'Mai · KW 21',
      calendarPendingText: 'Wartet auf Bestätigung eines Zeitfensters im Dialog.',
      calendarBookedTitle: 'Vor-Ort-Besichtigung: Markus Hofer',
      calendarBookedTime: 'Do, 21.05. · 10:00 – 10:45',
      calendarBookedMeta: '8045 Graz · Wärmepumpe 165 m²',
      calendarSlotFree1: 'Fr, 22.05. · 14:30 Uhr — Verfügbar',
      calendarSlotFree2: 'Mo, 25.05. · 09:00 Uhr — Verfügbar',
      manualQueueTitle: 'Fälle für manuellen Kontakt',
      manualQueueLead: 'Sabine Gruber · 4020 Linz',
      manualQueueReason: 'Sonderanlage im Mehrfamilienhaus — individuelle technische Klärung nötig.',
      manualQueueAction: 'Status: Manueller Kontakt nötig (Rückruf durch Betrieb)',
      followupTitle: 'Nachverfolgung & Auswertung',
      followupItem1: 'Automatische Termin-Erinnerung 24 Std. vor Besichtigung (eingeplant)',
      followupItem2: 'Erfasste Aufträge fließen in die Auswertung der Werbekampagnen zurück',
      demoDisclaimer:
        'Systemvorschau mit Beispieldaten: Automatische Antworten, AI-Qualifizierung, Kalenderabgleich und Erinnerungen werden je nach Paket individuell eingerichtet (keine aktivierte Live-Anbindung auf dieser Demoseite). Persönliche Kundenanrufe erfolgen durch Ihren Betrieb.',
      prevStep: 'Vorheriger Schritt',
      nextStep: 'Nächster Schritt',
      footerLine: 'Strukturierte Bearbeitung vom ersten Klick bis zum vereinbarten Termin.',
    },
    s4: {
      bubble: '„Welche Anfragen entstehen daraus?“',
      heading: 'Messen, was wirklich zählt.',
      subtitle:
        'Reine Klickzahlen zeigen noch nicht, was Ihnen Ihre Werbung tatsächlich bringt. Sauberes Tracking macht eingegangene Anfragen, Conversions und die Kosten pro Anfrage sichtbar – und sobald entsprechende Daten oder Rückmeldungen verknüpft sind, auch die Anfragequalität sowie vereinbarte Termine oder gewonnene Kunden. So entscheiden Sie fundiert, welche Kampagnen und Landingpages gezielt weiter verbessert werden.',
      eyebrow: 'SO WIRD CONVERSION-TRACKING AUSGEWERTET',
      cardTitle: 'Vier klare Kennzahlen statt allgemeiner Klickdaten',
      cardBadge: 'Beispielhafte Demonstrationsdaten',
      demoTag: 'Beispielhafte Demonstrationsdaten',
      cardA: {
        title: 'A – Kosten pro Anfrage',
        mainValue: '50 €',
        mainSub: 'pro Anfrage',
        budgetLabel: 'Werbebudget',
        budgetVal: '600 €',
        leadsLabel: 'Anfragen',
        leadsVal: '12',
        resultLabel: 'Ergebnis',
        resultVal: '50 € / Anfrage',
        desc: 'Sehen Sie, wie viel Sie durchschnittlich für eine neue Kundenanfrage aufwenden.',
      },
      cardB: {
        title: 'B – Conversion-Rate',
        badge: '5 % Quote',
        visitorsLabel: 'Landingpage-Besucher',
        visitorsVal: '400',
        funnelArrow: '5 % werden zu Anfragen',
        leadsLabel: 'Abgesendete Formulare',
        leadsVal: '20',
        desc: 'Erkennen Sie, wie gut Ihre Landingpage Besucher in Anfragen verwandelt.',
      },
      cardC: {
        title: 'C – Qualität der Anfragen',
        badge: '60 % passend',
        fitLabel: 'Passend',
        fitVal: '12 Anfragen (60 %)',
        unfitLabel: 'Nicht passend',
        unfitVal: '8 Anfragen (40 %)',
        desc: 'Unterscheiden Sie zwischen beliebigen Kontakten und Anfragen, die zu Ihrem Betrieb passen.',
        note: 'Hinweis: Die Einschätzung hängt von den vom Betrieb erfassten Angaben ab (z. B. Leistung, Region & Projektbedarf) – keine automatische Bewertung.',
      },
      cardD: {
        title: 'D – Vom Kontakt zum Auftrag',
        badge: '3 Aufträge',
        stages: [
          { label: 'Eingegangene Anfragen', count: '20' },
          { label: 'Vereinbarte Besichtigungen', count: '12' },
          { label: 'Versendete Angebote', count: '8' },
          { label: 'Gewonnene Aufträge', count: '3' },
        ],
        desc: 'Verfolgen Sie, welche Anfragen tatsächlich zu Aufträgen werden.',
      },
      footnote:
        '*Beispielhafte Demonstrationsdaten ohne reale Kundenergebnisse oder Umsatzversprechen. Formulare und Anrufklicks werden technisch über das Conversion-Tracking erfasst; Besichtigungen, Angebote, Aufträge und Qualitätsbewertungen stützen sich auf die Rückmeldungen Ihres Betriebs.',
      footerLine:
        'Klare Sicht darauf, wohin Ihr Budget fließt und welche Ergebnisse entstehen.',
    },
    s5: {
      heading: 'Nicht nur starten. Kontinuierlich verbessern.',
      subtitle:
        'Suchverhalten und Wettbewerb verändern sich laufend – deshalb ist Anzeigenbetreuung keine einmalige Einrichtung. Auf Basis der vorliegenden Daten prüfen wir regelmäßig, was funktioniert, und schlagen gezielte Verbesserungen für Anzeigen und Landingpage vor.',
      intro: 'Laufender Betreuungsprozess: Wählen Sie eine Phase aus',
      stages: [
        { id: 'analysieren', num: '01', title: 'Leistung prüfen', desc: 'Anzeigen & Suchbegriffe sichten' },
        { id: 'anpassen', num: '02', title: 'Anfragen prüfen', desc: 'Auslöser & Ergebnisse abgleichen' },
        { id: 'messen', num: '03', title: 'Kosten & Seite', desc: 'Potenziale gezielt erkennen' },
        { id: 'verfeinern', num: '04', title: 'Nachschärfen', desc: 'Nächste Verbesserungen umsetzen' },
      ],
      phaseLabels: ['Phase 01', 'Phase 02', 'Phase 03', 'Phase 04'],
      details: {
        analysieren: {
          title: 'Laufende Anzeigenleistung und Suchbegriffe beobachten',
          desc: 'Nach dem Kampagnenstart verfolgen wir regelmäßig, wie sich Ihre Anzeigen entwickeln und über welche konkreten Suchbegriffe Interessenten aus Ihrer Region auf Ihr Angebot stoßen.',
          boxTitle: 'Was laufend geprüft wird:',
          bullets: [
            'Entwicklung der laufenden Anzeigenleistung',
            'Tatsächlich eingegebene Google-Suchbegriffe',
            'Abweichungen durch unpassende Suchanfragen',
          ],
        },
        anpassen: {
          title: 'Prüfen, welche Anzeigen tatsächlich Anfragen bringen',
          desc: 'Wir gleichen laufend ab, welche Anzeigengruppen, Keywords und Regionen zu echten Kontaktaufnahmen führen und welche Begriffe nur Budget verbrauchen.',
          boxTitle: 'Konkrete Schritte:',
          bullets: [
            'Anfragenstarke Anzeigen und Themen erkennen',
            'Unpassende Suchbegriffe konsequent ausschließen',
            'Budget dorthin lenken, wo echter Bedarf besteht',
          ],
        },
        messen: {
          title: 'Kosten, Conversions und Landingpage-Potenziale prüfen',
          desc: 'Wir behalten Klickkosten und erfasste Conversions im Blick und untersuchen, an welchen Stellen Anzeigentexte oder Inhalte auf der Landingpage klarer formuliert werden können.',
          boxTitle: 'Worauf wir achten:',
          bullets: [
            'Verhältnis zwischen Werbeeinsatz und eingegangenen Anfragen',
            'Verständlichkeit von Überschriften und Leistungsbeschreibung',
            'Einfache Bedienbarkeit des Anfrageformulars',
          ],
        },
        verfeinern: {
          title: 'Auf Basis verfügbarer Daten gezielt weiterentwickeln',
          desc: 'Statt einmaliger Einrichtung bleibt Ihre Kampagne ein laufender Prozess: Anhand der vorhandenen Daten und Ihrer Rückmeldungen schlagen wir sinnvolle nächste Anpassungen vor.',
          boxTitle: 'Ergebnis der laufenden Betreuung:',
          text: 'Anzeigen und Landingpage bleiben Schritt für Schritt auf reale Nachfrage und Ihre betriebliche Praxis abgestimmt.',
        },
      },
      footerLine: 'Laufende Betreuung und gezielte Weiterentwicklung statt einmaliger Einrichtung.',
    },
    s6: {
      heading: 'Alle Bausteine greifen ineinander.',
      subtitle:
        'Statt einzelner Insellösungen verbinden wir Werbung, Landingpage, Auswertung und Anfrage-Organisation zu einem abgestimmten Gesamtablauf für Ihren Betrieb.',
      eyebrow: '5 Bausteine – 1 klarer Ablauf',
      modules: [
        {
          step: 'Schritt 1',
          title: 'Google Ads',
          desc: 'Bringt passende Besucher mit konkretem Bedarf aus Ihrer Region.',
        },
        {
          step: 'Schritt 2',
          title: 'Landingpage',
          desc: 'Führt Besucher übersichtlich bis zur Kontaktanfrage.',
        },
        {
          step: 'Schritt 3',
          title: 'Tracking',
          desc: 'Macht sichtbar, welche Anzeigen und Seiten Ergebnisse liefern.',
        },
        {
          step: 'Schritt 4',
          title: 'Lead-Organisation',
          desc: 'Hilft Ihrem Betrieb bei der geordneten weiteren Bearbeitung.',
        },
        {
          step: 'Schritt 5',
          title: 'Optimierung',
          desc: 'Entwickelt Anzeigen und Seite auf Basis der Daten weiter.',
        },
      ],
      feedbackTitle: 'Abgestimmtes Zusammenspiel',
      feedbackDesc:
        'Messwerte aus dem Tracking und Ihre Rückmeldungen aus dem Alltag fließen regelmäßig zurück in die laufende Verbesserung von Anzeigen und Landingpage.',
      feedbackBadge: 'Verbundener Ablauf ↺',
      flexibilityStrong: 'Passend zum Bedarf:',
      flexibilityRest:
        ' Sie entscheiden sich für den Leistungsumfang, der aktuell zu Ihrem Betrieb passt – von der klaren Basis bis zu erweiterten Abläufen.',
    },
  },
  si: {
    s1: {
      bubble: '„Kaj se dejansko zgodi po kliku?“',
      heading: 'Obiskovalci postanejo povpraševanja.',
      subtitle:
        'Potek je preprost: obiskovalec pride na pristajalno stran, odda povpraševanje prek obrazca, podjetje prejme kontaktne podatke in vsebino povpraševanja ter lahko neposredno stopi v stik s stranko.',
      builderTitle: 'Prilagodite pristajalno stran interaktivno svojemu podjetju',
      formHeader: 'Vnesite podatke vašega podjetja',
      formHint: 'Vtipkajte za preizkus',
      labels: {
        company: 'Ime podjetja:',
        service: 'Ponudba / dejavnost:',
        location: 'Regija / območje dela:',
        benefit: 'Glavna prednost za stranke:',
        cta: 'Napis na gumbu (CTA):',
      },
      placeholders: {
        company: 'npr. Inštalacije Novak',
        service: 'npr. Prenova kopalnice in vodovod',
        location: 'npr. Ljubljana in okolica',
        benefit: 'npr. Jasna cena in ogled v 24 urah',
        cta: 'npr. Zahtevajte brezplačno ponudbo',
      },
      previewHintTitle: 'Predogled primera:',
      previewHintDesktop: 'desno',
      previewHintMobile: 'spodaj',
      previewHintRest:
        ' v realnem času preverite, kako vaši podatki na jasni pristajalni strani takoj vzbudijo zaupanje.',
      browserUrl: 'https://vasa-domena.si/ponudba',
      sslBadge: '✓ SSL-zaščiteno',
      fallbackCompany: 'Vaše strokovno podjetje',
      fallbackLocation: 'Vaša regija',
      fallbackService: 'Vaša storitev',
      fallbackServiceTitle: 'kakovostno strokovno izvedbo',
      fallbackBenefit: 'Pregledna ponudba in izvedba v dogovorjenem roku',
      fallbackOrt: 'Na lokaciji',
      fallbackCta: 'Pošljite neobvezujoče povpraševanje',
      specialistPrefix: 'Specialist za ',
      heroPrefix: 'Vaš zanesljiv partner za ',
      heroDescPrefix:
        'Spremljamo vas od prvega neobvezujočega svetovanja do natančne izvedbe neposredno na območju ',
      benefitLabel: 'Prednost za vaše stranke',
      formBoxTitle: 'Neobvezujoče povpraševanje v 1 minuti:',
      projectPrefix: 'Projekt: ',
      locationPrefix: 'Kraj: ',
      previewFootnote:
        '*To je interaktivni predogled. Bell´s Revenue vsako pristajalno stran izdela individualno, s strokovno pripravljenimi besedili in tehnično pripravljeno za vaše podjetje.',
      footerLine: 'Pregleden način zbiranja povpraševanj in lažji nadzor nad tem, kdo vas je kontaktiral.',
    },
    s2: {
      bubble: '„Kako me stranke najdejo v moji regiji?“',
      heading: 'Bodite vidni takrat, ko stranke iščejo vašo storitev.',
      subtitle:
        'Z Google Ads dosežete ljudi natančno v trenutku, ko aktivno iščejo ogrevanje, toplotno črpalko ali strokovnega izvajalca v vaši regiji.',
      journeyIntro: 'Od iskanja na Googlu do povpraševanja: kliknite skozi 4 korake',
      steps: [
        { title: '1. Vidnost', desc: 'Aktivno iskanje na Googlu' },
        { title: '2. Ciljano oglaševanje', desc: 'Ustrezni obiskovalci' },
        { title: '3. Pristajalna stran', desc: 'Predogled ThermoHaus' },
        { title: '4. E-poštno povpraševanje', desc: 'Neposredno v nabiralnik' },
      ],
      desktopQueryStep0: 'vgradnja toplotne črpalke maribor ponudba cena',
      desktopQueryOther: 'monter toplotne črpalke maribor',
      mobileQuery: 'monter toplotne črpalke maribor',
      tabs: {
        all: 'Vse',
        images: 'Slike',
        maps: 'Zemljevidi',
        shopping: 'Nakupovanje',
        videos: 'Videoposnetki',
        news: 'Novice',
      },
      schematicLabel: 'Primer prikaza iskanja (shematski prikaz)',
      step0: {
        title: 'Korak 1 – Vidnost: Aktivno iskanje na Googlu',
        badge: 'Konkretna potreba',
        desc: 'Potencialne stranke na Googlu aktivno iščejo ustrezno storitev – na primer menjavo ogrevanja ali toplotno črpalko v svoji regiji.',
        boxLabel: 'Tipično iskalno povpraševanje na Googlu:',
        query: 'vgradnja toplotne črpalke maribor ponudba cena',
        note: 'Dosežete natančno tiste osebe na vašem območju, ki že iščejo strokovnega izvajalca.',
      },
      step1: {
        title: 'Korak 2 – Ciljano oglaševanje: Pridobivanje pravih obiskovalcev',
        badge: 'Google Ads',
        desc: 'Google Ads prav te iskalce prek jasnih oglasov z regionalnim poudarkom pripelje na ustrezno stran vašega podjetja.',
        adBrand: 'Vaše ogrevalno podjetje',
        adUrlDesktop: 'https://www.vase-podjetje.si/toplotne-crpalke',
        adUrlMobile: 'vase-podjetje.si',
        sponsored: 'Sponzorirano',
        adTitleDesktop: 'Toplotne črpalke & menjava ogrevanja Maribor | Strokovni izvajalec',
        adTitleMobile: 'Toplotne črpalke & ogrevanje Maribor | Izvajalec',
        adDescDesktop:
          'Strokovno načrtovanje in montaža vaše nove toplotne črpalke. Zahtevajte osebno svetovanje na terenu in jasno ponudbo.',
        adDescMobile:
          'Načrtovanje in montaža toplotne črpalke. Zahtevajte svetovanje na terenu in ponudbo.',
        sitelinksDesktop: ['✓ Brezplačno svetovanje na terenu', '✓ Menjava ogrevanja & servis'],
        sitelinksMobile: ['✓ Ogled na terenu', '✓ Menjava ogrevanja'],
        callBadgeDesktop: '📞 Telefonsko svetovanje',
        callHintDesktop: 'Pokličite neposredno ali oddajte povpraševanje',
        callBadgeMobile: '📞 Pokličite takoj',
        callHintMobile: 'ali uporabite obrazec',
      },
      step2: {
        title: 'Korak 3 – Namenska pristajalna stran (Demo ThermoHaus)',
        badge: 'Primer ciljne strani',
        desc: 'Po kliku na oglas obiskovalci ne pristanejo na splošni domači strani, temveč na namenski pristajalni strani – prikazani na primeru podjetja ThermoHaus.',
        brandName: 'ThermoHaus',
        brandTag: 'Ogrevanje in toplotne črpalke · Avstrija',
        pageBadge: 'Statični predogled strani',
        heroEyebrow: 'Toplotne črpalke in menjava ogrevanja v vaši regiji',
        heroHeadline: 'Sodobna toplotna črpalka za vaš dom – pregledno načrtovana in strokovno vgrajena.',
        heroBody:
          'Razmišljate o prehodu na toplotno črpalko ali menjavi starega ogrevanja? ThermoHaus lastnike hiš spremlja od ogleda na lokaciji do kakovostne izvedbe.',
        trustPoints: [
          'Osebno svetovanje na terenu',
          'Pregledna ponudba brez ovinkov',
          'Izvedba za eno- in večdružinske hiše',
        ],
        ctaLabel: 'Zahtevajte neobvezujoče svetovanje',
        ctaSub: 'Kratek obrazec · Optimizirano za telefon in računalnik',
        imageAlt: 'Sodobna avstrijska enodružinska hiša s toplotno črpalko – demo predogled ThermoHaus',
        bottomNote: 'Statični demo prikaz namenske pristajalne strani za pretvorbo obiskovalcev v konkretna povpraševanja.',
      },
      step3: {
        title: 'Korak 4 – Strukturirano povpraševanje neposredno v nabiralnik',
        badge: 'Primer e-pošte',
        desc: 'Ko obiskovalec odda obrazec na pristajalni strani, podjetje takoj prejme kontaktne podatke in vsebino povpraševanja po e-pošti – tako ima jasen pregled nad tem, kdo ga je kontaktiral, in lahko stopi v stik s stranko.',
        inboxHeader: 'Prejeto · ThermoHaus (vzorec nabiralnika)',
        demoBadge: 'Vzorec demonstracijskih podatkov',
        subjectLabel: 'Zadeva:',
        subjectText: 'Neue Anfrage – Wärmepumpeninstallation',
        receivedLabel: 'Prejeto:',
        receivedTime: '14.05.2026 ob 14:28',
        fromLabel: 'Od:',
        fromValue: 'Markus Hofer <markus.hofer@beispiel-mail.at>',
        replyButton: 'Odgovori',
        callButton: 'Pokliči',
        fields: {
          nameLabel: 'Stranka',
          nameValue: 'Markus Hofer (vzorčni podatki)',
          emailLabel: 'E-poštni naslov',
          emailValue: 'markus.hofer@beispiel-mail.at',
          phoneLabel: 'Telefonska številka',
          phoneValue: '+43 664 123 45 67',
          locationLabel: 'Kraj / poštna št.',
          locationValue: '8045 Graz (Štajerska)',
          typeLabel: 'Želena storitev',
          typeValue: 'Nova toplotna črpalka za enodružinsko hišo',
          timelineLabel: 'Želeni časovni okvir',
          timelineValue: 'Izvedba predvidoma čez 3–4 mesece (poletje / jesen)',
          descLabel: 'Kratek opis projekta',
          descValue:
            'Obstoječo oljno peč v enodružinski hiši (pribl. 165 m², letnik 1998, talno ogrevanje urejeno) želimo zamenjati s toplotno črpalko zrak–voda in prosimo za ogled na lokaciji.',
        },
        inboxFootnote:
          'Vizualna demonstracija prejetega e-poštnega sporočila (na tej demo strani dejansko pošiljanje za ThermoHaus ni aktivno).',
        bottomNote: 'Tako podjetje dobi pregleden način zbiranja povpraševanj in lahko hitro stopi v stik s potencialno stranko.',
      },
      back: 'Nazaj',
      next: 'Naprej',
      stepCounterPrefix: 'Korak ',
      stepCounterMid: ' od 4',
      footerLine: 'Načrtna vidnost natančno za tiste storitve, ki jih ponujate.',
    },
    s3: {
      bubble: 'Po oddanem povpraševanju (glede na paket & nastavitev)',
      heading: 'Manj ročnega dela. Bolje organizirana povpraševanja.',
      subtitle:
        'Z oddajo povpraševanja se delo šele začne. Glede na dogovorjen obseg in ustrezno nastavitev lahko sistem pomaga pri takojšnjem odzivu na novo povpraševanje, zbiranju dodatnih informacij, odgovarjanju na pogosta vprašanja in usmerjanju stranke k dogovoru za termin. Vsako povpraševanje dobi jasen status, potrjeni termini se lahko povežejo s koledarjem, primeri za osebni stik pa ostanejo posebej označeni – za manj ročnega dela in boljši pregled.',
      architectureLabel: 'Pretok podatkov v sistemu (kliknite skozi 5 korakov)',
      flowNodes: [
        { id: 1, label: 'Oglas & obrazec', sub: 'Zajem povpraševanja' },
        { id: 2, label: 'Takojšen odziv', sub: 'Potrditev & vprašanja' },
        { id: 3, label: 'AI-kvalifikacija', sub: 'Potrebe & termin' },
        { id: 4, label: 'Evidenca leadov', sub: 'Status & Google Calendar' },
        { id: 5, label: 'Nadaljnji stik', sub: 'Opomniki & rezultati' },
      ],
      processSteps: [
        {
          num: '01',
          title: 'Novo povpraševanje',
          summary:
            'Obiskovalec prek landing pagea odda kontaktni obrazec. Sistem zabeleži kontaktne podatke, vsebino povpraševanja in razpoložljive podatke o viru pridobitve.',
          mechanism: 'Osnova: podatki iz obrazca + vir oglaševanja',
        },
        {
          num: '02',
          title: 'Takojšen odziv',
          summary:
            'Sistem pošlje samodejno potrditev prejema. Pri naprednejši konfiguraciji AI-asistent odgovarja na pogosta vprašanja in zbira dodatne informacije o projektu.',
          mechanism: 'Odziv: samodejna potrditev / nastavljiv AI-pogovor',
        },
        {
          num: '03',
          title: 'Kvalifikacija in dogovor',
          summary:
            'AI-asistent preveri ključne informacije in pomaga izbrati ustrezen termin. Če je povezan s koledarjem, preveri razpoložljivost in po potrditvi zabeleži rezervacijo.',
          mechanism: 'Uskladitev: preverjanje koledarja → potrditev termina',
        },
        {
          num: '04',
          title: 'Organizirana evidenca',
          summary:
            'Vsak lead dobi jasen status. Dogovorjeni termini se lahko zapišejo v Google Calendar; primeri za osebno obravnavo ostanejo označeni za ročni stik.',
          mechanism: 'Preglednost: sledenje statusu + seznam za ročni stik',
        },
        {
          num: '05',
          title: 'Nadaljnji stik in rezultati',
          summary:
            'Sistem lahko sproži opomnike in nadaljnja sporočila. Podatki o dejansko pridobljenih strankah omogočajo boljše vrednotenje rezultatov oglaševanja.',
          mechanism: 'Nadzor: odprti primeri, termini & povratna informacija',
        },
      ],
      workspaceTitle: 'Pregled leadov in terminov',
      workspaceDemoTag: 'Vzorčni podatki · Predogled sistema',
      filterLabels: { all: 'Vsi (5)', booked: 'Termini', manual: 'Ročni stik' },
      tableHeaders: {
        lead: 'Stranka',
        topic: 'Povpraševanje & kraj',
        source: 'Vir',
        status: 'Trenutni status',
      },
      statuses: {
        newLead: 'Novo povpraševanje',
        replySent: 'Odziv poslan',
        inProgress: 'Pogovor v teku',
        booked: 'Termin dogovorjen',
        manualNeeded: 'Potreben ročni stik',
      },
      leads: [
        {
          id: 'lead-1',
          name: 'Markus Hofer',
          region: '8045 Graz',
          topic: 'Toplotna črpalka zrak–voda (165 m²)',
          source: 'Google Ads',
          time: '14:28',
          statusKey: 'booked',
          note: 'Čet, 21.05. · 10:00 potrjeno',
        },
        {
          id: 'lead-2',
          name: 'Sabine Gruber',
          region: '4020 Linz',
          topic: 'Menjava ogrevanja večstanovanjska hiša',
          source: 'Google Ads',
          time: '13:45',
          statusKey: 'manualNeeded',
          note: 'Potreben osebni klic tehnika',
        },
        {
          id: 'lead-3',
          name: 'Thomas Krenn',
          region: '9020 Klagenfurt',
          topic: 'Menjava oljne peči · Enodružinska hiša',
          source: 'Google Ads',
          time: '12:10',
          statusKey: 'inProgress',
          note: 'AI zbira letnik hiše in radiatorje',
        },
        {
          id: 'lead-4',
          name: 'Elena Novak',
          region: '5020 Salzburg',
          topic: 'Novogradnja toplotna črpalka & talno gretje',
          source: 'Meta Ads',
          time: '11:04',
          statusKey: 'replySent',
          note: 'Samodejno potrdilo poslano',
        },
        {
          id: 'lead-5',
          name: 'Lukas Bauer',
          region: '1190 Wien',
          topic: 'Servis in pregled toplotne črpalke',
          source: 'Google Ads',
          time: '09:52',
          statusKey: 'newLead',
          note: 'Oddano prek landing page obrazca',
        },
      ],
      chatTitle: 'Potek pogovora: Markus Hofer',
      chatSubtitle: 'Nastavljiv AI-asistent',
      chatSenderLead: 'Stranka',
      chatSenderAi: 'AI-asistent',
      chatMessages: {
        formTag: 'Obrazec oddan · Vir: Google Ads',
        formPayload:
          'Toplotna črpalka · 8045 Graz · „Želimo zamenjati oljno peč, pribl. 165 m², talno ogrevanje urejeno.“',
        msg1Time: '14:28',
        msg1Text:
          'Hvala za vaše povpraševanje pri ThermoHaus. Za pripravo: kdaj načrtujete menjavo in ali vam ustreza ogled naslednji teden?',
        msg2Time: '14:30',
        msg2Text:
          'Izvedbo načrtujemo poleti. Naslednji teden bi mi najbolj ustrezal četrtek dopoldne. Ali obstajajo subvencije?',
        msg3Time: '14:30',
        msg3Text:
          'Da, glede na sistem je mogoče preveriti subvencije. V koledarju je prost četrtek, 21.05. ob 10:00 – naj ta termin zabeležim za ogled?',
        msg4Time: '14:31',
        msg4Text: 'Da, četrtek ob 10:00 popolnoma ustreza.',
        msg5Time: '14:31',
        msg5Text:
          'Termin za čet, 21.05. ob 10:00 je potrjen. Potrdilo in opomnik pred ogledom sta vključena v razpored.',
      },
      calendarTitle: 'Koledar in razpored',
      calendarProvider: 'Google Calendar (opcijsko)',
      calendarMonth: 'Maj · Teden 21',
      calendarPendingText: 'Čaka na potrditev izbranega termina v pogovoru.',
      calendarBookedTitle: 'Ogled na lokaciji: Markus Hofer',
      calendarBookedTime: 'Čet, 21.05. · 10:00 – 10:45',
      calendarBookedMeta: '8045 Graz · Toplotna črpalka 165 m²',
      calendarSlotFree1: 'Pet, 22.05. · 14:30 — Prosto',
      calendarSlotFree2: 'Pon, 25.05. · 09:00 — Prosto',
      manualQueueTitle: 'Primeri za ročni stik',
      manualQueueLead: 'Sabine Gruber · 4020 Linz',
      manualQueueReason: 'Posebna rešitev v večstanovanjski stavbi — potreben oseben tehnični posvet.',
      manualQueueAction: 'Status: Potreben ročni stik (klic podjetja)',
      followupTitle: 'Nadaljnji stik & rezultati',
      followupItem1: 'Samodejni opomnik za termin 24 ur pred ogledom (načrtovano)',
      followupItem2: 'Povratne informacije o pridobljenih strankah izboljšajo oceno oglaševanja',
      demoDisclaimer:
        'Predogled sistema z vzorčnimi podatki: samodejni odgovori, AI-kvalifikacija, povezava s koledarjem in opomniki se konfigurirajo glede na izbrani paket (na tej demo strani ni povezanih storitev v živo). Ročno kontaktiranje strank ostaja na strani podjetja.',
      prevStep: 'Prejšnji korak',
      nextStep: 'Naslednji korak',
      footerLine: 'Urejena obravnava od prvega klika do dogovorjenega termina.',
    },
    s4: {
      bubble: '„Katera povpraševanja nastanejo iz tega?“',
      heading: 'Merite tisto, kar zares šteje.',
      subtitle:
        'Sami kliki še ne povedo, ali se oglaševanje izplača. S čistim sledenjem lahko spremljate več kot le klike: število prejetih povpraševanj, strošek na povpraševanje in konverzije – ter kadar so na voljo ustrezni podatki ali povezave, tudi kakovost povpraševanj, dogovorjene termine in dejansko pridobljene stranke. Tako lažje ocenite, katere kampanje in pristajalne strani je smiselno izboljševati.',
      eyebrow: 'KAKO SE OVREDNOTI SLEDENJE KONVERZIJAM',
      cardTitle: 'Štirje jasni kazalniki namesto splošnih klikov',
      cardBadge: 'Beispielhafte Demonstrationsdaten · Vzorec podatkov',
      demoTag: 'Vzorec demonstracijskih podatkov',
      cardA: {
        title: 'A – Strošek na povpraševanje',
        mainValue: '50 €',
        mainSub: 'na povpraševanje',
        budgetLabel: 'Oglaševalski proračun',
        budgetVal: '600 €',
        leadsLabel: 'Povpraševanja',
        leadsVal: '12',
        resultLabel: 'Rezultat',
        resultVal: '50 € / povpraševanje',
        desc: 'Vidite, koliko povprečno namenite za eno novo povpraševanje.',
      },
      cardB: {
        title: 'B – Konverzijska stopnja',
        badge: '5 % stopnja',
        visitorsLabel: 'Obiskovalci pristajalne strani',
        visitorsVal: '400',
        funnelArrow: '5 % postane povpraševanje',
        leadsLabel: 'Oddani obrazci',
        leadsVal: '20',
        desc: 'Prepoznajte, kako dobro vaša pristajalna stran pretvarja obiskovalce v povpraševanja.',
      },
      cardC: {
        title: 'C – Kakovost povpraševanj',
        badge: '60 % ustreznih',
        fitLabel: 'Ustrezna',
        fitVal: '12 povpraševanj (60 %)',
        unfitLabel: 'Neustrezna',
        unfitVal: '8 povpraševanj (40 %)',
        desc: 'Ločite med naključnimi stiki in povpraševanji, ki ustrezajo vašemu podjetju.',
        note: 'Opomba: Ocena kakovosti je odvisna od podatkov, ki jih zabeleži podjetje (npr. ustreznost projekta, lokacija in potrebe) – ni samodejna funkcija.',
      },
      cardD: {
        title: 'D – Od stika do naročila',
        badge: '3 naročila',
        stages: [
          { label: 'Prejeta povpraševanja', count: '20' },
          { label: 'Dogovorjeni ogledi', count: '12' },
          { label: 'Poslane ponudbe', count: '8' },
          { label: 'Pridobljena naročila', count: '3' },
        ],
        desc: 'Spremljajte, katera povpraševanja se dejansko spremenijo v naročila.',
      },
      footnote:
        '*Vzorec demonstracijskih podatkov brez resničnih poslovnih rezultatov ali zagotovljenega prihodka. Oddani obrazci in kliki za klic se beležijo tehnično, medtem ko podatki o ogledih, ponudbah, naročilih in kakovosti temeljijo na povratnih informacijah podjetja.',
      footerLine: 'Jasen pregled nad tem, kam gre vaš proračun in kakšni rezultati nastajajo.',
    },
    s5: {
      heading: 'Ne le zagon. Nenehno izboljševanje.',
      subtitle:
        'Upravljanje oglasov ni enkratna nastavitev, temveč stalen proces spremljanja in izboljšav. Na podlagi zbranih podatkov redno preverjamo delovanje kampanj in predlagamo naslednje korake za oglase in pristajalno stran.',
      intro: 'Stalen proces optimizacije: izberite fazo',
      stages: [
        { id: 'analysieren', num: '01', title: 'Delovanje oglasov', desc: 'Spremljanje iskanj in rezultatov' },
        { id: 'anpassen', num: '02', title: 'Viri povpraševanj', desc: 'Preverjanje uspešnih oglasov' },
        { id: 'messen', num: '03', title: 'Stroški & stran', desc: 'Iskanje priložnosti za izboljšave' },
        { id: 'verfeinern', num: '04', title: 'Nadaljnji koraki', desc: 'Predlogi na podlagi podatkov' },
      ],
      phaseLabels: ['Faza 01', 'Faza 02', 'Faza 03', 'Faza 04'],
      details: {
        analysieren: {
          title: 'Spremljanje delovanja oglasov in iskalnih pojmov',
          desc: 'Po zagonu redno spremljamo, kako se odrezajo vaši oglasi in prek katerih iskalnih pojmov potencialne stranke prihajajo na pristajalno stran.',
          boxTitle: 'Kaj redno preverjamo:',
          bullets: [
            'Gibanje prikazov in klikov pri posameznih oglasih',
            'Dejanske iskalne pojme uporabnikov na Googlu',
            'Odstranjevanje neustreznih iskanj, ki po nepotrebnem trošijo proračun',
          ],
        },
        anpassen: {
          title: 'Preverjanje, kateri oglasi prinašajo povpraševanja',
          desc: 'Sproti preverjamo, kateri oglasi, ključne besede in storitve dejansko vodijo do oddanih povpraševanj, da lahko proračun usmerimo v najučinkovitejše sklope.',
          boxTitle: 'Konkretne prilagoditve:',
          bullets: [
            'Krepitev oglasov, ki sprožijo največ povpraševanj',
            'Izključevanje neustreznih iskalnih izrazov',
            'Prilagajanje regionalne usmerjenosti oglasov',
          ],
        },
        messen: {
          title: 'Spremljanje stroškov, konverzij in priložnosti na strani',
          desc: 'Spremljamo stroške in konverzije ter iščemo možnosti, kako izboljšati besedila oglasov, jasnost ponudbe in prehod do kontaktnega obrazca na pristajalni strani.',
          boxTitle: 'Kje iščemo izboljšave:',
          bullets: [
            'Razmerje med oglaševalskim vložkom in povpraševanji',
            'Jasnost naslovov in ponudbe na pristajalni strani',
            'Enostavnost oddaje povpraševanja na telefonu in računalniku',
          ],
        },
        verfeinern: {
          title: 'Predlogi naslednjih izboljšav na podlagi podatkov',
          desc: 'Ker se trg in povpraševanje spreminjata, na podlagi razpoložljivih podatkov in vaših povratnih informacij predlagamo konkretne nadaljnje izboljšave.',
          boxTitle: 'Prednost za podjetje:',
          text: 'Vaše oglaševanje in pristajalna stran ostajata prilagojena dejanskemu odzivu strank in vašemu vsakdanjemu delu.',
        },
      },
      footerLine: 'Stalno spremljanje in ciljne izboljšave namesto enkratne nastavitve.',
    },
    s6: {
      heading: 'Vsi gradniki delujejo usklajeno.',
      subtitle:
        'Namesto nepovezanih orodij združujemo oglaševanje, pristajalno stran, merjenje in organizacijo povpraševanj v pregleden sistem za vaše podjetje.',
      eyebrow: '5 gradnikov – 1 usklajen potek',
      modules: [
        {
          step: 'Korak 1',
          title: 'Google Ads',
          desc: 'Pritegne ustrezne obiskovalce s konkretnim zanimanjem.',
        },
        {
          step: 'Korak 2',
          title: 'Pristajalna stran',
          desc: 'Usmeri obiskovalca k jasni oddaji povpraševanja.',
        },
        {
          step: 'Korak 3',
          title: 'Sledenje',
          desc: 'Pokaže, kateri oglasi in strani prinašajo rezultate.',
        },
        {
          step: 'Korak 4',
          title: 'Organizacija leadov',
          desc: 'Pomaga podjetju pri nadaljnjem delu s kontakti.',
        },
        {
          step: 'Korak 5',
          title: 'Optimizacija',
          desc: 'Izboljšuje oglase in stran na podlagi zbranih podatkov.',
        },
      ],
      feedbackTitle: 'Usklajeno delovanje v praksi',
      feedbackDesc:
        'Merljivi rezultati in vaše povratne informacije iz prakse se redno uporabljajo za sprotno izboljševanje oglasov in pristajalne strani.',
      feedbackBadge: 'Povezan sistem ↺',
      flexibilityStrong: 'Prilagojeno vašim potrebam:',
      flexibilityRest:
        ' izberete obseg, ki najbolj ustreza vašemu podjetju – od jasne osnove do naprednejše organizacije povpraševanj.',
    },
  },
};

// Hand-drawn SVG doodle accents
const HandDrawnUnderline: React.FC<{ color?: string; className?: string }> = ({
  color = '#FF9F1C',
  className = 'w-36 h-3',
}) => (
  <svg
    viewBox="0 0 160 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
    aria-hidden="true"
  >
    <path
      d="M3 11C42 4 118 3 157 11C112 7 48 8 12 13"
      stroke={color}
      strokeWidth="3.5"
      strokeLinecap="round"
    />
  </svg>
);

export const DetailedServices: React.FC<DetailedServicesProps> = ({
  language,
}) => {
  const t = COPY[language];

  // ---------------------------------------------------------------------------
  // INTERACTIVE EXPERIENCE A: Build Your Own Landing Page State
  // ---------------------------------------------------------------------------
  const [builderCompany, setBuilderCompany] = useState(BUILDER_DEFAULTS[language].company);
  const [builderService, setBuilderService] = useState(BUILDER_DEFAULTS[language].service);
  const [builderLocation, setBuilderLocation] = useState(BUILDER_DEFAULTS[language].location);
  const [builderBenefit, setBuilderBenefit] = useState(BUILDER_DEFAULTS[language].benefit);
  const [builderCta, setBuilderCta] = useState(BUILDER_DEFAULTS[language].cta);

  useEffect(() => {
    const next = BUILDER_DEFAULTS[language];
    const other = BUILDER_DEFAULTS[language === 'de' ? 'si' : 'de'];
    setBuilderCompany((prev) => (prev === other.company ? next.company : prev));
    setBuilderService((prev) => (prev === other.service ? next.service : prev));
    setBuilderLocation((prev) => (prev === other.location ? next.location : prev));
    setBuilderBenefit((prev) => (prev === other.benefit ? next.benefit : prev));
    setBuilderCta((prev) => (prev === other.cta ? next.cta : prev));
  }, [language]);

  // ---------------------------------------------------------------------------
  // INTERACTIVE EXPERIENCE B: Google Ads Journey Explorer State
  // ---------------------------------------------------------------------------
  const [adsJourneyStep, setAdsJourneyStep] = useState<number>(0);

  // ---------------------------------------------------------------------------
  // INTERACTIVE EXPERIENCE D: SaaS Lead & Appointment System State
  // ---------------------------------------------------------------------------
  const [commSimStep, setCommSimStep] = useState<number>(1);
  const [leadFilter, setLeadFilter] = useState<'all' | 'booked' | 'manual'>('all');

  // ---------------------------------------------------------------------------
  // INTERACTIVE EXPERIENCE F: Continuous Optimization Stage State
  // ---------------------------------------------------------------------------
  const [optStage, setOptStage] = useState<'analysieren' | 'anpassen' | 'messen' | 'verfeinern'>(
    'analysieren'
  );

  return (
    <div className="w-full overflow-hidden">
      {/* =========================================================================
          SERVICE 1: LANDINGPAGES
          Background: Warm Beige-Grey (#F5F3EF)
          Features: Hand-drawn details, Speech bubbles & Interactive Landing Page Builder
          ========================================================================= */}
      <section
        id="service-landingpages"
        className="py-20 lg:py-28 bg-[#F5F3EF] text-[#122526] border-t border-slate-300/60 relative"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header with Speech Bubble */}
          <div className="max-w-3xl mb-12 relative">
            {/* Cloud speech bubble placed cleanly above heading */}
            <div className="inline-flex mb-3.5 bg-[#122526] text-white px-3.5 py-1.5 rounded-2xl rounded-bl-none shadow-md border-2 border-[#57BBBD] items-center gap-2 text-xs font-bold font-['Montserrat'] rotate-1">
              <span className="text-[#FF9F1C]">💭</span>
              <span>{t.s1.bubble}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-[#122526] mb-3">
              {t.s1.heading}
            </h2>

            <p className="text-base sm:text-lg text-[#122526]/85 font-['Montserrat'] font-medium leading-relaxed">
              {t.s1.subtitle}
            </p>
            <HandDrawnUnderline color="#FF9F1C" className="w-44 h-3 mt-1" />
          </div>

          {/* INTERACTIVE EXPERIENCE A: Build Your Own Landing Page */}
          <div className="mb-14">
            <div className="mb-4">
              <h3 className="font-['Lilita_One'] text-2xl text-[#122526]">
                {t.s1.builderTitle}
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* Controls Column (Left) */}
              <div className="w-full bg-white p-6 sm:p-8 rounded-[28px] border-2 border-slate-200/90 shadow-md space-y-4 font-['Montserrat'] flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#43A4AA] pb-2 mb-4 border-b border-slate-100 flex items-center justify-between">
                    <span>{t.s1.formHeader}</span>
                    <span className="text-[10px] text-slate-400 font-normal">
                      {t.s1.formHint}
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-bold text-[#122526] mb-1">
                        {t.s1.labels.company}
                      </label>
                      <input
                        type="text"
                        value={builderCompany}
                        onChange={(e) => setBuilderCompany(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8F8] border border-slate-300 text-xs font-medium text-[#122526] focus:border-[#57BBBD] outline-none transition-colors"
                        placeholder={t.s1.placeholders.company}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#122526] mb-1">
                        {t.s1.labels.service}
                      </label>
                      <input
                        type="text"
                        value={builderService}
                        onChange={(e) => setBuilderService(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8F8] border border-slate-300 text-xs font-medium text-[#122526] focus:border-[#57BBBD] outline-none transition-colors"
                        placeholder={t.s1.placeholders.service}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#122526] mb-1">
                        {t.s1.labels.location}
                      </label>
                      <input
                        type="text"
                        value={builderLocation}
                        onChange={(e) => setBuilderLocation(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8F8] border border-slate-300 text-xs font-medium text-[#122526] focus:border-[#57BBBD] outline-none transition-colors"
                        placeholder={t.s1.placeholders.location}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#122526] mb-1">
                        {t.s1.labels.benefit}
                      </label>
                      <input
                        type="text"
                        value={builderBenefit}
                        onChange={(e) => setBuilderBenefit(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8F8] border border-slate-300 text-xs font-medium text-[#122526] focus:border-[#57BBBD] outline-none transition-colors"
                        placeholder={t.s1.placeholders.benefit}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#122526] mb-1">
                        {t.s1.labels.cta}
                      </label>
                      <input
                        type="text"
                        value={builderCta}
                        onChange={(e) => setBuilderCta(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8F8] border border-slate-300 text-xs font-medium text-[#122526] focus:border-[#57BBBD] outline-none transition-colors"
                        placeholder={t.s1.placeholders.cta}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-[#EEF8F8] rounded-xl text-[11px] text-[#1F6B6F] leading-relaxed border border-[#57BBBD]/30 mt-3">
                  💡 <strong>{t.s1.previewHintTitle}</strong>{' '}
                  {language === 'de' ? 'Sehen Sie ' : 'Poglejte '}
                  <span className="hidden lg:inline">{t.s1.previewHintDesktop}</span>
                  <span className="inline lg:hidden">{t.s1.previewHintMobile}</span>
                  {t.s1.previewHintRest}
                </div>
              </div>

              {/* Live Preview Display (Right) */}
              <div className="w-full relative flex flex-col justify-between">
                {/* Simulated Browser Frame */}
                <div className="rounded-[28px] overflow-hidden border-4 border-[#122526]/10 shadow-2xl bg-white flex flex-col h-full">
                  {/* Browser Bar */}
                  <div className="bg-[#122526] px-4 py-3 flex items-center justify-between border-b border-white/10 shrink-0">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#57BBBD]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF9F1C]" />
                      <span className="ml-3 text-[11px] text-slate-300 font-mono hidden sm:inline-block">
                        {t.s1.browserUrl}
                      </span>
                    </div>
                    <span className="text-[10px] text-[#57BBBD] font-bold">
                      {t.s1.sslBadge}
                    </span>
                  </div>

                  {/* Dynamic Page Content */}
                  <div className="p-6 sm:p-8 bg-gradient-to-b from-[#EEF8F8] to-white space-y-5 flex-1 flex flex-col justify-between">
                    {/* Header bar inside page */}
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <div className="font-['Lilita_One'] text-lg text-[#122526] truncate max-w-[220px] sm:max-w-none">
                        {builderCompany || t.s1.fallbackCompany}
                      </div>
                      <span className="text-[11px] font-bold text-[#1F6B6F] bg-white px-2.5 py-1 rounded-full border border-slate-200">
                        {builderLocation || t.s1.fallbackLocation}
                      </span>
                    </div>

                    {/* Hero section inside page */}
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#43A4AA] mb-1 font-['Montserrat']">
                        {t.s1.specialistPrefix}
                        {builderService || t.s1.fallbackService}
                      </div>
                      <h4 className="font-['Lilita_One'] text-2xl sm:text-3xl text-[#122526] leading-tight mb-2">
                        {t.s1.heroPrefix}
                        {builderService || t.s1.fallbackServiceTitle}.
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 font-['Montserrat'] max-w-lg leading-relaxed">
                        {t.s1.heroDescPrefix}
                        {builderLocation || t.s1.fallbackLocation}.
                      </p>
                    </div>

                    {/* Customer Benefit Card */}
                    <div className="p-4 rounded-xl bg-white border border-[#57BBBD]/30 shadow-xs flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#57BBBD] flex items-center justify-center text-[#122526] font-bold text-lg shrink-0">
                        ✓
                      </div>
                      <div className="font-['Montserrat']">
                        <div className="text-[11px] font-bold uppercase text-[#1F6B6F]">
                          {t.s1.benefitLabel}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-[#122526]">
                          {builderBenefit || t.s1.fallbackBenefit}
                        </div>
                      </div>
                    </div>

                    {/* Inquiry Form Card with Live Button */}
                    <div className="p-5 rounded-2xl bg-white border-2 border-slate-200 shadow-sm space-y-3 font-['Montserrat']">
                      <div className="text-xs font-bold text-[#122526]">{t.s1.formBoxTitle}</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 bg-[#F8F8F8] rounded-lg border border-slate-200 text-slate-500">
                          {t.s1.projectPrefix}
                          {builderService || t.s1.fallbackService}
                        </div>
                        <div className="p-2.5 bg-[#F8F8F8] rounded-lg border border-slate-200 text-slate-500">
                          {t.s1.locationPrefix}
                          {builderLocation || t.s1.fallbackOrt}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="w-full py-3 rounded-xl bg-[#FF9F1C] text-[#122526] font-['Lilita_One'] text-sm shadow-md flex items-center justify-center gap-2 hover:bg-[#122526] hover:text-white transition-colors cursor-pointer"
                      >
                        <span>{builderCta || t.s1.fallbackCta}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-[10px] text-center text-slate-400 font-['Montserrat']">
                      {t.s1.previewFootnote}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section Footer */}
          <div className="pt-6 border-t border-slate-300/80">
            <p className="font-['Lilita_One'] text-lg sm:text-xl text-[#122526] text-center">
              {t.s1.footerLine}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SERVICE 2: GOOGLE ADS
          Background: BLUE (#57BBBD)
          Features: Interactive Journey Explorer (B)
          ========================================================================= */}
      <section
        id="service-google-ads"
        className="py-20 lg:py-28 bg-[#57BBBD] text-[#122526] border-t-2 border-[#122526]/10 relative"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header with Speech Bubble */}
          <div className="max-w-3xl mb-12 relative">
            {/* Cloud speech bubble placed cleanly above heading */}
            <div className="inline-flex mb-3.5 bg-[#122526] text-white px-3.5 py-1.5 rounded-2xl rounded-bl-none shadow-md border-2 border-white items-center gap-2 text-xs font-bold font-['Montserrat'] -rotate-1">
              <span className="text-white">🔍</span>
              <span>{t.s2.bubble}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-[#122526] mb-3">
              {t.s2.heading}
            </h2>

            <p className="text-base sm:text-lg text-[#122526]/90 font-['Montserrat'] font-medium leading-relaxed">
              {t.s2.subtitle}
            </p>
            <HandDrawnUnderline color="#FF9F1C" className="w-44 h-3 mt-1" />
          </div>

          {/* INTERACTIVE EXPERIENCE B: Interactive Google Ads Journey Explorer */}
          <div className="mb-14 max-w-[1020px] mx-auto">
            <div className="text-xs font-bold uppercase tracking-wider text-[#122526] mb-3 font-['Montserrat']">
              {t.s2.journeyIntro}
            </div>

            {/* 4 Interactive Step Tabs (Black & Gray letters, darker numerical title, lighter gray active background) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 font-['Montserrat']">
              {t.s2.steps.map((item, stepIdx) => (
                <button
                  type="button"
                  key={stepIdx}
                  onClick={() => setAdsJourneyStep(stepIdx)}
                  className={`p-3.5 sm:p-4 rounded-2xl text-left transition-all cursor-pointer border-2 ${
                    adsJourneyStep === stepIdx
                      ? 'bg-[#F1F3F5] text-gray-900 border-slate-400 shadow-md -translate-y-0.5'
                      : 'bg-white/95 text-gray-700 border-white/80 hover:bg-slate-50'
                  }`}
                >
                  <div
                    className={`text-xs font-bold ${
                      adsJourneyStep === stepIdx ? 'text-gray-950 font-extrabold' : 'text-gray-800'
                    }`}
                  >
                    {item.title}
                  </div>
                  <div className="text-[11px] text-gray-500 mt-0.5">{item.desc}</div>
                </button>
              ))}
            </div>

            {/* Interactive Step Content Box - Sized Wider & Stable Fixed Height Across Steps */}
            <div className="w-full rounded-[24px] sm:rounded-[32px] p-3.5 sm:p-7 bg-white border-2 sm:border-4 border-white shadow-2xl font-['Montserrat'] flex flex-col justify-between">
              {/* Steps 1 & 2: Google Search Container | Steps 3 & 4: Direct Landing Page & Email Inbox Previews */}
              <div className="rounded-2xl border border-slate-200 bg-[#FAFAFA] overflow-hidden shadow-xs mb-5">
                {adsJourneyStep <= 1 && (
                  <>
                    {/* Desktop & Tablet Google Search Bar Header */}
                    <div className="hidden sm:block bg-white px-5 py-3 border-b border-slate-200">
                      <div className="flex sm:items-center justify-between gap-2.5 mb-2.5">
                        <div className="flex items-center gap-4 flex-1">
                          <span className="text-2xl font-bold font-sans tracking-tight text-gray-800 select-none">
                            Google
                          </span>

                          <div className="flex-1 max-w-lg flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-300 bg-white shadow-xs">
                            <Search className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                            <span className="text-xs text-gray-800 font-medium truncate">
                              {adsJourneyStep === 0 ? t.s2.desktopQueryStep0 : t.s2.desktopQueryOther}
                            </span>
                            <div className="ml-auto flex items-center gap-1.5 text-gray-400 shrink-0 text-xs">
                              <span className="cursor-pointer hover:text-gray-600">✕</span>
                              <span className="text-slate-300">|</span>
                              <span className="cursor-pointer hover:text-gray-600">🎙️</span>
                              <span className="cursor-pointer hover:text-gray-600">📷</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span className="w-6 h-6 rounded-full bg-slate-100 text-gray-600 border border-slate-200 flex items-center justify-center font-bold text-[10px]">
                            G
                          </span>
                        </div>
                      </div>

                      {/* Google Filter Sub-Tabs */}
                      <div className="flex items-center gap-5 text-xs text-gray-500 pt-1 border-t border-slate-100 overflow-x-auto">
                        <span className="font-semibold text-gray-900 pb-1.5 border-b-2 border-gray-900 flex items-center gap-1.5 cursor-pointer">
                          <Search className="w-3 h-3 text-gray-800" />
                          {t.s2.tabs.all}
                        </span>
                        <span className="pb-1.5 text-gray-500 hover:text-gray-800 cursor-pointer">
                          {t.s2.tabs.images}
                        </span>
                        <span className="pb-1.5 text-gray-500 hover:text-gray-800 cursor-pointer">
                          {t.s2.tabs.maps}
                        </span>
                        <span className="pb-1.5 text-gray-500 hover:text-gray-800 cursor-pointer">
                          {t.s2.tabs.shopping}
                        </span>
                        <span className="pb-1.5 text-gray-500 hover:text-gray-800 cursor-pointer">
                          {t.s2.tabs.videos}
                        </span>
                        <span className="pb-1.5 text-gray-500 hover:text-gray-800 cursor-pointer">
                          {t.s2.tabs.news}
                        </span>
                      </div>
                    </div>

                    {/* Mobile Dedicated Google Search Bar Header (Authentic mobile Google screen) */}
                    <div className="block sm:hidden bg-white px-3.5 pt-2.5 pb-2 border-b border-slate-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xl font-bold font-sans tracking-tight text-gray-800 select-none">
                          Google
                        </span>
                        <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200 text-gray-700 flex items-center justify-center font-bold text-[10px]">
                          G
                        </div>
                      </div>

                      <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-slate-300 bg-white shadow-xs mb-2">
                        <Search className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                        <span className="text-xs text-gray-800 font-medium truncate flex-1">
                          {t.s2.mobileQuery}
                        </span>
                        <span className="text-gray-400 text-xs shrink-0">✕</span>
                        <span className="text-slate-300 text-xs shrink-0">|</span>
                        <span className="text-xs shrink-0">🎙️</span>
                      </div>

                      <div className="flex items-center gap-4 text-xs text-gray-500 pt-1.5 border-t border-slate-100 overflow-x-auto no-scrollbar whitespace-nowrap">
                        <span className="font-semibold text-gray-900 pb-1 border-b-2 border-gray-900 flex items-center gap-1 shrink-0">
                          <Search className="w-3 h-3 text-gray-800" />
                          {t.s2.tabs.all}
                        </span>
                        <span className="pb-1 text-gray-500 shrink-0">{t.s2.tabs.images}</span>
                        <span className="pb-1 text-gray-500 shrink-0">{t.s2.tabs.maps}</span>
                        <span className="pb-1 text-gray-500 shrink-0">{t.s2.tabs.shopping}</span>
                        <span className="pb-1 text-gray-500 shrink-0">{t.s2.tabs.videos}</span>
                      </div>
                    </div>
                  </>
                )}

                {/* Step Content Canvas */}
                <div className="p-3.5 sm:p-5">
                  {adsJourneyStep <= 1 && (
                    <div className="text-[10px] text-gray-400 font-sans mb-3">
                      {t.s2.schematicLabel}
                    </div>
                  )}

                  <div className="min-h-[300px] flex flex-col justify-between">
                    {adsJourneyStep === 0 && (
                      <div className="h-full flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 pb-2 border-b border-slate-200 mb-2">
                            <div className="font-['Lilita_One'] text-base sm:text-lg text-gray-900">
                              {t.s2.step0.title}
                            </div>
                            <span className="text-[10px] sm:text-[11px] bg-[#F1F3F5] text-gray-700 px-2.5 py-0.5 rounded-full font-bold border border-slate-200 self-start sm:self-auto shrink-0">
                              {t.s2.step0.badge}
                            </span>
                          </div>

                          <p className="text-xs text-gray-600 leading-relaxed mb-3">
                            {t.s2.step0.desc}
                          </p>
                        </div>

                        <div className="bg-[#F8F9FA] p-3.5 sm:p-4 rounded-2xl border border-slate-200 space-y-2.5 flex-1 flex flex-col justify-center">
                          <div className="text-[11px] font-bold text-gray-500 uppercase">
                            {t.s2.step0.boxLabel}
                          </div>
                          <div className="bg-white rounded-full px-3.5 py-2.5 border border-slate-300 flex items-center gap-2.5 shadow-xs">
                            <Search className="w-4 h-4 text-gray-400 shrink-0" />
                            <span className="text-xs font-semibold text-gray-900 truncate">
                              {t.s2.step0.query}
                            </span>
                          </div>
                          <div className="text-[11px] text-gray-500 pt-1 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                            <span>{t.s2.step0.note}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {adsJourneyStep === 1 && (
                      <div className="h-full flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 pb-2 border-b border-slate-200 mb-2">
                            <div className="font-['Lilita_One'] text-base sm:text-lg text-gray-900">
                              {t.s2.step1.title}
                            </div>
                            <span className="text-[10px] sm:text-[11px] bg-[#F1F3F5] text-gray-700 px-2.5 py-0.5 rounded-full font-bold border border-slate-200 self-start sm:self-auto shrink-0">
                              {t.s2.step1.badge}
                            </span>
                          </div>

                          <p className="text-xs text-gray-600 leading-relaxed mb-3">
                            {t.s2.step1.desc}
                          </p>
                        </div>

                        {/* Authentic Google Sponsored Ad - Desktop & Tablet */}
                        <div className="hidden sm:flex p-4 rounded-2xl bg-[#F8F9FA] border border-slate-200 space-y-2 flex-1 flex-col justify-between">
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2 text-gray-700 font-sans">
                              <span className="w-4 h-4 rounded-full bg-slate-200 text-gray-700 flex items-center justify-center font-bold text-[9px]">
                                B
                              </span>
                              <span className="font-medium text-gray-900 text-[11px]">
                                {t.s2.step1.adBrand}
                              </span>
                              <span className="text-gray-400">·</span>
                              <span className="text-gray-500 text-[11px]">
                                {t.s2.step1.adUrlDesktop}
                              </span>
                            </div>
                            <span className="text-[10px] font-bold text-gray-900 uppercase tracking-wide">
                              {t.s2.step1.sponsored}
                            </span>
                          </div>

                          <div>
                            <h4 className="text-sm sm:text-base font-medium text-gray-900 hover:underline cursor-pointer leading-snug">
                              {t.s2.step1.adTitleDesktop}
                            </h4>
                            <p className="text-[11px] sm:text-xs text-gray-600 leading-relaxed mt-0.5 line-clamp-2">
                              {t.s2.step1.adDescDesktop}
                            </p>
                          </div>

                          {/* Google Sitelinks Assets */}
                          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-200 text-xs">
                            <div className="p-1.5 rounded-lg bg-white border border-slate-200 text-[11px] text-gray-800 font-medium">
                              {t.s2.step1.sitelinksDesktop[0]}
                            </div>
                            <div className="p-1.5 rounded-lg bg-white border border-slate-200 text-[11px] text-gray-800 font-medium">
                              {t.s2.step1.sitelinksDesktop[1]}
                            </div>
                          </div>

                          <div className="text-[11px] text-gray-700 flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-medium text-gray-800">
                              {t.s2.step1.callBadgeDesktop}
                            </span>
                            <span className="text-gray-500">{t.s2.step1.callHintDesktop}</span>
                          </div>
                        </div>

                        {/* Authentic Google Sponsored Ad - Mobile */}
                        <div className="flex sm:hidden p-3.5 rounded-2xl bg-[#F8F9FA] border border-slate-200 flex-col justify-between space-y-2 flex-1">
                          <div>
                            <div className="flex items-center justify-between text-xs mb-1">
                              <div className="flex items-center gap-1.5 text-gray-700 font-sans">
                                <span className="w-4 h-4 rounded-full bg-slate-200 text-gray-700 flex items-center justify-center font-bold text-[9px]">
                                  B
                                </span>
                                <span className="font-semibold text-gray-900 text-[11px]">
                                  {t.s2.step1.sponsored}
                                </span>
                                <span className="text-gray-400">·</span>
                                <span className="text-gray-500 text-[11px] truncate max-w-[150px]">
                                  {t.s2.step1.adUrlMobile}
                                </span>
                              </div>
                              <span className="text-gray-400 text-xs">⋮</span>
                            </div>

                            <h4 className="text-sm font-semibold text-gray-900 leading-snug">
                              {t.s2.step1.adTitleMobile}
                            </h4>
                            <p className="text-[11px] text-gray-600 leading-relaxed mt-1">
                              {t.s2.step1.adDescMobile}
                            </p>
                          </div>

                          <div className="space-y-1.5 pt-1 border-t border-slate-200">
                            <div className="flex flex-wrap gap-1.5 text-[11px]">
                              <span className="px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-gray-800 font-medium">
                                {t.s2.step1.sitelinksMobile[0]}
                              </span>
                              <span className="px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-gray-800 font-medium">
                                {t.s2.step1.sitelinksMobile[1]}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[11px] text-gray-800 font-medium pt-0.5">
                              <span className="px-2 py-0.5 rounded-lg bg-white border border-slate-200">
                                {t.s2.step1.callBadgeMobile}
                              </span>
                              <span className="text-gray-500 text-[10px]">
                                {t.s2.step1.callHintMobile}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {adsJourneyStep === 2 && (
                      <div className="flex flex-col justify-between space-y-3.5">
                        <div>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 pb-2 border-b border-slate-200 mb-2">
                            <div className="font-['Lilita_One'] text-base sm:text-lg text-gray-900">
                              {t.s2.step2.title}
                            </div>
                            <span className="text-[10px] sm:text-[11px] bg-[#EEF8F8] text-[#1F6B6F] px-2.5 py-0.5 rounded-full font-bold border border-[#57BBBD]/40 self-start sm:self-auto shrink-0">
                              {t.s2.step2.badge}
                            </span>
                          </div>

                          <p className="text-xs text-gray-600 leading-relaxed">
                            {t.s2.step2.desc}
                          </p>
                        </div>

                        {/* Static Dedicated ThermoHaus Landing Page Preview */}
                        <div className="rounded-2xl border-2 border-slate-200 bg-white overflow-hidden shadow-md">
                          {/* Page Internal Brand Header (not a browser or Google Search) */}
                          <div className="bg-[#122526] text-white px-4 py-2.5 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="font-['Lilita_One'] text-base sm:text-lg text-white tracking-tight">
                                Thermo<span className="text-[#FF9F1C]">Haus</span>
                              </span>
                              <span className="hidden sm:inline text-[11px] text-slate-300 truncate">
                                · {t.s2.step2.brandTag}
                              </span>
                            </div>
                            <span className="text-[10px] font-bold bg-white/10 text-[#EEF8F8] px-2.5 py-1 rounded-full border border-white/15 shrink-0">
                              {t.s2.step2.pageBadge}
                            </span>
                          </div>

                          {/* Landing Page Hero Split */}
                          <div className="grid grid-cols-1 md:grid-cols-12">
                            <div className="md:col-span-5 relative bg-slate-100">
                              <img
                                src={thermoHausImg}
                                alt={t.s2.step2.imageAlt}
                                className="w-full h-44 sm:h-52 md:h-full object-cover"
                                loading="lazy"
                              />
                            </div>

                            <div className="md:col-span-7 p-4 sm:p-5 bg-gradient-to-br from-[#EEF8F8] to-white flex flex-col justify-between space-y-3">
                              <div className="space-y-2">
                                <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#1F6B6F]">
                                  {t.s2.step2.heroEyebrow}
                                </div>
                                <h4 className="font-['Lilita_One'] text-lg sm:text-xl text-[#122526] leading-snug">
                                  {t.s2.step2.heroHeadline}
                                </h4>
                                <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                                  {t.s2.step2.heroBody}
                                </p>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-[11px] text-[#122526] font-medium">
                                {t.s2.step2.trustPoints.map((pt, i) => (
                                  <div
                                    key={i}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#57BBBD]/30 flex items-center gap-1.5"
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#43A4AA] shrink-0" />
                                    <span className="leading-tight">{pt}</span>
                                  </div>
                                ))}
                              </div>

                              <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-2">
                                <div className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#FF9F1C] text-[#122526] font-['Lilita_One'] text-xs sm:text-sm shadow-sm text-center select-none">
                                  <span>{t.s2.step2.ctaLabel}</span>
                                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                                </div>
                                <span className="text-[10px] text-slate-500">
                                  {t.s2.step2.ctaSub}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="text-[11px] text-gray-500">
                          {t.s2.step2.bottomNote}
                        </div>
                      </div>
                    )}

                    {adsJourneyStep === 3 && (
                      <div className="flex flex-col justify-between space-y-3.5">
                        <div>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 pb-2 border-b border-slate-200 mb-2">
                            <div className="font-['Lilita_One'] text-base sm:text-lg text-gray-900">
                              {t.s2.step3.title}
                            </div>
                            <span className="text-[10px] sm:text-[11px] bg-[#EEF8F8] text-[#1F6B6F] px-2.5 py-0.5 rounded-full font-bold border border-[#57BBBD]/40 self-start sm:self-auto shrink-0">
                              {t.s2.step3.badge}
                            </span>
                          </div>

                          <p className="text-xs text-gray-600 leading-relaxed">
                            {t.s2.step3.desc}
                          </p>
                        </div>

                        {/* Realistic Static Business Email Inbox Mockup */}
                        <div className="rounded-2xl border-2 border-slate-200 bg-white overflow-hidden shadow-md">
                          {/* Inbox Top Bar */}
                          <div className="bg-[#122526] text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2 text-xs font-semibold">
                              <Mail className="w-4 h-4 text-[#57BBBD] shrink-0" />
                              <span>{t.s2.step3.inboxHeader}</span>
                            </div>
                            <span className="text-[10px] font-bold bg-[#FF9F1C] text-[#122526] px-2.5 py-0.5 rounded-full shrink-0">
                              {t.s2.step3.demoBadge}
                            </span>
                          </div>

                          {/* Email Subject & Action Row */}
                          <div className="px-4 py-3 bg-[#F8F9FA] border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="space-y-1 min-w-0">
                              <div className="text-xs sm:text-sm font-bold text-[#122526] break-words">
                                <span className="text-slate-500 font-semibold mr-1.5">
                                  {t.s2.step3.subjectLabel}
                                </span>
                                {t.s2.step3.subjectText}
                              </div>
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600">
                                <span>
                                  <strong>{t.s2.step3.fromLabel}</strong> {t.s2.step3.fromValue}
                                </span>
                                <span className="inline-flex items-center gap-1 text-slate-500">
                                  <Calendar className="w-3 h-3 text-[#43A4AA]" />
                                  {t.s2.step3.receivedLabel} {t.s2.step3.receivedTime}
                                </span>
                              </div>
                            </div>

                            {/* Static Reply / Call Visual Actions */}
                            <div className="flex items-center gap-2 shrink-0 select-none">
                              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#57BBBD] text-[#122526] text-xs font-bold shadow-xs">
                                <Reply className="w-3.5 h-3.5" />
                                {t.s2.step3.replyButton}
                              </span>
                              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-300 text-[#122526] text-xs font-semibold">
                                <Phone className="w-3.5 h-3.5 text-[#43A4AA]" />
                                {t.s2.step3.callButton}
                              </span>
                            </div>
                          </div>

                          {/* Structured Lead Details Inside Email Body */}
                          <div className="p-4 space-y-3 text-xs">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                              <div className="p-2.5 rounded-xl bg-[#F8F8F8] border border-slate-200">
                                <div className="text-[10px] font-bold uppercase text-slate-400">
                                  {t.s2.step3.fields.nameLabel}
                                </div>
                                <div className="font-semibold text-[#122526] mt-0.5">
                                  {t.s2.step3.fields.nameValue}
                                </div>
                              </div>
                              <div className="p-2.5 rounded-xl bg-[#F8F8F8] border border-slate-200">
                                <div className="text-[10px] font-bold uppercase text-slate-400">
                                  {t.s2.step3.fields.emailLabel}
                                </div>
                                <div className="font-semibold text-[#122526] mt-0.5 break-all">
                                  {t.s2.step3.fields.emailValue}
                                </div>
                              </div>
                              <div className="p-2.5 rounded-xl bg-[#F8F8F8] border border-slate-200">
                                <div className="text-[10px] font-bold uppercase text-slate-400">
                                  {t.s2.step3.fields.phoneLabel}
                                </div>
                                <div className="font-semibold text-[#122526] mt-0.5">
                                  {t.s2.step3.fields.phoneValue}
                                </div>
                              </div>
                              <div className="p-2.5 rounded-xl bg-[#F8F8F8] border border-slate-200">
                                <div className="text-[10px] font-bold uppercase text-slate-400 flex items-center gap-1">
                                  <MapPin className="w-3 h-3 text-[#43A4AA]" />
                                  {t.s2.step3.fields.locationLabel}
                                </div>
                                <div className="font-semibold text-[#122526] mt-0.5">
                                  {t.s2.step3.fields.locationValue}
                                </div>
                              </div>
                              <div className="p-2.5 rounded-xl bg-[#EEF8F8] border border-[#57BBBD]/40">
                                <div className="text-[10px] font-bold uppercase text-[#1F6B6F]">
                                  {t.s2.step3.fields.typeLabel}
                                </div>
                                <div className="font-semibold text-[#122526] mt-0.5">
                                  {t.s2.step3.fields.typeValue}
                                </div>
                              </div>
                              <div className="p-2.5 rounded-xl bg-[#F8F8F8] border border-slate-200">
                                <div className="text-[10px] font-bold uppercase text-slate-400">
                                  {t.s2.step3.fields.timelineLabel}
                                </div>
                                <div className="font-semibold text-[#122526] mt-0.5">
                                  {t.s2.step3.fields.timelineValue}
                                </div>
                              </div>
                            </div>

                            <div className="p-3 rounded-xl bg-[#F8F8F8] border border-slate-200">
                              <div className="text-[10px] font-bold uppercase text-slate-400 mb-1">
                                {t.s2.step3.fields.descLabel}
                              </div>
                              <p className="text-xs text-slate-700 leading-relaxed">
                                {t.s2.step3.fields.descValue}
                              </p>
                            </div>

                            <div className="text-[10px] text-slate-500 pt-0.5">
                              {t.s2.step3.inboxFootnote}
                            </div>
                          </div>
                        </div>

                        <div className="text-[11px] text-gray-500">
                          {t.s2.step3.bottomNote}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Step Navigation Controls (Pure Neutral / Gray Styling) */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setAdsJourneyStep((prev) => Math.max(0, prev - 1))}
                  disabled={adsJourneyStep === 0}
                  className="px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-gray-700 disabled:opacity-30 cursor-pointer hover:bg-slate-50 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  {t.s2.back}
                </button>
                <div className="text-xs font-semibold text-gray-500">
                  {t.s2.stepCounterPrefix}
                  {adsJourneyStep + 1}
                  {t.s2.stepCounterMid}
                </div>
                <button
                  type="button"
                  onClick={() => setAdsJourneyStep((prev) => Math.min(3, prev + 1))}
                  disabled={adsJourneyStep === 3}
                  className="px-3.5 py-1.5 rounded-xl bg-gray-900 text-white text-xs font-bold disabled:opacity-30 cursor-pointer hover:bg-black transition-colors flex items-center gap-1.5"
                >
                  {t.s2.next}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Section Footer */}
          <div className="pt-6 border-t border-[#122526]/15">
            <p className="font-['Lilita_One'] text-lg sm:text-xl text-[#122526] text-center">
              {t.s2.footerLine}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SERVICE 3: LEAD MANAGEMENT & AUTOMATION SYSTEM (SaaS Showcase)
          Background: LIGHT (#FFFFFF)
          ========================================================================= */}
      <section
        id="service-communication"
        className="py-20 lg:py-28 bg-[#FFFFFF] text-[#122526] border-t-2 border-slate-200/80 relative"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="max-w-3xl mb-12 relative">
            <div className="inline-flex mb-3.5 bg-[#122526] text-white px-3.5 py-1.5 rounded-2xl rounded-bl-none shadow-md border-2 border-[#57BBBD] items-center gap-2 text-xs font-bold font-['Montserrat']">
              <Workflow className="w-3.5 h-3.5 text-[#FF9F1C]" />
              <span>{t.s3.bubble}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-[#122526] mb-3">
              {t.s3.heading}
            </h2>

            <p className="text-base sm:text-lg text-[#122526]/85 font-['Montserrat'] font-medium leading-relaxed">
              {t.s3.subtitle}
            </p>
            <HandDrawnUnderline color="#FF9F1C" className="w-44 h-3 mt-1" />
          </div>

          {/* Connected SaaS Product Presentation */}
          <div className="mb-14 bg-[#F8F8F8] border border-slate-200 rounded-[28px] p-4 sm:p-7 font-['Montserrat']">

            {/* 1. Connected Data-Flow Pipeline Strip */}
            <div className="pb-5 mb-5 border-b border-slate-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1F6B6F]">
                  {t.s3.architectureLabel}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {t.s3.workspaceDemoTag}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 items-stretch">
                {t.s3.flowNodes.map((node, idx) => {
                  const isActive = commSimStep === node.id;
                  const NodeIcon =
                    idx === 0
                      ? FileText
                      : idx === 1
                      ? Mail
                      : idx === 2
                      ? MessageSquare
                      : idx === 3
                      ? UserCheck
                      : Bell;
                  return (
                    <div key={node.id} className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setCommSimStep(node.id)}
                        aria-current={isActive ? 'step' : undefined}
                        className={`flex-1 h-full text-left px-3.5 py-2.5 rounded-xl border transition-colors duration-200 cursor-pointer flex items-center gap-2.5 ${
                          isActive
                            ? 'bg-[#122526] text-white border-[#122526] shadow-sm'
                            : 'bg-white text-[#122526] border-slate-200 hover:border-[#57BBBD] hover:bg-[#EEF8F8]/40'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200 ${
                            isActive
                              ? 'bg-[#FF9F1C] text-[#122526]'
                              : 'bg-slate-100 text-[#122526]'
                          }`}
                        >
                          <NodeIcon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div
                            className={`text-[10px] font-mono tabular-nums font-bold ${
                              isActive ? 'text-[#57BBBD]' : 'text-slate-400'
                            }`}
                          >
                            0{node.id}
                          </div>
                          <div className="text-xs font-bold truncate">{node.label}</div>
                          <div
                            className={`text-[11px] truncate ${
                              isActive ? 'text-slate-300' : 'text-slate-500'
                            }`}
                          >
                            {node.sub}
                          </div>
                        </div>
                      </button>
                      {idx < 4 && (
                        <ChevronRight
                          className="w-4 h-4 text-slate-400 shrink-0 hidden lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Active Step Explanation + Step Navigation */}
            {(() => {
              const activeProcess = t.s3.processSteps[commSimStep - 1];
              return (
                <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 mb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-opacity duration-200">
                  <div className="space-y-1 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono tabular-nums font-bold text-[#1F6B6F]">
                        {activeProcess.num}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <h3 className="font-['Lilita_One'] text-xl text-[#122526]">
                        {activeProcess.title}
                      </h3>
                      <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
                        ·
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        {activeProcess.mechanism}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {activeProcess.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setCommSimStep((prev) => Math.max(1, prev - 1))}
                      disabled={commSimStep === 1}
                      className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-[#122526] disabled:opacity-40 cursor-pointer hover:bg-slate-50 flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      {t.s3.prevStep}
                    </button>
                    <span className="text-xs font-mono tabular-nums font-semibold text-slate-500 px-1.5 whitespace-nowrap">
                      0{commSimStep} / 05
                    </span>
                    <button
                      type="button"
                      onClick={() => setCommSimStep((prev) => Math.min(5, prev + 1))}
                      disabled={commSimStep === 5}
                      className="px-3.5 py-2 rounded-xl bg-[#57BBBD] text-[#122526] text-xs font-bold disabled:opacity-40 cursor-pointer hover:bg-[#122526] hover:text-white transition-colors flex items-center gap-1.5 whitespace-nowrap"
                    >
                      {t.s3.nextStep}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })()}

            {/* 3. Single-Step SaaS Viewport (strictly replaces content per selected step 1–5) */}
            <div key={commSimStep} className="transition-opacity duration-200">
              {commSimStep === 1 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 text-xs">
                      <div className="flex items-center gap-2 font-bold text-[#122526]">
                        <FileText className="w-4 h-4 text-[#43A4AA]" />
                        <span>{t.s3.chatMessages.formTag}</span>
                      </div>
                      <span className="font-mono tabular-nums text-[11px] text-slate-500">
                        {t.s3.leads[0].time}
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-[#F8F8F8] border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {t.s3.chatMessages.formPayload}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
                      <div className="p-3 rounded-xl bg-[#F8F8F8] border border-slate-200">
                        <div className="text-[11px] text-slate-500 mb-0.5">
                          {t.s3.tableHeaders.lead}
                        </div>
                        <div className="font-bold text-[#122526]">{t.s3.leads[0].name}</div>
                        <div className="text-[11px] text-slate-500">{t.s3.leads[0].region}</div>
                      </div>
                      <div className="p-3 rounded-xl bg-[#F8F8F8] border border-slate-200">
                        <div className="text-[11px] text-slate-500 mb-0.5">
                          {t.s3.tableHeaders.topic}
                        </div>
                        <div className="font-semibold text-[#122526]">{t.s3.leads[0].topic}</div>
                      </div>
                      <div className="p-3 rounded-xl bg-[#F8F8F8] border border-slate-200">
                        <div className="text-[11px] text-slate-500 mb-0.5">
                          {t.s3.tableHeaders.source}
                        </div>
                        <div className="font-semibold text-[#122526]">{t.s3.leads[0].source}</div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 text-xs">
                      <span className="font-bold text-[#122526]">{t.s3.tableHeaders.status}</span>
                      <span className="px-2.5 py-0.5 rounded-md border bg-white text-slate-700 border-slate-300 text-[11px] font-semibold">
                        {t.s3.statuses.newLead}
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div className="p-3.5 rounded-xl bg-[#EEF8F8]/60 border border-[#57BBBD]/40 space-y-1">
                        <div className="font-bold text-[#122526]">{t.s3.leads[0].name}</div>
                        <div className="text-slate-600">{t.s3.leads[0].topic}</div>
                        <div className="text-[11px] font-mono tabular-nums text-slate-500">
                          {t.s3.leads[0].time} · {t.s3.leads[0].region} · {t.s3.leads[0].source}
                        </div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#F8F8F8] border border-slate-200 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-[#122526]">{t.s3.leads[4].name}</span>
                          <span className="text-[11px] font-semibold text-slate-600">
                            {t.s3.statuses.newLead}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-600">{t.s3.leads[4].note}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {commSimStep === 2 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 text-xs">
                      <div className="flex items-center gap-2 font-bold text-[#122526]">
                        <Mail className="w-4 h-4 text-[#43A4AA]" />
                        <span>{t.s3.chatTitle}</span>
                      </div>
                      <span className="text-[11px] text-slate-500 font-medium">
                        {t.s3.chatSubtitle}
                      </span>
                    </div>

                    <div className="flex items-start justify-end">
                      <div className="bg-[#122526] text-white p-4 rounded-xl rounded-tr-none max-w-xl space-y-1.5 text-xs sm:text-sm">
                        <div className="flex items-center justify-between gap-4 text-[11px] text-[#57BBBD] font-semibold">
                          <span>{t.s3.chatSenderAi}</span>
                          <span className="font-mono tabular-nums text-slate-400">
                            {t.s3.chatMessages.msg1Time}
                          </span>
                        </div>
                        <p className="leading-relaxed">{t.s3.chatMessages.msg1Text}</p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 text-xs">
                      <span className="font-bold text-[#122526]">{t.s3.tableHeaders.status}</span>
                      <span className="px-2.5 py-0.5 rounded-md border bg-slate-50 text-slate-700 border-slate-200 text-[11px] font-semibold">
                        {t.s3.statuses.replySent}
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div className="p-3.5 rounded-xl bg-[#EEF8F8]/60 border border-[#57BBBD]/40 space-y-1">
                        <div className="font-bold text-[#122526]">{t.s3.leads[0].name}</div>
                        <div className="text-slate-600">{t.s3.leads[0].topic}</div>
                        <div className="text-[11px] font-mono tabular-nums text-[#1F6B6F]">
                          {t.s3.chatMessages.msg1Time} · {t.s3.statuses.replySent}
                        </div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#F8F8F8] border border-slate-200 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-[#122526]">{t.s3.leads[3].name}</span>
                          <span className="text-[11px] font-semibold text-slate-600">
                            {t.s3.statuses.replySent}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-600">{t.s3.leads[3].note}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {commSimStep === 3 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100 text-xs">
                      <div className="flex items-center gap-2 font-bold text-[#122526]">
                        <MessageSquare className="w-4 h-4 text-[#43A4AA]" />
                        <span>{t.s3.chatTitle}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-md border bg-slate-100 text-[#122526] border-slate-300 text-[11px] font-semibold">
                        {t.s3.statuses.inProgress}
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-start gap-2.5">
                        <div className="bg-slate-100 text-[#122526] p-3 rounded-xl rounded-tl-none max-w-[88%] space-y-1">
                          <div className="flex items-center justify-between gap-3 text-[10px] text-slate-500 font-semibold">
                            <span>{t.s3.chatSenderLead}</span>
                            <span className="font-mono tabular-nums">
                              {t.s3.chatMessages.msg2Time}
                            </span>
                          </div>
                          <p className="leading-relaxed">{t.s3.chatMessages.msg2Text}</p>
                        </div>
                      </div>

                      <div className="flex items-start justify-end gap-2.5">
                        <div className="bg-[#122526] text-white p-3 rounded-xl rounded-tr-none max-w-[88%] space-y-1">
                          <div className="flex items-center justify-between gap-3 text-[10px] text-[#57BBBD] font-semibold">
                            <span>{t.s3.chatSenderAi}</span>
                            <span className="font-mono tabular-nums text-slate-400">
                              {t.s3.chatMessages.msg3Time}
                            </span>
                          </div>
                          <p className="leading-relaxed">{t.s3.chatMessages.msg3Text}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <div className="bg-slate-100 text-[#122526] p-3 rounded-xl rounded-tl-none max-w-[88%] space-y-1">
                          <div className="flex items-center justify-between gap-3 text-[10px] text-slate-500 font-semibold">
                            <span>{t.s3.chatSenderLead}</span>
                            <span className="font-mono tabular-nums">
                              {t.s3.chatMessages.msg4Time}
                            </span>
                          </div>
                          <p className="leading-relaxed">{t.s3.chatMessages.msg4Text}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3.5">
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#122526]">
                        <CalendarCheck className="w-4 h-4 text-[#43A4AA]" />
                        <span>{t.s3.calendarTitle}</span>
                      </div>
                      <span className="text-[11px] font-medium text-slate-500">
                        {t.s3.calendarProvider}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                      <span>{t.s3.calendarMonth}</span>
                      <span className="font-mono tabular-nums">09:00 – 17:00</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#F8F8F8] border border-dashed border-slate-300 text-xs text-slate-600 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#43A4AA] shrink-0" />
                      <span>{t.s3.calendarPendingText}</span>
                    </div>

                    <div className="space-y-1.5 text-[11px] text-slate-600 font-mono tabular-nums">
                      <div className="px-3 py-2 rounded-lg bg-[#EEF8F8]/70 border border-[#57BBBD] text-[#122526] font-semibold">
                        {t.s3.calendarBookedTime}
                      </div>
                      <div className="px-3 py-2 rounded-lg bg-[#F8F8F8] border border-slate-200">
                        {t.s3.calendarSlotFree1}
                      </div>
                      <div className="px-3 py-2 rounded-lg bg-[#F8F8F8] border border-slate-200">
                        {t.s3.calendarSlotFree2}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {commSimStep === 4 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden">
                    <div className="bg-[#122526] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-bold">
                        <UserCheck className="w-4 h-4 text-[#57BBBD]" />
                        <span>{t.s3.workspaceTitle}</span>
                      </div>

                      <div className="flex items-center gap-1 bg-white/10 p-1 rounded-lg text-[11px]">
                        <button
                          type="button"
                          onClick={() => setLeadFilter('all')}
                          className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                            leadFilter === 'all'
                              ? 'bg-white text-[#122526]'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          {t.s3.filterLabels.all}
                        </button>
                        <button
                          type="button"
                          onClick={() => setLeadFilter('booked')}
                          className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                            leadFilter === 'booked'
                              ? 'bg-[#57BBBD] text-[#122526]'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          {t.s3.filterLabels.booked}
                        </button>
                        <button
                          type="button"
                          onClick={() => setLeadFilter('manual')}
                          className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                            leadFilter === 'manual'
                              ? 'bg-[#FF9F1C] text-[#122526]'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          {t.s3.filterLabels.manual}
                        </button>
                      </div>
                    </div>

                    <div className="hidden sm:grid sm:grid-cols-12 gap-2 px-4 py-2.5 bg-[#F8F8F8] border-b border-slate-200 text-[11px] font-bold text-slate-500">
                      <div className="col-span-3">{t.s3.tableHeaders.lead}</div>
                      <div className="col-span-4">{t.s3.tableHeaders.topic}</div>
                      <div className="col-span-2">{t.s3.tableHeaders.source}</div>
                      <div className="col-span-3 text-right">{t.s3.tableHeaders.status}</div>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {t.s3.leads
                        .filter((lead) => {
                          if (leadFilter === 'booked') return lead.statusKey === 'booked';
                          if (leadFilter === 'manual') return lead.statusKey === 'manualNeeded';
                          return true;
                        })
                        .map((lead) => {
                          const statusLabel = t.s3.statuses[lead.statusKey];
                          const statusStyle =
                            lead.statusKey === 'booked'
                              ? 'bg-[#EEF8F8] text-[#1F6B6F] border-[#57BBBD]'
                              : lead.statusKey === 'manualNeeded'
                              ? 'bg-[#FF9F1C]/20 text-[#122526] border-[#FF9F1C]'
                              : lead.statusKey === 'inProgress'
                              ? 'bg-slate-100 text-[#122526] border-slate-300'
                              : lead.statusKey === 'replySent'
                              ? 'bg-slate-50 text-slate-700 border-slate-200'
                              : 'bg-white text-slate-700 border-slate-200';

                          return (
                            <div
                              key={lead.id}
                              className="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-2 items-start sm:items-center text-xs hover:bg-slate-50/70"
                            >
                              <div className="sm:col-span-3 min-w-0">
                                <div className="font-bold text-[#122526] truncate">{lead.name}</div>
                                <div className="text-[11px] text-slate-500 font-mono tabular-nums">
                                  {lead.time} · {lead.region}
                                </div>
                              </div>

                              <div className="sm:col-span-4 min-w-0">
                                <div className="font-medium text-slate-800 truncate">
                                  {lead.topic}
                                </div>
                                <div className="text-[11px] text-slate-500 truncate">{lead.note}</div>
                              </div>

                              <div className="sm:col-span-2 text-[11px] text-slate-600 font-medium">
                                {lead.source}
                              </div>

                              <div className="sm:col-span-3 sm:text-right pt-1 sm:pt-0">
                                <span
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] font-semibold ${statusStyle}`}
                                >
                                  {lead.statusKey === 'booked' && (
                                    <CheckCircle2 className="w-3 h-3 shrink-0" />
                                  )}
                                  {lead.statusKey === 'manualNeeded' && (
                                    <AlertCircle className="w-3 h-3 shrink-0" />
                                  )}
                                  <span>{statusLabel}</span>
                                </span>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col gap-5">
                    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                        <div className="flex items-center gap-2 text-xs font-bold text-[#122526]">
                          <CalendarCheck className="w-4 h-4 text-[#43A4AA]" />
                          <span>{t.s3.calendarTitle}</span>
                        </div>
                        <span className="text-[11px] font-medium text-slate-500">
                          {t.s3.calendarProvider}
                        </span>
                      </div>

                      <div className="p-3.5 rounded-xl bg-[#EEF8F8] border border-[#57BBBD] space-y-1">
                        <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#122526]">
                          <span>{t.s3.calendarBookedTitle}</span>
                          <CheckCircle2 className="w-4 h-4 text-[#1F6B6F] shrink-0" />
                        </div>
                        <div className="text-xs font-mono tabular-nums font-bold text-[#1F6B6F]">
                          {t.s3.calendarBookedTime}
                        </div>
                        <div className="text-[11px] text-slate-600">{t.s3.calendarBookedMeta}</div>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-2.5 flex-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#122526] pb-2 border-b border-slate-100">
                        <AlertCircle className="w-4 h-4 text-[#FF9F1C]" />
                        <span>{t.s3.manualQueueTitle}</span>
                      </div>

                      <div className="p-3.5 rounded-xl bg-[#FF9F1C]/10 border border-[#FF9F1C]/40 space-y-1.5 text-xs">
                        <div className="font-bold text-[#122526]">{t.s3.manualQueueLead}</div>
                        <p className="text-[11px] text-slate-700 leading-relaxed">
                          {t.s3.manualQueueReason}
                        </p>
                        <div className="text-[11px] font-semibold text-[#122526] pt-0.5">
                          {t.s3.manualQueueAction}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {commSimStep === 5 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  <div className="lg:col-span-7 bg-[#122526] text-white rounded-2xl p-5 sm:p-6 space-y-4 border border-[#FF9F1C]">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#57BBBD]">
                        <Bell className="w-4 h-4" />
                        <span>{t.s3.followupTitle}</span>
                      </div>
                      <span className="font-mono tabular-nums text-[11px] text-slate-400">
                        {t.s3.chatMessages.msg5Time}
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-white/5 border border-white/15 text-xs sm:text-sm text-slate-100 leading-relaxed">
                      <div className="text-[11px] font-semibold text-[#57BBBD] mb-1">
                        {t.s3.chatSenderAi}
                      </div>
                      {t.s3.chatMessages.msg5Text}
                    </div>

                    <div className="space-y-2.5 text-xs text-slate-200 leading-relaxed pt-1">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#57BBBD] shrink-0 mt-0.5" />
                        <span>{t.s3.followupItem1}</span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#FF9F1C] shrink-0 mt-0.5" />
                        <span>{t.s3.followupItem2}</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#122526] pb-2.5 border-b border-slate-100">
                        <AlertCircle className="w-4 h-4 text-[#FF9F1C]" />
                        <span>{t.s3.manualQueueTitle}</span>
                      </div>

                      <div className="p-3.5 rounded-xl bg-[#FF9F1C]/10 border border-[#FF9F1C]/40 space-y-1.5 text-xs">
                        <div className="font-bold text-[#122526]">{t.s3.manualQueueLead}</div>
                        <p className="text-[11px] text-slate-700 leading-relaxed">
                          {t.s3.manualQueueReason}
                        </p>
                        <div className="text-[11px] font-semibold text-[#122526] pt-0.5">
                          {t.s3.manualQueueAction}
                        </div>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#EEF8F8] border border-[#57BBBD]/40 text-xs">
                      <div className="font-bold text-[#122526]">{t.s3.calendarBookedTitle}</div>
                      <div className="text-[11px] font-mono tabular-nums text-[#1F6B6F] mt-0.5">
                        {t.s3.calendarBookedTime}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Subtle System Preview Disclaimer */}
            <div className="mt-5 pt-4 border-t border-slate-200 text-[11px] text-slate-500 leading-relaxed">
              {t.s3.demoDisclaimer}
            </div>
          </div>

          {/* Section Footer */}
          <div className="pt-6 border-t border-slate-200/80">
            <p className="font-['Lilita_One'] text-lg sm:text-xl text-[#122526] text-center">
              {t.s3.footerLine}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SERVICE 4: TRACKING & MEASUREMENT
          Background: BLUE (#57BBBD)
          Features: Interactive Analytics Dashboard (E)
          ========================================================================= */}
      <section
        id="service-tracking"
        className="py-20 lg:py-28 bg-[#57BBBD] text-[#122526] border-t-2 border-[#122526]/10 relative"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="max-w-3xl mb-12 relative">
            {/* Cloud speech bubble placed cleanly above heading */}
            <div className="inline-flex mb-3.5 bg-[#122526] text-white px-3.5 py-1.5 rounded-2xl rounded-bl-none shadow-md border-2 border-white items-center gap-2 text-xs font-bold font-['Montserrat'] -rotate-1">
              <span className="text-[#FF9F1C]">📈</span>
              <span>{t.s4.bubble}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-[#122526] mb-3">
              {t.s4.heading}
            </h2>

            <p className="text-base sm:text-lg text-[#122526]/90 font-['Montserrat'] font-medium leading-relaxed">
              {t.s4.subtitle}
            </p>
            <HandDrawnUnderline color="#FF9F1C" className="w-44 h-3 mt-1" />
          </div>

          {/* INTERACTIVE EXPERIENCE E: 4 Distinct Business Metric Visualizations */}
          <div className="mb-14">
            <div className="rounded-[32px] p-5 sm:p-8 bg-[#122526] text-white shadow-2xl border-4 border-white font-['Montserrat']">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-3 mb-6">
                <div>
                  <span className="text-[10px] text-[#57BBBD] font-bold uppercase tracking-wider font-mono">
                    {t.s4.eyebrow}
                  </span>
                  <h3 className="font-['Lilita_One'] text-2xl text-white">
                    {t.s4.cardTitle}
                  </h3>
                </div>
                <span className="text-xs bg-[#FF9F1C] text-[#122526] px-3 py-1 rounded-full font-bold self-start sm:self-auto shrink-0">
                  {t.s4.cardBadge}
                </span>
              </div>

              {/* 2x2 Grid with 4 Distinct Visualization Types */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
                {/* A – Kosten pro Anfrage: Highlighted KPI + Budget/Lead Breakdown */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/15 flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-['Lilita_One'] text-xl text-white">
                      {t.s4.cardA.title}
                    </h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#57BBBD] bg-white/5 px-2.5 py-0.5 rounded-full border border-white/10 shrink-0">
                      {t.s4.demoTag}
                    </span>
                  </div>

                  {/* Highlighted KPI Box */}
                  <div className="p-4 rounded-2xl bg-[#EEF8F8]/10 border border-[#57BBBD]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="font-['Lilita_One'] text-4xl sm:text-5xl text-[#FF9F1C] leading-none">
                        {t.s4.cardA.mainValue}
                      </div>
                      <div className="text-xs text-slate-300 mt-1 font-medium">
                        {t.s4.cardA.mainSub}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="px-2.5 py-2 rounded-xl bg-white/5 border border-white/10">
                        <div className="text-[10px] text-slate-400">{t.s4.cardA.budgetLabel}</div>
                        <div className="text-xs font-bold text-white mt-0.5">
                          {t.s4.cardA.budgetVal}
                        </div>
                      </div>
                      <div className="px-2.5 py-2 rounded-xl bg-white/5 border border-white/10">
                        <div className="text-[10px] text-slate-400">{t.s4.cardA.leadsLabel}</div>
                        <div className="text-xs font-bold text-white mt-0.5">
                          {t.s4.cardA.leadsVal}
                        </div>
                      </div>
                      <div className="px-2.5 py-2 rounded-xl bg-[#57BBBD]/20 border border-[#57BBBD]/40">
                        <div className="text-[10px] text-[#57BBBD]">{t.s4.cardA.resultLabel}</div>
                        <div className="text-xs font-bold text-white mt-0.5">
                          {t.s4.cardA.resultVal}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-200 leading-relaxed">{t.s4.cardA.desc}</p>
                </div>

                {/* B – Conversion-Rate: Visual 2-Stage Conversion Funnel */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/15 flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-['Lilita_One'] text-xl text-white">
                      {t.s4.cardB.title}
                    </h4>
                    <span className="text-xs font-bold bg-[#57BBBD] text-[#122526] px-2.5 py-0.5 rounded-full shrink-0">
                      {t.s4.cardB.badge}
                    </span>
                  </div>

                  {/* Funnel Diagram */}
                  <div className="space-y-2 py-1">
                    <div className="w-full px-4 py-2.5 rounded-xl bg-white/15 border border-white/20 flex items-center justify-between text-xs">
                      <span className="text-slate-200 font-medium">{t.s4.cardB.visitorsLabel}</span>
                      <span className="font-['Lilita_One'] text-lg text-white">
                        {t.s4.cardB.visitorsVal}
                      </span>
                    </div>

                    <div className="flex items-center justify-center gap-2 text-[11px] font-bold text-[#FF9F1C] py-0.5">
                      <span>↓</span>
                      <span>{t.s4.cardB.funnelArrow}</span>
                      <span>↓</span>
                    </div>

                    <div className="w-[72%] sm:w-[62%] mx-auto px-4 py-2.5 rounded-xl bg-[#57BBBD] text-[#122526] flex items-center justify-between text-xs shadow-sm">
                      <span className="font-bold">{t.s4.cardB.leadsLabel}</span>
                      <span className="font-['Lilita_One'] text-lg text-[#122526]">
                        {t.s4.cardB.leadsVal}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-200 leading-relaxed">{t.s4.cardB.desc}</p>
                </div>

                {/* C – Qualität der Anfragen: Segmented Split Bar (Passend vs. Nicht passend) */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/15 flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-['Lilita_One'] text-xl text-white">
                      {t.s4.cardC.title}
                    </h4>
                    <span className="text-xs font-bold bg-[#57BBBD] text-[#122526] px-2.5 py-0.5 rounded-full shrink-0">
                      {t.s4.cardC.badge}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {/* Segmented 60/40 Distribution Bar */}
                    <div className="w-full h-4 rounded-full bg-white/10 overflow-hidden flex border border-white/15">
                      <div
                        className="h-full bg-[#57BBBD]"
                        style={{ width: '60%' }}
                        aria-label={t.s4.cardC.fitLabel}
                      />
                      <div
                        className="h-full bg-white/20"
                        style={{ width: '40%' }}
                        aria-label={t.s4.cardC.unfitLabel}
                      />
                    </div>

                    {/* Two Clear Segments */}
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-[#57BBBD]/15 border border-[#57BBBD]/50">
                        <div className="text-[11px] font-bold text-[#57BBBD] uppercase">
                          {t.s4.cardC.fitLabel}
                        </div>
                        <div className="font-bold text-white mt-0.5">{t.s4.cardC.fitVal}</div>
                      </div>
                      <div className="p-3 rounded-xl bg-white/5 border border-white/15">
                        <div className="text-[11px] font-bold text-slate-400 uppercase">
                          {t.s4.cardC.unfitLabel}
                        </div>
                        <div className="font-bold text-slate-300 mt-0.5">{t.s4.cardC.unfitVal}</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xs text-slate-200 leading-relaxed">{t.s4.cardC.desc}</p>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{t.s4.cardC.note}</p>
                  </div>
                </div>

                {/* D – Umsatzpotenzial und Ergebnisse: 4-Stage Horizontal Sales Funnel */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/15 flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-['Lilita_One'] text-xl text-white">
                      {t.s4.cardD.title}
                    </h4>
                    <span className="text-xs font-bold bg-[#FF9F1C] text-[#122526] px-2.5 py-0.5 rounded-full shrink-0">
                      {t.s4.cardD.badge}
                    </span>
                  </div>

                  {/* 4-Stage Pipeline Bars */}
                  <div className="space-y-2">
                    {t.s4.cardD.stages.map((stage, idx) => {
                      const widths = ['100%', '72%', '54%', '38%'];
                      const isLast = idx === 3;
                      return (
                        <div key={idx} className="flex items-center gap-3 text-xs">
                          <div className="flex-1 bg-white/5 rounded-xl overflow-hidden border border-white/10">
                            <div
                              className={`px-3 py-1.5 flex items-center justify-between gap-2 ${
                                isLast
                                  ? 'bg-[#FF9F1C] text-[#122526] font-bold'
                                  : idx === 1
                                  ? 'bg-[#57BBBD]/35 text-white'
                                  : idx === 2
                                  ? 'bg-[#57BBBD]/55 text-white'
                                  : 'bg-white/15 text-white'
                              }`}
                              style={{ width: widths[idx] }}
                            >
                              <span className="font-['Lilita_One'] text-sm shrink-0">
                                {stage.count}
                              </span>
                            </div>
                          </div>
                          <span className="w-40 sm:w-44 text-[11px] text-slate-200 font-medium shrink-0">
                            {stage.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <p className="text-xs text-slate-200 leading-relaxed">{t.s4.cardD.desc}</p>
                </div>
              </div>

              <div className="text-[11px] text-slate-400 leading-relaxed">{t.s4.footnote}</div>
            </div>
          </div>

          {/* Section Footer */}
          <div className="pt-6 border-t border-[#122526]/15">
            <p className="font-['Lilita_One'] text-lg sm:text-xl text-[#122526] text-center">
              {t.s4.footerLine}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SERVICE 5: CONTINUOUS OPTIMIZATION
          Background: LIGHT (#F8F8F8)
          Features: Interactive Optimization Loop (F)
          ========================================================================= */}
      <section
        id="service-optimization"
        className="py-20 lg:py-28 bg-[#F8F8F8] text-[#122526] border-t-2 border-slate-200/80 relative"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="max-w-3xl mb-12 relative">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-[#122526] mb-3">
              {t.s5.heading}
            </h2>

            <p className="text-base sm:text-lg text-[#122526]/85 font-['Montserrat'] font-medium leading-relaxed">
              {t.s5.subtitle}
            </p>
            <HandDrawnUnderline color="#FF9F1C" className="w-44 h-3 mt-1" />
          </div>

          {/* INTERACTIVE EXPERIENCE F: Selectable Optimization Loop */}
          <div className="mb-14">
            <div className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-4 font-['Montserrat']">
              {t.s5.intro}
            </div>

            {/* 4 Stage Selector Buttons (Lighter gray active background matching Section 2) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 font-['Montserrat']">
              {t.s5.stages.map((stage) => (
                <button
                  type="button"
                  key={stage.id}
                  onClick={() => setOptStage(stage.id)}
                  className={`p-4 rounded-2xl text-left transition-all cursor-pointer border-2 ${
                    optStage === stage.id
                      ? 'bg-[#F1F3F5] text-gray-900 border-slate-400 shadow-sm -translate-y-0.5'
                      : 'bg-white/95 text-gray-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div
                    className={`text-xs font-bold ${
                      optStage === stage.id ? 'text-gray-950 font-extrabold' : 'text-gray-800'
                    } mb-0.5`}
                  >
                    {stage.num}
                  </div>
                  <div className="font-['Lilita_One'] text-lg text-gray-900">{stage.title}</div>
                  <div className="text-[11px] text-gray-500">{stage.desc}</div>
                </button>
              ))}
            </div>

            {/* Dynamic Stage Display Card */}
            <div className="bg-white p-6 sm:p-8 rounded-[32px] border-2 border-slate-200/90 shadow-md font-['Montserrat']">
              {optStage === 'analysieren' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-7 space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      {t.s5.phaseLabels[0]}
                    </span>
                    <h3 className="font-['Lilita_One'] text-2xl text-[#122526]">
                      {t.s5.details.analysieren.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {t.s5.details.analysieren.desc}
                    </p>
                  </div>
                  <div className="md:col-span-5 bg-[#F8F9FA] p-5 rounded-2xl border border-slate-200 text-xs">
                    <div className="font-bold text-gray-900 mb-1">
                      {t.s5.details.analysieren.boxTitle}
                    </div>
                    <ul className="space-y-1 text-gray-600 list-disc pl-4">
                      {t.s5.details.analysieren.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {optStage === 'anpassen' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-7 space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      {t.s5.phaseLabels[1]}
                    </span>
                    <h3 className="font-['Lilita_One'] text-2xl text-[#122526]">
                      {t.s5.details.anpassen.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {t.s5.details.anpassen.desc}
                    </p>
                  </div>
                  <div className="md:col-span-5 bg-[#F8F9FA] p-5 rounded-2xl border border-slate-200 text-xs">
                    <div className="font-bold text-gray-900 mb-1">
                      {t.s5.details.anpassen.boxTitle}
                    </div>
                    <ul className="space-y-1 text-gray-600 list-disc pl-4">
                      {t.s5.details.anpassen.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {optStage === 'messen' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-7 space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      {t.s5.phaseLabels[2]}
                    </span>
                    <h3 className="font-['Lilita_One'] text-2xl text-[#122526]">
                      {t.s5.details.messen.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {t.s5.details.messen.desc}
                    </p>
                  </div>
                  <div className="md:col-span-5 bg-[#F8F9FA] p-5 rounded-2xl border border-slate-200 text-xs">
                    <div className="font-bold text-gray-900 mb-1">
                      {t.s5.details.messen.boxTitle}
                    </div>
                    <ul className="space-y-1 text-gray-600 list-disc pl-4">
                      {t.s5.details.messen.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {optStage === 'verfeinern' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-7 space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      {t.s5.phaseLabels[3]}
                    </span>
                    <h3 className="font-['Lilita_One'] text-2xl text-[#122526]">
                      {t.s5.details.verfeinern.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {t.s5.details.verfeinern.desc}
                    </p>
                  </div>
                  <div className="md:col-span-5 bg-[#F8F9FA] p-5 rounded-2xl border border-slate-200 text-xs">
                    <div className="font-bold text-gray-900 mb-1">
                      {t.s5.details.verfeinern.boxTitle}
                    </div>
                    <p className="text-gray-600">{t.s5.details.verfeinern.text}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Section Footer */}
          <div className="pt-6 border-t border-slate-200/80">
            <p className="font-['Lilita_One'] text-lg sm:text-xl text-[#122526] text-center">
              {t.s5.footerLine}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: HOW THE SERVICES WORK TOGETHER
          Background: BLUE (#57BBBD)
          Features: Connected Visual Ecosystem with Feedback Loop
          ========================================================================= */}
      <section
        id="services-interplay"
        className="py-20 lg:py-28 bg-[#57BBBD] text-[#122526] border-t-2 border-[#122526]/10 relative"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-[#122526] mb-3">
              {t.s6.heading}
            </h2>

            <p className="text-base sm:text-lg text-[#122526]/90 font-['Montserrat'] font-medium">
              {t.s6.subtitle}
            </p>
          </div>

          {/* Connected System Architecture with Feedback Loop */}
          <div className="rounded-[36px] p-6 sm:p-10 bg-white border-4 border-white shadow-2xl mb-12 relative overflow-hidden">
            <div className="text-xs font-bold uppercase tracking-wider text-[#1F6B6F] mb-6 text-center font-['Montserrat']">
              {t.s6.eyebrow}
            </div>

            {/* Linear Steps 1 to 5 */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 font-['Montserrat'] mb-8">
              <div className="p-4 rounded-2xl bg-[#EEF8F8] border border-[#57BBBD]/30 text-center flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold text-[#57BBBD] uppercase mb-1">
                    {t.s6.modules[0].step}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#57BBBD]/25 text-[#1F6B6F] flex items-center justify-center mx-auto mb-2 text-lg">
                    🔍
                  </div>
                  <div className="font-['Lilita_One'] text-lg text-[#122526] mb-1">
                    {t.s6.modules[0].title}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {t.s6.modules[0].desc}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#EEF8F8] border border-[#57BBBD]/30 text-center flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold text-[#FF9F1C] uppercase mb-1">
                    {t.s6.modules[1].step}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#FF9F1C]/25 text-[#122526] flex items-center justify-center mx-auto mb-2 text-lg">
                    🖥️
                  </div>
                  <div className="font-['Lilita_One'] text-lg text-[#122526] mb-1">
                    {t.s6.modules[1].title}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {t.s6.modules[1].desc}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#EEF8F8] border border-[#57BBBD]/30 text-center flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold text-[#43A4AA] uppercase mb-1">
                    {t.s6.modules[2].step}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#57BBBD]/25 text-[#1F6B6F] flex items-center justify-center mx-auto mb-2 text-lg">
                    📊
                  </div>
                  <div className="font-['Lilita_One'] text-lg text-[#122526] mb-1">
                    {t.s6.modules[2].title}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {t.s6.modules[2].desc}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#EEF8F8] border border-[#57BBBD]/30 text-center flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold text-[#122526] uppercase mb-1">
                    {t.s6.modules[3].step}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#122526] text-white flex items-center justify-center mx-auto mb-2 text-lg">
                    💬
                  </div>
                  <div className="font-['Lilita_One'] text-lg text-[#122526] mb-1">
                    {t.s6.modules[3].title}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {t.s6.modules[3].desc}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#EEF8F8] border border-[#57BBBD]/30 text-center flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold text-[#FF9F1C] uppercase mb-1">
                    {t.s6.modules[4].step}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#57BBBD]/25 text-[#1F6B6F] flex items-center justify-center mx-auto mb-2 text-lg">
                    ⚙️
                  </div>
                  <div className="font-['Lilita_One'] text-lg text-[#122526] mb-1">
                    {t.s6.modules[4].title}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {t.s6.modules[4].desc}
                  </p>
                </div>
              </div>
            </div>

            {/* VISUAL FEEDBACK LOOP ARCHITECTURE */}
            <div className="p-5 rounded-2xl bg-[#EEF8F8] border-2 border-[#57BBBD] flex flex-col sm:flex-row items-center justify-between gap-4 font-['Montserrat']">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#57BBBD] flex items-center justify-center text-[#122526] shrink-0 shadow-sm">
                  <RotateCcw className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#1F6B6F] uppercase tracking-wider flex items-center gap-2">
                    <span>{t.s6.feedbackTitle}</span>
                    <span className="w-2 h-2 rounded-full bg-[#FF9F1C] animate-pulse" />
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{t.s6.feedbackDesc}</p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#122526] bg-white px-3.5 py-2 rounded-xl border border-slate-200 shrink-0 shadow-xs">
                {t.s6.feedbackBadge}
              </span>
            </div>
          </div>

          {/* Modular Flexibility Callout */}
          <div className="p-5 rounded-2xl bg-white/95 border-2 border-white text-center max-w-2xl mx-auto shadow-md">
            <p className="text-xs sm:text-sm text-[#122526] font-['Montserrat'] font-medium leading-relaxed">
              <strong>{t.s6.flexibilityStrong}</strong>
              {t.s6.flexibilityRest}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
