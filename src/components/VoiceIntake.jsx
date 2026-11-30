import { Mic, MicOff, Trash2, Sparkles, AlertCircle, Volume2 } from 'lucide-react';
import { formatTimer } from '../hooks/useSpeechRecognition';

const WAVE_BARS = [0.4, 0.75, 1, 0.65, 0.9, 0.5, 0.85, 0.6, 0.95, 0.45];

export default function VoiceIntake({
  t,
  transcript,
  onChangeTranscript,
  isListening,
  elapsedSeconds,
  speechError,
  captureMode,
  audioUrl,
  onToggleMic,
  onSelectDemo,
  onClear,
}) {
  return (
    <section className="no-print rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="text-center">
        <h2 className="text-2xl font-extrabold text-[#1E3A8A] sm:text-3xl">
          {t.intakeHeading}
        </h2>
        <p className="mt-1.5 text-base font-semibold text-slate-700">
          {t.intakeSubheading}
        </p>
        <p className="mt-1 text-sm text-slate-500">{t.intakeHelper}</p>
      </div>

      <div className="mt-6 flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          {isListening && (
            <span
              className="animate-pulse-ring absolute h-36 w-36 rounded-full bg-red-500/35"
              aria-hidden="true"
            />
          )}
          <button
            type="button"
            onClick={onToggleMic}
            aria-label={isListening ? t.tapToStop : t.tapToSpeak}
            className={`relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full shadow-lg transition-transform active:scale-95 cursor-pointer ${
              isListening
                ? 'bg-red-600 text-white ring-4 ring-red-200'
                : 'bg-[#1E3A8A] text-white hover:bg-blue-900 ring-4 ring-blue-100'
            }`}
          >
            {isListening ? (
              <MicOff className="h-12 w-12" aria-hidden="true" />
            ) : (
              <Mic className="h-12 w-12" aria-hidden="true" />
            )}
            <span className="mt-1 text-xs font-bold tracking-wide uppercase">
              {isListening ? 'STOP' : 'MIC'}
            </span>
          </button>
        </div>

        <div className="mt-4 flex min-h-[44px] flex-col items-center justify-center">
          {isListening ? (
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2 text-base font-bold text-red-600">
                <span className="h-2.5 w-2.5 animate-ping rounded-full bg-red-600" />
                <span>{t.listening}</span>
                <span className="rounded-md bg-red-50 px-2 py-0.5 font-mono text-sm text-red-700 ring-1 ring-red-200">
                  {formatTimer(elapsedSeconds)}
                </span>
              </div>
              <div className="flex h-7 items-center gap-1" aria-hidden="true">
                {WAVE_BARS.map((height, idx) => (
                  <span
                    key={idx}
                    style={{
                      animationDelay: `${idx * 0.08}s`,
                      height: `${Math.round(height * 26)}px`,
                    }}
                    className="animate-wave-bar w-1.5 rounded-full bg-red-500"
                  />
                ))}
              </div>
              {captureMode !== 'speech' && (
                <p className="text-xs font-medium text-slate-600 text-center">
                  आवाज़ रिकॉर्ड हो रही है... बोलने के बाद लाल <strong>STOP</strong> बटन दबाएँ
                </p>
              )}
            </div>
          ) : (
            <p className="text-base font-semibold text-slate-600">
              {t.tapToSpeak}
            </p>
          )}
        </div>

        {audioUrl && !isListening && (
          <div className="mt-3 flex w-full flex-col gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#059669]">
              <Volume2 className="h-4 w-4 shrink-0" />
              <span>आपकी आवाज़ रिकॉर्ड हो गई! (Voice Note Recorded)</span>
            </div>
            <audio controls src={audioUrl} className="w-full h-10" />
            {!transcript.trim() && (
              <div className="rounded-lg bg-white/90 p-2.5 text-xs text-slate-700 border border-emerald-200">
                <p className="font-semibold text-slate-800">
                  अगला कदम (Next Step): इस ब्राउज़र में लाइव हिंदी टेक्स्ट अपने आप नहीं बनता। कृपया नीचे अपनी समस्या का विषय चुनें या बॉक्स में टाइप करें:
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {t.chips.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => onSelectDemo(chip.id)}
                      className="rounded-lg bg-[#1E3A8A] px-2.5 py-1.5 text-xs font-bold text-white hover:bg-blue-900 cursor-pointer"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {speechError === 'not-allowed' && (
          <div className="mt-3 flex w-full items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <span>{t.micDenied}</span>
          </div>
        )}
      </div>

      <div className="mt-5">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label
            htmlFor="complaint-transcript"
            className="text-base font-semibold text-slate-800"
          >
            {t.transcriptLabel}
          </label>
          {transcript.trim().length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-red-600 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>{t.clearText}</span>
            </button>
          )}
        </div>
        <textarea
          id="complaint-transcript"
          autoFocus
          inputMode="text"
          spellCheck={true}
          autoComplete="on"
          rows={4}
          value={transcript}
          onChange={(e) => onChangeTranscript(e.target.value)}
          placeholder={t.transcriptPlaceholder}
          className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 p-3.5 text-base text-slate-900 placeholder-slate-400 focus:border-[#1E3A8A] focus:bg-white focus:outline-none"
        />
        <p className="mt-1.5 text-xs font-medium text-slate-500">
          {t.wisprHint}
        </p>
      </div>

      <div className="mt-5">
        <div className="mb-2.5 flex items-center gap-1.5 text-sm font-semibold text-slate-700">
          <Sparkles className="h-4 w-4 text-[#059669]" aria-hidden="true" />
          <span>{t.demoHeading}</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {t.chips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => onSelectDemo(chip.id)}
              className="min-h-[48px] rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-left text-base font-semibold text-[#1E3A8A] transition-colors hover:bg-blue-100 active:bg-blue-200 cursor-pointer"
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
