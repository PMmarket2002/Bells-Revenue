import React, { useState, useEffect } from 'react';
import { CheckCircle2, Mail, Phone, AlertCircle, Copy, Check } from 'lucide-react';
import { Language } from '../i18n';

interface ContactFormProps {
  language: Language;
  selectedPackage: 'BASIC' | 'ADVANCED' | 'PREMIUM' | 'Allgemeine Anfrage';
  onPrivacyClick: () => void;
}

const CONTACT_EMAIL = 'pascal@bellsrevenue.com';
const CONTACT_PHONE_DISPLAY = '+386 40 304 799';
const CONTACT_PHONE_HREF = 'tel:+38640304799';
const CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim();

const COPY: Record<
  Language,
  {
    heading: string;
    subtitle: string;
    generalOptionLabel: string;
    errors: {
      name: string;
      company: string;
      emailRequired: string;
      emailInvalid: string;
      privacy: string;
      submitFailed: string;
    };
    submitted: {
      title: string;
      bodyBefore: string;
      bodyAfter: string;
      resetButton: string;
    };
    fallback: {
      title: string;
      desc: string;
      labelName: string;
      labelCompany: string;
      labelEmail: string;
      labelPhoneWeb: string;
      labelPackage: string;
      labelMessage: string;
      sendEmailCta: string;
      copied: string;
      copyText: string;
      callDirect: string;
      editDetails: string;
      subjectPrefix: string;
    };
    form: {
      directEmailLink: string;
      nameLabel: string;
      namePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      extraLabel: string;
      optionalTag: string;
      extraPlaceholder: string;
      packageLabel: string;
      messageLabel: string;
      messagePlaceholder: string;
      privacyBefore: string;
      privacyLink: string;
      privacyAfter: string;
      submitting: string;
      submitCta: string;
    };
  }
> = {
  de: {
    heading: 'Kostenloses Erstgespräch anfragen.',
    subtitle:
      'Schildern Sie kurz Ihren Betrieb und Ihre Region – wir prüfen unverbindlich, wie eine sinnvolle Umsetzung aussehen kann.',
    generalOptionLabel: 'Allgemeine Anfrage',
    errors: {
      name: 'Bitte Ihren Namen angeben.',
      company: 'Bitte Ihren Betrieb bzw. Firmennamen angeben.',
      emailRequired: 'Bitte Ihre E-Mail-Adresse angeben.',
      emailInvalid: 'Bitte eine gültige E-Mail-Adresse eingeben.',
      privacy: 'Bitte stimmen Sie der Datenschutzerklärung zu.',
      submitFailed:
        'Die automatische Übermittlung hat gerade nicht geklappt. Bitte senden Sie Ihre Anfrage direkt per E-Mail an pascal@bellsrevenue.com oder rufen Sie kurz an.',
    },
    submitted: {
      title: 'Anfrage erfolgreich übermittelt!',
      bodyBefore: 'Vielen Dank, ',
      bodyAfter: '. Wir haben Ihre Angaben erhalten und melden uns verlässlich bei Ihnen.',
      resetButton: 'Weitere Anfrage senden',
    },
    fallback: {
      title: 'Ihre Anfrage ist vorbereitet',
      desc: 'Der direkte Formular-Endpunkt ist noch nicht hinterlegt. Senden Sie Ihre geprüften Angaben mit einem Klick über Ihr E-Mail-Programm ab – so geht nichts verloren:',
      labelName: 'Name:',
      labelCompany: 'Betrieb:',
      labelEmail: 'E-Mail:',
      labelPhoneWeb: 'Telefon / Website:',
      labelPackage: 'Paket:',
      labelMessage: 'Nachricht:',
      sendEmailCta: 'Jetzt per E-Mail senden',
      copied: 'Kopiert',
      copyText: 'Text kopieren',
      callDirect: 'Direkt anrufen:',
      editDetails: 'Angaben bearbeiten',
      subjectPrefix: 'Kostenloses Erstgespräch',
    },
    form: {
      directEmailLink: 'Direkt per E-Mail öffnen',
      nameLabel: 'Name',
      namePlaceholder: 'Ihr Vor- und Nachname',
      companyLabel: 'Unternehmen',
      companyPlaceholder: 'Name Ihres Betriebs',
      emailLabel: 'E-Mail-Adresse',
      emailPlaceholder: 'name@ihr-betrieb.at',
      extraLabel: 'Telefon oder Website',
      optionalTag: '(optional)',
      extraPlaceholder: '0664 ... oder www.ihr-betrieb.at',
      packageLabel: 'Gewünschtes Paket',
      messageLabel: 'Kurze Nachricht',
      messagePlaceholder: 'Welche Region betreuen Sie und worauf liegt Ihr Schwerpunkt?',
      privacyBefore: 'Ich stimme der Datenverarbeitung gemäß ',
      privacyLink: 'Datenschutzerklärung',
      privacyAfter: ' zu.',
      submitting: 'Wird übermittelt...',
      submitCta: 'Kostenloses Erstgespräch anfragen',
    },
  },
  si: {
    heading: 'Zahtevajte brezplačni uvodni posvet.',
    subtitle:
      'Na kratko opišite svoje podjetje in regijo – neobvezujoče bomo preverili, kakšna rešitev bi bila za vas najbolj smiselna.',
    generalOptionLabel: 'Splošno povpraševanje',
    errors: {
      name: 'Prosimo, vnesite svoje ime.',
      company: 'Prosimo, vnesite ime vašega podjetja.',
      emailRequired: 'Prosimo, vnesite svoj e-poštni naslov.',
      emailInvalid: 'Prosimo, vnesite veljaven e-poštni naslov.',
      privacy: 'Prosimo, potrdite soglasje s politiko zasebnosti.',
      submitFailed:
        'Samodejno pošiljanje trenutno ni uspelo. Prosimo, pošljite povpraševanje neposredno na pascal@bellsrevenue.com ali nas pokličite.',
    },
    submitted: {
      title: 'Povpraševanje uspešno poslano!',
      bodyBefore: 'Hvala, ',
      bodyAfter: '. Vaše podatke smo prejeli in vam bomo zanesljivo odgovorili.',
      resetButton: 'Pošljite novo povpraševanje',
    },
    fallback: {
      title: 'Vaše povpraševanje je pripravljeno',
      desc: 'Neposreden strežniški vmesnik obrazca še ni povezan. Svoje preverjene podatke pošljite z enim klikom prek svojega e-poštnega programa:',
      labelName: 'Ime:',
      labelCompany: 'Podjetje:',
      labelEmail: 'E-pošta:',
      labelPhoneWeb: 'Telefon / spletna stran:',
      labelPackage: 'Paket:',
      labelMessage: 'Sporočilo:',
      sendEmailCta: 'Pošljite po e-pošti',
      copied: 'Kopirano',
      copyText: 'Kopiraj besedilo',
      callDirect: 'Pokličite neposredno:',
      editDetails: 'Uredi podatke',
      subjectPrefix: 'Brezplačni uvodni posvet',
    },
    form: {
      directEmailLink: 'Odprite neposredno v e-pošti',
      nameLabel: 'Ime in priimek',
      namePlaceholder: 'Vaše ime in priimek',
      companyLabel: 'Podjetje',
      companyPlaceholder: 'Ime vašega podjetja',
      emailLabel: 'E-poštni naslov',
      emailPlaceholder: 'ime@vase-podjetje.si',
      extraLabel: 'Telefon ali spletna stran',
      optionalTag: '(neobvezno)',
      extraPlaceholder: '040 ... ali www.vase-podjetje.si',
      packageLabel: 'Želeni paket',
      messageLabel: 'Kratko sporočilo',
      messagePlaceholder: 'Katero regijo pokrivate in na katere storitve se osredotočate?',
      privacyBefore: 'Strinjam se z obdelavo podatkov v skladu s ',
      privacyLink: 'politiko varstva osebnih podatkov',
      privacyAfter: '.',
      submitting: 'Pošiljanje...',
      submitCta: 'Zahtevajte brezplačni uvodni posvet',
    },
  },
};

export const ContactForm: React.FC<ContactFormProps> = ({
  language,
  selectedPackage,
  onPrivacyClick,
}) => {
  const t = COPY[language];

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    contactOrWebsite: '',
    interest: selectedPackage,
    message: '',
    privacyAccepted: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [fallbackReady, setFallbackReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, interest: selectedPackage }));
  }, [selectedPackage]);

  const getInterestDisplayLabel = (pkg: typeof formData.interest) =>
    pkg === 'Allgemeine Anfrage' ? t.generalOptionLabel : pkg;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = t.errors.name;
    if (!formData.company.trim()) errs.company = t.errors.company;
    if (!formData.email.trim()) {
      errs.email = t.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = t.errors.emailInvalid;
    }
    if (!formData.privacyAccepted) {
      errs.privacyAccepted = t.errors.privacy;
    }
    return errs;
  };

  const buildMailtoHref = () => {
    const interestDisplay = getInterestDisplayLabel(formData.interest);
    const subject = `${t.fallback.subjectPrefix} (${interestDisplay}) – ${formData.company}`;
    const bodyLines = [
      `${t.fallback.labelName} ${formData.name}`,
      `${t.fallback.labelCompany} ${formData.company}`,
      `${t.fallback.labelEmail} ${formData.email}`,
      formData.contactOrWebsite ? `${t.fallback.labelPhoneWeb} ${formData.contactOrWebsite}` : null,
      `${t.fallback.labelPackage} ${interestDisplay}`,
      formData.message ? `\n${t.fallback.labelMessage}\n${formData.message}` : null,
    ].filter(Boolean);

    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      bodyLines.join('\n')
    )}`;
  };

  const handleCopyDetails = async () => {
    const interestDisplay = getInterestDisplayLabel(formData.interest);
    const summary = [
      `${t.fallback.labelName} ${formData.name}`,
      `${t.fallback.labelCompany} ${formData.company}`,
      `${t.fallback.labelEmail} ${formData.email}`,
      formData.contactOrWebsite ? `${t.fallback.labelPhoneWeb} ${formData.contactOrWebsite}` : '',
      `${t.fallback.labelPackage} ${interestDisplay}`,
      formData.message ? `${t.fallback.labelMessage} ${formData.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});

    if (!CONTACT_ENDPOINT) {
      // Honest handling: do NOT show fake server success when no backend endpoint is configured
      setFallbackReady(true);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          company: formData.company.trim(),
          email: formData.email.trim(),
          contactOrWebsite: formData.contactOrWebsite.trim(),
          interest: formData.interest,
          message: formData.message.trim(),
          language,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setSubmitted(true);
      setFallbackReady(false);
    } catch {
      setSubmitError(t.errors.submitFailed);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setFallbackReady(false);
    setSubmitError(null);
    setFormData({
      name: '',
      company: '',
      email: '',
      contactOrWebsite: '',
      interest: selectedPackage,
      message: '',
      privacyAccepted: false,
    });
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-[#57BBBD] text-[#122526] relative overflow-hidden border-t-4 border-[#122526]/10"
    >
      {/* Decorative Swoop elements */}
      <div
        className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/20 blur-2xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#122526]/10 blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[760px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-[#122526] mb-3">
            {t.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#122526]/90 font-['Montserrat']">
            {t.subtitle}
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-[36px] p-6 sm:p-10 shadow-2xl border-2 border-white">

          {submitted ? (
            <div className="text-center py-6">
              <div className="w-14 h-14 rounded-full bg-[#57BBBD]/20 text-[#1F6B6F] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-[#43A4AA]" />
              </div>
              <h3 className="font-['Lilita_One'] text-2xl text-[#122526] mb-2">
                {t.submitted.title}
              </h3>
              <p className="text-sm text-[#122526]/85 font-['Montserrat'] mb-6 max-w-sm mx-auto">
                {t.submitted.bodyBefore}
                {formData.name}
                {t.submitted.bodyAfter}
              </p>

              <button
                type="button"
                onClick={resetForm}
                className="btn-swoop-outline !text-xs !py-2 !px-5"
              >
                {t.submitted.resetButton}
              </button>
            </div>
          ) : fallbackReady ? (
            <div className="py-4 space-y-5 font-['Montserrat']">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-[#EEF8F8] text-[#1F6B6F] flex items-center justify-center mx-auto mb-3 border border-[#57BBBD]/40">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="font-['Lilita_One'] text-2xl text-[#122526] mb-2">
                  {t.fallback.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#122526]/80 max-w-md mx-auto leading-relaxed">
                  {t.fallback.desc}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F8F8F8] border border-slate-200 text-xs text-slate-700 space-y-1">
                <div>
                  <strong>{t.fallback.labelName}</strong> {formData.name}
                </div>
                <div>
                  <strong>{t.fallback.labelCompany}</strong> {formData.company}
                </div>
                <div>
                  <strong>{t.fallback.labelEmail}</strong> {formData.email}
                </div>
                {formData.contactOrWebsite && (
                  <div>
                    <strong>{t.fallback.labelPhoneWeb}</strong> {formData.contactOrWebsite}
                  </div>
                )}
                <div>
                  <strong>{t.fallback.labelPackage}</strong> {getInterestDisplayLabel(formData.interest)}
                </div>
                {formData.message && (
                  <div>
                    <strong>{t.fallback.labelMessage}</strong> {formData.message}
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={buildMailtoHref()}
                  className="btn-swoop-primary flex-1 !text-sm !py-3 text-center"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  <span>{t.fallback.sendEmailCta}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyDetails}
                  className="btn-swoop-outline !text-sm !py-3 !px-5 flex items-center justify-center gap-2"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? t.fallback.copied : t.fallback.copyText}</span>
                </button>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#122526] hover:text-[#43A4AA]"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>
                    {t.fallback.callDirect} {CONTACT_PHONE_DISPLAY}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => setFallbackReady(false)}
                  className="underline hover:text-[#122526] cursor-pointer"
                >
                  {t.fallback.editDetails}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">

              {submitError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-2xl bg-[#FFF6EB] border border-[#FF9F1C] text-xs text-[#122526] flex items-start gap-2.5 font-['Montserrat']"
                >
                  <AlertCircle className="w-4 h-4 text-[#FF9F1C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold mb-1">{submitError}</p>
                    <a href={buildMailtoHref()} className="underline font-bold">
                      {t.form.directEmailLink} ({CONTACT_EMAIL})
                    </a>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#122526] mb-1.5 font-['Montserrat']"
                  >
                    {t.form.nameLabel} <span className="text-[#FF9F1C]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={t.form.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full px-4 py-3 rounded-2xl bg-[#F8F8F8] border ${
                      errors.name ? 'border-[#FF9F1C]' : 'border-slate-200 focus:border-[#57BBBD]'
                    } text-sm text-[#122526] outline-none transition-all`}
                  />
                  {errors.name && (
                    <p className="text-xs text-[#b45309] font-semibold mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-bold uppercase tracking-wider text-[#122526] mb-1.5 font-['Montserrat']"
                  >
                    {t.form.companyLabel} <span className="text-[#FF9F1C]">*</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder={t.form.companyPlaceholder}
                    aria-invalid={Boolean(errors.company)}
                    className={`w-full px-4 py-3 rounded-2xl bg-[#F8F8F8] border ${
                      errors.company
                        ? 'border-[#FF9F1C]'
                        : 'border-slate-200 focus:border-[#57BBBD]'
                    } text-sm text-[#122526] outline-none transition-all`}
                  />
                  {errors.company && (
                    <p className="text-xs text-[#b45309] font-semibold mt-1">{errors.company}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-wider text-[#122526] mb-1.5 font-['Montserrat']"
                  >
                    {t.form.emailLabel} <span className="text-[#FF9F1C]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t.form.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-4 py-3 rounded-2xl bg-[#F8F8F8] border ${
                      errors.email ? 'border-[#FF9F1C]' : 'border-slate-200 focus:border-[#57BBBD]'
                    } text-sm text-[#122526] outline-none transition-all`}
                  />
                  {errors.email && (
                    <p className="text-xs text-[#b45309] font-semibold mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-extra"
                    className="block text-xs font-bold uppercase tracking-wider text-[#122526] mb-1.5 font-['Montserrat']"
                  >
                    {t.form.extraLabel}{' '}
                    <span className="text-slate-400 font-normal">{t.form.optionalTag}</span>
                  </label>
                  <input
                    id="contact-extra"
                    name="contactOrWebsite"
                    type="text"
                    value={formData.contactOrWebsite}
                    onChange={(e) =>
                      setFormData({ ...formData, contactOrWebsite: e.target.value })
                    }
                    placeholder={t.form.extraPlaceholder}
                    className="w-full px-4 py-3 rounded-2xl bg-[#F8F8F8] border border-slate-200 focus:border-[#57BBBD] text-sm text-[#122526] outline-none transition-all"
                  />
                </div>
              </div>

              {/* Package selector */}
              <div>
                <div className="block text-xs font-bold uppercase tracking-wider text-[#122526] mb-1.5 font-['Montserrat']">
                  {t.form.packageLabel}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['BASIC', 'ADVANCED', 'PREMIUM', 'Allgemeine Anfrage'] as const).map(
                    (pkg) => (
                      <button
                        key={pkg}
                        type="button"
                        onClick={() => setFormData({ ...formData, interest: pkg })}
                        className={`py-2.5 px-2.5 rounded-xl text-xs font-semibold transition-all text-center cursor-pointer border ${
                          formData.interest === pkg
                            ? 'bg-[#122526] text-white border-[#122526]'
                            : 'bg-[#F8F8F8] text-slate-700 border-slate-200 hover:border-[#57BBBD]'
                        }`}
                      >
                        {pkg === 'Allgemeine Anfrage' ? t.generalOptionLabel : pkg}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Short message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-wider text-[#122526] mb-1.5 font-['Montserrat']"
                >
                  {t.form.messageLabel}{' '}
                  <span className="text-slate-400 font-normal">{t.form.optionalTag}</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={t.form.messagePlaceholder}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#F8F8F8] border border-slate-200 focus:border-[#57BBBD] text-sm text-[#122526] outline-none resize-none transition-all"
                />
              </div>

              {/* Privacy checkbox */}
              <div>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.privacyAccepted}
                    onChange={(e) =>
                      setFormData({ ...formData, privacyAccepted: e.target.checked })
                    }
                    className="mt-1 w-4 h-4 rounded text-[#FF9F1C] border-slate-300 focus:ring-[#FF9F1C]"
                  />
                  <span className="text-xs text-slate-600 font-['Montserrat'] leading-relaxed">
                    {t.form.privacyBefore}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        onPrivacyClick();
                      }}
                      className="text-[#1F6B6F] font-semibold underline hover:text-[#122526] cursor-pointer"
                    >
                      {t.form.privacyLink}
                    </button>
                    {t.form.privacyAfter}
                  </span>
                </label>
                {errors.privacyAccepted && (
                  <p className="text-xs text-[#b45309] font-semibold mt-1">
                    {errors.privacyAccepted}
                  </p>
                )}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-swoop-primary w-full !text-base !py-3.5 shadow-lg"
              >
                {isSubmitting ? t.form.submitting : t.form.submitCta}
              </button>

              {/* Direct Contact Alternatives */}
              <div className="pt-2 text-center text-xs text-slate-500 font-['Montserrat'] flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-[#122526] underline underline-offset-2"
                >
                  {CONTACT_EMAIL}
                </a>
                <span>·</span>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="hover:text-[#122526] underline underline-offset-2"
                >
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};

