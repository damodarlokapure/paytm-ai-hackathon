import React from 'react';
import { DemoBadge, LanguageSwitch, MobileBottomNav } from '../components/SharedUI';
import { COPY, formatINR } from '../i18n';
import { useAppStore } from '../store';

export const StockProofScreen: React.FC = () => {
  const { state, navigate } = useAppStore();
  const t = COPY[state.language];

  const coverPercent =
    state.estimatedStock > 0
      ? Math.min(100, (state.insuredAmount / state.estimatedStock) * 100)
      : 100;
  const shortfall = Math.max(0, state.estimatedStock - state.insuredAmount);
  const shortfallPct =
    state.estimatedStock > 0 ? Math.round((shortfall / state.estimatedStock) * 100) : 0;

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-between">
      <div>
        {/* Paytm-style Navy App Header */}
        <div className="bg-primary text-on-primary px-4 lg:px-8 pt-3 lg:pt-6 pb-10 rounded-b-xl lg:rounded-none">
          <div className="max-w-5xl mx-auto">
            <header className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-accent-cyan text-[24px]"
                  aria-hidden="true"
                >
                  inventory_2
                </span>
                <h1 className="font-headline text-screen-title-mobile lg:text-screen-title text-on-primary">
                  {t.stockProofTitle}
                </h1>
              </div>
              <div className="lg:hidden">
                <DemoBadge />
              </div>
            </header>

            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-primary-container">
                {state.shopName}
              </span>
              <LanguageSwitch />
            </div>
          </div>
        </div>

        <main className="max-w-5xl mx-auto px-4 lg:px-8 -mt-6 lg:mt-6 pb-6 flex flex-col gap-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* Overlapping Coverage Gauge Card */}
            <article className="lg:col-span-6 bg-surface-card rounded-md p-4 lg:p-5 shadow-sm flex flex-col gap-3">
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
                    {t.insuredAmount}
                  </span>
                  <span className="font-rupee text-rupee-lg text-on-surface tabular-nums">
                    {formatINR(state.insuredAmount)}
                  </span>
                </div>
              </div>

              {/* Horizontal Coverage Gauge with 15% Tolerance Marker */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-on-surface">
                    Cover: <strong className="tabular-nums">{coverPercent.toFixed(1)}%</strong>
                  </span>
                  {shortfall > 0 ? (
                    <span className="font-label text-label-sm text-on-warning-container tabular-nums">
                      Shortfall {formatINR(shortfall)} (~{shortfallPct}%)
                    </span>
                  ) : (
                    <span className="font-label text-label-sm text-on-success-container">
                      Fully covered
                    </span>
                  )}
                </div>
                <div className="relative w-full h-3.5 rounded-full bg-surface-container">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      coverPercent >= 85 ? 'bg-brand-success' : 'bg-brand-warning'
                    }`}
                    style={{ width: `${Math.min(100, coverPercent)}%` }}
                  />
                  <div
                    className="absolute -top-1 -bottom-1 w-0.5 bg-primary"
                    style={{ left: '85%' }}
                    title="15% tolerance marker"
                  />
                </div>
                <span className="font-label text-label-sm text-primary text-right">
                  15% tolerance mark (85%)
                </span>
              </div>

              {shortfall > 0 ? (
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
                    Your estimated stock is higher than your insured amount. Review your cover.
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
                    check_circle
                  </span>
                  <p className="font-body text-label-sm">
                    Your insured amount covers your current estimated stock within tolerance.
                  </p>
                </div>
              )}
            </article>

            {/* Clean Ledger Breakdown (Paytm-style Passbook Rows) */}
            <section className="lg:col-span-6 bg-surface-card rounded-md p-4 lg:p-5 shadow-sm flex flex-col gap-2">
              <h2 className="font-headline text-headline-md text-on-surface">
                Stock Ledger Passbook
              </h2>
              <p className="font-body text-label-sm text-on-surface-variant">
                Opening count + confirmed purchases − recorded sales and adjustments
              </p>

              <div className="divide-y divide-surface-container">
                <div className="py-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="material-symbols-outlined text-brand-success text-[20px]"
                      aria-hidden="true"
                    >
                      verified
                    </span>
                    <div>
                      <span className="font-label text-label-sm text-on-surface block">
                        Purchase evidence
                      </span>
                      <span className="font-body text-label-sm text-on-surface-variant">
                        {state.verifiedBillsCount} uploaded GST bills
                      </span>
                    </div>
                  </div>
                  <span className="font-rupee text-headline-md text-on-surface tabular-nums">
                    {formatINR(state.purchaseEvidenceTotal)}
                  </span>
                </div>

                <div className="py-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="material-symbols-outlined text-secondary text-[20px]"
                      aria-hidden="true"
                    >
                      thumb_up
                    </span>
                    <div>
                      <span className="font-label text-label-sm text-on-surface block">
                        Merchant confirmed
                      </span>
                      <span className="font-body text-label-sm text-on-surface-variant">
                        Reviewed by Ramesh ji
                      </span>
                    </div>
                  </div>
                  <span className="font-rupee text-headline-md text-on-surface tabular-nums">
                    {formatINR(state.merchantConfirmedTotal)}
                  </span>
                </div>

                <div className="py-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="material-symbols-outlined text-primary text-[20px]"
                      aria-hidden="true"
                    >
                      inventory_2
                    </span>
                    <div>
                      <span className="font-label text-label-sm text-on-surface block">
                        Estimated current stock
                      </span>
                      <span className="font-body text-label-sm text-on-surface-variant">
                        Includes {formatINR(state.unbilledEstimate)} unbilled est.
                      </span>
                    </div>
                  </div>
                  <span className="font-rupee text-headline-md text-primary tabular-nums">
                    {formatINR(state.estimatedStock)}
                  </span>
                </div>
              </div>
            </section>
          </div>

          {/* Actions */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => navigate('cover-suggestions')}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                trending_up
              </span>
              <span>{t.increaseCover}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('add-bill')}
              className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-3 py-2 rounded-md bg-surface-card text-primary shadow-sm font-label text-label-sm hover:bg-primary-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                receipt_long
              </span>
              <span>{t.addBill}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('update-stock')}
              className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-3 py-2 rounded-md bg-surface-card text-primary shadow-sm font-label text-label-sm hover:bg-primary-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                edit_note
              </span>
              <span>{t.updateStock}</span>
            </button>
          </section>
        </main>
      </div>

      <MobileBottomNav active="stock-proof" />
    </div>
  );
};
