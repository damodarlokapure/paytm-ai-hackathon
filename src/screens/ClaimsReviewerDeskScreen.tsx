import React, { useState } from 'react';
import { BizKavachLogo, DemoBadge, SafeImage } from '../components/SharedUI';
import { formatINR } from '../i18n';
import { useAppStore } from '../store';
import { ClaimStatus, LossPhoto } from '../types';

export const ClaimsReviewerDeskScreen: React.FC = () => {
  const { state, selectReviewerClaim, updateClaimStatus, navigate } = useAppStore();
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [noteInputOpen, setNoteInputOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [zoomPhoto, setZoomPhoto] = useState<LossPhoto | null>(null);

  const selectedClaim =
    state.claims.find((c) => c.id === state.selectedReviewerClaimId) || state.claims[0];

  const statusPill = (status: ClaimStatus) => {
    switch (status) {
      case 'survey_ready':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
            <span className="material-symbols-outlined text-[14px]">verified</span>
            <span>Survey ready</span>
          </span>
        );
      case 'info_needed':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-label text-label-sm">
            <span className="material-symbols-outlined text-[14px]">error_outline</span>
            <span>Info needed</span>
          </span>
        );
      case 'sent_back':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
            <span className="material-symbols-outlined text-[14px]">reply</span>
            <span>Sent back</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
            <span className="material-symbols-outlined text-[14px]">pending</span>
            <span>Needs check</span>
          </span>
        );
    }
  };

  const handleAction = (status: ClaimStatus | null, label: string, msg: string) => {
    if (status) {
      updateClaimStatus(selectedClaim.id, status, label, noteText || undefined);
    }
    setToastMsg('Demo: ' + msg);
    setNoteInputOpen(false);
  };

  const handleExportSummary = () => {
    setToastMsg('Demo: Exported PDF summary (Demo)');
  };

  return (
    <div className="min-h-screen max-w-[1440px] mx-auto bg-surface flex flex-col">
      {/* Paytm-style Navy Desktop Top Bar */}
      <header className="bg-primary text-on-primary px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-surface-card flex items-center justify-center shrink-0">
            <BizKavachLogo size={24} />
          </div>
          <div>
            <h1 className="font-headline text-screen-title text-on-primary leading-tight">
              BizKavach Claims Reviewer Desk
            </h1>
            <p className="font-body text-label-sm text-primary-container">
              Evidence inspection &amp; human decisioning
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="min-h-[40px] px-4 rounded-full bg-secondary text-on-secondary font-label text-label-sm inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]">smartphone</span>
            <span>Merchant App</span>
          </button>
          <DemoBadge />
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-card text-on-surface whitespace-nowrap">
            <span className="material-symbols-outlined text-primary text-[20px]" aria-hidden="true">
              person
            </span>
            <span className="font-label text-label-sm">A. Kulkarni</span>
          </div>
        </div>
      </header>

      {/* 3-Column Desktop Workspace */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 p-6 items-start">
        {/* LEFT PANEL: Claims Queue (3 cols) */}
        <aside
          aria-label="Claims queue"
          className="lg:col-span-3 bg-surface-card rounded-md shadow-sm flex flex-col overflow-hidden"
        >
          <div className="p-4 border-b border-surface-container flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-on-surface">Claims Queue</h2>
            <span className="px-2 py-0.5 rounded-full bg-primary text-on-primary font-label text-label-sm tabular-nums">
              {state.claims.length}
            </span>
          </div>

          <div className="flex flex-col divide-y divide-surface-container">
            {state.claims.map((claim) => {
              const active = claim.id === selectedClaim.id;
              const totalClaimed = claim.documentedLoss + claim.unbilledAmount;
              return (
                <button
                  key={claim.id}
                  type="button"
                  onClick={() => {
                    selectReviewerClaim(claim.id);
                    setToastMsg(null);
                  }}
                  className={`text-left p-4 flex flex-col gap-1 transition-colors cursor-pointer ${
                    active ? 'bg-primary-container' : 'hover:bg-surface'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-label text-label-sm tabular-nums ${
                        active ? 'text-primary' : 'text-on-surface-variant'
                      }`}
                    >
                      {claim.shortId}
                    </span>
                    {statusPill(claim.status)}
                  </div>
                  <p className="font-headline text-label-lg text-on-surface">{claim.shopName}</p>
                  <div className="flex items-center justify-between font-body text-label-sm text-on-surface-variant">
                    <span>
                      {claim.eventType} · {claim.city}
                    </span>
                    <span className="font-rupee font-semibold text-on-surface tabular-nums">
                      {formatINR(totalClaimed)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* CENTRE PANEL: Claim Details & Evidence (5 cols) */}
        <section
          aria-label="Claim details and evidence"
          className="lg:col-span-5 flex flex-col gap-4"
        >
          <article className="bg-surface-card rounded-md p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-label text-label-sm text-secondary tabular-nums">
                  {selectedClaim.id} · {selectedClaim.submittedAt}
                </span>
                <h2 className="font-headline text-screen-title text-on-surface mt-1">
                  {selectedClaim.shopName} — {selectedClaim.eventType}
                </h2>
              </div>
              <div className="text-right shrink-0">
                <span className="font-label text-label-sm text-on-surface-variant block">
                  Documented Loss
                </span>
                <span className="font-rupee text-rupee-lg text-primary tabular-nums">
                  {formatINR(selectedClaim.documentedLoss)}
                </span>
                {selectedClaim.unbilledAmount > 0 && (
                  <span className="font-label text-label-sm text-on-error-container block tabular-nums">
                    +{formatINR(selectedClaim.unbilledAmount)} unbilled
                  </span>
                )}
              </div>
            </div>
            <p className="font-body text-body-md text-on-surface bg-surface p-3 rounded-sm">
              {selectedClaim.narrative}
            </p>
            {selectedClaim.reviewerNote && (
              <p className="font-body text-label-sm text-on-warning-container bg-warning-container px-3 py-2 rounded-sm">
                Reviewer note: {selectedClaim.reviewerNote}
              </p>
            )}
          </article>

          <article className="bg-surface-card rounded-md p-4 shadow-sm flex flex-col gap-3">
            <h3 className="font-headline text-headline-md text-on-surface">
              Damage Photos &amp; Bills
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {selectedClaim.photos.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setZoomPhoto(photo)}
                  className="text-left flex flex-col gap-1 group cursor-pointer"
                >
                  <SafeImage
                    src={photo.url}
                    alt={photo.alt}
                    className="w-full h-32 object-cover rounded-sm group-hover:opacity-90 transition-opacity"
                    fallbackIcon="photo"
                  />
                  <span
                    className={`font-label text-label-sm ${
                      photo.label.toLowerCase().includes('bill')
                        ? 'text-secondary'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {photo.label}
                  </span>
                </button>
              ))}
            </div>
          </article>

          <article className="bg-surface-card rounded-md p-4 shadow-sm flex flex-col gap-2">
            <h3 className="font-headline text-headline-md text-on-surface">Matched Items</h3>
            <div className="divide-y divide-surface-container">
              {selectedClaim.items.map((item, idx) => {
                const isMissing = item.evidence === 'missing';
                return (
                  <div
                    key={item.id}
                    className={`${idx === selectedClaim.items.length - 1 ? 'pt-3' : 'py-3'} flex items-center justify-between gap-2`}
                  >
                    <div>
                      <p
                        className={`font-headline text-label-lg ${
                          isMissing ? 'text-on-error-container' : 'text-on-surface'
                        }`}
                      >
                        {item.name} × {item.qty}
                      </p>
                      {isMissing ? (
                        <span className="font-label text-label-sm text-on-error-container inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">error_outline</span>
                          <span>Missing evidence</span>
                        </span>
                      ) : (
                        <span className="font-label text-label-sm text-on-success-container inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">verified</span>
                          <span>Purchase evidence · {item.billRef || '#INV-4092'}</span>
                        </span>
                      )}
                    </div>
                    <span
                      className={`font-rupee text-headline-md tabular-nums ${
                        isMissing ? 'text-on-error-container' : 'text-on-surface'
                      }`}
                    >
                      {formatINR(item.value)}
                    </span>
                  </div>
                );
              })}
            </div>
          </article>
        </section>

        {/* RIGHT PANEL: AI Review Assistant (4 cols) */}
        <aside
          aria-label="AI review assistance"
          className="lg:col-span-4 bg-surface-card rounded-md p-4 shadow-sm flex flex-col gap-3"
        >
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-surface-container">
            <h2 className="font-headline text-headline-md text-on-surface">AI Review Assistant</h2>
            <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
              Advisory only
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {selectedClaim.advisory.map((adv, idx) => {
              const tone =
                adv.type === 'error'
                  ? 'bg-error-container text-on-error-container'
                  : adv.type === 'warning'
                    ? 'bg-warning-container text-on-warning-container'
                    : 'bg-secondary-container text-on-secondary-container';
              return (
                <div key={idx} className={`p-3 rounded-sm flex items-start gap-2 ${tone}`}>
                  <span
                    className="material-symbols-outlined text-[20px] shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    {adv.icon}
                  </span>
                  <div>
                    <p className="font-label text-label-sm">{adv.title}</p>
                    <p className="font-body text-label-sm mt-1">{adv.body}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-3 rounded-sm bg-surface flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-on-surface">Evidence Source</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  verified
                </span>
                <span>{selectedClaim.reviewerStatusLabel}</span>
              </span>
            </div>
            <p className="font-body text-label-sm text-on-surface-variant">
              {selectedClaim.evidenceSummary}
            </p>
          </div>

          <div className="pt-2 border-t border-surface-container flex flex-col gap-2">
            <p className="font-label text-label-sm text-on-surface-variant">
              The AI assists; a human decides.
            </p>

            {noteInputOpen && (
              <div className="flex flex-col gap-2 bg-surface p-2 rounded-sm">
                <input
                  type="text"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Enter note for merchant (optional)"
                  className="min-h-[40px] rounded-sm border border-outline-variant bg-surface-card px-2 font-body text-label-sm focus:border-primary focus:outline-none"
                />
              </div>
            )}

            <button
              type="button"
              onClick={() => handleAction('survey_ready', 'Survey ready', 'Accepted for survey')}
              className="w-full min-h-[48px] px-4 rounded-md bg-primary text-on-primary font-label text-label-lg inline-flex items-center justify-center gap-2 hover:opacity-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">check_circle</span>
              <span>Accept for survey</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  if (!noteInputOpen) {
                    setNoteInputOpen(true);
                  } else {
                    handleAction('sent_back', 'Sent back', 'Sent back with note');
                  }
                }}
                className="min-h-[48px] px-3 rounded-md bg-surface text-on-surface font-label text-label-sm hover:bg-surface-container cursor-pointer"
              >
                Send back with note
              </button>
              <button
                type="button"
                onClick={() =>
                  handleAction('info_needed', 'Info needed', 'Requested more evidence')
                }
                className="min-h-[48px] px-3 rounded-md bg-surface text-on-surface font-label text-label-sm hover:bg-surface-container cursor-pointer"
              >
                Request more evidence
              </button>
            </div>

            <button
              type="button"
              onClick={handleExportSummary}
              className="w-full min-h-[48px] px-4 rounded-md bg-secondary-container text-on-secondary-container font-label text-label-sm inline-flex items-center justify-center gap-2 hover:opacity-90 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">picture_as_pdf</span>
              <span>Export PDF</span>
            </button>

            {toastMsg && (
              <div
                role="status"
                className="p-3 rounded-sm bg-success-container text-on-success-container font-label text-label-sm flex items-center justify-between gap-2"
              >
                <span>{toastMsg}</span>
                <button
                  type="button"
                  onClick={() => setToastMsg(null)}
                  className="underline cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}
          </div>
        </aside>
      </main>

      {/* Lightbox Modal for Evidence Inspection */}
      {zoomPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomPhoto.label}
          onClick={() => setZoomPhoto(null)}
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface-card rounded-md max-w-xl w-full overflow-hidden shadow-xl"
          >
            <div className="px-4 py-3 border-b border-surface-container flex items-center justify-between">
              <span className="font-headline text-label-lg text-on-surface">{zoomPhoto.label}</span>
              <button
                type="button"
                onClick={() => setZoomPhoto(null)}
                className="w-9 h-9 rounded-full hover:bg-surface-container flex items-center justify-center cursor-pointer"
                aria-label="Close preview"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-4 bg-surface">
              <SafeImage
                src={zoomPhoto.url}
                alt={zoomPhoto.alt}
                className="w-full max-h-[70vh] object-contain rounded-sm"
              />
              <p className="font-body text-label-sm text-on-surface-variant mt-2">
                {zoomPhoto.alt}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
