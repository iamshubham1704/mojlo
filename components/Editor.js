'use client';

import CodeMirror from '@uiw/react-codemirror';
import { cpp } from '@codemirror/lang-cpp';
import { createTheme } from '@uiw/codemirror-themes';
import { tags as t } from '@lezer/highlight';

const theme = createTheme({
  theme: 'dark',
  settings: {
    background: '#1c2130',
    foreground: '#d6deeb',
    caret: '#ffffff',
    selection: '#2f4670',
    selectionMatch: '#2f467088',
    lineHighlight: 'rgba(255, 255, 255, 0.04)',
    gutterBackground: '#1c2130',
    gutterForeground: '#4b6479',
    gutterBorder: 'transparent',
  },
  styles: [
    { tag: t.comment, color: '#5c6577' },
    { tag: [t.keyword, t.standard(t.typeName), t.modifier, t.self], color: '#c792ea' },
    { tag: [t.string, t.special(t.string), t.character], color: '#addb67' },
    { tag: [t.number, t.bool, t.null], color: '#b5cea8' },
    { tag: [t.operator, t.processingInstruction, t.meta], color: '#7fdbca' },
    { tag: [t.function(t.variableName), t.function(t.definition(t.variableName))], color: '#82aaff' },
    { tag: [t.typeName, t.className, t.namespace], color: '#ffcb8b' },
  ],
});

const extensions = [cpp()];

export default function Editor({ code, onChange, onRun, running }) {
  function onKeyDown(e) {
    // Ctrl+Enter (Mac par Cmd+Enter) = Run
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      e.stopPropagation();
      onRun();
    }
  }

  return (
    <section className="editor-pane">
      <div className="topbar">
        <div className="tab">main.cpp</div>
        <div className="editor-buttons">
          <button className="clear" onClick={() => onChange('')}>Clear</button>
          <button className="run" onClick={onRun} disabled={running} title="Ctrl+Enter">
            {running ? 'Running…' : (
              <>
                Run <svg viewBox="0 0 10 12" width="9" height="11" fill="#fff"><path d="M0 0l10 6-10 6z" /></svg>
              </>
            )}
          </button>
        </div>
      </div>
      <div className="code" onKeyDownCapture={onKeyDown}>
        <CodeMirror
          value={code}
          onChange={onChange}
          theme={theme}
          extensions={extensions}
          height="100%"
          basicSetup={{ tabSize: 4 }}
          indentWithTab
        />
      </div>
    </section>
  );
}
