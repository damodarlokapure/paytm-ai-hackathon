import React, { useState } from 'react';
import { MobileAppBar } from '../components/SharedUI';
import { COPY, formatINR } from '../i18n';
import { useAppStore } from '../store';

export const UpdateStockScreen: React.FC = () => {
  const { state, applyStockUpdates } = useAppStore();
  const t = COPY[state.language];

  const [date, setDate] = useState('2026-12-11');
  const [deltas, setDeltas] = useState<Record<string, number>>({
    oil: -2,
    biscuit: -2,
    rice: 0,
  });
  const [reasons, setReasons] = useState<Record<string, string>>({
    oil: 'Sold',
    biscuit: 'Sold',
    rice: 'Damaged',
  });

  const adjust = (id: string, delta: number) => {
    setDeltas((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + delta,
    }));
  };

  const netChange = state.stockItems.reduce((sum, item) => {
    const d = deltas[item.id] || 0;
    return sum + d * item.unitPrice;
  }, 0);

  const badgeForStatus = (status: 'confirmed' | 'bill' | 'missing') => {
    if (status === 'confirmed') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm shrink-0">
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
            thumb_up
          </span>
          <span>Merchant confirmed</span>
        </span>
      );
    }
    if (status === 'bill') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0">
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
            verified
          </span>
          <span>Purchase evidence</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-label text-label-sm shrink-0">
        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
          error_outline
        </span>
        <span>Missing evidence</span>
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-between">
      <div>
        <MobileAppBar
          title={t.updateStockTitle}
          subtitle={state.shopName}
          backTo="stock-proof"
          backLabel="Back to Stock Proof"
        />

        <main className="max-w-4xl mx-auto px-4 lg:px-8 py-4 lg:py-6 flex flex-col gap-3">
          {/* Date & Summary */}
          <section className="bg-surface-card rounded-md p-4 shadow-sm flex items-center justify-between gap-3">
            <div>
              <span className="font-label text-label-sm text-on-surface-variant block">Date</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 min-h-[48px] rounded-sm border border-outline-variant bg-surface px-2 font-label text-label-sm text-on-surface tabular-nums focus:border-primary focus:outline-none"
              />
            </div>
            <div className="text-right">
              <span className="font-label text-label-sm text-on-surface-variant block">
                Today&apos;s Change
              </span>
              <span className="font-rupee text-headline-md text-primary tabular-nums">
                {netChange < 0 ? '- ' : netChange > 0 ? '+ ' : ''}
                {formatINR(netChange)}
              </span>
            </div>
          </section>

          {/* Grouped Item List */}
          <section className="bg-surface-card rounded-md p-4 shadow-sm flex flex-col divide-y divide-surface-container">
            {state.stockItems.map((item, index) => {
              const qtyDelta = deltas[item.id] || 0;
              return (
                <article
                  key={item.id}
                  className={`${index === 0 ? 'pb-3' : index === state.stockItems.length - 1 ? 'pt-3' : 'py-3'} flex flex-col gap-2`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-headline text-label-lg text-on-surface">{item.name}</h2>
                      <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                        {item.quantity} {item.unitPlural} · {formatINR(item.unitPrice)}/{item.unit}
                      </span>
                    </div>
                    {badgeForStatus(item.evidenceStatus)}
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => adjust(item.id, -1)}
                        aria-label={`Decrease ${item.shortName}`}
                        className="w-12 h-12 rounded-md bg-surface text-on-surface font-headline text-headline-md flex items-center justify-center hover:bg-surface-container cursor-pointer"
                      >
                        −
                      </button>
                      <span
                        className={`w-10 text-center font-rupee text-headline-md tabular-nums ${
                          qtyDelta !== 0 ? 'text-primary' : 'text-on-surface'
                        }`}
                      >
                        {qtyDelta > 0 ? `+${qtyDelta}` : qtyDelta}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjust(item.id, 1)}
                        aria-label={`Increase ${item.shortName}`}
                        className="w-12 h-12 rounded-md bg-surface text-on-surface font-headline text-headline-md flex items-center justify-center hover:bg-surface-container cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <select
                      aria-label={`Reason for ${item.name}`}
                      value={reasons[item.id] || 'Sold'}
                      onChange={(e) =>
                        setReasons((prev) => ({ ...prev, [item.id]: e.target.value }))
                      }
                      className="min-h-[48px] rounded-sm border border-outline-variant bg-surface px-2 font-label text-label-sm text-on-surface focus:border-primary focus:outline-none"
                    >
                      <option value="Sold">Sold</option>
                      <option value="Damaged">Damaged</option>
                      <option value="Returned">Returned</option>
                    </select>
                  </div>
                </article>
              );
            })}
          </section>
        </main>
      </div>

      <footer className="sticky bottom-0 bg-surface-card border-t border-outline-variant p-4">
        <div className="max-w-4xl mx-auto">
          <button
            type="button"
            onClick={() => applyStockUpdates(deltas)}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              save
            </span>
            <span>{t.saveStockUpdate}</span>
          </button>
        </div>
      </footer>
    </div>
  );
};
