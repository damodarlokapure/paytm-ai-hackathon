import React from 'react';
import {
  BizKavachLogo,
  DemoBadge,
  LanguageSwitch,
  MobileBottomNav,
} from '../components/SharedUI';
import { COPY, formatINR } from '../i18n';
import { useAppStore } from '../store';

export const MerchantHomeScreen: React.FC = () => {
  const { state, navigate } = useAppStore();
  const t = COPY[state.language];

  const gapAmount = state.estimatedStock - state.insuredAmount;
  const gapPercent =
    state.estimatedStock > 0 ? ((gapAmount / state.estimatedStock) * 100).toFixed(1) : '0.0';
  const proofPercent =
    state.estimatedStock > 0
      ? Math.min(100, Math.round((state.purchaseEvidenceTotal / state.estimatedStock) * 100))
      : 0;

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-between">
      <div>
        {/* Paytm-style Navy Top Header Band */}
        <div className="bg-primary text-on-primary px-4 lg:px-8 pt-3 lg:pt-6 pb-10 rounded-b-xl lg:rounded-none">
          <div className="max-w-5xl mx-auto">
            <header className="flex items-center justify-between gap-2 mb-3 lg:hidden">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-sm bg-surface-card flex items-center justify-center shrink-0">
                  <BizKavachLogo size={20} />
                </div>
                <span className="font-headline text-headline-md text-on-primary">BizKavach</span>
              </div>
              <div className="flex items-center gap-2">
                <DemoBadge />
                <button
                  type="button"
                  onClick={() => navigate('reviewer-desk')}
                  aria-label="Claims Reviewer Desk"
                  className="w-9 h-9 rounded-full bg-secondary text-on-secondary flex items-center justify-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">fact_check</span>
                </button>
              </div>
            </header>

            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0">
                <h1 className="font-body text-screen-title-mobile lg:text-screen-title text-on-primary truncate">
                  {t.greeting}
                </h1>
                <p className="font-body text-label-sm text-primary-container truncate">
                  {state.shopName}
                </p>
              </div>
              <LanguageSwitch />
            </div>
          </div>
        </div>

        <main className="max-w-5xl mx-auto px-4 lg:px-8 -mt-6 lg:mt-6 pb-6 flex flex-col gap-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* Overlapping White Summary Card */}
            <article className="lg:col-span-7 bg-surface-card text-on-surface-card rounded-md p-4 lg:p-5 shadow-sm flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    {t.estimatedStock}
                  </span>
                  <span className="font-rupee text-rupee-lg text-primary tabular-nums">
                    {formatINR(state.estimatedStock)}
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    {t.insuredStock}
                  </span>
                  <span className="font-rupee text-rupee-lg text-on-surface tabular-nums">
                    {formatINR(state.insuredAmount)}
                  </span>
                </div>
              </div>

              {gapAmount > 0 ? (
                <div
                  role="alert"
                  className="flex items-start gap-2 p-3 rounded-sm bg-warning-container text-on-warning-container"
                >
                  <span
                    className="material-symbols-outlined text-[20px] shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    warning
                  </span>
                  <p className="font-body text-label-sm">
                    Stock is {formatINR(gapAmount)} above your cover ({gapPercent}% gap). Review your
                    cover to stay protected.
                  </p>
                </div>
              ) : (
                <div
                  role="status"
                  className="flex items-start gap-2 p-3 rounded-sm bg-success-container text-on-success-container"
                >
                  <span
                    className="material-symbols-outlined text-[20px] shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    verified
                  </span>
                  <p className="font-body text-label-sm">
                    Your estimated stock is fully within your {formatINR(state.insuredAmount)} cover.
                  </p>
                </div>
              )}

              {/* Stock Proof Completion */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-on-surface">
                    {t.stockProofWithBills}
                  </span>
                  <span className="font-label text-label-sm text-secondary tabular-nums">
                    {formatINR(state.purchaseEvidenceTotal)} / {formatINR(state.estimatedStock)}
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                  <div
                    className="h-full bg-brand-success rounded-full transition-all duration-300"
                    style={{ width: `${proofPercent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="inline-flex items-center gap-1 font-label text-label-sm text-on-success-container">
                    <span
                      className="material-symbols-outlined text-[16px] text-brand-success"
                      aria-hidden="true"
                    >
                      verified
                    </span>
                    <span>
                      {state.verifiedBillsCount} {t.billsVerified}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate('stock-proof')}
                    className="font-label text-label-sm text-secondary hover:underline cursor-pointer"
                  >
                    {t.viewProof}
                  </button>
                </div>
              </div>
            </article>

            {/* Paytm-style 2x2 Quick Action Tile Grid */}
            <section
              aria-labelledby="actions-heading"
              className="lg:col-span-5 bg-surface-card rounded-md p-4 lg:p-5 shadow-sm flex flex-col gap-3"
            >
              <h2 id="actions-heading" className="font-headline text-headline-md text-on-surface">
                {t.shopServices}
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => navigate('tell-about-shop')}
                  className="min-h-[88px] p-3 rounded-md bg-surface flex flex-col items-center justify-center text-center gap-2 hover:bg-primary-container transition-colors duration-150 cursor-pointer"
                >
                  <span className="w-11 h-11 rounded-full bg-primary-container text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                      verified_user
                    </span>
                  </span>
                  <span className="font-label text-label-sm text-on-surface">{t.checkMyCover}</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('add-bill')}
                  className="min-h-[88px] p-3 rounded-md bg-surface flex flex-col items-center justify-center text-center gap-2 hover:bg-primary-container transition-colors duration-150 cursor-pointer"
                >
                  <span className="w-11 h-11 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                      receipt_long
                    </span>
                  </span>
                  <span className="font-label text-label-sm text-on-surface">{t.addABill}</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('update-stock')}
                  className="min-h-[88px] p-3 rounded-md bg-surface flex flex-col items-center justify-center text-center gap-2 hover:bg-primary-container transition-colors duration-150 cursor-pointer"
                >
                  <span className="w-11 h-11 rounded-full bg-success-container text-on-success-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                      inventory
                    </span>
                  </span>
                  <span className="font-label text-label-sm text-on-surface">{t.updateStock}</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('report-loss')}
                  className="min-h-[88px] p-3 rounded-md bg-error-container flex flex-col items-center justify-center text-center gap-2 hover:opacity-90 transition-opacity duration-150 cursor-pointer"
                >
                  <span className="w-11 h-11 rounded-full bg-surface-card text-on-error-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                      report_problem
                    </span>
                  </span>
                  <span className="font-label text-label-sm text-on-error-container">
                    {t.reportALoss}
                  </span>
                </button>
              </div>
            </section>
          </div>

          {/* Protection Summary Card */}
          <article className="bg-surface-card rounded-md p-4 lg:p-5 shadow-sm flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="font-label text-label-sm text-on-surface-variant block">
                {t.activePolicyDemo}
              </span>
              <p className="font-headline text-label-lg text-on-surface">{t.fireFloodStock}</p>
              <p className="font-body text-label-sm text-on-surface-variant tabular-nums">
                Cover {formatINR(state.insuredAmount)} · Terms apply
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('cover-suggestions')}
              className="min-h-[44px] px-4 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm inline-flex items-center shrink-0 hover:opacity-90 cursor-pointer"
            >
              {t.reviewBtn}
            </button>
          </article>
        </main>
      </div>

      <MobileBottomNav active="home" />
    </div>
  );
};
