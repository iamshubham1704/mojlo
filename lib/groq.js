// Do (ya zyada) Groq keys ka pool. Sirf server par use hota hai.
//
// Rule:
//  1. Key 1 free ho to request hamesha usi par jaati hai.
//  2. Key 1 busy ho (uski request chal rahi hai) to jo kam busy / free hai us par.
//  3. Kisi key par limit (429) ya error aaye to wo thodi der aaram karti hai
//     aur wahi request turant doosri key se try hoti hai.
// Note: ye state server ki memory mein hai, restart par reset ho jaati hai.

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';

const state = new Map(); // key number -> { active, blockedUntil }
const getState = (id) => {
  if (!state.has(id)) state.set(id, { active: 0, blockedUntil: 0 });
  return state.get(id);
};

function loadKeys() {
  return [process.env.GROQ_API_KEY_1 || process.env.GROQ_API_KEY, process.env.GROQ_API_KEY_2]
    .map((value, i) => ({ id: i + 1, value: value?.trim() }))
    .filter((k) => k.value);
}

// Abhi use hone layak sabse free key; barabar hon to chhota number pehle
function pickKey(keys, tried) {
  const now = Date.now();
  return keys
    .filter((k) => !tried.has(k.id) && getState(k.id).blockedUntil <= now)
    .sort((a, b) => getState(a.id).active - getState(b.id).active || a.id - b.id)[0];
}

const block = (id, seconds) => {
  getState(id).blockedUntil = Date.now() + seconds * 1000;
};

export class GroqError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export async function askGroq(payload) {
  const keys = loadKeys();
  if (!keys.length) {
    throw new GroqError('Groq key set nahi hai. .env.local mein GROQ_API_KEY_1 aur GROQ_API_KEY_2 daalo.', 500);
  }

  const tried = new Set();
  let lastError;
  let key;

  while ((key = pickKey(keys, tried))) {
    tried.add(key.id);
    const info = getState(key.id);
    info.active++;
    try {
      const res = await fetch(GROQ_URL, {
        method: 'POST',
        headers: { Authorization: `Bearer ${key.value}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(60000),
      });
      const data = await res.json().catch(() => null);

      if (res.ok && data) {
        console.log(`[groq] key ${key.id} se reply aaya`);
        return data;
      }

      const message = data?.error?.message || `Groq error (${res.status})`;
      lastError = new GroqError(message, res.ok ? 502 : res.status);

      if (res.status === 429) {
        block(key.id, Number(res.headers.get('retry-after')) || 60); // limit khatam
      } else if (res.status === 401 || res.status === 403) {
        block(key.id, 600); // galat ya band key
      } else if (res.status < 500 && !res.ok) {
        throw lastError; // request hi galat hai, doosri key se bhi yahi hoga
      }
      console.warn(`[groq] key ${key.id} fail (${res.status}), agli key try kar rahe hain`);
    } catch (err) {
      if (err instanceof GroqError) throw err;
      lastError = new GroqError('Groq se connect nahi ho paya. Internet check karke dobara try karo.', 502);
    } finally {
      info.active--;
    }
  }

  // Koi key bachi hi nahi kyunki sab aaram par hain
  const waits = keys.map((k) => getState(k.id).blockedUntil - Date.now()).filter((ms) => ms > 0);
  if (!lastError && waits.length) {
    throw new GroqError(
      `Saari Groq keys abhi available nahi hain. ${Math.ceil(Math.min(...waits) / 1000)} second baad try karo.`,
      429
    );
  }
  throw lastError;
}
