import React, { useRef, useState } from 'react';
import { MobileAppBar, SafeImage } from '../components/SharedUI';
import { ASSETS, COPY, formatINR } from '../i18n';
import { useAppStore } from '../store';
import { BillLineItem } from '../types';

type BillState = 'scan' | 'loading' | 'review' | 'error';

export const AddPurchaseBillScreen: React.FC = () => {
  const { state, addPurchaseBill } = useAppStore();
  const t = COPY[state.language];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [billState, setBillState] = useState<BillState>('review');
  const [previewUrl, setPreviewUrl] = useState<string>(ASSETS.purchaseBillSample);
  const [vendor, setVendor] = useState('Sharma Wholesale Traders');
  const [invoiceNo, setInvoiceNo] = useState('INV-4092');
  const [billDate, setBillDate] = useState('04 Dec 2026');
  const [items, setItems] = useState<BillLineItem[]>([
    {
      id: 'b-1',
      name: 'Fortune Sunflower Oil (15L Tin)',
      qtyDesc: '10 × ₹1,950',
      amount: 19500,
    },
    {
      id: 'b-2',
      name: 'Toor Dal Grade-A (50kg Bag)',
      qtyDesc: '4 × ₹5,800',
      amount: 23200,
    },
    {
      id: 'b-3',
      name: 'Parle-G & Assorted Biscuits',
      qtyDesc: '12 boxes × ₹450',
      amount: 5400,
    },
  ]);

  const isDuplicate = state.bills.some(
    (b) => b.invoiceNo.toLowerCase() === invoiceNo.trim().toLowerCase()
  );
  const totalAmount = items.reduce((sum, item) => sum + item.amount, 0);

  const triggerCapture = () => {
    setBillState('loading');
    setTimeout(() => {
      setBillState('review');
    }, 800);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewUrl(reader.result);
        triggerCapture();
      }
    };
    reader.readAsDataURL(file);
  };

  const loadRiceMissingSample = () => {
    setVendor('Patil Agro Grains');
    setInvoiceNo('INV-4108');
    setBillDate('08 Dec 2026');
    setItems([
      {
        id: 'rice-b-1',
        name: 'Kolam Rice (25kg Bag)',
        qtyDesc: '14 bags × ₹2,350',
        amount: 32900,
      },
    ]);
  };

  const tabs: { id: BillState; label: string }[] = [
    { id: 'scan', label: '1. Camera' },
    { id: 'loading', label: '2. Reading' },
    { id: 'review', label: '3. Extracted' },
    { id: 'error', label: '4. OCR Error' },
  ];

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-between">
      <div>
        <MobileAppBar
          title={t.addPurchaseBillTitle}
          subtitle={t.scanGstBill}
          backTo="stock-proof"
          backLabel="Back to Stock Proof"
        />

        <main className="max-w-4xl mx-auto px-4 lg:px-8 py-4 lg:py-6 flex flex-col gap-3">
          {/* State Switcher */}
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Bill scan states">
            {tabs.map((tab) => {
              const active = billState === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setBillState(tab.id)}
                  className={`min-h-[40px] px-3 rounded-full font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-card shadow-sm text-on-surface hover:bg-primary-container'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* STATE 1: Camera */}
          {billState === 'scan' && (
            <section className="flex flex-col gap-3">
              <div className="relative rounded-md overflow-hidden border-2 border-dashed border-accent-cyan bg-on-surface p-2">
                <SafeImage
                  src={previewUrl}
                  alt="Wholesale purchase bill inside scanning frame"
                  className="w-full h-64 object-cover rounded-sm opacity-90"
                  fallbackIcon="receipt_long"
                />
                <div className="mt-2 flex items-center justify-center gap-1 text-surface-card font-label text-label-sm">
                  <span
                    className="material-symbols-outlined text-[18px] text-accent-cyan"
                    aria-hidden="true"
                  >
                    center_focus_strong
                  </span>
                  <span>Align bill edges inside frame</span>
                </div>
              </div>

              <div className="bg-surface-card rounded-md p-4 shadow-sm flex flex-col gap-2">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Tips for a clear photo
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Keep the bill flat in good light with vendor name, invoice number, and total
                  visible.
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="flex gap-2 mt-1">
                  <button
                    type="button"
                    onClick={triggerCapture}
                    className="flex-1 min-h-[48px] rounded-md bg-accent-cyan text-on-accent-cyan font-label text-label-lg inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-95"
                  >
                    <span className="material-symbols-outlined text-[20px]">photo_camera</span>
                    <span>Capture &amp; Read Bill</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    aria-label="Upload bill image"
                    className="min-h-[48px] px-3 rounded-md bg-surface-container text-primary font-label text-label-sm inline-flex items-center justify-center cursor-pointer hover:bg-primary-container"
                  >
                    <span className="material-symbols-outlined text-[20px]">upload_file</span>
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* STATE 2: Loading */}
          {billState === 'loading' && (
            <section className="bg-surface-card rounded-md p-6 shadow-sm flex flex-col items-center text-center gap-3">
              <span
                className="material-symbols-outlined text-[40px] text-primary animate-spin"
                aria-hidden="true"
              >
                progress_activity
              </span>
              <div>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Reading purchase bill...
                </h2>
                <p className="font-body text-body-md text-on-surface-variant mt-1">
                  Extracting items and checking for duplicate invoices.
                </p>
              </div>
            </section>
          )}

          {/* STATE 4: OCR Error */}
          {billState === 'error' && (
            <section className="flex flex-col gap-3">
              <div
                role="alert"
                className="flex items-start gap-2 p-4 rounded-md bg-error-container text-on-error-container"
              >
                <span
                  className="material-symbols-outlined text-[22px] shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  error_outline
                </span>
                <div>
                  <p className="font-label text-label-lg">
                    Bill could not be read (try better light)
                  </p>
                  <p className="font-body text-label-sm mt-1">
                    No internet? You can enter the bill details manually below.
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setBillState('scan')}
                  className="flex-1 min-h-[48px] rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer"
                >
                  Retry Camera
                </button>
                <button
                  type="button"
                  onClick={() => setBillState('review')}
                  className="flex-1 min-h-[48px] rounded-md bg-surface-card shadow-sm text-primary font-label text-label-sm cursor-pointer hover:bg-primary-container"
                >
                  Manual Entry
                </button>
              </div>
            </section>
          )}

          {/* STATE 3: Extracted Review */}
          {billState === 'review' && (
            <section className="flex flex-col gap-3">
              {isDuplicate && (
                <div
                  role="alert"
                  className="flex items-start gap-2 p-3 rounded-md bg-warning-container text-on-warning-container"
                >
                  <span
                    className="material-symbols-outlined text-[20px] shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    content_copy
                  </span>
                  <div className="flex-1">
                    <p className="font-body text-label-sm">
                      Possible duplicate: Invoice #{invoiceNo} from Sharma Wholesale (04 Dec) is
                      already in your ledger.
                    </p>
                    <button
                      type="button"
                      onClick={loadRiceMissingSample}
                      className="mt-1.5 font-label text-label-sm text-primary underline cursor-pointer"
                    >
                      Load new Kolam Rice bill (#INV-4108) instead
                    </button>
                  </div>
                </div>
              )}

              <article className="bg-surface-card rounded-md p-4 shadow-sm flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-headline text-headline-md text-on-surface">Bill Details</h2>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                    AI extracted · Edit
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-on-surface-variant">Vendor</span>
                    <input
                      type="text"
                      value={vendor}
                      onChange={(e) => setVendor(e.target.value)}
                      className="min-h-[48px] rounded-sm border border-outline-variant bg-surface px-3 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                    />
                  </label>

                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Invoice No.
                      </span>
                      <input
                        type="text"
                        value={invoiceNo}
                        onChange={(e) => setInvoiceNo(e.target.value)}
                        className="min-h-[48px] rounded-sm border border-outline-variant bg-surface px-3 font-body text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-on-surface-variant">Date</span>
                      <input
                        type="text"
                        value={billDate}
                        onChange={(e) => setBillDate(e.target.value)}
                        className="min-h-[48px] rounded-sm border border-outline-variant bg-surface px-3 font-body text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none"
                      />
                    </label>
                  </div>
                </div>

                {/* Line Items */}
                <div className="divide-y divide-surface-container pt-1">
                  {items.map((item, idx) => (
                    <div key={item.id} className="py-2 flex items-center justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => {
                            const val = e.target.value;
                            setItems((prev) =>
                              prev.map((p, i) => (i === idx ? { ...p, name: val } : p))
                            );
                          }}
                          className="w-full bg-transparent border-0 p-0 font-body text-body-md text-on-surface font-medium focus:outline-none"
                        />
                        <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                          {item.qtyDesc}
                        </span>
                      </div>
                      <span className="font-rupee text-label-lg text-on-surface tabular-nums shrink-0">
                        {formatINR(item.amount)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-surface-container flex items-center justify-between">
                  <span className="font-headline text-headline-md text-on-surface">Total</span>
                  <span className="font-rupee text-rupee-lg text-primary tabular-nums">
                    {formatINR(totalAmount)}
                  </span>
                </div>
              </article>
            </section>
          )}
        </main>
      </div>

      <footer className="sticky bottom-0 bg-surface-card border-t border-outline-variant p-4">
        <div className="max-w-4xl mx-auto">
          <button
            type="button"
            onClick={() => addPurchaseBill({ vendor, invoiceNo, date: billDate, items })}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              check_circle
            </span>
            <span>{t.looksRightAdd}</span>
          </button>
        </div>
      </footer>
    </div>
  );
};
