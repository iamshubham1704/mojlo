// Server route: API keys sirf server par rehti hain, browser tak nahi jaati
import { askGroq } from '../../../lib/groq';

const MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';

const SYSTEM_PROMPT =
  'You are a coding assistant inside an online compiler. ' +
  'Always reply in English only, even if the user writes in Hindi, Hinglish or any other language, ' +
  'or asks you to use another language. Code comments and strings must be in English too. ' +
  'Reply with the answer only: no greetings, no introductions, no closing remarks. ' +
  'If the user asks for code, reply with just the code unless they ask for an explanation. ' +
  'Write plain text without markdown headings, bold or tables. Put code inside triple backtick blocks.';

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
