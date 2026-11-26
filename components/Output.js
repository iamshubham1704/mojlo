import AiResult from './AiResult';
import RunResult from './RunResult';
import InputPrompt from './InputPrompt';

export default function Output({
  tab, onTab, result, running, waitingInput, onInput, onClearResult, messages, loading,
}) {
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

      {/* AI ka jawab bhi compiler output jaisa saada */}
      <div className="run-panel" hidden={tab !== 'ai'}>
        <div className="run-output" aria-live="polite" aria-busy={loading}>
          <AiResult messages={messages} loading={loading} visible={tab === 'ai'} />
        </div>
      </div>
    </section>
  );
}
