import { useState } from 'react';
import {
  Scale,
  FileText,
  Copy,
  Check,
  Share2,
  Printer,
  ShieldAlert,
  Tag,
} from 'lucide-react';

export default function LegalOutput({ t, analysis }) {
  const [copied, setCopied] = useState(false);

  if (!analysis) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(analysis.draft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback copy
      const textarea = document.createElement('textarea');
      textarea.value = analysis.draft;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleWhatsAppShare = () => {
    const shareText = encodeURIComponent(analysis.draft);
    window.open(`https://wa.me/?text=${shareText}`, '_blank', 'noopener,noreferrer');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="legal-output-section"
      className="space-y-5 rounded-2xl border-2 border-[#1E3A8A]/20 bg-white p-5 shadow-md sm:p-6 print-only-card"
    >
      <div className="border-b border-slate-200 pb-3">
        <h2 className="text-xl font-extrabold text-[#1E3A8A] sm:text-2xl">
          {t.outputHeading}
        </h2>
      </div>

      {/* Section 1: Case Category */}
      <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4">
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#1E3A8A]">
          <Tag className="h-4 w-4" aria-hidden="true" />
          <span>{t.section1Title}</span>
        </div>
        <p className="mt-1.5 text-lg font-bold text-slate-900">
          {analysis.categoryLabel}
        </p>
      </div>

      {/* Section 2: Your 3 Key Legal Rights */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-base font-bold text-[#1E3A8A]">
          <Scale className="h-5 w-5 text-[#059669]" aria-hidden="true" />
          <h3>{t.section2Title}</h3>
        </div>
        <div className="space-y-3">
          {analysis.rights.map((right, index) => (
            <div
              key={index}
              className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#059669] text-sm font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <h4 className="text-base font-bold text-slate-900">
                    {right.law}
                  </h4>
                  <p className="mt-1 text-base leading-relaxed text-slate-700">
                    {right.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 3: Ready-to-Submit Formal Complaint Letter */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-base font-bold text-[#1E3A8A]">
          <FileText className="h-5 w-5 text-[#1E3A8A]" aria-hidden="true" />
          <h3>{t.section3Title}</h3>
        </div>

        <pre className="whitespace-pre-wrap rounded-xl border-2 border-slate-200 bg-slate-50 p-4 font-sans text-base leading-relaxed text-slate-900">
          {analysis.draft}
        </pre>

        {/* Action Buttons: Copy, WhatsApp Share, Print / Save PDF */}
        <div className="no-print grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-3">
          <button
            type="button"
            onClick={handleCopy}
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-[#1E3A8A] bg-white px-4 py-3 text-base font-bold text-[#1E3A8A] transition-colors hover:bg-blue-50 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-5 w-5 text-[#059669]" aria-hidden="true" />
                <span className="text-[#059669]">{t.copiedBtn}</span>
              </>
            ) : (
              <>
                <Copy className="h-5 w-5" aria-hidden="true" />
                <span>{t.copyBtn}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#059669] px-4 py-3 text-base font-bold text-white transition-colors hover:bg-emerald-700 cursor-pointer"
          >
            <Share2 className="h-5 w-5" aria-hidden="true" />
            <span>{t.whatsappBtn}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#1E3A8A] px-4 py-3 text-base font-bold text-white transition-colors hover:bg-blue-900 cursor-pointer"
          >
            <Printer className="h-5 w-5" aria-hidden="true" />
            <span>{t.printBtn}</span>
          </button>
        </div>
      </div>

      {/* Emergency Helplines Quick Strip */}
      <div className="no-print flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-700">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#1E3A8A]" />
        <p>
          <strong>Helplines:</strong> Cyber Crime: <strong>1930</strong> •
          Police Emergency: <strong>112</strong> • Consumer Helpline:{' '}
          <strong>1915</strong>
        </p>
      </div>
    </section>
  );
}
