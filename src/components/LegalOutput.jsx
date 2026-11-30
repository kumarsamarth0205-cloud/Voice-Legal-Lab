import { useState, useEffect, useRef } from 'react';
import {
  Scale,
  FileText,
  Copy,
  Check,
  Share2,
  Printer,
  ShieldAlert,
  Tag,
  Activity,
  Volume2,
  Square,
  BookmarkCheck,
  CheckSquare,
  ThumbsUp,
  Ban,
} from 'lucide-react';
import { synthesizeWithPollyOrNull } from '../services/awsAiService';

export default function LegalOutput({
  t,
  analysis,
  speechLang,
  selectedEvidence,
  onToggleEvidence,
  onSaveCase,
  isSaved,
}) {
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [doneSteps, setDoneSteps] = useState([]);
  const pollyAudioRef = useRef(null);

  useEffect(() => {
    setDoneSteps([]);
    return () => {
      if (pollyAudioRef.current) {
        pollyAudioRef.current.pause();
        pollyAudioRef.current = null;
      }
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [analysis]);

  if (!analysis) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(analysis.draft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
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

  const handleToggleSpeech = async () => {
    if (isSpeaking) {
      if (pollyAudioRef.current) {
        pollyAudioRef.current.pause();
        pollyAudioRef.current = null;
      }
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
      return;
    }

    const rightsSummary = analysis.rights
      .map((r, i) => `${i + 1}. ${r.law}. ${r.detail}`)
      .join(' ');
    const fullSpeechText = `${analysis.categoryLabel}. ${analysis.risk.summary} ${rightsSummary}`;

    setIsSpeaking(true);
    const langCode = speechLang?.startsWith('en') ? 'en' : 'hi';
    const pollyUrl = await synthesizeWithPollyOrNull(fullSpeechText, langCode);

    if (pollyUrl) {
      const audio = new Audio(pollyUrl);
      pollyAudioRef.current = audio;
      audio.onended = () => {
        URL.revokeObjectURL(pollyUrl);
        pollyAudioRef.current = null;
        setIsSpeaking(false);
      };
      audio.onerror = () => {
        URL.revokeObjectURL(pollyUrl);
        pollyAudioRef.current = null;
        setIsSpeaking(false);
      };
      audio.play().catch(() => setIsSpeaking(false));
      return;
    }

    if (typeof window === 'undefined' || !window.speechSynthesis) {
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(fullSpeechText);
    utterance.lang = speechLang || 'hi-IN';
    utterance.rate = 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const canSpeak =
    typeof window !== 'undefined' && Boolean(window.speechSynthesis);

  return (
    <section
      id="legal-output-section"
      className="space-y-5 rounded-2xl border-2 border-[#1E3A8A]/20 bg-white p-5 shadow-md sm:p-6 print-only-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <h2 className="text-xl font-extrabold text-[#1E3A8A] sm:text-2xl">
          {t.outputHeading}
        </h2>
        <div className="no-print flex items-center gap-2">
          {canSpeak && (
            <button
              type="button"
              onClick={handleToggleSpeech}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-bold transition-colors cursor-pointer ${
                isSpeaking
                  ? 'bg-red-600 text-white'
                  : 'bg-blue-50 text-[#1E3A8A] hover:bg-blue-100'
              }`}
            >
              {isSpeaking ? (
                <>
                  <Square className="h-4 w-4" />
                  <span>{t.stopListenBtn}</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4" />
                  <span>{t.listenBtn}</span>
                </>
              )}
            </button>
          )}
          <button
            type="button"
            onClick={onSaveCase}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-bold transition-colors cursor-pointer ${
              isSaved
                ? 'bg-emerald-100 text-[#059669]'
                : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
            }`}
          >
            <BookmarkCheck className="h-4 w-4" />
            <span>{isSaved ? t.savedCaseBtn : t.saveCaseBtn}</span>
          </button>
        </div>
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

      {/* Urgency Triage & Golden Hour Action Plan */}
      <div className="no-print rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <Activity className="h-4 w-4 text-red-600" />
            <span>{t.triageTitle}</span>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${analysis.risk.badgeColor}`}
          >
            {analysis.risk.level} ({analysis.risk.score}/100)
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            style={{ width: `${analysis.risk.score}%` }}
            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-red-600"
          />
        </div>
        <p className="text-sm font-medium text-slate-700">
          {analysis.risk.summary}
        </p>
        <ul className="space-y-2 text-sm text-slate-700">
          {analysis.risk.timeline.map((step, i) => {
            const isDone = doneSteps.includes(i);
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() =>
                    setDoneSteps((prev) =>
                      prev.includes(i)
                        ? prev.filter((x) => x !== i)
                        : [...prev, i]
                    )
                  }
                  className={`flex w-full items-start gap-2.5 rounded-xl border p-2.5 text-left transition-colors cursor-pointer ${
                    isDone
                      ? 'border-emerald-300 bg-emerald-50 text-slate-500 line-through'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-blue-50/50'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                      isDone ? 'bg-[#059669]' : 'bg-[#1E3A8A]'
                    }`}
                  >
                    {isDone ? '✓' : i + 1}
                  </span>
                  <span className="flex-1">{step}</span>
                  <span
                    className={`shrink-0 rounded-lg px-2 py-0.5 text-[11px] font-bold ${
                      isDone
                        ? 'bg-emerald-100 text-[#059669]'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {isDone ? 'OK ✓' : 'Mark OK'}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Do's and Don'ts Card */}
      {analysis.dosAndDonts && (
        <div className="no-print grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#059669]">
              <ThumbsUp className="h-4 w-4" />
              <span>क्या करें (Do&apos;s)</span>
            </div>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-800">
              {analysis.dosAndDonts.dos.map((d, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="font-bold text-[#059669]">✓</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-red-200 bg-red-50/60 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-red-700">
              <Ban className="h-4 w-4" />
              <span>क्या न करें (Don&apos;ts)</span>
            </div>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-800">
              {analysis.dosAndDonts.donts.map((d, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="font-bold text-red-600">✕</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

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

      {/* Interactive Evidence Checklist */}
      <div className="no-print rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center gap-2 text-sm font-bold text-[#1E3A8A]">
          <CheckSquare className="h-4 w-4 text-[#059669]" />
          <span>{t.evidenceTitle}</span>
        </div>
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {analysis.evidenceOptions.map((item) => {
            const checked = selectedEvidence.includes(item);
            return (
              <label
                key={item}
                className={`flex min-h-[44px] items-center gap-2.5 rounded-xl border p-2.5 text-sm font-medium cursor-pointer transition-colors ${
                  checked
                    ? 'border-[#059669] bg-emerald-50 text-slate-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleEvidence(item)}
                  className="h-4 w-4 accent-[#059669]"
                />
                <span>{item}</span>
              </label>
            );
          })}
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
