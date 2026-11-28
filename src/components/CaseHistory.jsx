import { FolderOpen, Trash2, Clock, ChevronRight } from 'lucide-react';

export default function CaseHistory({ cases, onLoadCase, onDeleteCase }) {
  if (!cases || cases.length === 0) return null;

  return (
    <section className="no-print rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 text-base font-bold text-[#1E3A8A]">
        <FolderOpen className="h-5 w-5 text-[#059669]" aria-hidden="true" />
        <h3>Saved Case Locker ({cases.length})</h3>
      </div>
      <div className="mt-3 space-y-2.5">
        {cases.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3"
          >
            <button
              type="button"
              onClick={() => onLoadCase(item)}
              className="flex flex-1 flex-col text-left cursor-pointer"
            >
              <span className="text-sm font-bold text-slate-900">
                {item.categoryLabel}
              </span>
              <span className="mt-0.5 line-clamp-1 text-xs text-slate-600">
                {item.transcript}
              </span>
              <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-500">
                <Clock className="h-3 w-3" />
                {new Date(item.savedAt).toLocaleString('en-IN')}
              </span>
            </button>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onLoadCase(item)}
                aria-label="Open saved case"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#1E3A8A] hover:bg-blue-100 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onDeleteCase(item.id)}
                aria-label="Delete saved case"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
