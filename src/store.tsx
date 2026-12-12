import React, { createContext, useContext, useEffect, useState } from 'react';
import { ASSETS } from './i18n';
import {
  BizKavachState,
  BillLineItem,
  ClaimRecord,
  ClaimStatus,
  IncidentType,
  Language,
  LossPhoto,
  ScreenId,
} from './types';

const STORAGE_KEY = 'bizkavach_app_state_v1';

export function getInitialState(): BizKavachState {
  return {
    language: 'en',
    currentScreen: 'welcome',
    shopName: 'Ramesh General Store',
    estimatedStock: 370000,
    insuredAmount: 300000,
    verifiedBillsCount: 14,
    purchaseEvidenceTotal: 285000,
    merchantConfirmedTotal: 325000,
    unbilledEstimate: 45000,
    shopProfile: {
      transcript:
        'Kirana store, approximately ₹2.8 lakh stock, one helper. Two deep freezers and one billing machine.',
      category: 'Kirana Store',
      estStockValue: 280000,
      staff: '1 Helper',
      equipment: '2 Freezers, POS',
    },
    coverSelection: {
      coreFireFloodStock: true,
      recommendedCoverAmount: 370000,
      burglary: true,
      electronics: true,
      staffInjury: false,
      publicLiability: false,
    },
    bills: [
      {
        id: 'bill-4092',
        invoiceNo: 'INV-4092',
        vendor: 'Sharma Wholesale Traders',
        date: '04 Dec 2026',
        total: 48100,
        imageUrl: ASSETS.purchaseBillSample,
        items: [
          {
            id: 'li-1',
            name: 'Fortune Sunflower Oil (15L Tin)',
            qtyDesc: '10 × ₹1,950',
            amount: 19500,
          },
          {
            id: 'li-2',
            name: 'Toor Dal Grade-A (50kg Bag)',
            qtyDesc: '4 × ₹5,800',
            amount: 23200,
          },
          {
            id: 'li-3',
            name: 'Parle-G & Assorted Biscuits',
            qtyDesc: '12 boxes × ₹450',
            amount: 5400,
          },
        ],
      },
    ],
    stockItems: [
      {
        id: 'oil',
        name: 'Sunflower Oil (15L Tin)',
        shortName: 'Sunflower Oil (15L)',
        unit: 'tin',
        unitPlural: 'tins',
        quantity: 18,
        unitPrice: 1950,
        evidenceStatus: 'confirmed',
        billRef: '#INV-4092',
      },
      {
        id: 'biscuit',
        name: 'Assorted Biscuit Cartons',
        shortName: 'Biscuit Cartons',
        unit: 'box',
        unitPlural: 'boxes',
        quantity: 24,
        unitPrice: 450,
        evidenceStatus: 'bill',
        billRef: '#INV-4092',
      },
      {
        id: 'rice',
        name: 'Kolam Rice (25kg Bag)',
        shortName: 'Kolam Rice (25kg)',
        unit: 'bag',
        unitPlural: 'bags',
        quantity: 14,
        unitPrice: 2350,
        evidenceStatus: 'missing',
      },
    ],
    draftLoss: {
      eventType: 'Flood',
      transcript:
        'कल रात भारी बारिश से दुकान में पानी भर गया। नीचे के रैक पर रखे चावल के बोरे, तेल के टिन और बिस्कुट के कार्टन भीग गए।',
      incidentDate: '2026-12-09',
      photos: [
        {
          id: 'p-1',
          url: ASSETS.damageFlood1,
          alt: 'Water-damaged rice bags on shop floor',
          label: 'Photo 1',
        },
        {
          id: 'p-2',
          url: ASSETS.damageFlood2,
          alt: 'Flooded lower shelves and oil tins',
          label: 'Photo 2',
        },
      ],
      damagedItems: [
        {
          id: 'oil',
          name: 'Sunflower Oil (15L)',
          unitLabel: 'tins',
          qty: 8,
          unitPrice: 1950,
          selected: true,
          evidence: 'bill',
          billRef: '#INV-4092',
        },
        {
          id: 'biscuit',
          name: 'Biscuit Cartons',
          unitLabel: 'boxes',
          qty: 12,
          unitPrice: 450,
          selected: true,
          evidence: 'bill',
          billRef: '#INV-4092',
        },
        {
          id: 'rice',
          name: 'Kolam Rice (25kg)',
          unitLabel: 'bags',
          qty: 6,
          unitPrice: 14000 / 6,
          selected: true,
          evidence: 'missing',
        },
      ],
    },
    lastSubmittedClaimId: 'CLM-DEMO-2026-8419',
    selectedReviewerClaimId: 'CLM-DEMO-2026-8419',
    isOfflineSimulated: false,
    claims: [
      {
        id: 'CLM-DEMO-2026-8419',
        shortId: 'CLM-DEMO-8419',
        shopName: 'Ramesh General Store',
        city: 'Pune',
        eventType: 'Flood',
        incidentDate: '09 Dec 2026',
        submittedAt: '11 Dec 2026',
        status: 'needs_check',
        documentedLoss: 21000,
        unbilledAmount: 14000,
        excess: 5000,
        narrative:
          'Heavy rain flooded the ground-floor store overnight on 09 Dec 2026, soaking lower-rack rice sacks, oil tins, and biscuit cartons.',
        photos: [
          {
            id: 'c1-p1',
            url: ASSETS.damageFlood1,
            alt: 'Water-damaged rice bags',
            label: 'Photo 1',
          },
          {
            id: 'c1-p2',
            url: ASSETS.damageFlood2,
            alt: 'Flooded lower shelves',
            label: 'Photo 2',
          },
          {
            id: 'c1-b1',
            url: ASSETS.purchaseBillSample,
            alt: 'Sharma Wholesale GST Invoice',
            label: 'Bill #INV-4092',
          },
        ],
        items: [
          {
            id: 'oil',
            name: 'Sunflower Oil (15L)',
            qty: 8,
            value: 15600,
            evidence: 'bill',
            billRef: '#INV-4092',
          },
          {
            id: 'biscuit',
            name: 'Biscuit Cartons',
            qty: 12,
            value: 5400,
            evidence: 'bill',
            billRef: '#INV-4092',
          },
          {
            id: 'rice',
            name: 'Kolam Rice (25kg)',
            qty: 6,
            value: 14000,
            evidence: 'missing',
          },
        ],
        advisory: [
          {
            type: 'error',
            icon: 'receipt_long',
            title: 'Missing purchase evidence',
            body: '6 × Kolam Rice bags (₹14,000) lack an uploaded invoice.',
          },
          {
            type: 'warning',
            icon: 'balance',
            title: 'Quantity & cover check',
            body: 'Est. stock ₹3,70,000 vs ₹3,00,000 insured (18.9% gap). All 12 biscuit boxes from 04 Dec bill claimed—verify interim sales.',
          },
          {
            type: 'info',
            icon: 'content_copy',
            title: 'Duplicate check clear',
            body: 'Bill #INV-4092 appears once in this claim file.',
          },
        ],
        evidenceSummary: '60% Purchase evidence · 40% Missing evidence · Excess ₹5,000',
        reviewerStatusLabel: 'Reviewer approved',
      },
      {
        id: 'CLM-DEMO-2026-8394',
        shortId: 'CLM-DEMO-8394',
        shopName: 'Laxmi Kirana Mart',
        city: 'Satara',
        eventType: 'Fire',
        incidentDate: '06 Dec 2026',
        submittedAt: '08 Dec 2026',
        status: 'survey_ready',
        documentedLoss: 62500,
        unbilledAmount: 0,
        excess: 5000,
        narrative:
          'Electrical short-circuit near the rear storage rack scorched packaged pulses, tea cartons, and the POS weighing terminal.',
        photos: [
          {
            id: 'c2-p1',
            url: ASSETS.damageFlood2,
            alt: 'Damaged shelf stock at Laxmi Kirana Mart',
            label: 'Shelf Photo',
          },
          {
            id: 'c2-b1',
            url: ASSETS.purchaseBillSample,
            alt: 'Verified GST wholesale invoice',
            label: 'Bill #INV-3911',
          },
        ],
        items: [
          {
            id: 'tea',
            name: 'Assam Leaf Tea (1kg Packs)',
            qty: 40,
            value: 22000,
            evidence: 'bill',
            billRef: '#INV-3911',
          },
          {
            id: 'dal',
            name: 'Toor Dal Grade-A (50kg)',
            qty: 5,
            value: 29000,
            evidence: 'bill',
            billRef: '#INV-3911',
          },
          {
            id: 'pos',
            name: 'Digital Weighing Scale & POS',
            qty: 1,
            value: 11500,
            evidence: 'bill',
            billRef: '#INV-3880',
          },
        ],
        advisory: [
          {
            type: 'info',
            icon: 'verified',
            title: 'All items backed by GST bills',
            body: '100% of claimed goods match invoices #INV-3911 and #INV-3880.',
          },
          {
            type: 'info',
            icon: 'balance',
            title: 'Cover within insured limit',
            body: 'Estimated stock ₹4,10,000 is within ₹4,50,000 sum insured.',
          },
        ],
        evidenceSummary: '100% Purchase evidence · 0% Missing evidence · Excess ₹5,000',
        reviewerStatusLabel: 'Survey ready',
      },
      {
        id: 'CLM-DEMO-2026-8371',
        shortId: 'CLM-DEMO-8371',
        shopName: 'Patel Provision Store',
        city: 'Nashik',
        eventType: 'Theft',
        incidentDate: '03 Dec 2026',
        submittedAt: '05 Dec 2026',
        status: 'info_needed',
        documentedLoss: 12800,
        unbilledAmount: 12000,
        excess: 5000,
        narrative:
          'Shutter lock forced open overnight; dry-fruit jars, edible oil pouches, and cash drawer items reported missing.',
        photos: [
          {
            id: 'c3-p1',
            url: ASSETS.damageFlood1,
            alt: 'Disturbed stock area inside store',
            label: 'Store Photo',
          },
          {
            id: 'c3-b1',
            url: ASSETS.purchaseBillSample,
            alt: 'Supplier bill #INV-3704',
            label: 'Bill #INV-3704',
          },
        ],
        items: [
          {
            id: 'oil-pouch',
            name: 'Refined Oil Pouches (1L Box)',
            qty: 10,
            value: 12800,
            evidence: 'bill',
            billRef: '#INV-3704',
          },
          {
            id: 'dryfruit',
            name: 'Assorted Cashew & Almond Jars',
            qty: 12,
            value: 12000,
            evidence: 'missing',
          },
        ],
        advisory: [
          {
            type: 'error',
            icon: 'local_police',
            title: 'Police station GD / FIR copy pending',
            body: 'Theft claims require a stamped police report upload before survey scheduling.',
          },
          {
            type: 'warning',
            icon: 'receipt_long',
            title: 'Dry-fruit invoice missing',
            body: '12 jars (₹12,000) have no supplier bill linked.',
          },
        ],
        evidenceSummary: '52% Purchase evidence · 48% Missing evidence · Excess ₹5,000',
        reviewerStatusLabel: 'Info needed',
      },
    ],
  };
}

function parseTranscriptProfile(transcript: string): {
  category: string;
  estStockValue: number;
  staff: string;
  equipment: string;
} {
  const lower = transcript.toLowerCase();
  const category = lower.includes('general')
    ? 'General Store'
    : lower.includes('medical') || lower.includes('pharmacy')
      ? 'Medical Store'
      : 'Kirana Store';

  let estStockValue = 280000;
  const lakhMatch = lower.match(/(\d+(?:\.\d+)?)\s*(?:lakh|l\b)/i);
  if (lakhMatch) {
    estStockValue = Math.round(parseFloat(lakhMatch[1]) * 100000);
  } else {
    const numMatch = transcript.match(/₹\s*([\d,]+)/);
    if (numMatch) {
      const parsed = parseInt(numMatch[1].replace(/,/g, ''), 10);
      if (!isNaN(parsed) && parsed > 1000) estStockValue = parsed;
    }
  }

  let staff = '1 Helper';
  if (lower.includes('two helper') || lower.includes('2 helper')) staff = '2 Helpers';
  else if (lower.includes('no helper') || lower.includes('alone')) staff = 'Owner only';

  const equipParts: string[] = [];
  if (lower.includes('freezer')) equipParts.push('2 Freezers');
  if (lower.includes('billing') || lower.includes('pos')) equipParts.push('POS');
  if (lower.includes('scale') || lower.includes('weighing')) equipParts.push('Scale');
  const equipment = equipParts.length > 0 ? equipParts.join(', ') : 'Counter, Racks';

  return { category, estStockValue, staff, equipment };
}

interface AppContextValue {
  state: BizKavachState;
  setLanguage: (lang: Language) => void;
  navigate: (screen: ScreenId) => void;
  updateShopTranscript: (transcript: string) => void;
  toggleCoverAddon: (key: keyof BizKavachState['coverSelection']) => void;
  applySuggestedCover: () => void;
  addPurchaseBill: (params: {
    vendor: string;
    invoiceNo: string;
    date: string;
    items: BillLineItem[];
  }) => void;
  applyStockUpdates: (deltas: Record<string, number>) => void;
  setLossEventType: (type: IncidentType) => void;
  setLossTranscript: (transcript: string) => void;
  setLossDate: (date: string) => void;
  addLossPhoto: (photo: LossPhoto) => void;
  toggleDamagedItem: (id: string) => void;
  updateDamagedItemQty: (id: string, qty: number) => void;
  submitClaimFile: () => void;
  selectReviewerClaim: (id: string) => void;
  updateClaimStatus: (claimId: string, status: ClaimStatus, label: string, note?: string) => void;
  toggleOfflineSimulated: () => void;
  addManualFallbackItem: (name: string, qty: number, value: number) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<BizKavachState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as BizKavachState;
        if (parsed && parsed.claims && parsed.stockItems) {
          return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
    return getInitialState();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const setLanguage = (language: Language) => {
    setState((prev) => ({ ...prev, language }));
  };

  const navigate = (currentScreen: ScreenId) => {
    setState((prev) => ({ ...prev, currentScreen }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateShopTranscript = (transcript: string) => {
    const parsed = parseTranscriptProfile(transcript);
    setState((prev) => ({
      ...prev,
      shopProfile: {
        transcript,
        ...parsed,
      },
    }));
  };

  const toggleCoverAddon = (key: keyof BizKavachState['coverSelection']) => {
    if (key === 'recommendedCoverAmount') return;
    setState((prev) => ({
      ...prev,
      coverSelection: {
        ...prev.coverSelection,
        [key]: !prev.coverSelection[key],
      },
    }));
  };

  const applySuggestedCover = () => {
    setState((prev) => ({
      ...prev,
      insuredAmount: prev.coverSelection.coreFireFloodStock
        ? prev.coverSelection.recommendedCoverAmount
        : prev.insuredAmount,
      currentScreen: 'stock-proof',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addPurchaseBill = ({
    vendor,
    invoiceNo,
    date,
    items,
  }: {
    vendor: string;
    invoiceNo: string;
    date: string;
    items: BillLineItem[];
  }) => {
    const total = items.reduce((sum, item) => sum + item.amount, 0);
    const hasRice = items.some((i) => i.name.toLowerCase().includes('rice'));

    setState((prev) => {
      const newBill = {
        id: 'bill-' + Date.now(),
        invoiceNo: invoiceNo.trim() || 'INV-NEW',
        vendor: vendor.trim() || 'Wholesale Traders',
        date: date.trim() || '11 Dec 2026',
        total,
        items,
        imageUrl: ASSETS.purchaseBillSample,
      };

      const updatedDamaged = hasRice
        ? prev.draftLoss.damagedItems.map((d) =>
            d.id === 'rice' ? { ...d, evidence: 'bill' as const, billRef: '#' + newBill.invoiceNo } : d
          )
        : prev.draftLoss.damagedItems;

      const updatedStockItems = hasRice
        ? prev.stockItems.map((s) =>
            s.id === 'rice'
              ? { ...s, evidenceStatus: 'bill' as const, billRef: '#' + newBill.invoiceNo }
              : s
          )
        : prev.stockItems;

      return {
        ...prev,
        bills: [newBill, ...prev.bills],
        verifiedBillsCount: prev.verifiedBillsCount + 1,
        purchaseEvidenceTotal: prev.purchaseEvidenceTotal + total,
        estimatedStock: prev.estimatedStock + total,
        stockItems: updatedStockItems,
        draftLoss: {
          ...prev.draftLoss,
          damagedItems: updatedDamaged,
        },
        currentScreen: 'stock-proof',
      };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const applyStockUpdates = (deltas: Record<string, number>) => {
    setState((prev) => {
      let netValueDelta = 0;
      const updatedItems = prev.stockItems.map((item) => {
        const delta = deltas[item.id] || 0;
        netValueDelta += delta * item.unitPrice;
        return {
          ...item,
          quantity: Math.max(0, item.quantity + delta),
        };
      });

      return {
        ...prev,
        stockItems: updatedItems,
        estimatedStock: Math.max(0, prev.estimatedStock + netValueDelta),
        merchantConfirmedTotal: Math.max(0, prev.merchantConfirmedTotal + netValueDelta),
        currentScreen: 'stock-proof',
      };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setLossEventType = (eventType: IncidentType) => {
    setState((prev) => ({
      ...prev,
      draftLoss: { ...prev.draftLoss, eventType },
    }));
  };

  const setLossTranscript = (transcript: string) => {
    setState((prev) => ({
      ...prev,
      draftLoss: { ...prev.draftLoss, transcript },
    }));
  };

  const setLossDate = (incidentDate: string) => {
    setState((prev) => ({
      ...prev,
      draftLoss: { ...prev.draftLoss, incidentDate },
    }));
  };

  const addLossPhoto = (photo: LossPhoto) => {
    setState((prev) => {
      if (prev.draftLoss.photos.length >= 4) return prev;
      return {
        ...prev,
        draftLoss: {
          ...prev.draftLoss,
          photos: [...prev.draftLoss.photos, photo],
        },
      };
    });
  };

  const toggleDamagedItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      draftLoss: {
        ...prev.draftLoss,
        damagedItems: prev.draftLoss.damagedItems.map((item) =>
          item.id === id ? { ...item, selected: !item.selected } : item
        ),
      },
    }));
  };

  const updateDamagedItemQty = (id: string, qty: number) => {
    const safeQty = Math.max(1, Math.round(qty));
    setState((prev) => ({
      ...prev,
      draftLoss: {
        ...prev.draftLoss,
        damagedItems: prev.draftLoss.damagedItems.map((item) =>
          item.id === id ? { ...item, qty: safeQty } : item
        ),
      },
    }));
  };

  const submitClaimFile = () => {
    setState((prev) => {
      const selectedItems = prev.draftLoss.damagedItems.filter((i) => i.selected);
      const claimItems = selectedItems.map((i) => ({
        id: i.id,
        name: i.name,
        qty: i.qty,
        value: Math.round(i.qty * i.unitPrice),
        evidence: i.evidence,
        billRef: i.billRef,
      }));

      const documentedLoss = claimItems
        .filter((i) => i.evidence === 'bill')
        .reduce((s, i) => s + i.value, 0);
      const unbilledAmount = claimItems
        .filter((i) => i.evidence === 'missing')
        .reduce((s, i) => s + i.value, 0);

      const formattedDate = prev.draftLoss.incidentDate
        ? new Date(prev.draftLoss.incidentDate + 'T00:00:00').toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })
        : '09 Dec 2026';

      const targetId = 'CLM-DEMO-2026-8419';
      const updatedClaims = prev.claims.map((claim) => {
        if (claim.id !== targetId) return claim;
        return {
          ...claim,
          eventType: prev.draftLoss.eventType,
          incidentDate: formattedDate,
          documentedLoss,
          unbilledAmount,
          narrative: prev.draftLoss.transcript,
          items: claimItems,
          photos: [
            ...prev.draftLoss.photos,
            {
              id: 'bill-attach',
              url: ASSETS.purchaseBillSample,
              alt: 'Sharma Wholesale GST Invoice',
              label: 'Bill #INV-4092',
            },
          ],
          status: (unbilledAmount > 0 ? 'needs_check' : 'survey_ready') as ClaimStatus,
        };
      });

      return {
        ...prev,
        claims: updatedClaims,
        lastSubmittedClaimId: targetId,
        currentScreen: 'claim-submitted',
      };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectReviewerClaim = (selectedReviewerClaimId: string) => {
    setState((prev) => ({ ...prev, selectedReviewerClaimId }));
  };

  const updateClaimStatus = (
    claimId: string,
    status: ClaimStatus,
    reviewerStatusLabel: string,
    reviewerNote?: string
  ) => {
    setState((prev) => ({
      ...prev,
      claims: prev.claims.map((c) =>
        c.id === claimId
          ? { ...c, status, reviewerStatusLabel, reviewerNote: reviewerNote ?? c.reviewerNote }
          : c
      ),
    }));
  };

  const toggleOfflineSimulated = () => {
    setState((prev) => ({ ...prev, isOfflineSimulated: !prev.isOfflineSimulated }));
  };

  const addManualFallbackItem = (name: string, qty: number, value: number) => {
    if (!name.trim() || value <= 0) return;
    setState((prev) => ({
      ...prev,
      estimatedStock: prev.estimatedStock + value,
      merchantConfirmedTotal: prev.merchantConfirmedTotal + value,
      stockItems: [
        ...prev.stockItems,
        {
          id: 'manual-' + Date.now(),
          name: name.trim(),
          shortName: name.trim(),
          unit: 'unit',
          unitPlural: 'units',
          quantity: Math.max(1, qty),
          unitPrice: Math.round(value / Math.max(1, qty)),
          evidenceStatus: 'confirmed',
        },
      ],
    }));
  };

  const resetDemoData = () => {
    const fresh = getInitialState();
    setState((prev) => ({
      ...fresh,
      currentScreen: prev.currentScreen,
    }));
  };

  return (
    <AppContext.Provider
      value={{
        state,
        setLanguage,
        navigate,
        updateShopTranscript,
        toggleCoverAddon,
        applySuggestedCover,
        addPurchaseBill,
        applyStockUpdates,
        setLossEventType,
        setLossTranscript,
        setLossDate,
        addLossPhoto,
        toggleDamagedItem,
        updateDamagedItemQty,
        submitClaimFile,
        selectReviewerClaim,
        updateClaimStatus,
        toggleOfflineSimulated,
        addManualFallbackItem,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useAppStore(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppStore must be used inside AppProvider');
  return ctx;
}
