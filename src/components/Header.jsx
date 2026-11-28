import { ShieldCheck, Globe } from 'lucide-react';
import { LANGUAGES } from '../data/translations';

export default function Header({ language, onChangeLanguage, t }) {
  return (
    <header className="no-print bg-[#1E3A8A] text-white shadow-md">
      <div className="mx-auto max-w-2xl px-4 pt-4 pb-5">
        {/* Top Brand Row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
              <ShieldCheck className="h-7 w-7 text-emerald-300" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                {t.appTitle}
              </h1>
              <p className="text-xs font-medium text-blue-100 sm:text-sm">
                {t.badgeSub}
              </p>
            </div>
          </div>
        </div>

        {/* Safety Badge */}
        <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3.5 py-1.5 text-xs font-semibold text-emerald-100 ring-1 ring-emerald-300/40 sm:text-sm">
          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          <span>{t.badge}</span>
        </div>

        {/* Large Easy-to-Tap Language Selector Pane */}
        <div
          className="mt-4 rounded-2xl bg-blue-950/60 p-1.5 ring-1 ring-white/15"
          role="group"
          aria-label="Select language"
        >
          <div className="mb-1 flex items-center gap-1.5 px-2 text-xs font-medium text-blue-200">
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Language / भाषा चुनें</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {LANGUAGES.map((lang) => {
              const isActive = language === lang.id;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => onChangeLanguage(lang.id)}
                  className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl px-2 py-2 text-center transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#1E3A8A] shadow-sm font-bold'
                      : 'bg-white/10 text-white hover:bg-white/20 font-medium'
                  }`}
                >
                  <span className="text-base leading-tight">{lang.label}</span>
                  <span
                    className={`text-[11px] leading-tight ${
                      isActive ? 'text-blue-700' : 'text-blue-200'
                    }`}
                  >
                    {lang.subLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
