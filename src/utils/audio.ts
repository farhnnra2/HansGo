// Lightweight Japanese pronunciation & gamified UI chimes (no external audio files needed)

let audioCtx: AudioContext | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];
let activeUtterance: SpeechSynthesisUtterance | null = null;
let pendingSpeakTimer: number | null = null;
let voicesListenerAttached = false;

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
    // Prefer natural/Google/Kyoko/Nanami voices when available
    return (
      exact.find((v) => /google|natural|nanami|kyoko|haruka|otoya/i.test(v.name)) ?? exact[0]
    );
  }
  return voices.find((v) => v.lang.toLowerCase().startsWith('ja'));
}

// Preload voices as soon as module runs in the browser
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

function doSpeak(text: string, rate: number): void {
  const synth = window.speechSynthesis;
  const voices = refreshVoices();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  utterance.rate = rate;
  utterance.pitch = 1.02;
  utterance.volume = 1;

  const jpVoice = pickJapaneseVoice(voices);
  if (jpVoice) {
    utterance.voice = jpVoice;
  }

  // Keep a module-level reference so Chromium does not garbage-collect mid-speech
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
  };

  if (synth.paused) {
    synth.resume();
  }
  synth.speak(utterance);
}

export function speakJapanese(text: string, rate = 0.9): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  const cleanText = text.trim();
  if (!cleanText) return false;

  try {
    attachVoicesListener();
    const synth = window.speechSynthesis;

    if (pendingSpeakTimer !== null) {
      window.clearTimeout(pendingSpeakTimer);
      pendingSpeakTimer = null;
    }

    const run = () => {
      pendingSpeakTimer = null;
      const voices = refreshVoices();
      if (voices.length === 0) {
        // Wait briefly for async voice loading on freshly opened tabs
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          try {
            synth.removeEventListener('voiceschanged', finish);
          } catch {
            // Ignore cleanup issues
          }
          doSpeak(cleanText, rate);
        };
        try {
          synth.addEventListener('voiceschanged', finish);
        } catch {
          // Ignore listener issues
        }
        window.setTimeout(finish, 350);
      } else {
        doSpeak(cleanText, rate);
      }
    };

    if (synth.speaking || synth.pending) {
      synth.cancel();
      // Small delay prevents Chromium/Safari from silently dropping the next utterance after cancel()
      pendingSpeakTimer = window.setTimeout(run, 50);
    } else {
      if (synth.paused) {
        synth.resume();
      }
      run();
    }

    return true;
  } catch {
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
