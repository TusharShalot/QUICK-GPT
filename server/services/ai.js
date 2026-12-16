const BASE =
  'https://generativelanguage.googleapis.com/v1beta/models';

async function call(model, contents) {

  const start = Date.now();

  const res = await fetch(`${BASE}/${model}:generateContent`, {
    method: 'POST',

    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': process.env.GEMINI_API_KEY
    },

    body: JSON.stringify({
      contents,
      generationConfig: {
        maxOutputTokens: 1024,
        temperature: 0.7
      }
    })
  });

  const data = await res.json().catch(() => ({}));

  console.log(`Gemini response time: ${Date.now() - start} ms`);

  if (res.status === 429) {
    throw new Error(
      'AI quota exceeded for this model. Try later or check your plan.'
    );
  }

  if (!res.ok) {
    throw new Error(
      data.error?.message || `AI request failed (${res.status})`
    );
  }

  return data.candidates?.[0]?.content?.parts || [];
}

export async function textReply(history) {

  const contents = history
    .filter(m => !m.isImage)
    .slice(-10)
    .map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

  const parts = await call(process.env.TEXT_MODEL, contents);

  const text = parts
    .filter(p => !p.thought)
    .map(p => p.text || '')
    .join('');

  if (!text) {
    throw new Error('The model returned no text');
  }

  return text;
}