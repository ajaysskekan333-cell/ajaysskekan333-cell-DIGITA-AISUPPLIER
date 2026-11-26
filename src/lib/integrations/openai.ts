/** Minimal server-only OpenAI Responses API client. Never expose the key to the browser. */
export async function askOpenAI(input: string) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('AI_PROVIDER_NOT_CONFIGURED');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25_000);
  try {
    const response = await fetch(process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || 'gpt-4.1-mini', input }),
      cache: 'no-store', signal: controller.signal,
    });
    if (!response.ok) throw new Error(`AI_PROVIDER_HTTP_${response.status}`);
    const data = await response.json() as { output_text?: string; output?: Array<{ content?: Array<{ text?: string }> }> };
    const text = data.output_text || data.output?.flatMap((x) => x.content || []).map((x) => x.text || '').join('') || '';
    if (!text) throw new Error('AI_PROVIDER_EMPTY_RESPONSE');
    return text;
  } finally { clearTimeout(timeout); }
}
