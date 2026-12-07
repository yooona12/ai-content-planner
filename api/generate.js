// Vercel 서버 함수: 브라우저 대신 서버에서 Gemini API를 호출해 API 키가 노출되지 않게 한다.
// 필요한 환경변수: GEMINI_API_KEY (필수), GEMINI_MODEL (선택, 기본값 아래)
const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const MAX_PROMPT_CHARS = 30000;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'POST 요청만 허용됩니다.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: '서버에 GEMINI_API_KEY가 설정되지 않았습니다.' });
  }

  const { prompt, json = false } = req.body || {};
  if (typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ error: '프롬프트가 비어 있습니다.' });
  }
  if (prompt.length > MAX_PROMPT_CHARS) {
    return res.status(400).json({ error: '프롬프트가 너무 깁니다.' });
  }

  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  try {
    const upstream = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        ...(json ? { generationConfig: { responseMimeType: 'application/json' } } : {}),
      }),
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      return res.status(upstream.status).json({
        error: data?.error?.message || `Gemini API 오류 (${upstream.status})`,
      });
    }

    const text = (data?.candidates?.[0]?.content?.parts || [])
      .map((p) => p.text || '')
      .join('');
    if (!text) {
      return res.status(502).json({ error: 'AI 응답이 비어 있습니다. 다시 시도해주세요.' });
    }
    return res.status(200).json({ text });
  } catch {
    return res.status(502).json({ error: 'AI 서버에 연결하지 못했습니다.' });
  }
}
