import { useCallback, useEffect, useRef, useState } from "react";

export type VoiceState = "idle" | "listening" | "thinking" | "speaking";

export interface VoiceEngineOptions {
  bandCount?: number;
  sensitivity?: number;
  lang?: string;
  initialTranscript?: string;
}

export interface VoiceEngineResult {
  state: VoiceState;
  setState: (next: VoiceState) => void;
  micActive: boolean;
  micError: string | null;
  level: number;
  bands: number[];
  waveform: number[];
  transcript: string;
  setTranscript: (text: string) => void;
  sensitivity: number;
  setSensitivity: (val: number) => void;
  startMic: () => Promise<void>;
  stopMic: () => void;
  toggleMic: () => Promise<void>;
  speakText: (text: string) => void;
  stopSpeaking: () => void;
}

const DEFAULT_BANDS = 24;

function makeZeroArray(len: number): number[] {
  return Array.from({ length: len }, () => 0);
}

function stopStreamTracks(stream: MediaStream | null | undefined): void {
  if (!stream) return;
  stream.getTracks().forEach((track) => {
    try {
      track.stop();
    } catch {
      // ignore track stop errors
    }
  });
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((ev: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
  onerror: ((ev: { error: string }) => void) | null;
  start: () => void;
  stop: () => void;
}

export function useVoiceEngine(options: VoiceEngineOptions = {}): VoiceEngineResult {
  const bandCount = options.bandCount ?? DEFAULT_BANDS;
  const lang = options.lang ?? "tr-TR";

  const [state, setState] = useState<VoiceState>("idle");
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [level, setLevel] = useState(0);
  const [bands, setBands] = useState<number[]>(() => makeZeroArray(bandCount));
  const [waveform, setWaveform] = useState<number[]>(() => makeZeroArray(64));
  const [transcript, setTranscript] = useState(options.initialTranscript ?? "");
  const [sensitivity, setSensitivity] = useState(options.sensitivity ?? 1.4);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const rafRef = useRef<number | null>(null);
  const mountedRef = useRef<boolean>(true);
  const startingRef = useRef<boolean>(false);
  const requestIdRef = useRef<number>(0);
  const stateRef = useRef<VoiceState>(state);
  const micActiveRef = useRef<boolean>(micActive);
  const sensitivityRef = useRef<number>(sensitivity);
  const hasNonZeroMetersRef = useRef<boolean>(false);

  stateRef.current = state;
  micActiveRef.current = micActive;
  sensitivityRef.current = sensitivity;

  const stopMic = useCallback(() => {
    requestIdRef.current += 1;
    startingRef.current = false;

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore stop errors
      }
      recognitionRef.current = null;
    }
    if (streamRef.current) {
      stopStreamTracks(streamRef.current);
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
    micActiveRef.current = false;
    if (mountedRef.current) {
      setMicActive(false);
      setState((prev) => (prev === "listening" ? "idle" : prev));
    }
  }, []);

  const startMic = useCallback(async () => {
    if (startingRef.current || micActiveRef.current) {
      return;
    }
    setMicError(null);
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setMicError("Microphone API is unavailable in this browser context.");
      setMicActive(false);
      setState("idle");
      return;
    }

    const requestId = ++requestIdRef.current;
    startingRef.current = true;
    let stream: MediaStream | null = null;
    let ctx: AudioContext | null = null;

    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // Component unmounted or stopMic()/new startMic() superseded this request while awaiting permission.
      if (!mountedRef.current || requestId !== requestIdRef.current) {
        stopStreamTracks(stream);
        return;
      }

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) {
        throw new Error("AudioContext is unavailable in this browser.");
      }

      ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.78;
      source.connect(analyser);

      // Re-check cancellation before committing refs/state.
      if (!mountedRef.current || requestId !== requestIdRef.current) {
        stopStreamTracks(stream);
        ctx.close().catch(() => {});
        return;
      }

      streamRef.current = stream;
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      startingRef.current = false;
      micActiveRef.current = true;
      setMicActive(true);
      setState("listening");

      const SpeechRec =
        (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition ||
        (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition;

      if (SpeechRec) {
        try {
          const rec = new SpeechRec();
          rec.continuous = true;
          rec.interimResults = true;
          rec.lang = lang;
          rec.onresult = (ev) => {
            let combined = "";
            for (let i = 0; i < ev.results.length; i++) {
              combined += ev.results[i][0].transcript;
            }
            if (combined.trim()) {
              setTranscript(combined.trim());
            }
          };
          rec.onerror = () => {
            // Keep audio visualization active even if speech recognition is unavailable
          };
          rec.start();
          recognitionRef.current = rec;
        } catch {
          // SpeechRecognition optional
        }
      }
    } catch (err) {
      stopStreamTracks(stream);
      if (ctx) {
        ctx.close().catch(() => {});
      }
      if (requestId === requestIdRef.current) {
        startingRef.current = false;
      }
      if (!mountedRef.current || requestId !== requestIdRef.current) {
        return;
      }
      const msg = err instanceof Error ? err.message : "Microphone access failed.";
      setMicError(msg);
      micActiveRef.current = false;
      setMicActive(false);
      setState("idle");
    }
  }, [lang]);

  const toggleMic = useCallback(async () => {
    if (micActiveRef.current || startingRef.current) {
      stopMic();
    } else {
      await startMic();
    }
  }, [startMic, stopMic]);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setState((prev) => (prev === "speaking" ? "idle" : prev));
  }, []);

  const speakText = useCallback(
    (text: string) => {
      setTranscript(text);
      setState("speaking");

      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = lang;
        utter.rate = 1.03;
        utter.onend = () => setState("idle");
        utter.onerror = () => setState("idle");
        window.speechSynthesis.speak(utter);
      } else {
        globalThis.setTimeout(() => setState("idle"), 3200);
      }
    },
    [lang]
  );

  // Run the animation loop ONLY when actively listening/thinking/speaking or capturing mic audio.
  // While idle with mic off, zero frames and zero React re-renders are scheduled.
  useEffect(() => {
    if (state === "idle" && !micActive) {
      if (hasNonZeroMetersRef.current) {
        hasNonZeroMetersRef.current = false;
        setLevel(0);
        setBands(makeZeroArray(bandCount));
        setWaveform(makeZeroArray(64));
      }
      return;
    }

    const freqData = new Uint8Array(128);
    const timeData = new Uint8Array(128);
    let lastCommit = 0;

    const tick = (now: number) => {
      rafRef.current = window.requestAnimationFrame(tick);
      if (now - lastCommit < 32) return;
      lastCommit = now;

      const curState = stateRef.current;
      const sens = sensitivityRef.current;
      const analyser = analyserRef.current;

      if (micActiveRef.current && analyser) {
        analyser.getByteFrequencyData(freqData);
        analyser.getByteTimeDomainData(timeData);

        let sumSq = 0;
        const nextWave: number[] = [];
        for (let i = 0; i < 64; i++) {
          const sample = (timeData[i * 2] - 128) / 128;
          sumSq += sample * sample;
          nextWave.push(Math.max(-1, Math.min(1, sample * sens)));
        }
        const rms = Math.tanh(Math.sqrt(sumSq / 64) * 2.2 * sens);

        const nextBands: number[] = [];
        const usableBins = 64;
        const step = usableBins / bandCount;
        for (let b = 0; b < bandCount; b++) {
          const start = Math.floor(b * step);
          const end = Math.max(start + 1, Math.floor((b + 1) * step));
          let avg = 0;
          for (let k = start; k < end; k++) {
            avg += freqData[k] / 255;
          }
          nextBands.push(Math.tanh((avg / (end - start)) * 1.15 * sens));
        }

        hasNonZeroMetersRef.current = true;
        setLevel(rms);
        setBands(nextBands);
        setWaveform(nextWave);
        return;
      }

      const t = now / 1000;
      const baseEnergy =
        curState === "speaking"
          ? 0.58 + 0.32 * Math.sin(t * 7.2) * Math.cos(t * 3.1)
          : curState === "listening"
            ? 0.42 + 0.28 * Math.sin(t * 5.4) * Math.sin(t * 2.3)
            : 0.24 + 0.14 * Math.sin(t * 4.0);

      const nextBands: number[] = [];
      for (let b = 0; b < bandCount; b++) {
        const norm = b / Math.max(1, bandCount - 1);
        const bell = Math.sin(norm * Math.PI);
        const harmonic =
          0.55 +
          0.25 * Math.sin(t * (curState === "speaking" ? 9 : 5) + b * 0.65) +
          0.2 * Math.cos(t * 3.7 - b * 0.42);
        const val = Math.min(
          1,
          Math.max(0.06, baseEnergy * (0.35 + 0.85 * bell) * harmonic * Math.min(1.4, sens))
        );
        nextBands.push(val);
      }

      const nextWave: number[] = [];
      for (let i = 0; i < 64; i++) {
        const x = i / 63;
        const env = Math.sin(x * Math.PI);
        const v =
          env *
          baseEnergy *
          (Math.sin(x * 16 + t * 8) * 0.65 + Math.cos(x * 29 - t * 5.5) * 0.35);
        nextWave.push(Math.max(-1, Math.min(1, v)));
      }

      hasNonZeroMetersRef.current = true;
      setLevel(Math.max(0, Math.min(1, baseEnergy)));
      setBands(nextBands);
      setWaveform(nextWave);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [bandCount, state, micActive]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      stopMic();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [stopMic]);

  return {
    state,
    setState,
    micActive,
    micError,
    level,
    bands,
    waveform,
    transcript,
    setTranscript,
    sensitivity,
    setSensitivity,
    startMic,
    stopMic,
    toggleMic,
    speakText,
    stopSpeaking,
  };
}
