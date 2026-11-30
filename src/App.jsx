import { useState, useMemo, useEffect } from 'react';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { LANGUAGES, UI_TEXT, DEMO_STORIES } from './data/translations';
import {
  detectCaseCategory,
  getFollowUpQuestions,
  generateLegalAnalysis,
} from './utils/legalEngine';
import { analyzeWithBedrockOrFallback } from './services/awsAiService';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import Header from './components/Header';
import VoiceIntake from './components/VoiceIntake';
import FollowUpCard from './components/FollowUpCard';
import LegalOutput from './components/LegalOutput';
import AuthModal, {
  getSavedSession,
  clearSavedSession,
} from './components/AuthModal';
import CaseHistory from './components/CaseHistory';
import LegalNavigatorCard from './components/LegalNavigatorCard';
import { mapCategoryToDomainId } from './data/legalKnowledgeBase';

const CASES_KEY_PREFIX = 'vlh_cases_';

export default function App() {
  const [language, setLanguage] = useState('hi');
  const [transcript, setTranscript] = useState('');
  const [answers, setAnswers] = useState({});
  const [selectedEvidence, setSelectedEvidence] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showEmptyWarning, setShowEmptyWarning] = useState(false);

  const [user, setUser] = useState(() => getSavedSession());
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [savedCases, setSavedCases] = useState([]);
  const [isCurrentSaved, setIsCurrentSaved] = useState(false);

  useEffect(() => {
    if (!user) {
      setSavedCases([]);
      return;
    }
    try {
      const raw = localStorage.getItem(`${CASES_KEY_PREFIX}${user.id}`) || '[]';
      setSavedCases(JSON.parse(raw));
    } catch {
      setSavedCases([]);
    }
  }, [user]);

  const t = UI_TEXT[language] || UI_TEXT.hi;
  const activeLangObj =
    LANGUAGES.find((l) => l.id === language) || LANGUAGES[0];

  const {
    isListening,
    elapsedSeconds,
    error: speechError,
    captureMode,
    audioUrl,
    start,
    stop,
    clearAudio,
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
    if (analysis && transcript.trim()) {
      setAnalysis(
        generateLegalAnalysis(
          transcript,
          answers,
          nextLang,
          user,
          selectedEvidence
        )
      );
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
    setSelectedEvidence([]);
    setAnalysis(null);
    setIsCurrentSaved(false);
  };

  const handleClear = () => {
    if (isListening) stop();
    clearAudio();
    setTranscript('');
    setAnswers({});
    setSelectedEvidence([]);
    setAnalysis(null);
    setShowEmptyWarning(false);
    setIsCurrentSaved(false);
  };

  const detectedCategory = useMemo(
    () => detectCaseCategory(transcript),
    [transcript]
  );

  const activeDomainId = useMemo(
    () => mapCategoryToDomainId(detectedCategory, transcript),
    [detectedCategory, transcript]
  );

  const followUpQuestions = useMemo(
    () => getFollowUpQuestions(detectedCategory, language),
    [detectedCategory, language]
  );

  const handleChangeAnswer = (fieldId, value) => {
    setAnswers((prev) => ({ ...prev, [fieldId]: value }));
  };

  const handleGenerate = async () => {
    const effectiveTranscript =
      transcript.trim() ||
      (audioUrl
        ? 'Voice note recorded by citizen. Please review audio & follow-up details for legal rights and complaint draft.'
        : '');
    if (!effectiveTranscript) {
      setShowEmptyWarning(true);
      return;
    }
    if (!transcript.trim() && audioUrl) {
      setTranscript(effectiveTranscript);
    }
    setShowEmptyWarning(false);
    setIsCurrentSaved(false);
    setIsGenerating(true);
    try {
      const result = await analyzeWithBedrockOrFallback({
        transcript: effectiveTranscript,
        answers,
        language,
        user,
        selectedEvidence,
      });
      setAnalysis(result);
      setTimeout(() => {
        document
          .getElementById('legal-output-section')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleToggleEvidence = (item) => {
    const next = selectedEvidence.includes(item)
      ? selectedEvidence.filter((i) => i !== item)
      : [...selectedEvidence, item];
    setSelectedEvidence(next);
    if (analysis && transcript.trim()) {
      setAnalysis(
        generateLegalAnalysis(transcript, answers, language, user, next)
      );
    }
  };

  const handleSaveCase = () => {
    if (!user) {
      setIsAuthOpen(true);
      return;
    }
    if (!analysis) return;
    const newEntry = {
      id: `case_${Date.now()}`,
      categoryLabel: analysis.categoryLabel,
      transcript,
      answers,
      selectedEvidence,
      language,
      savedAt: new Date().toISOString(),
    };
    const updated = [newEntry, ...savedCases].slice(0, 20);
    setSavedCases(updated);
    localStorage.setItem(
      `${CASES_KEY_PREFIX}${user.id}`,
      JSON.stringify(updated)
    );
    setIsCurrentSaved(true);
  };

  const handleLoadCase = (item) => {
    setLanguage(item.language || language);
    setTranscript(item.transcript);
    setAnswers(item.answers || {});
    setSelectedEvidence(item.selectedEvidence || []);
    const result = generateLegalAnalysis(
      item.transcript,
      item.answers || {},
      item.language || language,
      user,
      item.selectedEvidence || []
    );
    setAnalysis(result);
    setIsCurrentSaved(true);
    setTimeout(() => {
      document
        .getElementById('legal-output-section')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleDeleteCase = (caseId) => {
    if (!user) return;
    const updated = savedCases.filter((c) => c.id !== caseId);
    setSavedCases(updated);
    localStorage.setItem(
      `${CASES_KEY_PREFIX}${user.id}`,
      JSON.stringify(updated)
    );
  };

  const handleLogout = () => {
    clearSavedSession();
    setUser(null);
    setIsCurrentSaved(false);
  };

  const handleAuthSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    if (analysis && transcript.trim()) {
      setAnalysis(
        generateLegalAnalysis(
          transcript,
          answers,
          language,
          loggedInUser,
          selectedEvidence
        )
      );
    }
  };

  const hasInput = transcript.trim().length > 0 || Boolean(audioUrl);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      <Header
        language={language}
        onChangeLanguage={handleChangeLanguage}
        t={t}
        user={user}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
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
          captureMode={captureMode}
          audioUrl={audioUrl}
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

        <div className="no-print space-y-2">
          {showEmptyWarning && (
            <p className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-base font-semibold text-amber-900">
              {t.emptyWarning}
            </p>
          )}
          <button
            type="button"
            disabled={isGenerating}
            onClick={handleGenerate}
            className="flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#059669] px-6 py-4 text-lg font-bold text-white shadow-md transition-all hover:bg-emerald-700 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
          >
            <span>{isGenerating ? 'Analyzing Legal Rights...' : t.generateBtn}</span>
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <LegalOutput
          t={t}
          analysis={analysis}
          speechLang={activeLangObj.speechLang}
          selectedEvidence={selectedEvidence}
          onToggleEvidence={handleToggleEvidence}
          onSaveCase={handleSaveCase}
          isSaved={isCurrentSaved}
        />

        {user && (
          <CaseHistory
            cases={savedCases}
            onLoadCase={handleLoadCase}
            onDeleteCase={handleDeleteCase}
          />
        )}

        <LegalNavigatorCard
          language={language}
          activeDomainId={activeDomainId}
          onSelectExample={(domain) => {
            const langKey =
              language === 'en'
                ? 'en'
                : language === 'hinglish'
                  ? 'hinglish'
                  : 'hi';
            setTranscript(
              `${domain.title[langKey]}: ${domain.procedure[langKey][0]}`
            );
            setAnalysis(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </main>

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

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
}
