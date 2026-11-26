'use client';

import { useEffect, useRef, useState } from 'react';

export default function ChatBot({ open, messages, loading, onAsk, onReset, onHide }) {
  const [input, setInput] = useState('');
  const listRef = useRef(null);
  const questions = messages.filter((m) => m.role === 'user');

  useEffect(() => {
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [open, messages, loading]);

  function send(e) {
    e.preventDefault();
    const question = input.trim();
    if (!question || loading) return;
    setInput('');
    onAsk(question);
  }

  function onKeyDown(e) {
    // Enter = send, Shift+Enter = nayi line
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e);
  }

  return (
    <section className="chat" hidden={!open}>
      <div className="topbar">
        <div className="chat-title"><span className="chat-dot" />AI Assistant</div>
        <div className="chat-actions">
          <button className="clear" onClick={onReset} disabled={loading || !messages.length}>
            Clear
          </button>
          <button className="chat-hide" onClick={onHide} title="Chatbot hide karo" aria-label="Chatbot hide karo">
            ✕
          </button>
        </div>
      </div>

      <div className="chat-list" ref={listRef}>
        <div className="bubble bot">Hi! Koi bhi question pucho. Jawab <b>AI Output</b> tab mein aayega.</div>
        {questions.map((m, i) => (
          <div key={i} className="bubble user">{m.content}</div>
        ))}
        {loading && <div className="bubble bot">Soch raha hoon…</div>}
      </div>

      <form className="chat-form" onSubmit={send}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Apna question likho..."
          aria-label="Question"
          maxLength={8000}
          rows={2}
        />
        <button type="submit" disabled={loading || !input.trim()} aria-label="Send">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="#fff"><path d="M3 20l19-8L3 4v6l12 2-12 2z" /></svg>
        </button>
      </form>
    </section>
  );
}
