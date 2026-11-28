import { useState, useMemo } from 'react';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { LANGUAGES, UI_TEXT, DEMO_STORIES } from './data/translations';
import {
  detectCaseCategory,
  getFollowUpQuestions,
  generateLegalAnalysis,
} from './utils/legalEngine';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import Header from './components/Header';
import VoiceIntake from './components/VoiceIntake';
import FollowUpCard from './components/FollowUpCard';
import LegalOutput from './components/LegalOutput';

export default function App() {
  const [language, setLanguage] = useState('hi');
  const [transcript, setTranscript] = useState('');
  const [answers, setAnswers] = useState({});
  const [analysis, setAnalysis] = useState(null);
  const [showEmptyWarning, setShowEmptyWarning] = useState(false);

  const t = UI_TEXT[language] || UI_TEXT.hi;
  const activeLangObj =
    LANGUAGES.find((l) => l.id === language) || LANGUAGES[0];

  const {
    isListening,
    elapsedSeconds,
    error: speechError,
    start,
    stop,
    clearError,
  } = useSpeechRecognition({
    lang: activeLangObj.speechLang,
    onResult: (newText) => {
      setTranscript(newText);
      setShowEmptyWarning(false);
    },
  });

  const handleChangeLanguage = (nextLang) => {
    if (isListening) stop();
    clearError();
    setLanguage(nextLang);
    // Regenerate output in the new language if already generated
    if (analysis && transcript.trim()) {
      setAnalysis(generateLegalAnalysis(transcript, answers, nextLang));
    }
  };

  const handleToggleMic = () => {
    if (isListening) {
      stop();
    } else {
      start(transcript);
    }
  };

  const handleSelectDemo = (chipId) => {
    if (isListening) stop();
    clearError();
    setShowEmptyWarning(false);
    const story = (DEMO_STORIES[language] || DEMO_STORIES.en)[chipId] || '';
    setTranscript(story);
    setAnalysis(null);
  };

  const handleClear = () => {
    if (isListening) stop();
    setTranscript('');
    setAnswers({});
    setAnalysis(null);
    setShowEmptyWarning(false);
  };

  const detectedCategory = useMemo(
    () => detectCaseCategory(transcript),
    [transcript]
  );

  const followUpQuestions = useMemo(
    () => getFollowUpQuestions(detectedCategory, language),
    [detectedCategory, language]
  );

  const handleChangeAnswer = (fieldId, value) => {
    setAnswers((prev) => ({ ...prev, [fieldId]: value }));
  };

  const handleGenerate = () => {
    if (!transcript.trim()) {
      setShowEmptyWarning(true);
      return;
    }
    setShowEmptyWarning(false);
    const result = generateLegalAnalysis(transcript, answers, language);
    setAnalysis(result);
    setTimeout(() => {
      document
        .getElementById('legal-output-section')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const hasInput = transcript.trim().length > 0;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      <Header
        language={language}
        onChangeLanguage={handleChangeLanguage}
        t={t}
      />

      <main className="mx-auto w-full max-w-2xl flex-1 space-y-5 px-4 py-6">
        <VoiceIntake
          t={t}
          transcript={transcript}
          onChangeTranscript={(val) => {
            setTranscript(val);
            setShowEmptyWarning(false);
          }}
          isListening={isListening}
          elapsedSeconds={elapsedSeconds}
          speechError={speechError}
          onToggleMic={handleToggleMic}
          onSelectDemo={handleSelectDemo}
          onClear={handleClear}
        />

        {hasInput && (
          <FollowUpCard
            t={t}
            questions={followUpQuestions}
            answers={answers}
            onChangeAnswer={handleChangeAnswer}
            speechLang={activeLangObj.speechLang}
          />
        )}

        {/* Primary Generate CTA */}
        <div className="no-print space-y-2">
          {showEmptyWarning && (
            <p className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-base font-semibold text-amber-900">
              {t.emptyWarning}
            </p>
          )}
          <button
            type="button"
            onClick={handleGenerate}
            className="flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#059669] px-6 py-4 text-lg font-bold text-white shadow-md transition-all hover:bg-emerald-700 active:scale-[0.99] cursor-pointer"
          >
            <span>{t.generateBtn}</span>
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <LegalOutput t={t} analysis={analysis} />
      </main>

      {/* Frontend Legal Disclaimer Footer */}
      <footer className="no-print border-t border-slate-200 bg-white px-4 py-5">
        <div className="mx-auto flex max-w-2xl items-start gap-2.5 text-sm text-slate-600">
          <ShieldAlert
            className="mt-0.5 h-5 w-5 shrink-0 text-[#1E3A8A]"
            aria-hidden="true"
          />
          <p>
            <strong className="text-slate-800">{t.disclaimerTitle}</strong>{' '}
            {t.disclaimerText}
          </p>
        </div>
      </footer>
    </div>
  );
}
