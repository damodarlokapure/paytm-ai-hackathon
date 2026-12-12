import React from 'react';
import { BizKavachLogo, DemoBadge } from './components/SharedUI';
import { COPY } from './i18n';
import { AddPurchaseBillScreen } from './screens/AddPurchaseBillScreen';
import { AppStatesScreen } from './screens/AppStatesScreen';
import { ClaimFileReviewScreen } from './screens/ClaimFileReviewScreen';
import { ClaimSubmittedScreen } from './screens/ClaimSubmittedScreen';
import { ClaimsReviewerDeskScreen } from './screens/ClaimsReviewerDeskScreen';
import { CoverSuggestionsScreen } from './screens/CoverSuggestionsScreen';
import { MerchantHomeScreen } from './screens/MerchantHomeScreen';
import { ReportLossScreen } from './screens/ReportLossScreen';
import { StockProofScreen } from './screens/StockProofScreen';
import { TellAboutShopScreen } from './screens/TellAboutShopScreen';
import { UpdateStockScreen } from './screens/UpdateStockScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { AppProvider, useAppStore } from './store';
import { ScreenId } from './types';

const NAV_ITEMS: { id: ScreenId; labelKey?: keyof typeof COPY.en; fallbackLabel: string; icon: string }[] = [
  { id: 'home', fallbackLabel: 'Home', icon: 'home' },
  { id: 'stock-proof', fallbackLabel: 'Stock Proof', icon: 'inventory_2' },
  { id: 'add-bill', fallbackLabel: 'Add Purchase Bill', icon: 'receipt_long' },
  { id: 'update-stock', fallbackLabel: 'Update Stock', icon: 'edit_note' },
  { id: 'tell-about-shop', fallbackLabel: 'Check My Cover', icon: 'verified_user' },
  { id: 'report-loss', fallbackLabel: 'Report a Loss', icon: 'report_problem' },
  { id: 'app-states', fallbackLabel: 'Offline & Sync', icon: 'cloud_sync' },
];

const BizKavachShell: React.FC = () => {
  const { state, navigate } = useAppStore();

  if (state.currentScreen === 'welcome') {
    return <WelcomeScreen />;
  }

  if (state.currentScreen === 'reviewer-desk') {
    return <ClaimsReviewerDeskScreen />;
  }

  const renderScreen = () => {
    switch (state.currentScreen) {
      case 'home':
        return <MerchantHomeScreen />;
      case 'tell-about-shop':
        return <TellAboutShopScreen />;
      case 'cover-suggestions':
        return <CoverSuggestionsScreen />;
      case 'stock-proof':
        return <StockProofScreen />;
      case 'add-bill':
        return <AddPurchaseBillScreen />;
      case 'update-stock':
        return <UpdateStockScreen />;
      case 'report-loss':
        return <ReportLossScreen />;
      case 'claim-review':
        return <ClaimFileReviewScreen />;
      case 'claim-submitted':
        return <ClaimSubmittedScreen />;
      case 'app-states':
        return <AppStatesScreen />;
      default:
        return <MerchantHomeScreen />;
    }
  };

  const activeNavId = ((): ScreenId => {
    if (state.currentScreen === 'cover-suggestions') return 'tell-about-shop';
    if (state.currentScreen === 'claim-review' || state.currentScreen === 'claim-submitted') {
      return 'report-loss';
    }
    return state.currentScreen;
  })();

  return (
    <div className="min-h-screen bg-surface text-on-surface flex">
      {/* Persistent Desktop App Navigation Rail */}
      <aside
        aria-label="App navigation"
        className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between bg-surface-card border-r border-outline-variant/50 sticky top-0 h-screen"
      >
        <div className="flex flex-col">
          {/* Brand Header */}
          <div className="px-5 py-4 bg-primary text-on-primary flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <div className="w-9 h-9 rounded-sm bg-surface-card flex items-center justify-center shrink-0">
                <BizKavachLogo size={20} />
              </div>
              <div className="min-w-0">
                <span className="font-headline text-headline-md text-on-primary block leading-tight">
                  BizKavach
                </span>
                <span className="font-label text-[11px] text-accent-cyan block truncate">
                  {state.shopName}
                </span>
              </div>
            </button>
          </div>

          {/* Primary App Navigation */}
          <nav className="p-3 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = activeNavId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[44px] px-3 rounded-md flex items-center gap-3 text-left font-label text-label-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-primary-container text-primary'
                      : 'text-on-surface-variant hover:bg-surface hover:text-on-surface'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[20px] shrink-0 ${
                      active ? 'material-symbols-filled text-primary' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="truncate">{item.fallbackLabel}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Role & Language Footer */}
        <div className="p-3 border-t border-surface-container flex flex-col gap-2">
          <button
            type="button"
            onClick={() => navigate('reviewer-desk')}
            className="min-h-[44px] px-3 rounded-md bg-secondary-container text-on-secondary-container font-label text-label-sm flex items-center justify-between gap-2 hover:opacity-90 cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">fact_check</span>
              <span>Claims Reviewer Desk</span>
            </span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>

          <div className="flex items-center justify-between px-1 pt-1">
            <DemoBadge />
            <button
              type="button"
              onClick={() => navigate('welcome')}
              className="font-label text-label-sm text-on-surface-variant hover:text-primary cursor-pointer"
            >
              Language
            </button>
          </div>
        </div>
      </aside>

      {/* Main Responsive App Viewport */}
      <div className="flex-1 min-w-0 flex flex-col">{renderScreen()}</div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <BizKavachShell />
    </AppProvider>
  );
}
