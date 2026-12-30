import { handleTranslatePayload, TranslateRequestPayload } from '../server/translate.js';

interface VercelLikeRequest {
  method?: string;
  body?: unknown;
}

interface VercelLikeResponse {
  setHeader?: (name: string, value: string) => void;
  status: (code: number) => { json: (body: Record<string, unknown>) => unknown };
}

export default async function handler(req: VercelLikeRequest, res: VercelLikeResponse) {
  if (req.method !== 'POST') {
    res.setHeader?.('Allow', 'POST');
    return res.status(405).json({ error: 'Metode tidak diizinkan. Gunakan POST.' });
  }

  let payload: TranslateRequestPayload = {};
  if (typeof req.body === 'string') {
    try {
      payload = JSON.parse(req.body) as TranslateRequestPayload;
    } catch {
      return res.status(400).json({ error: 'Format permintaan tidak valid.' });
    }
  } else if (req.body && typeof req.body === 'object') {
    payload = req.body as TranslateRequestPayload;
  }

  const result = await handleTranslatePayload(payload);
  return res.status(result.status).json(result.body);
}
