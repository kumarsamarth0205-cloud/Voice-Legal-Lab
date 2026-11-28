import { useState, useRef, useEffect, useCallback } from 'react';

/**
 * Unified voice capture hook:
 * 1. Uses Web Speech API (SpeechRecognition / webkitSpeechRecognition) for live text when available.
 * 2. Falls back to MediaRecorder audio capture (playable voice note) when SpeechRecognition is unavailable.
 * 3. If both are restricted in an embedded webview, still runs a clean timer session so the UI never dead-ends.
 */
export function useSpeechRecognition({ lang = 'hi-IN', onResult }) {
  const [isListening, setIsListening] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [error, setError] = useState(null);
  const [captureMode, setCaptureMode] = useState('speech'); // 'speech' | 'audio' | 'manual'
  const [audioUrl, setAudioUrl] = useState(null);

  const recognitionRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;

  const isSpeechSupported =
    typeof window !== 'undefined' &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const stopMediaStream = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore
      }
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  const stop = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore
      }
      recognitionRef.current = null;
    }
    stopMediaStream();
    clearTimer();
    setIsListening(false);
  }, []);

  const startTimer = () => {
    clearTimer();
    setElapsedSeconds(0);
    timerRef.current = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
  };

  const startAudioFallback = useCallback(async () => {
    if (
      typeof navigator !== 'undefined' &&
      navigator.mediaDevices &&
      navigator.mediaDevices.getUserMedia
    ) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        chunksRef.current = [];
        const recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) {
            chunksRef.current.push(e.data);
          }
        };
        recorder.onstop = () => {
          if (chunksRef.current.length > 0) {
            const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
            const url = URL.createObjectURL(blob);
            setAudioUrl(url);
          }
        };
        mediaRecorderRef.current = recorder;
        recorder.start();
        setCaptureMode('audio');
        setIsListening(true);
        startTimer();
        return;
      } catch (err) {
        if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
          setError('not-allowed');
          return;
        }
      }
    }

    // Embedded webview fallback: keep recording UI functional without dead-end error
    setCaptureMode('manual');
    setIsListening(true);
    startTimer();
  }, []);

  const start = useCallback(
    async (initialText = '') => {
      setError(null);
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
        setAudioUrl(null);
      }

      if (!isSpeechSupported) {
        await startAudioFallback();
        return;
      }

      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = lang;
      recognition.continuous = true;
      recognition.interimResults = true;

      let committedText = initialText ? initialText.trim() + ' ' : '';

      recognition.onresult = (event) => {
        let interim = '';
        let finalChunk = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalChunk += transcript + ' ';
          } else {
            interim += transcript;
          }
        }
        if (finalChunk) {
          committedText += finalChunk;
        }
        onResultRef.current?.((committedText + interim).trim());
      };

      recognition.onerror = (event) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setError('not-allowed');
          stop();
        } else if (event.error === 'network') {
          // Speech service blocked -> fall back to local MediaRecorder audio
          recognitionRef.current = null;
          startAudioFallback();
        } else if (event.error !== 'aborted' && event.error !== 'no-speech') {
          stop();
        }
      };

      recognition.onend = () => {
        clearTimer();
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      try {
        setCaptureMode('speech');
        recognition.start();
        setIsListening(true);
        startTimer();
      } catch {
        await startAudioFallback();
      }
    },
    [audioUrl, isSpeechSupported, lang, startAudioFallback, stop]
  );

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return {
    isSupported: true,
    isSpeechSupported,
    captureMode,
    audioUrl,
    isListening,
    elapsedSeconds,
    error,
    start,
    stop,
    clearAudio: () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    },
    clearError: () => setError(null),
  };
}

export function formatTimer(seconds) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}
