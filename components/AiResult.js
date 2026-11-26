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

// Sirf aakhri jawab dikhta hai, sawaal nahi
export default function AiResult({ messages, loading }) {
  if (loading) return <div className="run-muted">Running…</div>;

  const answer = messages.at(-1);
  if (answer?.role !== 'assistant') return null;

  return <pre className={answer.error ? 'run-error' : undefined}>{toPlainText(answer.content)}</pre>;
}
