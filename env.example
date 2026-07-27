:root {
  --ink: #1B2430;
  --ink-soft: #2C384A;
  --paper: #FAF7F0;
  --paper-line: #E7E0D2;
  --brass: #B08D57;
  --thread: #8B3A3A;
  --text-dim: #6B7280;
  --serif: 'Source Serif 4', Georgia, serif;
  --sans: 'Inter', system-ui, sans-serif;
  --mono: 'IBM Plex Mono', monospace;
}

* { box-sizing: border-box; }

html, body, #root { height: 100%; margin: 0; }

body {
  font-family: var(--sans);
  background: var(--paper);
  color: var(--ink);
}

button {
  font-family: var(--sans);
  cursor: pointer;
}

/* ---------- Home ---------- */

.home {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 6vh 2rem 4rem;
}

.home-brand {
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
  margin-bottom: 0.25rem;
}

.home-brand .mark {
  width: 10px;
  height: 28px;
  background: var(--thread);
  border-radius: 1px;
  transform: skewY(-8deg);
}

.home h1 {
  font-family: var(--serif);
  font-weight: 700;
  font-size: 2.6rem;
  margin: 0;
  letter-spacing: -0.01em;
}

.home .tagline {
  font-family: var(--mono);
  font-size: 0.85rem;
  color: var(--text-dim);
  margin: 0.4rem 0 3rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.new-book-card {
  background: #fff;
  border: 1px solid var(--paper-line);
  border-radius: 6px;
  padding: 1.75rem;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 1px 3px rgba(27,36,48,0.06);
  margin-bottom: 3rem;
}

.new-book-card h2 {
  font-family: var(--serif);
  font-size: 1.15rem;
  margin: 0 0 1rem;
}

.field {
  margin-bottom: 0.85rem;
}

.field label {
  display: block;
  font-size: 0.75rem;
  color: var(--text-dim);
  margin-bottom: 0.3rem;
  font-family: var(--mono);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.field input {
  width: 100%;
  padding: 0.55rem 0.7rem;
  border: 1px solid var(--paper-line);
  border-radius: 4px;
  font-size: 0.95rem;
  font-family: var(--sans);
  background: var(--paper);
}

.field input:focus {
  outline: none;
  border-color: var(--brass);
}

.btn {
  border: none;
  border-radius: 4px;
  padding: 0.6rem 1.1rem;
  font-size: 0.9rem;
  font-weight: 600;
  transition: background 0.15s, opacity 0.15s;
}

.btn-primary {
  background: var(--ink);
  color: var(--paper);
  width: 100%;
}

.btn-primary:hover { background: var(--ink-soft); }
.btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }

.library {
  width: 100%;
  max-width: 420px;
}

.library h3 {
  font-family: var(--mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-dim);
  margin-bottom: 0.75rem;
}

.book-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--paper-line);
  cursor: pointer;
}

.book-row:hover .book-row-title { color: var(--thread); }

.book-row-title {
  font-family: var(--serif);
  font-size: 1.05rem;
  transition: color 0.15s;
}

.book-row-meta {
  font-family: var(--mono);
  font-size: 0.75rem;
  color: var(--text-dim);
}

.book-row-delete {
  background: none;
  border: none;
  color: var(--text-dim);
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
}
.book-row-delete:hover { color: var(--thread); }

.empty-note {
  color: var(--text-dim);
  font-size: 0.9rem;
  font-style: italic;
}

/* ---------- Editor layout ---------- */

.workshop {
  display: grid;
  grid-template-columns: 260px 8px 1fr 300px;
  min-height: 100vh;
}

.sidebar {
  background: var(--ink);
  color: var(--paper);
  padding: 1.5rem 1.25rem;
  display: flex;
  flex-direction: column;
}

.sidebar-back {
  background: none;
  border: none;
  color: var(--paper);
  opacity: 0.6;
  font-size: 0.8rem;
  font-family: var(--mono);
  padding: 0;
  margin-bottom: 1.5rem;
  text-align: left;
}
.sidebar-back:hover { opacity: 1; }

.sidebar-title {
  font-family: var(--serif);
  font-size: 1.3rem;
  font-weight: 700;
  margin: 0 0 0.15rem;
  line-height: 1.25;
}

.sidebar-author {
  font-size: 0.8rem;
  opacity: 0.6;
  margin: 0 0 1.75rem;
}

.chapter-list {
  list-style: none;
  padding: 0;
  margin: 0;
  flex: 1;
  overflow-y: auto;
}

.chapter-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 0.5rem;
  border-radius: 4px;
  font-size: 0.9rem;
  cursor: pointer;
  opacity: 0.75;
}

.chapter-item .num {
  font-family: var(--mono);
  font-size: 0.7rem;
  color: var(--brass);
  min-width: 1.4em;
}

.chapter-item:hover { background: rgba(250,247,240,0.06); opacity: 1; }
.chapter-item.active { background: rgba(176,141,87,0.18); opacity: 1; font-weight: 600; }

.chapter-item-del {
  margin-left: auto;
  background: none;
  border: none;
  color: rgba(250,247,240,0.4);
  font-size: 0.7rem;
  visibility: hidden;
}
.chapter-item:hover .chapter-item-del { visibility: visible; }
.chapter-item-del:hover { color: var(--thread); }

.add-chapter {
  background: none;
  border: 1px dashed rgba(250,247,240,0.3);
  color: var(--paper);
  border-radius: 4px;
  padding: 0.5rem;
  font-size: 0.85rem;
  margin: 0.75rem 0 1.25rem;
  opacity: 0.7;
}
.add-chapter:hover { opacity: 1; border-color: var(--brass); }

.export-row { display: flex; gap: 0.5rem; }
.btn-export {
  flex: 1;
  background: transparent;
  border: 1px solid rgba(250,247,240,0.25);
  color: var(--paper);
  border-radius: 4px;
  padding: 0.5rem 0.4rem;
  font-size: 0.78rem;
  font-family: var(--mono);
}
.btn-export:hover { border-color: var(--brass); color: var(--brass); }
.btn-export:disabled { opacity: 0.4; cursor: not-allowed; }

/* Binding stitch seam - signature element */
.seam {
  background: var(--paper);
  position: relative;
  background-image: repeating-linear-gradient(
    to bottom,
    var(--thread) 0px,
    var(--thread) 8px,
    transparent 8px,
    transparent 16px
  );
  background-size: 2px 16px;
  background-position: center top;
  background-repeat: repeat-y;
  width: 8px;
}

/* ---------- Manuscript canvas ---------- */

.manuscript {
  padding: 3rem 4rem;
  overflow-y: auto;
  max-width: 780px;
}

.manuscript-empty {
  color: var(--text-dim);
  font-family: var(--serif);
  font-size: 1.2rem;
  font-style: italic;
  margin-top: 4rem;
}

.chapter-title-input {
  font-family: var(--serif);
  font-size: 2rem;
  font-weight: 700;
  border: none;
  background: transparent;
  width: 100%;
  margin-bottom: 0.3rem;
  color: var(--ink);
}
.chapter-title-input:focus { outline: none; }

.chapter-meta {
  font-family: var(--mono);
  font-size: 0.72rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 2rem;
}

.ProseMirror {
  font-family: var(--serif);
  font-size: 1.15rem;
  line-height: 1.75;
  min-height: 50vh;
  outline: none;
}
.ProseMirror p { margin: 0 0 1.1em; }
.ProseMirror h1, .ProseMirror h2, .ProseMirror h3 { font-weight: 700; margin: 1.4em 0 0.5em; }

/* ---------- AI panel ---------- */

.ai-panel {
  background: #fff;
  border-left: 1px solid var(--paper-line);
  padding: 1.5rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.ai-panel h3 {
  font-family: var(--mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-dim);
  margin: 0;
}

.ai-modes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.4rem;
}

.ai-mode-btn {
  background: var(--paper);
  border: 1px solid var(--paper-line);
  border-radius: 4px;
  padding: 0.5rem 0.4rem;
  font-size: 0.8rem;
  text-align: left;
}
.ai-mode-btn.active {
  border-color: var(--brass);
  background: rgba(176,141,87,0.1);
  font-weight: 600;
}

.ai-prompt {
  width: 100%;
  min-height: 70px;
  border: 1px solid var(--paper-line);
  border-radius: 4px;
  padding: 0.6rem;
  font-family: var(--sans);
  font-size: 0.85rem;
  resize: vertical;
  background: var(--paper);
}

.ai-error {
  color: var(--thread);
  font-size: 0.8rem;
}

.ai-result {
  border: 1px solid var(--paper-line);
  border-radius: 4px;
  padding: 0.75rem;
  font-size: 0.85rem;
  line-height: 1.5;
  max-height: 280px;
  overflow-y: auto;
  background: var(--paper);
  white-space: pre-wrap;
}

.ai-result-actions {
  display: flex;
  gap: 0.5rem;
}

.btn-secondary {
  background: var(--ink);
  color: var(--paper);
  border-radius: 4px;
  border: none;
  padding: 0.45rem 0.8rem;
  font-size: 0.8rem;
  flex: 1;
}
.btn-secondary:hover { background: var(--ink-soft); }

@media (max-width: 900px) {
  .workshop { grid-template-columns: 1fr; }
  .seam { display: none; }
  .ai-panel { border-left: none; border-top: 1px solid var(--paper-line); }
}
