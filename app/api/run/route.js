// C++ code ko Compiler Explorer (godbolt.org) par compile aur run karta hai.
// Code hamare server par kabhi execute nahi hota.
const COMPILER = 'g142'; // GCC 14.2
const API_URL = `https://godbolt.org/api/compiler/${COMPILER}/compile`;
const MAX_CHARS = 50000;

const fail = (error, status) => Response.json({ error }, { status });

// Lines jodo aur terminal ke color codes hatao
const text = (lines = []) => lines.map((l) => l.text).join('\n').replace(/\u001b\[[0-9;]*[A-Za-z]/g, '');

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const code = typeof body?.code === 'string' ? body.code : '';
  const stdin = typeof body?.stdin === 'string' ? body.stdin : '';

  if (!code.trim()) return fail('Pehle code likho.', 400);
  if (code.length > MAX_CHARS || stdin.length > MAX_CHARS) return fail('Code ya input bahut bada hai.', 413);

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        source: code,
        options: {
          userArguments: '-std=c++20',
          executeParameters: { stdin },
          compilerOptions: { executorRequest: true },
          filters: { execute: true },
        },
      }),
      signal: AbortSignal.timeout(45000),
    });
    if (!res.ok) return fail(`Compiler service error (${res.status}). Thodi der baad try karo.`, 502);

    const data = await res.json();
    const build = data.buildResult;

    if (!data.didExecute) {
      return Response.json({
        status: 'compile-error',
        compileOutput: text(build?.stderr) || text(data.stderr) || 'Compile nahi ho paya.',
      });
    }

    return Response.json({
      status: data.timedOut ? 'timeout' : data.code === 0 ? 'success' : 'runtime-error',
      compileOutput: text(build?.stderr), // warnings
      stdout: text(data.stdout),
      stderr: text(data.stderr),
      exitCode: data.code,
      truncated: Boolean(data.truncated),
    });
  } catch {
    return fail('Compiler service se connect nahi ho paya. Internet check karke dobara try karo.', 502);
  }
}
