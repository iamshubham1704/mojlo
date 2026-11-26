// Server route: API keys sirf server par rehti hain, browser tak nahi jaati
import { askGroq } from '../../../lib/groq';

const MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';

const SYSTEM_PROMPT =
  'You are a helpful coding assistant inside an online C++ compiler. ' +
  'Reply in the same language the user writes in. Keep answers clear and concise. ' +
  'Put code inside triple backtick blocks. Do not use markdown tables.';

const fail = (error, status) => Response.json({ error }, { status });

export async function POST(request) {
  const body = await request.json().catch(() => null);
  // Sirf user/assistant messages aage bhejo, aakhri 20 tak
  const messages = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m) => ['user', 'assistant'].includes(m?.role) && typeof m.content === 'string')
    .slice(-20)
    .map(({ role, content }) => ({ role, content: content.slice(0, 8000) }));

  if (messages.at(-1)?.role !== 'user') return fail('Question khali hai.', 400);

  try {
    const data = await askGroq({
      model: MODEL,
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
    });
    const reply = data.choices?.[0]?.message?.content;
    return reply ? Response.json({ reply }) : fail('Groq se khali reply aaya.', 502);
  } catch (err) {
    return fail(err.message, err.status || 502);
  }
}
