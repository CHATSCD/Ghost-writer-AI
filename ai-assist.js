import PDFDocument from 'pdfkit';
import { htmlToText } from './html.js';

export function buildPdf(book) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 60, size: 'A4', bufferPages: true });
    const chunks = [];
    doc.on('data', c => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const chapters = book.chapters?.length ? book.chapters : [{ title: 'Chapter 1', content: '' }];

    // Title page
    doc.font('Helvetica-Bold').fontSize(28).text(book.title || 'Untitled Book', { align: 'center' });
    doc.moveDown(1);
    doc.font('Helvetica-Oblique').fontSize(14).text(`by ${book.author || 'Unknown'}`, { align: 'center' });
    doc.addPage();

    // Table of contents
    doc.font('Helvetica-Bold').fontSize(20).text('Table of Contents');
    doc.moveDown();
    chapters.forEach((ch, i) => {
      doc.font('Helvetica').fontSize(12).text(`${i + 1}.  ${ch.title}`);
    });
    doc.addPage();

    // Chapters
    chapters.forEach((ch, i) => {
      if (i > 0) doc.addPage();
      doc.font('Helvetica-Bold').fontSize(20).text(ch.title);
      doc.moveDown(0.5);
      const text = htmlToText(ch.content) || '(empty chapter)';
      doc.font('Helvetica').fontSize(11).text(text, { align: 'justify', lineGap: 4, paragraphGap: 8 });
    });

    doc.end();
  });
}
