import React, { useRef, useState } from 'react';
import { MobileAppBar, SafeImage } from '../components/SharedUI';
import { ASSETS, COPY } from '../i18n';
import { useAppStore } from '../store';
import { IncidentType } from '../types';

export const ReportLossScreen: React.FC = () => {
  const {
    state,
    setLossEventType,
    setLossTranscript,
    setLossDate,
    addLossPhoto,
    toggleDamagedItem,
    navigate,
  } = useAppStore();
  const t = COPY[state.language];

  const [recording, setRecording] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const eventOptions: { type: IncidentType; icon: string }[] = [
    { type: 'Flood', icon: 'water_damage' },
    { type: 'Fire', icon: 'local_fire_department' },
    { type: 'Storm', icon: 'thunderstorm' },
    { type: 'Theft', icon: 'lock_open' },
  ];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const nextIndex = state.draftLoss.photos.length + 1;
        addLossPhoto({
          id: 'p-' + Date.now(),
          url: reader.result,
          alt: `Uploaded damage photo ${nextIndex}`,
          label: `Photo ${nextIndex}`,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddSamplePhoto = (slotNum: number) => {
    addLossPhoto({
      id: 'p-' + Date.now(),
      url: slotNum % 2 === 1 ? ASSETS.damageFlood1 : ASSETS.damageFlood2,
      alt: `Damage photo ${slotNum}`,
      label: `Photo ${slotNum}`,
    });
  };

  const emptySlots = Math.max(0, 4 - state.draftLoss.photos.length);

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-between">
      <div>
        <MobileAppBar
          title={t.reportLossTitle}
          subtitle={t.speakOrPhotos}
          backTo="home"
          backLabel="Back to Home"
        />

        <main className="max-w-4xl mx-auto px-4 lg:px-8 py-4 lg:py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
          <div className="md:col-span-6 flex flex-col gap-3">
            {/* Event Type */}
            <section className="bg-surface-card rounded-md p-4 shadow-sm flex flex-col gap-2">
              <h2 className="font-headline text-headline-md text-on-surface">{t.whatHappened}</h2>
              <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Incident type">
                {eventOptions.map((ev) => {
                  const active = state.draftLoss.eventType === ev.type;
                  return (
                    <button
                      key={ev.type}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setLossEventType(ev.type)}
                      className={`min-h-[52px] px-3 rounded-md flex items-center gap-2 font-label text-label-lg transition-colors cursor-pointer ${
                        active
                          ? 'bg-primary-container text-on-primary-container'
                          : 'bg-surface text-on-surface hover:bg-surface-container'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                        {ev.icon}
                      </span>
                      <span>{ev.type}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Voice + Editable Transcript */}
            <section className="bg-surface-card rounded-md p-4 shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    {t.describeLoss}
                  </h2>
                  <span className="font-label text-label-sm text-secondary">
                    {recording ? 'Recording (Demo) · Tap to pause' : 'AI · Edit anytime'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setRecording((r) => !r)}
                  aria-label="Record voice description"
                  className={`w-14 h-14 rounded-full flex items-center justify-center shadow-sm shrink-0 cursor-pointer transition-transform active:scale-95 ${
                    recording
                      ? 'bg-brand-error text-on-primary'
                      : 'bg-accent-cyan text-on-accent-cyan'
                  }`}
                >
                  <span className="material-symbols-outlined material-symbols-filled text-[28px]">
                    {recording ? 'stop' : 'mic'}
                  </span>
                </button>
              </div>

              <textarea
                rows={3}
                value={state.draftLoss.transcript}
                onChange={(e) => setLossTranscript(e.target.value)}
                className="w-full rounded-sm border border-outline-variant bg-surface p-3 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
              />

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Incident Date
                </span>
                <input
                  type="date"
                  value={state.draftLoss.incidentDate}
                  onChange={(e) => setLossDate(e.target.value)}
                  className="min-h-[48px] rounded-sm border border-outline-variant bg-surface px-3 font-body text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none"
                />
              </label>
            </section>
          </div>

          <div className="md:col-span-6 flex flex-col gap-3">
            {/* Damage Photographs (up to 4) */}
            <section className="bg-surface-card rounded-md p-4 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-on-surface">
                  {t.damagePhotos}
                </h2>
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                  {state.draftLoss.photos.length} / 4 added
                </span>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <div className="grid grid-cols-2 gap-2">
                {state.draftLoss.photos.map((photo) => (
                  <SafeImage
                    key={photo.id}
                    src={photo.url}
                    alt={photo.alt}
                    className="w-full h-28 object-cover rounded-sm"
                    fallbackIcon="photo_camera"
                  />
                ))}
                {Array.from({ length: emptySlots }).map((_, idx) => {
                  const slotNum = state.draftLoss.photos.length + idx + 1;
                  return (
                    <button
                      key={slotNum}
                      type="button"
                      onClick={() =>
                        idx === 0
                          ? fileInputRef.current?.click()
                          : handleAddSamplePhoto(slotNum)
                      }
                      className="min-h-[80px] rounded-sm border-2 border-dashed border-outline-variant bg-surface flex flex-col items-center justify-center gap-1 text-primary font-label text-label-sm hover:bg-primary-container transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[24px]">add_a_photo</span>
                      <span>Add photo {slotNum}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Affected Stock */}
            <section className="bg-surface-card rounded-md p-4 shadow-sm flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-on-surface mb-1">
                {t.affectedItems}
              </h2>
              <div className="divide-y divide-surface-container">
                {[
                  ...state.draftLoss.damagedItems.filter((i) => i.id === 'rice'),
                  ...state.draftLoss.damagedItems.filter((i) => i.id !== 'rice'),
                ].map((item) => (
                  <label
                    key={item.id}
                    className="min-h-[48px] py-2 flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={item.selected}
                        onChange={() => toggleDamagedItem(item.id)}
                        className="w-5 h-5 rounded text-primary focus:ring-primary accent-primary cursor-pointer"
                      />
                      <span className="font-body text-body-md text-on-surface">{item.name}</span>
                    </div>
                    <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                      {item.qty} {item.unitLabel}
                    </span>
                  </label>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>

      <footer className="sticky bottom-0 bg-surface-card border-t border-outline-variant p-4">
        <div className="max-w-4xl mx-auto">
          <button
            type="button"
            onClick={() => navigate('claim-review')}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              folder_special
            </span>
            <span>{t.buildClaimFile}</span>
          </button>
        </div>
      </footer>
    </div>
  );
};
