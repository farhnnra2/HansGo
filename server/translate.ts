import { GoogleGenAI } from '@google/genai';

export interface TranslateRequestPayload {
  text?: unknown;
  direction?: unknown;
  tone?: unknown;
}

export interface TranslateHandlerResult {
  status: number;
  body: Record<string, unknown>;
}

const TRANSLATION_SCHEMA = {
  type: 'object',
  properties: {
    translatedText: {
      type: 'string',
      description: 'Natural translation result in the target language.',
    },
    kanaReading: {
      type: 'string',
      description: 'Full Hiragana/Katakana reading of the Japanese sentence (without kanji).',
    },
    romaji: {
      type: 'string',
      description: 'Clear Hepburn romaji reading of the Japanese sentence.',
    },
    politeness: {
      type: 'string',
      description: 'Politeness register in Indonesian, e.g. Sopan (Desu/Masu) or Kasual.',
    },
    breakdown: {
      type: 'array',
      description: 'Word-by-word and particle breakdown of the Japanese sentence.',
      items: {
        type: 'object',
        properties: {
          jp: { type: 'string', description: 'Japanese word or particle.' },
          kana: { type: 'string', description: 'Reading in Hiragana/Katakana.' },
          romaji: { type: 'string', description: 'Romaji reading.' },
          meaning: { type: 'string', description: 'Short Indonesian meaning.' },
          role: {
            type: 'string',
            description: 'Role in Indonesian, e.g. Kata benda, Partikel, Kata kerja, Kata sifat.',
          },
        },
        required: ['jp', 'kana', 'romaji', 'meaning', 'role'],
      },
    },
    grammarNote: {
      type: 'string',
      description: 'Brief, beginner-friendly Indonesian explanation of grammar or nuance.',
    },
  },
  required: ['translatedText', 'kanaReading', 'romaji', 'politeness', 'breakdown', 'grammarNote'],
};

let cachedClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!cachedClient) {
    cachedClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedClient;
}

export async function handleTranslatePayload(
  payload: TranslateRequestPayload,
): Promise<TranslateHandlerResult> {
  if (!process.env.GEMINI_API_KEY) {
    return {
      status: 500,
      body: {
        error: 'Layanan terjemahan belum aktif karena GEMINI_API_KEY belum diatur di Environment Variables / Secrets.',
      },
    };
  }

  const rawText = typeof payload?.text === 'string' ? payload.text.trim() : '';
  const direction = payload?.direction === 'ja-id' ? 'ja-id' : 'id-ja';
  const tone = payload?.tone === 'casual' ? 'casual' : 'polite';

  if (!rawText) {
    return {
      status: 400,
      body: { error: 'Masukkan kata atau kalimat yang ingin diterjemahkan.' },
    };
  }
  if (rawText.length > 500) {
    return {
      status: 400,
      body: { error: 'Teks terlalu panjang (maksimal 500 karakter).' },
    };
  }

  const directionInstruction =
    direction === 'id-ja'
      ? `Translate the following Indonesian text into natural Japanese (${
          tone === 'casual' ? 'casual everyday speech (futsukei)' : 'polite form (desu/masu)'
        }). Return kanaReading (pure hiragana/katakana of the Japanese translation), romaji, and a word-by-word breakdown of the Japanese translation.`
      : `Translate the following Japanese text into natural Indonesian. Return kanaReading (pure hiragana/katakana reading of the input Japanese text), romaji of the input Japanese text, and a word-by-word breakdown of the input Japanese text.`;

  try {
    const ai = getGeminiClient();
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction:
        'You are a friendly, accurate Indonesian-Japanese language tutor for beginners. Always reply strictly matching the requested JSON schema. Keep all explanations, roles, meanings, and grammarNote in natural, concise Indonesian.',
      input: `${directionInstruction}\n\nText: ${rawText}`,
      generation_config: { thinking_level: 'low' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: TRANSLATION_SCHEMA,
      },
    });

    const jsonStr = interaction.output_text?.trim();
    if (!jsonStr) {
      return {
        status: 502,
        body: { error: 'Tidak menerima hasil terjemahan. Silakan coba lagi.' },
      };
    }

    const parsed = JSON.parse(jsonStr) as Record<string, unknown>;
    return {
      status: 200,
      body: {
        sourceText: rawText,
        direction,
        tone,
        ...parsed,
      },
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('[translate] error:', message);
    if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED') || message.includes('403')) {
      return {
        status: 403,
        body: {
          error: 'Kunci API tidak valid atau tidak diizinkan. Periksa kembali nilai GEMINI_API_KEY di Environment Variables / Secrets.',
        },
      };
    }
    if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
      return {
        status: 429,
        body: {
          error: 'Batas permintaan terjemahan sementara tercapai. Tunggu sebentar lalu coba lagi.',
        },
      };
    }
    return {
      status: 500,
      body: { error: 'Gagal menerjemahkan saat ini. Silakan coba lagi.' },
    };
  }
}
