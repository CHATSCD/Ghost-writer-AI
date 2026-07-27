import React, { useEffect, useMemo, useState, useCallback, useRef } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import {
  getBook, addChapter, updateChapter, deleteChapter
} from '../lib/storage.js';
import { exportBook } from '../lib/api.js';
import AIPanel from './AIPanel.jsx';

const SAVE_DELAY = 800;

export default function Editor({ bookId, onBack }) {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeId, setActiveId] = useState(null);
  const [exporting, setExporting] = useState('');
  const [saveState, setSaveState] = useState('saved'); // 'saved' | 'saving' | 'error'
  const saveTimer = useRef(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const b = await getBook(bookId);
      setBook(b);
      setActiveId(prev => prev && b.chapters.some(c => c.id === prev) ? prev : (b.chapters[0]?.id || null));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [bookId]);

  useEffect(() => { load(); }, [load]);

  const activeChapter = useMemo(
    () => book?.chapters.find(c => c.id === activeId) || null,
    [book, activeId]
  );

  const editor = useEditor({
    extensions: [StarterKit],
    content: '',
    onUpdate: ({ editor }) => {
      if (!activeChapter) return;
      const html = editor.getHTML();
      setBook(prev => prev && {
        ...prev,
        chapters: prev.chapters.map(c => c.id === activeChapter.id ? { ...c, content: html } : c)
      });
      scheduleSave(activeChapter.id, { content: html });
    }
  });

  // Load chapter content into the editor whenever the active chapter changes
  useEffect(() => {
    if (editor && activeChapter) {
      editor.commands.setContent(activeChapter.content || '', false);
    }
  }, [activeId]); // eslint-disable-line react-hooks/exhaustive-deps

  const scheduleSave = (chapterId, patch) => {
    setSaveState('saving');
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(async () => {
      try {
        await updateChapter(chapterId, patch);
        setSaveState('saved');
      } catch {
        setSaveState('error');
      }
    }, SAVE_DELAY);
  };

  const handleAddChapter = async () => {
    const ch = await addChapter(book.id, `Chapter ${book.chapters.length + 1}`);
    setBook(prev => ({ ...prev, chapters: [...prev.chapters, ch] }));
    setActiveId(ch.id);
  };

  const handleDeleteChapter = async (id, e) => {
    e.stopPropagation();
    if (!confirm('Delete this chapter?')) return;
    await deleteChapter(id);
    setBook(prev => ({ ...prev, chapters: prev.chapters.filter(c => c.id !== id) }));
    if (activeId === id) setActiveId(null);
  };

  const handleTitleChange = (value) => {
    setBook(prev => ({
      ...prev,
      chapters: prev.chapters.map(c => c.id === activeChapter.id ? { ...c, title: value } : c)
    }));
    scheduleSave(activeChapter.id, { title: value });
  };

  const handleExport = async (format) => {
    setExporting(format);
    try {
      await exportBook(book, format);
    } catch (err) {
      alert(err.message);
    } finally {
      setExporting('');
    }
  };

  if (loading) return <div className="manuscript-empty">Loading…</div>;
  if (error) return <div className="manuscript-empty">{error}</div>;
  if (!book) return <div className="manuscript-empty">Book not found.</div>;

  const wordCount = (activeChapter?.content || '').replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="workshop">
      <aside className="sidebar">
        <button className="sidebar-back" onClick={onBack}>&larr; Library</button>
        <h2 className="sidebar-title">{book.title}</h2>
        <p className="sidebar-author">{book.author || 'Unknown author'}</p>

        <ul className="chapter-list">
          {book.chapters.map((ch, i) => (
            <li
              key={ch.id}
              className={`chapter-item ${ch.id === activeId ? 'active' : ''}`}
              onClick={() => setActiveId(ch.id)}
            >
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <span>{ch.title || 'Untitled'}</span>
              <button className="chapter-item-del" onClick={(e) => handleDeleteChapter(ch.id, e)}>✕</button>
            </li>
          ))}
        </ul>

        <button className="add-chapter" onClick={handleAddChapter}>+ Add chapter</button>

        <div className="export-row">
          <button className="btn-export" onClick={() => handleExport('epub')} disabled={!!exporting}>
            {exporting === 'epub' ? 'Building…' : 'EPUB'}
          </button>
          <button className="btn-export" onClick={() => handleExport('pdf')} disabled={!!exporting}>
            {exporting === 'pdf' ? 'Building…' : 'PDF'}
          </button>
        </div>
      </aside>

      <div className="seam" />

      {activeChapter ? (
        <div className="manuscript">
          <input
            className="chapter-title-input"
            value={activeChapter.title}
            onChange={e => handleTitleChange(e.target.value)}
          />
          <div className="chapter-meta">
            {wordCount} words · {saveState === 'saving' ? 'saving…' : saveState === 'error' ? 'save failed' : 'saved'}
          </div>
          <EditorContent editor={editor} />
        </div>
      ) : (
        <div className="manuscript">
          <p className="manuscript-empty">Select a chapter, or add a new one to begin.</p>
        </div>
      )}

      <AIPanel editor={editor} chapterTitle={book.title} />
    </div>
  );
}
