'use client';

import { useState } from 'react';

// cin wale program ke liye Output ke andar hi input likhne ki jagah
export default function InputPrompt({ onSubmit }) {
  const [value, setValue] = useState('');

  function onKeyDown(e) {
    // Enter = program chalao, Shift+Enter = agli input line
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      onSubmit(value);
    }
  }

  return (
    <textarea
      className="run-input"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={onKeyDown}
      rows={value.split('\n').length}
      aria-label="Program input: Enter se run, Shift+Enter se nayi line"
      title="Input likho. Enter = run, Shift+Enter = nayi line"
      spellCheck={false}
      autoFocus
    />
  );
}
