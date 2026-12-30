// Japanese pronunciation (Web Speech API + automatic /api/tts fallback for browsers
// without a local ja-JP voice such as Brave on Windows) & gamified UI chimes.

let audioCtx: AudioContext | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];
let activeUtterance: SpeechSynthesisUtterance | null = null;
let activeHtmlAudio: HTMLAudioElement | null = null;
let pendingSpeakTimer: number | null = null;
let voicesListenerAttached = false;

const ttsCache = new Map<string, string>();
const MAX_TTS_CACHE = 80;

function refreshVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    cachedVoices = voices;
  }
  return cachedVoices;
}

function attachVoicesListener(): void {
  if (voicesListenerAttached || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }
  voicesListenerAttached = true;
  refreshVoices();
  try {
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
  } catch {
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }
}

function pickJapaneseVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const exact = voices.filter((v) => v.lang.toLowerCase() === 'ja-jp' || v.lang.toLowerCase() === 'ja_jp');
  if (exact.length > 0) {
    return (
      exact.find((v) => /google|natural|nanami|kyoko|haruka|otoya/i.test(v.name)) ?? exact[0]
    );
  }
  return voices.find((v) => v.lang.toLowerCase().startsWith('ja'));
}

if (typeof window !== 'undefined') {
  attachVoicesListener();
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => undefined);
  }
  return audioCtx;
}

function stopActiveHtmlAudio(): void {
  if (activeHtmlAudio) {
    try {
      activeHtmlAudio.pause();
      activeHtmlAudio.currentTime = 0;
    } catch {
      // Ignore cleanup issues
    }
    activeHtmlAudio = null;
  }
}

function playDataUrl(dataUrl: string, rate: number): void {
  stopActiveHtmlAudio();
  const audio = new Audio(dataUrl);
  audio.playbackRate = rate < 0.75 ? 0.65 : 1.0;
  try {
    (audio as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true;
  } catch {
    // Ignore if unsupported
  }
  activeHtmlAudio = audio;
  audio.onended = () => {
    if (activeHtmlAudio === audio) activeHtmlAudio = null;
  };
  audio.onerror = () => {
    if (activeHtmlAudio === audio) activeHtmlAudio = null;
  };
  audio.play().catch(() => undefined);
}

async function speakViaServerFallback(text: string, rate: number): Promise<void> {
  if (text.length > 200) return;

  const cached = ttsCache.get(text);
  if (cached) {
    playDataUrl(cached, rate);
    return;
  }

  try {
    const res = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    if (!res.ok) return;
    const data = (await res.json()) as { audioBase64?: string; mimeType?: string };
    if (!data?.audioBase64) return;
    const mime = data.mimeType || 'audio/wav';
    const dataUrl = `data:${mime};base64,${data.audioBase64}`;

    if (ttsCache.size >= MAX_TTS_CACHE) {
      const firstKey = ttsCache.keys().next().value;
      if (firstKey) ttsCache.delete(firstKey);
    }
    ttsCache.set(text, dataUrl);
    playDataUrl(dataUrl, rate);
  } catch {
    // Network/API unavailable — silently fail without crashing UI
  }
}

function doBrowserSpeak(text: string, rate: number, jpVoice: SpeechSynthesisVoice): void {
  const synth = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  utterance.voice = jpVoice;
  utterance.rate = rate;
  utterance.pitch = 1.02;
  utterance.volume = 1;

  activeUtterance = utterance;
  utterance.onend = () => {
    if (activeUtterance === utterance) {
      activeUtterance = null;
    }
  };
  utterance.onerror = () => {
    if (activeUtterance === utterance) {
      activeUtterance = null;
    }
    void speakViaServerFallback(text, rate);
  };

  if (synth.paused) {
    synth.resume();
  }
  synth.speak(utterance);
}

export function speakJapanese(text: string, rate = 0.9): boolean {
  if (typeof window === 'undefined') return false;
  const cleanText = text.trim();
  if (!cleanText) return false;

  try {
    stopActiveHtmlAudio();

    if (!('speechSynthesis' in window)) {
      void speakViaServerFallback(cleanText, rate);
      return true;
    }

    attachVoicesListener();
    const synth = window.speechSynthesis;

    if (pendingSpeakTimer !== null) {
      window.clearTimeout(pendingSpeakTimer);
      pendingSpeakTimer = null;
    }

    const execute = () => {
      pendingSpeakTimer = null;
      const voices = refreshVoices();
      const jpVoice = pickJapaneseVoice(voices);
      if (jpVoice) {
        doBrowserSpeak(cleanText, rate, jpVoice);
      } else {
        // No local ja-JP voice installed (common on Brave Windows) -> use /api/tts fallback
        void speakViaServerFallback(cleanText, rate);
      }
    };

    if (synth.speaking || synth.pending) {
      synth.cancel();
      pendingSpeakTimer = window.setTimeout(execute, 50);
      return true;
    }

    const voices = refreshVoices();
    if (voices.length === 0) {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        try {
          synth.removeEventListener('voiceschanged', finish);
        } catch {
          // Ignore cleanup issues
        }
        execute();
      };
      try {
        synth.addEventListener('voiceschanged', finish);
      } catch {
        // Ignore listener issues
      }
      window.setTimeout(finish, 300);
    } else {
      execute();
    }

    return true;
  } catch {
    void speakViaServerFallback(cleanText, rate);
    return false;
  }
}

export function playChime(type: 'correct' | 'wrong' | 'levelup' | 'flip'): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'correct') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.08); // E5
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'wrong') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.14);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (type === 'flip') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(540, now + 0.05);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.start(now);
      osc.stop(now + 0.07);
    } else if (type === 'levelup') {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(freq, now + idx * 0.08);
        g.gain.setValueAtTime(0.07, now + idx * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(now + idx * 0.08);
        o.stop(now + idx * 0.08 + 0.25);
      });
    }
  } catch {
    // Audio playback silently ignored if blocked by browser autoplay policy
  }
}
