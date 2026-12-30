import { GoogleGenAI } from '@google/genai';

export interface TtsRequestPayload {
  text?: unknown;
}

export interface TtsHandlerResult {
  status: number;
  body: Record<string, unknown>;
}

// Audio TTS requires v1beta (@google/genai 3.x defaults to v1).
let cachedAudioAi: GoogleGenAI | null = null;

function getAudioAiClient(): GoogleGenAI {
  if (!cachedAudioAi) {
    cachedAudioAi = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedAudioAi;
}

export async function handleTtsPayload(payload: TtsRequestPayload): Promise<TtsHandlerResult> {
  if (!process.env.GEMINI_API_KEY) {
    return {
      status: 500,
      body: { error: 'GEMINI_API_KEY belum tersedia untuk suara cadangan.' },
    };
  }

  const rawText = typeof payload?.text === 'string' ? payload.text.trim() : '';
  if (!rawText) {
    return { status: 400, body: { error: 'Teks audio tidak boleh kosong.' } };
  }
  if (rawText.length > 200) {
    return { status: 400, body: { error: 'Teks terlalu panjang untuk dibacakan (maks 200 karakter).' } };
  }

  try {
    const audioAi = getAudioAiClient();
    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text: rawText,
          annotations: [
            {
              type: 'speech_metadata',
              style: 'Clear, natural Japanese teacher pronunciation at a friendly beginner pace.',
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          {
            language: 'ja-JP',
            voice: 'Kore',
          },
        ],
      },
      store: false,
    });

    const audio = interaction.output_audio;
    if (!audio?.data) {
      return { status: 502, body: { error: 'Gagal menghasilkan suara Jepang.' } };
    }

    return {
      status: 200,
      body: {
        audioBase64: audio.data,
        mimeType: audio.mime_type || 'audio/wav',
      },
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('[tts] error:', message);
    if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
      return { status: 429, body: { error: 'Batas permintaan suara sementara tercapai.' } };
    }
    if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED') || message.includes('403')) {
      return { status: 403, body: { error: 'Kunci API tidak valid atau tidak diizinkan.' } };
    }
    return { status: 500, body: { error: 'Gagal memutar suara cadangan saat ini.' } };
  }
}
