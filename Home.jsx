const MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';

function buildMessages({ mode, prompt, context }) {
  const system = 'You are a skilled book-writing assistant. You help authors expand, improve, summarize, and outline chapters. Reply with only the requested text, no preamble, no markdown fences.';

  const plain = (context || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  let user;
  switch (mode) {
    case 'expand':
      user = `Expand the following passage into a detailed, well-written continuation suitable for a book chapter. Match the existing voice and tense.\n\nPassage:\n"""${plain}"""\n\nInstructions: ${prompt || 'Continue naturally.'}`;
      break;
    case 'improve':
      user = `Rewrite the following passage to be clearer, more engaging, and better paced. Preserve the meaning and voice.\n\nPassage:\n"""${plain}"""`;
      break;
    case 'summarize':
      user = `Summarize the following passage into a concise 2-4 sentence overview.\n\nPassage:\n"""${plain}"""`;
      break;
    case 'outline':
      user = `Create a chapter outline for a book about: "${prompt}". Provide 5-10 chapter titles, each with a one-sentence description, as a plain numbered list.`;
      break;
    default:
      user = `${prompt}\n\nContext:\n"""${plain}"""`;
  }
  return [
    { role: 'system', content: system },
    { role: 'user', content: user }
  ];
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: 'OPENAI_API_KEY is not set on the server.' });
    return;
  }

  const { mode, prompt, context } = req.body || {};

  try {
    const openaiRes = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: MODEL,
        messages: buildMessages({ mode, prompt, context }),
        temperature: 0.7
      })
    });

    if (!openaiRes.ok) {
      const detail = await openaiRes.text();
      res.status(502).json({ error: `OpenAI request failed: ${detail.slice(0, 300)}` });
      return;
    }

    const data = await openaiRes.json();
    const result = data.choices?.[0]?.message?.content?.trim() || '';
    res.status(200).json({ result });
  } catch (err) {
    res.status(500).json({ error: err.message || 'AI request failed' });
  }
}
