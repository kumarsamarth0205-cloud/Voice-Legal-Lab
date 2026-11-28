import { ShieldCheck, Globe, UserCircle2, LogOut, LogIn } from 'lucide-react';
import { LANGUAGES } from '../data/translations';

export default function Header({
  language,
  onChangeLanguage,
  t,
  user,
  onOpenAuth,
  onLogout,
}) {
  return (
    <header className="no-print bg-[#1E3A8A] text-white shadow-md">
      <div className="mx-auto max-w-2xl px-4 pt-4 pb-5">
        {/* Top Brand Row + User Auth Pill */}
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

          {user ? (
            <div className="flex items-center gap-2 rounded-xl bg-white/15 px-3 py-1.5 ring-1 ring-white/25">
              <UserCircle2 className="h-5 w-5 text-emerald-300 shrink-0" />
              <div className="hidden text-left sm:block">
                <p className="text-xs font-bold leading-tight">{user.name}</p>
                <p className="text-[10px] text-blue-200 leading-tight">
                  {user.phone}
                </p>
              </div>
              <button
                type="button"
                onClick={onLogout}
                title="Sign Out"
                aria-label="Sign Out"
                className="ml-1 rounded-lg p-1 text-blue-200 hover:bg-white/20 hover:text-white cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-sm font-bold text-[#1E3A8A] shadow-xs hover:bg-blue-50 cursor-pointer shrink-0"
            >
              <LogIn className="h-4 w-4" />
              <span>Login / Sign Up</span>
            </button>
          )}
        </div>

        {/* Safety Badge */}
        <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3.5 py-1.5 text-xs font-semibold text-emerald-100 ring-1 ring-emerald-300/40 sm:text-sm">
          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          <span>{t.badge}</span>
        </div>

        {/* 8-Language Selector Pane */}
        <div
          className="mt-4 rounded-2xl bg-blue-950/60 p-2 ring-1 ring-white/15"
          role="group"
          aria-label="Select language"
        >
          <div className="mb-1.5 flex items-center gap-1.5 px-1.5 text-xs font-medium text-blue-200">
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Language / भाषा चुनें (8 Indian Languages)</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {LANGUAGES.map((lang) => {
              const isActive = language === lang.id;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => onChangeLanguage(lang.id)}
                  className={`flex min-h-[46px] flex-col items-center justify-center rounded-xl px-2 py-1.5 text-center transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#1E3A8A] shadow-sm font-bold'
                      : 'bg-white/10 text-white hover:bg-white/20 font-medium'
                  }`}
                >
                  <span className="text-sm leading-tight sm:text-base">
                    {lang.label}
                  </span>
                  <span
                    className={`text-[10px] leading-tight ${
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
