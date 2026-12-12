import React, { useState } from 'react';
import { MobileAppBar } from '../components/SharedUI';
import { COPY, formatINR } from '../i18n';
import { useAppStore } from '../store';

export const ClaimFileReviewScreen: React.FC = () => {
  const { state, updateDamagedItemQty, submitClaimFile, navigate } = useAppStore();
  const t = COPY[state.language];
  const [confirmed, setConfirmed] = useState(true);

  const selectedItems = state.draftLoss.damagedItems.filter((i) => i.selected);
  const missingItem = selectedItems.find((i) => i.evidence === 'missing');
  const documentedLoss = selectedItems
    .filter((i) => i.evidence === 'bill')
    .reduce((sum, i) => sum + Math.round(i.qty * i.unitPrice), 0);
  const policyExcess = 5000;
  const illustrativePayable = Math.max(0, documentedLoss - policyExcess);

  const formattedIncidentDate = state.draftLoss.incidentDate
    ? new Date(state.draftLoss.incidentDate + 'T00:00:00').toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '09 Dec 2026';

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-between">
      <div>
        <MobileAppBar
          title={t.claimReviewTitle}
          subtitle={t.checkBeforeSending}
          backTo="report-loss"
          backLabel="Back to Report a Loss"
        />

        <main className="max-w-4xl mx-auto px-4 lg:px-8 py-4 lg:py-6 flex flex-col gap-3">
          {/* Incident Summary */}
          <article className="bg-surface-card rounded-md p-4 shadow-sm flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-headline-md text-on-surface">
                {state.draftLoss.eventType} · {formattedIncidentDate}
              </h2>
              <button
                type="button"
                onClick={() => navigate('report-loss')}
                className="inline-flex items-center px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm cursor-pointer hover:opacity-85"
              >
                AI · Edit
              </button>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              Rainwater entered {state.shopName} overnight and damaged lower-rack groceries.
            </p>
          </article>

          {/* Missing Evidence Issue */}
          {missingItem && (
            <div
              role="alert"
              className="bg-error-container text-on-error-container rounded-md p-4 flex flex-col gap-3"
            >
              <div className="flex items-start gap-2">
                <span
                  className="material-symbols-outlined text-[22px] shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  error_outline
                </span>
                <div>
                  <p className="font-label text-label-lg">
                    Rice bags: purchase evidence missing.
                  </p>
                  <p className="font-body text-label-sm mt-1 tabular-nums">
                    {missingItem.qty} {missingItem.unitLabel} (
                    {formatINR(Math.round(missingItem.qty * missingItem.unitPrice))}) have no linked
                    purchase bill yet.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('add-bill')}
                className="min-h-[48px] px-4 rounded-md bg-surface-card text-on-error-container font-label text-label-lg inline-flex items-center justify-center gap-2 shadow-sm hover:opacity-95 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">add_circle_outline</span>
                <span>Add missing bill</span>
              </button>
            </div>
          )}

          {/* Item Table */}
          <section className="bg-surface-card rounded-md p-4 shadow-sm flex flex-col gap-2">
            <h2 className="font-headline text-headline-md text-on-surface">Damaged Items</h2>

            <div className="divide-y divide-surface-container">
              {selectedItems.map((item, idx) => {
                const lineVal = Math.round(item.qty * item.unitPrice);
                const isMissing = item.evidence === 'missing';
                return (
                  <div
                    key={item.id}
                    className={`${idx === selectedItems.length - 1 ? 'pt-3' : 'py-3'} flex flex-col gap-1`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-headline text-label-lg text-on-surface">
                        {item.name}
                      </span>
                      {isMissing ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-label text-label-sm">
                          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                            error_outline
                          </span>
                          <span>Missing evidence</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                            verified
                          </span>
                          <span>Purchase evidence</span>
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <label className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant">
                        <span>Qty:</span>
                        <input
                          type="number"
                          min={1}
                          value={item.qty}
                          onChange={(e) =>
                            updateDamagedItemQty(item.id, Number(e.target.value) || 1)
                          }
                          className="w-16 min-h-[40px] rounded-sm border border-outline-variant bg-surface px-2 text-center font-label text-label-sm tabular-nums focus:border-primary focus:outline-none"
                        />
                      </label>
                      <span
                        className={`font-rupee text-headline-md tabular-nums ${
                          isMissing ? 'text-on-error-container' : 'text-on-surface'
                        }`}
                      >
                        {formatINR(lineVal)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Documented Loss & Illustrative Payable Amount */}
          <section className="bg-surface-card rounded-md p-4 shadow-sm flex flex-col gap-2">
            <h2 className="font-headline text-headline-md text-on-surface">
              Illustrative Summary
            </h2>
            <div className="flex justify-between font-body text-body-md">
              <span className="text-on-surface-variant">Documented loss (backed by bills)</span>
              <span className="font-rupee font-bold text-primary tabular-nums">
                {formatINR(documentedLoss)}
              </span>
            </div>
            <div className="flex justify-between font-body text-body-md">
              <span className="text-on-surface-variant">Policy excess (Demo)</span>
              <span className="font-rupee text-on-surface tabular-nums">
                - {formatINR(policyExcess)}
              </span>
            </div>
            <div className="flex justify-between items-baseline pt-2 border-t border-surface-container">
              <span className="font-label text-label-lg text-on-surface">
                Illustrative payable amount
              </span>
              <span className="font-rupee text-rupee-lg text-primary tabular-nums">
                {formatINR(illustrativePayable)}
              </span>
            </div>
            <p className="font-body text-label-sm text-on-surface-variant">
              Indicative only. The insurer decides the claim and applies the actual policy terms.
            </p>
          </section>
        </main>
      </div>

      <footer className="sticky bottom-0 bg-surface-card border-t border-outline-variant p-4">
        <div className="max-w-4xl mx-auto flex flex-col gap-2">
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mt-0.5 w-5 h-5 rounded text-primary focus:ring-primary accent-primary cursor-pointer"
            />
            <span className="font-body text-label-sm text-on-surface">
              I confirm these details and photos are accurate to the best of my knowledge.
            </span>
          </label>
          <button
            type="button"
            disabled={!confirmed}
            onClick={submitClaimFile}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg disabled:opacity-50 hover:opacity-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              send
            </span>
            <span>{t.confirmSendClaim}</span>
          </button>
        </div>
      </footer>
    </div>
  );
};
