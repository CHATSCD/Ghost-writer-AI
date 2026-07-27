import { buildEpub } from './_lib/buildEpub.js';
import { buildPdf } from './_lib/buildPdf.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { book, format } = req.body || {};

  if (!book || !book.title) {
    res.status(400).json({ error: 'Missing book data' });
    return;
  }

  try {
    if (format === 'epub') {
      const buffer = await buildEpub(book);
      res.setHeader('Content-Type', 'application/epub+zip');
      res.setHeader('Content-Disposition', `attachment; filename="${safeName(book.title)}.epub"`);
      res.status(200).send(buffer);
    } else if (format === 'pdf') {
      const buffer = await buildPdf(book);
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${safeName(book.title)}.pdf"`);
      res.status(200).send(buffer);
    } else {
      res.status(400).json({ error: 'format must be "epub" or "pdf"' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message || 'Export failed' });
  }
}

function safeName(title) {
  return title.replace(/[^a-z0-9]+/gi, '_').slice(0, 60) || 'book';
}
