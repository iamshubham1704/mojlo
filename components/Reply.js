'use client';

import { useEffect, useState } from 'react';

// `code` aur **bold** ko elements mein badalta hai
function inline(text) {
  return text.split(/(`[^`\n]+`|\*\*[^\n]+?\*\*)/).map((part, i) => {
    if (/^`[^`]+`$/.test(part)) return <code key={i} className="md-code">{part.slice(1, -1)}</code>;
    if (/^\*\*.+\*\*$/.test(part)) return <strong key={i}>{inline(part.slice(2, -2))}</strong>;
    return part;
  });
}

// Normal text: headings, lists aur paragraphs
function blocks(text) {
  const out = [];
  let list = null;
  let para = [];

  const flush = () => {
    if (para.length) out.push(<p key={out.length}>{inline(para.join('\n'))}</p>);
    if (list) {
      const Tag = list.type;
      out.push(
        <Tag key={out.length} start={list.start}>
          {list.items.map((item, i) => <li key={i}>{inline(item)}</li>)}
        </Tag>
      );
    }
    para = [];
    list = null;
  };

  for (const line of text.split('\n')) {
    const heading = line.match(/^#{1,6}\s+(.*)/);
    const bullet = line.match(/^\s*[-*•]\s+(.*)/);
    const number = line.match(/^\s*(\d+)[.)]\s+(.*)/);

    if (heading) {
      flush();
      out.push(<h4 key={out.length}>{inline(heading[1])}</h4>);
    } else if (bullet || number) {
      const type = bullet ? 'ul' : 'ol';
      if (para.length || (list && list.type !== type)) flush();
      list ||= { type, items: [], start: number ? Number(number[1]) : undefined };
      list.items.push(bullet ? bullet[1] : number[2]);
    } else if (!line.trim() || /^\s*([-*_])\1{2,}\s*$/.test(line)) {
      flush();
    } else {
      if (list) flush();
      para.push(line);
    }
  }
  flush();
  return out;
}

function CopyButton({ text, className }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Browser ne clipboard allow nahi kiya
    }
  }

  return <button className={className} onClick={copy}>{copied ? '✓ Copied' : 'Copy'}</button>;
}

// Naya jawab thoda-thoda karke type hota dikhata hai
function useTyping(text, onType) {
  const [count, setCount] = useState(0);
  const done = count >= text.length;

  useEffect(() => {
    if (done) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Lamba jawab bhi lagbhag 4 second mein poora ho
    const step = still ? text.length : Math.max(3, Math.ceil(text.length / 250));
    const id = setTimeout(() => setCount((c) => c + step), 16);
    return () => clearTimeout(id);
  }, [count, done, text]);

  useEffect(() => {
    onType?.();
  }, [count, onType]);

  return [text.slice(0, count), done];
}

export default function Reply({ text, onType }) {
  const [shown, done] = useTyping(text, onType);

  return (
    <>
      <div className="md">
        {shown.split('```').map((part, i) => {
          if (!(i % 2)) return <div key={i}>{blocks(part)}</div>;
          const lang = part.match(/^([\w+#-]*)\r?\n/);
          const code = part.slice(lang ? lang[0].length : 0).trimEnd();
          return (
            <div key={i} className="md-block">
              <div className="md-block-head">
                <span>{lang?.[1] || 'code'}</span>
                <CopyButton text={code} className="md-copy" />
              </div>
              <pre>{code}</pre>
            </div>
          );
        })}
        {!done && <span className="md-caret" />}
      </div>
      {done && <CopyButton text={text} className="md-copy md-copy-all" />}
    </>
  );
}
