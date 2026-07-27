// Minimal helpers to turn TipTap's HTML output into either valid XHTML (for EPUB)
// or plain text with paragraph breaks (for PDF via pdfkit, which doesn't render HTML).

export function htmlToXhtml(html) {
  if (!html) return '<p></p>';
  return html
    .replace(/<br\s*>/gi, '<br/>')
    .replace(/<hr\s*>/gi, '<hr/>')
    .replace(/<img([^>]*[^/])>/gi, '<img$1/>')
    .replace(/&(?!amp;|lt;|gt;|quot;|apos;|#)/g, '&amp;');
}

export function htmlToText(html) {
  if (!html) return '';
  return html
    .replace(/<\/(p|div|h[1-6]|li|blockquote)>/gi, '\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<li[^>]*>/gi, '• ')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
