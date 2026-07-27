import { supabaseAdmin } from './_lib/supabase.js';

export default async function handler(req, res) {
  const db = supabaseAdmin();

  try {
    if (req.method === 'GET') {
      const { id } = req.query;

      if (id) {
        const { data: book, error: bookErr } = await db
          .from('bindery_books')
          .select('*')
          .eq('id', id)
          .single();
        if (bookErr) return res.status(404).json({ error: 'Book not found' });

        const { data: chapters, error: chErr } = await db
          .from('bindery_chapters')
          .select('*')
          .eq('book_id', id)
          .order('position', { ascending: true });
        if (chErr) throw chErr;

        res.status(200).json({ ...book, chapters });
        return;
      }

      const { data: books, error } = await db
        .from('bindery_books')
        .select('id, title, author, created_at, updated_at, bindery_chapters(count)')
        .order('updated_at', { ascending: false });
      if (error) throw error;

      const shaped = books.map(b => ({
        id: b.id,
        title: b.title,
        author: b.author,
        createdAt: b.created_at,
        updatedAt: b.updated_at,
        chapterCount: b.bindery_chapters?.[0]?.count ?? 0
      }));
      res.status(200).json(shaped);
      return;
    }

    if (req.method === 'POST') {
      const { title, author } = req.body || {};
      if (!title || !title.trim()) {
        res.status(400).json({ error: 'title is required' });
        return;
      }
      const { data, error } = await db
        .from('bindery_books')
        .insert({ title: title.trim(), author: (author || '').trim() })
        .select()
        .single();
      if (error) throw error;
      res.status(201).json(data);
      return;
    }

    if (req.method === 'PATCH') {
      const { id } = req.query;
      if (!id) return res.status(400).json({ error: 'id is required' });
      const patch = { ...req.body, updated_at: new Date().toISOString() };
      const { data, error } = await db
        .from('bindery_books')
        .update(patch)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      res.status(200).json(data);
      return;
    }

    if (req.method === 'DELETE') {
      const { id } = req.query;
      if (!id) return res.status(400).json({ error: 'id is required' });
      const { error } = await db.from('bindery_books').delete().eq('id', id);
      if (error) throw error;
      res.status(204).end();
      return;
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Server error' });
  }
}
