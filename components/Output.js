import { useCallback, useEffect, useRef } from 'react';
import Reply from './Reply';
import RunResult from './RunResult';
import InputPrompt from './InputPrompt';

export default function Output({
  tab, onTab, result, running, waitingInput, onInput, onClearResult, messages, loading,
}) {
  const boxRef = useRef(null);
  const stick = useRef(true); // user upar scroll kare to zabardasti neeche nahi le jaana

  const follow = useCallback(() => {
    const box = boxRef.current;
    if (box && stick.current) box.scrollTop = box.scrollHeight;
  }, []);

  useEffect(() => {
    stick.current = true;
    follow();
  }, [tab, messages, loading, follow]);

  function onScroll(e) {
    const box = e.currentTarget;
    stick.current = box.scrollHeight - box.scrollTop - box.clientHeight < 40;
  }

  return (
    <section className="output-pane">
      <div className="topbar">
        <div className="tabs" role="tablist">
          {[['run', 'Output'], ['ai', 'AI Output']].map(([id, label]) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              className={tab === id ? 'tab active' : 'tab'}
              onClick={() => onTab(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="output-buttons">
          {tab === 'run' && (result || waitingInput) && <button className="clear output-clear" onClick={onClearResult}>Clear</button>}
          <button title="Share"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#c9cbd0" strokeWidth="1.700"><circle cx="18" cy="5" r="2.800"/><circle cx="6" cy="12" r="2.800"/><circle cx="18" cy="19" r="2.800"/><path d="M8.500 10.600l7-4.200M8.500 13.400l7 4.200"/></svg></button>
          <button title="More"><svg viewBox="0 0 24 24" width="20" height="20" fill="#c9cbd0"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg></button>
        </div>
      </div>

      <div className="run-panel" hidden={tab !== 'run'}>
        <div className="run-output" aria-live="polite" aria-busy={running}>
          {waitingInput ? <InputPrompt onSubmit={onInput} /> : <RunResult result={result} running={running} />}
        </div>
      </div>

      <div className="terminal" hidden={tab !== 'ai'} ref={boxRef} onScroll={onScroll} aria-live="polite" aria-busy={loading}>
        {!messages.length && !loading && <div className="run-muted">Chatbot se sawaal pucho, jawab yahan aayega.</div>}
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <div key={i} className="msg-user">{m.content}</div>
          ) : (
            <div key={i} className="msg-ai">
              <div className="msg-avatar">✦</div>
              <div className="msg-body">
                <div className="msg-name">AI Assistant</div>
                {m.error ? <div className="msg-error">{m.content}</div> : <Reply text={m.content} onType={follow} />}
              </div>
            </div>
          )
        )}
        {loading && (
          <div className="msg-ai">
            <div className="msg-avatar">✦</div>
            <div className="msg-dots" role="status" aria-label="Jawab aa raha hai"><i /><i /><i /></div>
          </div>
        )}
      </div>
    </section>
  );
}
