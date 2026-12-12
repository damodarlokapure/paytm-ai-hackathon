import React, { useState } from 'react';
import { MobileAppBar } from '../components/SharedUI';
import { COPY, formatINR } from '../i18n';
import { useAppStore } from '../store';

export const TellAboutShopScreen: React.FC = () => {
  const { state, updateShopTranscript, navigate } = useAppStore();
  const t = COPY[state.language];
  const [recording, setRecording] = useState(true);

  const examples = [
    {
      label: 'Kirana store',
      text: 'Kirana store, approximately ₹2.8 lakh stock, one helper.',
    },
    {
      label: '₹2.8 lakh stock',
      text: 'General store with ₹2.8 lakh stock, snacks, oil & rice bags.',
    },
    {
      label: 'One helper',
      text: 'Small kirana shop with one helper and a weighing scale.',
    },
  ];

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-between">
      <div>
        <MobileAppBar
          title={t.tellUsTitle}
          subtitle={t.speakOrType}
          backTo="home"
          backLabel="Back to Home"
        />

        <main className="max-w-4xl mx-auto px-4 lg:px-8 py-4 lg:py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
          {/* Voice Hero Card */}
          <section className="md:col-span-5 bg-surface-card rounded-md p-4 lg:p-5 shadow-sm flex flex-col items-center text-center gap-3">
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {t.voicePrompt}
            </p>

            <div className="relative flex items-center justify-center my-1">
              {recording && (
                <span
                  className="absolute w-28 h-28 rounded-full bg-secondary-container opacity-75 animate-ping"
                  style={{ animationDuration: '2s' }}
                />
              )}
              <button
                type="button"
                onClick={() => setRecording((r) => !r)}
                aria-label="Toggle voice recording"
                className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer ${
                  recording
                    ? 'bg-accent-cyan text-on-accent-cyan'
                    : 'bg-surface-container text-primary'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[36px] ${
                    recording ? 'material-symbols-filled' : ''
                  }`}
                >
                  {recording ? 'mic' : 'mic_off'}
                </span>
              </button>
            </div>

            <span className="font-label text-label-sm text-secondary">
              {recording ? t.listeningDemo : t.pausedPrompt}
            </span>
          </section>

          <div className="md:col-span-7 flex flex-col gap-3">
            {/* Editable Live Transcript */}
            <section className="bg-surface-card rounded-md p-4 lg:p-5 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="shop-transcript"
                  className="font-headline text-label-lg text-on-surface"
                >
                  Live Transcript
                </label>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                  AI · Edit
                </span>
              </div>
              <textarea
                id="shop-transcript"
                rows={3}
                value={state.shopProfile.transcript}
                onChange={(e) => updateShopTranscript(e.target.value)}
                className="w-full rounded-sm border border-outline-variant bg-surface p-3 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </section>

            {/* Example Prompt Chips */}
            <div className="flex flex-wrap gap-2">
              {examples.map((ex) => (
                <button
                  key={ex.label}
                  type="button"
                  onClick={() => updateShopTranscript(ex.text)}
                  className="min-h-[44px] px-3 rounded-full bg-surface-card shadow-sm font-label text-label-sm text-primary hover:bg-primary-container transition-colors cursor-pointer"
                >
                  {ex.label}
                </button>
              ))}
            </div>

            {/* Extracted Shop Profile */}
            <section className="bg-surface-card rounded-md p-4 lg:p-5 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-headline text-headline-md text-on-surface">Shop Summary</h2>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                  AI · Edit
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    Category
                  </span>
                  <span className="font-body text-body-md text-on-surface font-medium">
                    {state.shopProfile.category}
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    Est. Stock
                  </span>
                  <span className="font-rupee text-body-md text-primary font-bold tabular-nums">
                    {formatINR(state.shopProfile.estStockValue)}
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    Staff
                  </span>
                  <span className="font-body text-body-md text-on-surface font-medium">
                    {state.shopProfile.staff}
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    Equipment
                  </span>
                  <span className="font-body text-body-md text-on-surface font-medium">
                    {state.shopProfile.equipment}
                  </span>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>

      <footer className="sticky bottom-0 bg-surface-card border-t border-outline-variant p-4">
        <div className="max-w-4xl mx-auto">
          <button
            type="button"
            onClick={() => navigate('cover-suggestions')}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-95 cursor-pointer"
          >
            <span>{t.suggestCover}</span>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </footer>
    </div>
  );
};
