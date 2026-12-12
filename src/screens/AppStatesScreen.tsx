import React, { useState } from 'react';
import { MobileAppBar } from '../components/SharedUI';
import { COPY } from '../i18n';
import { useAppStore } from '../store';

export const AppStatesScreen: React.FC = () => {
  const { state, addManualFallbackItem, toggleOfflineSimulated, navigate } = useAppStore();
  const t = COPY[state.language];

  const [itemName, setItemName] = useState('');
  const [itemQty, setItemQty] = useState('');
  const [itemVal, setItemVal] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const qtyNum = parseInt(itemQty, 10) || 1;
    const valNum = parseInt(itemVal, 10) || 0;
    if (!itemName.trim() || valNum <= 0) return;
    addManualFallbackItem(itemName, qtyNum, valNum);
    setItemName('');
    setItemQty('');
    setItemVal('');
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <MobileAppBar
        title={t.appStatesTitle}
        subtitle="Offline & AI failure resilience"
        backTo="home"
        backLabel="Back to Home"
      />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 lg:px-8 py-4 lg:py-6 flex flex-col gap-3">
        {/* Processing States */}
        <section className="bg-surface-card rounded-md p-4 shadow-sm flex flex-col gap-2">
          <h2 className="font-headline text-headline-md text-on-surface">Processing States</h2>
          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 rounded-sm bg-surface flex items-center gap-2">
              <span
                className="material-symbols-outlined text-primary text-[20px] animate-spin"
                aria-hidden="true"
              >
                progress_activity
              </span>
              <span className="font-label text-label-sm text-on-surface">Reading bill</span>
            </div>
            <div className="p-3 rounded-sm bg-surface flex items-center gap-2">
              <span
                className="material-symbols-outlined text-primary text-[20px] animate-spin"
                aria-hidden="true"
              >
                progress_activity
              </span>
              <span className="font-label text-label-sm text-on-surface">Extracting items</span>
            </div>
            <div className="p-3 rounded-sm bg-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-[20px]" aria-hidden="true">
                manage_search
              </span>
              <span className="font-label text-label-sm text-on-surface">Matching evidence</span>
            </div>
            <div className="p-3 rounded-sm bg-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-[20px]" aria-hidden="true">
                folder_special
              </span>
              <span className="font-label text-label-sm text-on-surface">Preparing claim</span>
            </div>
          </div>
        </section>

        {/* Empty State */}
        <section className="bg-surface-card rounded-md p-4 shadow-sm flex items-center gap-3">
          <span className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              receipt_long
            </span>
          </span>
          <div className="flex-1 min-w-0">
            <h2 className="font-headline text-label-lg text-on-surface">No bills yet</h2>
            <p className="font-body text-label-sm text-on-surface-variant">
              Scan your first bill or enter opening stock.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('add-bill')}
            className="min-h-[44px] px-3 rounded-md bg-primary text-on-primary font-label text-label-sm inline-flex items-center cursor-pointer"
          >
            Add
          </button>
        </section>

        {/* OCR Error */}
        <div
          role="alert"
          className="flex items-start gap-2 p-4 rounded-md bg-error-container text-on-error-container"
        >
          <span
            className="material-symbols-outlined text-[22px] shrink-0 mt-0.5"
            aria-hidden="true"
          >
            flashlight_on
          </span>
          <div>
            <p className="font-label text-label-lg">Bill could not be read (try better light)</p>
            <p className="font-body text-label-sm mt-1">
              Move near a light source or type items manually below.
            </p>
          </div>
        </div>

        {/* Offline */}
        <div
          role="alert"
          className="flex items-start justify-between gap-2 p-4 rounded-md bg-warning-container text-on-warning-container"
        >
          <div className="flex items-start gap-2">
            <span
              className="material-symbols-outlined text-[22px] shrink-0 mt-0.5"
              aria-hidden="true"
            >
              wifi_off
            </span>
            <div>
              <p className="font-label text-label-lg">No internet connection</p>
              <p className="font-body text-label-sm mt-1">
                Photos and entries are saved locally and sync when online.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleOfflineSimulated}
            className="min-h-[36px] px-2.5 rounded-sm bg-surface-card text-on-warning-container font-label text-label-sm shrink-0 cursor-pointer"
          >
            {state.isOfflineSimulated ? 'Online' : 'Simulate'}
          </button>
        </div>

        {/* Manual Entry Fallback */}
        <form
          onSubmit={handleManualAdd}
          className="bg-surface-card rounded-md p-4 shadow-sm flex flex-col gap-2"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-on-surface">
              Manual Entry Fallback
            </h2>
            {savedNotice && (
              <span className="font-label text-label-sm text-brand-success">Added to ledger</span>
            )}
          </div>
          <input
            type="text"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            placeholder="Item name (e.g. Rice 25kg)"
            className="min-h-[48px] rounded-sm border border-outline-variant bg-surface px-3 font-body text-body-md focus:border-primary focus:outline-none"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              value={itemQty}
              onChange={(e) => setItemQty(e.target.value)}
              placeholder="Qty"
              className="min-h-[48px] rounded-sm border border-outline-variant bg-surface px-3 font-body text-body-md focus:border-primary focus:outline-none"
            />
            <input
              type="number"
              value={itemVal}
              onChange={(e) => setItemVal(e.target.value)}
              placeholder="Value (₹)"
              className="min-h-[48px] rounded-sm border border-outline-variant bg-surface px-3 font-body text-body-md focus:border-primary focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="mt-1 min-h-[44px] rounded-md bg-secondary-container text-on-secondary-container font-label text-label-sm hover:opacity-90 cursor-pointer"
          >
            Save offline entry
          </button>
        </form>

        {/* Ready State */}
        <div
          role="status"
          className="flex items-center justify-between gap-2 p-4 rounded-md bg-success-container text-on-success-container"
        >
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              check_circle
            </span>
            <div>
              <p className="font-label text-label-lg">Claim file ready for review</p>
              <p className="font-body text-label-sm">Photos and bills packaged.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('claim-review')}
            className="min-h-[44px] px-3 rounded-md bg-primary text-on-primary font-label text-label-sm inline-flex items-center cursor-pointer"
          >
            Open
          </button>
        </div>
      </main>
    </div>
  );
};
