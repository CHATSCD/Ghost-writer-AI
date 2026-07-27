import React, { useState } from 'react';
import { aiAssist } from '../lib/api.js';

const MODES = [
  { id: 'expand', label: 'Expand' },
  { id: 'improve', label: 'Improve' },
  { id: 'summarize', label: 'Summarize' },
  { id: 'outline', label: 'Outline' }
];

export default function AIPanel({ editor, chapterTitle }) {
  const [mode, setMode] = useState('expand');
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState('');

  const run = async () => {
    setLoading(true);
    setError('');
    setResult('');
    try {
      const context = mode === 'outline' ? '' : (editor?.getHTML() || '');
      const effectivePrompt = mode === 'outline' ? (prompt || chapterTitle) : prompt;
      const { result } = await aiAssist({ mode, prompt: effectivePrompt, context });
      setResult(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const insert = () => {
    if (!editor || !result) return;
    editor.chain().focus().insertContent(`<p>${result.replace(/\n\n+/g, '</p><p>').replace(/\n/g, '<br/>')}</p>`).run();
    setResult('');
  };

  const replace = () => {
    if (!editor || !result) return;
    editor.chain().focus().selectAll().deleteSelection()
      .insertContent(`<p>${result.replace(/\n\n+/g, '</p><p>').replace(/\n/g, '<br/>')}</p>`).run();
    setResult('');
  };

  return (
    <div className="ai-panel">
      <h3>Writing assistant</h3>
      <div className="ai-modes">
        {MODES.map(m => (
          <button
            key={m.id}
            className={`ai-mode-btn ${mode === m.id ? 'active' : ''}`}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <textarea
        className="ai-prompt"
        placeholder={mode === 'outline' ? 'What is the book about?' : 'Optional instructions (tone, focus, length...)'}
        value={prompt}
        onChange={e => setPrompt(e.target.value)}
      />

      <button className="btn btn-primary" onClick={run} disabled={loading}>
        {loading ? 'Thinking…' : 'Ask'}
      </button>

      {error && <div className="ai-error">{error}</div>}

      {result && (
        <>
          <div className="ai-result">{result}</div>
          <div className="ai-result-actions">
            <button className="btn-secondary" onClick={insert}>Insert</button>
            {mode !== 'outline' && <button className="btn-secondary" onClick={replace}>Replace all</button>}
          </div>
        </>
      )}
    </div>
  );
}
