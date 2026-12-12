import React from 'react';
import { MobileAppBar } from '../components/SharedUI';
import { COPY, formatCompactLakh, formatINR } from '../i18n';
import { useAppStore } from '../store';

export const CoverSuggestionsScreen: React.FC = () => {
  const { state, toggleCoverAddon, applySuggestedCover } = useAppStore();
  const t = COPY[state.language];

  const addons: {
    key: 'burglary' | 'electronics' | 'staffInjury' | 'publicLiability';
    icon: string;
    title: string;
    desc: string;
  }[] = [
    {
      key: 'burglary',
      icon: 'lock',
      title: 'Burglary',
      desc: 'Covers stock & cash counter against break-in',
    },
    {
      key: 'electronics',
      icon: 'point_of_sale',
      title: 'Electronic equipment',
      desc: 'Protects freezers, scale, and billing machine',
    },
    {
      key: 'staffInjury',
      icon: 'health_and_safety',
      title: 'Staff injury',
      desc: 'Medical support for your 1 shop helper',
    },
    {
      key: 'publicLiability',
      icon: 'groups',
      title: 'Public liability',
      desc: 'Helps if a customer is injured in your shop',
    },
  ];

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-between">
      <div>
        <MobileAppBar
          title={t.coverSuggestionsTitle}
          subtitle={`${state.shopName} · ~${formatCompactLakh(state.shopProfile.estStockValue)} stock`}
          backTo="tell-about-shop"
          backLabel="Back"
        />

        <main className="max-w-4xl mx-auto px-4 lg:px-8 py-4 lg:py-6 flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            {/* Recommended Core Bundle */}
            <section className="md:col-span-5 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-on-surface">
                  {t.recommendedForShop}
                </h2>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                  <span>AI</span>
                </span>
              </div>

              <article className="bg-surface-card rounded-md p-4 shadow-sm flex flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                        local_fire_department
                      </span>
                    </span>
                    <div>
                      <h3 className="font-headline text-headline-md text-on-surface">
                        Fire, flood and stock
                      </h3>
                      <span className="font-label text-label-sm text-secondary tabular-nums">
                        Indicative cover {formatINR(state.coverSelection.recommendedCoverAmount)}
                      </span>
                    </div>
                  </div>
                  <label className="inline-flex items-center min-h-[44px] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={state.coverSelection.coreFireFloodStock}
                      onChange={() => toggleCoverAddon('coreFireFloodStock')}
                      className="w-5 h-5 rounded text-primary focus:ring-primary accent-primary cursor-pointer"
                    />
                  </label>
                </div>
                <p className="font-body text-body-md text-on-surface">
                  Protects your racks, counter, and daily kirana stock together against fire, rain,
                  and waterlogging.
                </p>
                <p className="font-body text-label-sm text-on-surface-variant">
                  Suggested because ground-floor grocery stock is most exposed to monsoon seepage
                  and electrical faults.
                </p>
              </article>
            </section>

            {/* Optional Add-ons */}
            <section className="md:col-span-7 flex flex-col gap-2">
              <h2 className="font-headline text-headline-md text-on-surface">{t.optionalAddons}</h2>

              <div className="bg-surface-card rounded-md shadow-sm divide-y divide-surface-container">
                {addons.map((addon) => (
                  <label
                    key={addon.key}
                    className="p-4 flex items-center justify-between gap-3 cursor-pointer hover:bg-surface/60 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className="material-symbols-outlined text-primary text-[22px] mt-0.5"
                        aria-hidden="true"
                      >
                        {addon.icon}
                      </span>
                      <div>
                        <span className="font-headline text-label-lg text-on-surface block">
                          {addon.title}
                        </span>
                        <span className="font-body text-label-sm text-on-surface-variant">
                          {addon.desc}
                        </span>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={state.coverSelection[addon.key]}
                      onChange={() => toggleCoverAddon(addon.key)}
                      className="w-5 h-5 rounded text-primary focus:ring-primary accent-primary shrink-0 cursor-pointer"
                    />
                  </label>
                ))}
              </div>
            </section>
          </div>

          <p className="font-body text-label-sm text-on-surface-variant px-1 text-pretty">
            Suggestions are indicative. A licensed insurer or intermediary confirms actual terms,
            eligibility and premium.
          </p>
        </main>
      </div>

      <footer className="sticky bottom-0 bg-surface-card border-t border-outline-variant p-4">
        <div className="max-w-4xl mx-auto">
          <button
            type="button"
            onClick={applySuggestedCover}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-95 cursor-pointer"
          >
            <span>{t.continueToStockProof}</span>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </footer>
    </div>
  );
};
