import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, HelpCircle } from 'lucide-react';

export default function FollowUpCard({
  t,
  questions,
  answers,
  onChangeAnswer,
  speechLang,
}) {
  const [activeFieldId, setActiveFieldId] = useState(null);
  const recognitionRef = useRef(null);

  const stopMiniMic = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore
      }
      recognitionRef.current = null;
    }
    setActiveFieldId(null);
  };

  useEffect(() => {
    return () => stopMiniMic();
  }, []);

  const handleToggleMiniMic = (fieldId) => {
    if (activeFieldId === fieldId) {
      stopMiniMic();
      return;
    }

    stopMiniMic();

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = speechLang;
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let text = '';
      for (let i = 0; i < event.results.length; i++) {
        text += event.results[i][0].transcript;
      }
      onChangeAnswer(fieldId, text.trim());
    };

    recognition.onerror = () => {
      stopMiniMic();
    };

    recognition.onend = () => {
      setActiveFieldId(null);
      recognitionRef.current = null;
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
      setActiveFieldId(fieldId);
    } catch {
      stopMiniMic();
    }
  };

  const speechSupported =
    typeof window !== 'undefined' &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  return (
    <section className="no-print rounded-2xl border border-blue-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1E3A8A]">
          <HelpCircle className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#1E3A8A] sm:text-xl">
            {t.followUpTitle}
          </h3>
          <p className="mt-0.5 text-sm text-slate-600">{t.followUpSubtitle}</p>
          <p className="mt-0.5 text-xs font-medium text-emerald-700">
            {t.wisprHint}
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-4">
        {questions.map((q) => {
          const isFieldListening = activeFieldId === q.id;
          return (
            <div key={q.id} className="space-y-1.5">
              <label
                htmlFor={`followup-${q.id}`}
                className="block text-base font-semibold text-slate-800"
              >
                {q.label}
              </label>
              <div className="flex items-center gap-2">
                <input
                  id={`followup-${q.id}`}
                  type="text"
                  inputMode="text"
                  spellCheck={true}
                  autoComplete="on"
                  value={answers[q.id] || ''}
                  onChange={(e) => onChangeAnswer(q.id, e.target.value)}
                  placeholder={q.placeholder}
                  className="min-h-[48px] w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3.5 py-2.5 text-base text-slate-900 placeholder-slate-400 focus:border-[#1E3A8A] focus:bg-white focus:outline-none"
                />
                {speechSupported && (
                  <button
                    type="button"
                    onClick={() => handleToggleMiniMic(q.id)}
                    aria-label={
                      isFieldListening ? t.miniMicListening : t.miniMicHint
                    }
                    title={isFieldListening ? t.miniMicListening : t.miniMicHint}
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                      isFieldListening
                        ? 'border-red-300 bg-red-600 text-white animate-pulse'
                        : 'border-slate-200 bg-slate-100 text-[#1E3A8A] hover:bg-blue-50'
                    }`}
                  >
                    {isFieldListening ? (
                      <MicOff className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Mic className="h-5 w-5" aria-hidden="true" />
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
