import React from 'react';
import { DemoBadge, LanguageSwitch } from '../components/SharedUI';
import { COPY } from '../i18n';
import { useAppStore } from '../store';

export const ClaimSubmittedScreen: React.FC = () => {
  const { state, navigate } = useAppStore();
  const t = COPY[state.language];

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-between">
      <div>
        {/* Paytm-style Navy Success Header */}
        <div className="bg-primary text-on-primary px-4 lg:px-8 pt-3 lg:pt-6 pb-12 rounded-b-xl lg:rounded-none">
          <div className="max-w-3xl mx-auto">
            <header className="flex items-center justify-between gap-2 mb-4">
              <span className="font-headline text-headline-md text-on-primary lg:hidden">
                BizKavach
              </span>
              <div className="flex items-center gap-2 ml-auto">
                <LanguageSwitch />
                <div className="lg:hidden">
                  <DemoBadge />
                </div>
              </div>
            </header>

            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-14 h-14 rounded-full bg-brand-success text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined material-symbols-filled text-[32px]">
                  check_circle
                </span>
              </div>
              <h1 className="font-headline text-screen-title-mobile lg:text-screen-title text-on-primary">
                {t.claimSubmittedTitle}
              </h1>
              <p className="font-label text-label-sm text-primary-container tabular-nums">
                {state.lastSubmittedClaimId} · 11 Dec 2026, 04:52 PM
              </p>
            </div>
          </div>
        </div>

        <main className="max-w-3xl mx-auto px-4 lg:px-8 -mt-6 lg:mt-6 flex flex-col gap-3">
          {/* Simulated Claim Timeline Card */}
          <section className="bg-surface-card rounded-md p-4 lg:p-5 shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-headline-md text-on-surface">{t.claimTimeline}</h2>
              <span className="px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                Simulated demo status
              </span>
            </div>

            <ol className="flex flex-col gap-3">
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-full bg-success-container text-on-success-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">check</span>
                </span>
                <div>
                  <p className="font-headline text-label-lg text-on-surface">File submitted</p>
                  <p className="font-body text-label-sm text-on-surface-variant">
                    Photos, voice summary, and matched bills packaged.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">fact_check</span>
                </span>
                <div>
                  <p className="font-headline text-label-lg text-primary">Reviewer checking</p>
                  <p className="font-body text-label-sm text-on-surface-variant">
                    Human reviewer inspects evidence &amp; missing rice bill.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">engineering</span>
                </span>
                <div>
                  <p className="font-headline text-label-lg text-on-surface-variant">
                    Survey or further checks
                  </p>
                  <p className="font-body text-label-sm text-on-surface-variant">
                    Insurer surveyor verification if required.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">gavel</span>
                </span>
                <div>
                  <p className="font-headline text-label-lg text-on-surface-variant">Decision</p>
                  <p className="font-body text-label-sm text-on-surface-variant">
                    Final decision made solely by the licensed insurer.
                  </p>
                </div>
              </li>
            </ol>
          </section>
        </main>
      </div>

      <footer className="max-w-3xl w-full mx-auto p-4 lg:px-8 flex flex-col sm:flex-row gap-2">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex-1 inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-95 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            track_changes
          </span>
          <span>{t.backToHome}</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('reviewer-desk')}
          className="flex-1 inline-flex items-center justify-center gap-2 min-h-[52px] px-4 py-2 rounded-md bg-surface-card text-primary font-label text-label-sm shadow-sm hover:bg-primary-container cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            desktop_windows
          </span>
          <span>Open in Claims Reviewer Desk</span>
        </button>
      </footer>
    </div>
  );
};
