import { supabaseAdmin } from './_lib/supabase.js';

async function touchBook(db, bookId) {
  await db.from('bindery_books').update({ updated_at: new Date().toISOString() }).eq('id', bookId);
}

export default async function handler(req, res) {
  const db = supabaseAdmin();

  try {
    if (req.method === 'POST') {
      const { book_id, title } = req.body || {};
      if (!book_id) return res.status(400).json({ error: 'book_id is required' });

      const { count } = await db
        .from('bindery_chapters')
        .select('*', { count: 'exact', head: true })
        .eq('book_id', book_id);

      const { data, error } = await db
        .from('bindery_chapters')
        .insert({
          book_id,
          title: title || `Chapter ${(count || 0) + 1}`,
          content: '',
          position: count || 0
        })
        .select()
        .single();
      if (error) throw error;

      await touchBook(db, book_id);
      res.status(201).json(data);
      return;
    }

    if (req.method === 'PATCH') {
      const { id } = req.query;
      if (!id) return res.status(400).json({ error: 'id is required' });

      const patch = { ...req.body, updated_at: new Date().toISOString() };
      const { data, error } = await db
        .from('bindery_chapters')
        .update(patch)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;

      await touchBook(db, data.book_id);
      res.status(200).json(data);
      return;
    }

    if (req.method === 'DELETE') {
      const { id } = req.query;
      if (!id) return res.status(400).json({ error: 'id is required' });

      const { data: existing } = await db
        .from('bindery_chapters')
        .select('book_id')
        .eq('id', id)
        .single();

      const { error } = await db.from('bindery_chapters').delete().eq('id', id);
      if (error) throw error;

      if (existing) await touchBook(db, existing.book_id);
      res.status(204).end();
      return;
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Server error' });
  }
}
