import React from 'react';
import { BizKavachLogo, DemoBadge } from '../components/SharedUI';
import { COPY } from '../i18n';
import { useAppStore } from '../store';
import { Language } from '../types';

export const WelcomeScreen: React.FC = () => {
  const { state, setLanguage, navigate } = useAppStore();
  const t = COPY[state.language];

  const langOptions: {
    code: Language;
    primary: string;
    secondary: string;
    isDevanagari?: boolean;
  }[] = [
    { code: 'hi', primary: 'हिंदी', secondary: 'Hindi', isDevanagari: true },
    { code: 'mr', primary: 'मराठी', secondary: 'Marathi', isDevanagari: true },
    { code: 'en', primary: 'English', secondary: 'अंग्रेज़ी', isDevanagari: false },
  ];

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-between">
      {/* Paytm-style Navy Top Band */}
      <div className="bg-primary text-on-primary px-4 pt-4 pb-14 md:pb-16 rounded-b-xl">
        <div className="max-w-lg mx-auto">
          <header className="flex items-center justify-between gap-2 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-md bg-surface-card flex items-center justify-center shrink-0">
                <BizKavachLogo size={24} />
              </div>
              <div>
                <span className="font-headline text-headline-md text-on-primary block leading-tight">
                  BizKavach
                </span>
                <span className="font-label text-label-sm text-accent-cyan">{t.tagline}</span>
              </div>
            </div>
            <DemoBadge />
          </header>

          <div className="flex flex-col gap-1">
            <h1 className="font-body text-screen-title-mobile md:text-screen-title text-on-primary text-balance">
              {t.welcomeHeading}
            </h1>
            <p className="font-body text-body-md text-primary-container text-pretty">
              {t.welcomeSub}
            </p>
          </div>
        </div>
      </div>

      {/* Overlapping White Language Card */}
      <main className="flex-1 w-full max-w-lg mx-auto px-4 -mt-8 flex flex-col gap-4">
        <section
          aria-labelledby="lang-label"
          className="bg-surface-card rounded-md p-4 md:p-6 shadow-sm flex flex-col gap-3"
        >
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]" aria-hidden="true">
              translate
            </span>
            <h2 id="lang-label" className="font-headline text-headline-md text-on-surface">
              भाषा चुनें / Choose Language
            </h2>
          </div>

          <div className="flex flex-col gap-2" role="radiogroup" aria-label="Language selection">
            {langOptions.map((opt) => {
              const active = state.language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setLanguage(opt.code)}
                  className={`min-h-[52px] px-4 rounded-md flex items-center justify-between gap-3 transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-primary-container text-on-primary-container'
                      : 'bg-surface text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`${opt.isDevanagari ? 'font-body' : 'font-headline'} text-body-lg`}
                    >
                      {opt.primary}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      {opt.secondary}
                    </span>
                  </div>
                  <span
                    className={`material-symbols-outlined text-[22px] ${
                      active ? 'text-primary material-symbols-filled' : 'text-outline'
                    }`}
                    aria-hidden="true"
                  >
                    {active ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      {/* Primary CTA */}
      <footer className="w-full max-w-lg mx-auto px-4 py-5 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg transition-opacity duration-150 hover:opacity-95 cursor-pointer"
        >
          <span>{t.startBtn}</span>
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
        <div className="flex items-center justify-center gap-4 pt-1">
          <p className="font-body text-label-sm text-on-surface-variant text-center">
            {t.disclaimerWelcome}
          </p>
        </div>
      </footer>
    </div>
  );
};
