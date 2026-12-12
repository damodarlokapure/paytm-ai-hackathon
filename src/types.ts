export type Language = 'hi' | 'mr' | 'en';

export type ScreenId =
  | 'welcome'
  | 'home'
  | 'tell-about-shop'
  | 'cover-suggestions'
  | 'stock-proof'
  | 'add-bill'
  | 'update-stock'
  | 'report-loss'
  | 'claim-review'
  | 'claim-submitted'
  | 'app-states'
  | 'reviewer-desk';

export type EvidenceStatus = 'confirmed' | 'bill' | 'missing';

export interface StockItem {
  id: string;
  name: string;
  shortName: string;
  unit: string;
  unitPlural: string;
  quantity: number;
  unitPrice: number;
  evidenceStatus: EvidenceStatus;
  billRef?: string;
}

export interface BillLineItem {
  id: string;
  name: string;
  qtyDesc: string;
  amount: number;
}

export interface PurchaseBill {
  id: string;
  invoiceNo: string;
  vendor: string;
  date: string;
  total: number;
  items: BillLineItem[];
  imageUrl: string;
}

export type IncidentType = 'Flood' | 'Fire' | 'Storm' | 'Theft';

export interface LossPhoto {
  id: string;
  url: string;
  alt: string;
  label: string;
}

export interface DamagedItemEntry {
  id: string;
  name: string;
  unitLabel: string;
  qty: number;
  unitPrice: number;
  selected: boolean;
  evidence: 'bill' | 'missing';
  billRef?: string;
}

export interface ShopProfile {
  transcript: string;
  category: string;
  estStockValue: number;
  staff: string;
  equipment: string;
}

export interface CoverSelection {
  coreFireFloodStock: boolean;
  recommendedCoverAmount: number;
  burglary: boolean;
  electronics: boolean;
  staffInjury: boolean;
  publicLiability: boolean;
}

export type ClaimStatus = 'needs_check' | 'survey_ready' | 'info_needed' | 'sent_back';

export interface ClaimAdvisory {
  type: 'error' | 'warning' | 'info';
  icon: string;
  title: string;
  body: string;
}

export interface ClaimRecord {
  id: string;
  shortId: string;
  shopName: string;
  city: string;
  eventType: IncidentType;
  incidentDate: string;
  submittedAt: string;
  status: ClaimStatus;
  documentedLoss: number;
  unbilledAmount: number;
  excess: number;
  narrative: string;
  photos: LossPhoto[];
  items: {
    id: string;
    name: string;
    qty: number;
    value: number;
    evidence: 'bill' | 'missing';
    billRef?: string;
  }[];
  advisory: ClaimAdvisory[];
  evidenceSummary: string;
  reviewerStatusLabel: string;
  reviewerNote?: string;
}

export interface BizKavachState {
  language: Language;
  currentScreen: ScreenId;
  shopName: string;
  estimatedStock: number;
  insuredAmount: number;
  verifiedBillsCount: number;
  purchaseEvidenceTotal: number;
  merchantConfirmedTotal: number;
  unbilledEstimate: number;
  shopProfile: ShopProfile;
  coverSelection: CoverSelection;
  bills: PurchaseBill[];
  stockItems: StockItem[];
  draftLoss: {
    eventType: IncidentType;
    transcript: string;
    incidentDate: string;
    photos: LossPhoto[];
    damagedItems: DamagedItemEntry[];
  };
  lastSubmittedClaimId: string;
  claims: ClaimRecord[];
  selectedReviewerClaimId: string;
  isOfflineSimulated: boolean;
}
