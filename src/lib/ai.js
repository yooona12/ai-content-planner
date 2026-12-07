// 서버 함수(/api/generate)를 통해 Gemini를 호출한다. API 키는 브라우저에 오지 않는다.
export async function generateText(prompt, { json = false } = {}) {
  const res = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, json }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(`${res.status} ${data.error || 'AI 요청에 실패했습니다.'}`);
    err.status = res.status;
    throw err;
  }
  return data.text;
}
