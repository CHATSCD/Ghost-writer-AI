import React, { useEffect, useState } from 'react';
import { listBooks, createBook, deleteBook } from '../lib/storage.js';

export default function Home({ onOpen }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [creating, setCreating] = useState(false);

  const refresh = async () => {
    setLoading(true);
    setError('');
    try {
      setBooks(await listBooks());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { refresh(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setCreating(true);
    try {
      const book = await createBook({ title: title.trim(), author: author.trim() });
      onOpen(book.id);
    } catch (err) {
      setError(err.message);
      setCreating(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!confirm('Delete this book? This cannot be undone.')) return;
    try {
      await deleteBook(id);
      refresh();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="home">
      <div className="home-brand">
        <span className="mark" />
        <h1>Bindery</h1>
      </div>
      <p className="tagline">write · assist · bind</p>

      <form className="new-book-card" onSubmit={handleCreate}>
        <h2>Start a new book</h2>
        <div className="field">
          <label htmlFor="title">Title</label>
          <input id="title" value={title} onChange={e => setTitle(e.target.value)} placeholder="The Long Way Home" autoFocus />
        </div>
        <div className="field">
          <label htmlFor="author">Author</label>
          <input id="author" value={author} onChange={e => setAuthor(e.target.value)} placeholder="Your name" />
        </div>
        <button className="btn btn-primary" type="submit" disabled={!title.trim() || creating}>
          {creating ? 'Starting…' : 'Start writing'}
        </button>
      </form>

      {error && <p className="ai-error" style={{ marginBottom: '1.5rem' }}>{error}</p>}

      <div className="library">
        <h3>Your books</h3>
        {loading && <p className="empty-note">Loading your shelf…</p>}
        {!loading && books.length === 0 && <p className="empty-note">Nothing on the shelf yet.</p>}
        {books.map(b => (
          <div className="book-row" key={b.id} onClick={() => onOpen(b.id)}>
            <div>
              <div className="book-row-title">{b.title}</div>
              <div className="book-row-meta">{b.chapterCount} chapter{b.chapterCount === 1 ? '' : 's'} · updated {new Date(b.updatedAt).toLocaleDateString()}</div>
            </div>
            <button className="book-row-delete" onClick={(e) => handleDelete(b.id, e)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
