'use client';

import { useState } from 'react';
import Editor from './Editor';
import Output from './Output';
import ChatBot from './ChatBot';

const STARTER_CODE = `// Online C++ compiler (editor)
// Write and run C++ online using this editor.

#include <iostream>

int main() {
    // Write C++ code here

    std::cout << "Try clicking the Run button.";
    return 0;
}`;

// Kya program keyboard se input padhta hai? (comments aur strings ko chhodkar)
const readsInput = (source) =>
  /\b(cin|scanf|getline|getchar)\b/.test(
    source.replace(/\/\/.*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\n])*"/g, '')
  );

async function postJson(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return { ok: res.ok, data: await res.json() };
}

// Editor, Output ke dono tab aur chatbot ki state yahan hai
export default function Workspace() {
  const [tab, setTab] = useState('run'); // 'run' = compiler, 'ai' = chatbot ke jawab

  const [code, setCode] = useState(STARTER_CODE);
  const [waitingInput, setWaitingInput] = useState(false);
  const [result, setResult] = useState(null);
  const [running, setRunning] = useState(false);

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [chatOpen, setChatOpen] = useState(true);

  function run() {
    if (running) return;
    setTab('run');
    setResult(null);
    // Input chahiye to pehle Output mein likhwao, warna seedha chalao
    if (readsInput(code)) setWaitingInput(true);
    else execute('');
  }

  async function execute(stdin) {
    setWaitingInput(false);
    setRunning(true);
    try {
      const { data } = await postJson('/api/run', { code, stdin });
      setResult(data);
    } catch {
      setResult({ error: 'Server se connect nahi ho paya.' });
    }
    setRunning(false);
  }

  async function ask(question) {
    const history = [...messages, { role: 'user', content: question }];
    setTab('ai');
    setMessages(history);
    setLoading(true);

    let answer;
    try {
      // Error wale messages model ko wapas nahi bhejne
      const { ok, data } = await postJson('/api/chat', { messages: history.filter((m) => !m.error) });
      answer = ok
        ? { role: 'assistant', content: data.reply }
        : { role: 'assistant', content: data.error, error: true };
    } catch {
      answer = { role: 'assistant', content: 'Server se connect nahi ho paya.', error: true };
    }

    setMessages([...history, answer]);
    setLoading(false);
  }

  return (
    <>
      <Editor code={code} onChange={setCode} onRun={run} running={running} />
      <div className="divider"><span>⠿</span></div>
      <Output
        tab={tab}
        onTab={setTab}
        result={result}
        running={running}
        waitingInput={waitingInput}
        onInput={execute}
        onClearResult={() => {
          setResult(null);
          setWaitingInput(false);
        }}
        messages={messages}
        loading={loading}
      />
      <ChatBot
        open={chatOpen}
        messages={messages}
        loading={loading}
        onAsk={ask}
        onReset={() => setMessages([])}
        onHide={() => setChatOpen(false)}
      />
      {!chatOpen && (
        <button className="chat-show" onClick={() => setChatOpen(true)}>
          <span className="chat-dot" />AI Assistant
        </button>
      )}
    </>
  );
}
