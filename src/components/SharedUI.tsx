import React, { useState } from 'react';
import { COPY } from '../i18n';
import { useAppStore } from '../store';
import { Language, ScreenId } from '../types';

export const BizKavachLogo: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true">
    <path
      d="M22 4L7 10.5V21C7 30.8 13.4 39.7 22 42C30.6 39.7 37 30.8 37 21V10.5L22 4Z"
      fill="#002E6E"
      stroke="#00B9F1"
      strokeWidth="3"
    />
    <path
      d="M15 20.5H29V29.5C29 30.6 28.1 31.5 27 31.5H17C15.9 31.5 15 30.6 15 29.5V20.5Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const DemoBadge: React.FC = () => (
  <span
    role="status"
    className="shrink-0 whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm"
  >
    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
      science
    </span>
    <span>Demo data</span>
  </span>
);

export const LanguageSwitch: React.FC = () => {
  const { state, setLanguage } = useAppStore();
  const options: { code: Language; label: string; isDevanagari?: boolean }[] = [
    { code: 'hi', label: 'हिंदी', isDevanagari: true },
    { code: 'mr', label: 'मराठी', isDevanagari: true },
    { code: 'en', label: 'EN' },
  ];

  return (
    <div
      className="inline-flex rounded-full bg-surface-card p-0.5 shrink-0"
      role="group"
      aria-label="Language switch"
    >
      {options.map((opt) => {
        const active = state.language === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLanguage(opt.code)}
            className={`px-2 py-0.5 rounded-full text-label-sm transition-colors duration-150 cursor-pointer whitespace-nowrap ${
              opt.isDevanagari ? 'font-body' : 'font-label'
            } ${
              active
                ? 'bg-accent-cyan text-on-accent-cyan'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};

export const MobileAppBar: React.FC<{
  title: string;
  subtitle: string;
  backTo: ScreenId;
  backLabel?: string;
}> = ({ title, subtitle, backTo, backLabel = 'Back' }) => {
  const { navigate } = useAppStore();
  return (
    <header className="sticky top-0 z-20 bg-primary text-on-primary px-4 lg:px-8 py-2">
      <div className="max-w-4xl mx-auto w-full flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 min-w-0">
            <button
              type="button"
              onClick={() => navigate(backTo)}
              aria-label={backLabel}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-secondary text-on-primary shrink-0 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[24px]">arrow_back</span>
            </button>
            <h1 className="font-headline text-screen-title-mobile lg:text-screen-title text-on-primary truncate">
              {title}
            </h1>
          </div>
          <div className="lg:hidden">
            <DemoBadge />
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 pb-1">
          <span className="font-label text-label-sm text-primary-container truncate">
            {subtitle}
          </span>
          <LanguageSwitch />
        </div>
      </div>
    </header>
  );
};

export const MobileBottomNav: React.FC<{ active: 'home' | 'stock-proof' | 'claim' }> = ({
  active,
}) => {
  const { state, navigate } = useAppStore();
  const t = COPY[state.language];

  const items: {
    key: 'home' | 'stock-proof' | 'claim';
    screen: ScreenId;
    icon: string;
    label: string;
  }[] = [
    { key: 'home', screen: 'home', icon: 'home', label: t.navHome },
    { key: 'stock-proof', screen: 'stock-proof', icon: 'inventory_2', label: t.navStockProof },
    { key: 'claim', screen: 'report-loss', icon: 'assignment', label: t.navClaim },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="lg:hidden sticky bottom-0 left-0 right-0 w-full bg-surface-card border-t border-outline-variant z-30 grid grid-cols-3"
    >
      {items.map((item) => {
        const isCurrent = active === item.key;
        return (
          <button
            key={item.key}
            type="button"
            onClick={() => navigate(item.screen)}
            aria-current={isCurrent ? 'page' : undefined}
            className={`min-h-[56px] py-1 flex flex-col items-center justify-center gap-1 font-label text-label-sm transition-colors cursor-pointer ${
              isCurrent ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <span
              className={`material-symbols-outlined text-[22px] ${
                isCurrent ? 'material-symbols-filled' : ''
              }`}
              aria-hidden="true"
            >
              {item.icon}
            </span>
            <span className="whitespace-nowrap">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export const SafeImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
}> = ({ src, alt, className = '', fallbackIcon = 'image' }) => {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-surface-container text-on-surface-variant flex flex-col items-center justify-center gap-1 p-2 text-center border border-outline-variant/40 ${className}`}
      >
        <span className="material-symbols-outlined text-[24px] text-secondary" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-label text-[11px] leading-tight line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
};
