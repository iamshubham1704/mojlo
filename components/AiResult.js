import { useEffect, useRef } from 'react';

// AI ke jawab se markdown ke nishaan hata kar saada text banata hai.
// Code blocks ke andar kuch nahi badalta (jaise Python ka **).
function toPlainText(reply) {
  return reply
    .split('```')
    .map((part, i) =>
      i % 2
        ? part.replace(/^[\w+#-]*\r?\n/, '')
        : part.replace(/^#{1,6}\s+/gm, '').replace(/\*\*(.+?)\*\*/g, '$1').replace(/`([^`\n]+)`/g, '$1')
    )
    .map((part) => part.replace(/^\s*\n|\s+$/g, ''))
    .filter(Boolean)
    .join('\n\n');
}

// Saare jawab ek ke neeche ek dikhte hain, sawaal nahi
export default function AiResult({ messages, loading, visible }) {
  const latestRef = useRef(null);
  const answers = messages.filter((m) => m.role === 'assistant');

  // Naya jawab aane par uski shuruaat tak scroll karo
  useEffect(() => {
    if (!visible) return;
    const box = latestRef.current?.parentElement;
    const target = loading ? latestRef.current : [...(box?.querySelectorAll('.ai-answer') || [])].at(-1);
    if (box && target) box.scrollTop += target.getBoundingClientRect().top - box.getBoundingClientRect().top - 12;
  }, [visible, answers.length, loading]);

  return (
    <>
      {answers.map((answer, index) => (
        <pre key={index} className={answer.error ? 'ai-answer run-error' : 'ai-answer'}>
          {toPlainText(answer.content)}
        </pre>
      ))}
      {loading && <div className="run-muted">Running…</div>}
      <div ref={latestRef} />
    </>
  );
}
