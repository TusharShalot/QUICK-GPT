const BASE = 'https://generativelanguage.googleapis.com/v1beta/models';

async function call(model, contents) {
  const res = await fetch(`${BASE}/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body: JSON.stringify({ contents }),
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 429) throw new Error('AI quota exceeded for this model. Try later or check your plan.');
  if (!res.ok) throw new Error(data.error?.message || `AI request failed (${res.status})`);
  return data.candidates?.[0]?.content?.parts || [];
}

export async function textReply(history) {
  const contents = history.filter(m => !m.isImage).slice(-20).map(m => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));
  const parts = await call(process.env.TEXT_MODEL, contents);
  const text = parts.filter(p => !p.thought).map(p => p.text || '').join('');
  if (!text) throw new Error('The model returned no text');
  return text;
}

// Images use Cloudflare Workers AI (FLUX schnell)
export async function imageReply(prompt) {
  const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: apiToken } = process.env;
  if (!account || !apiToken) throw new Error('Add CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN to .env');
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/@cf/black-forest-labs/flux-1-schnell`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiToken}` },
    body: JSON.stringify({ prompt: prompt.slice(0, 2048), steps: 4 }),
  });
  const data = await res.json().catch(() => ({}));
  const image = data.result?.image;
  if (!res.ok || !image) throw new Error(data.errors?.[0]?.message || `Image request failed (${res.status})`);
  return `data:image/jpeg;base64,${image}`;
}
