import JSZip from 'jszip';
import { htmlToXhtml, escapeXml } from './html.js';

export async function buildEpub(book) {
  const zip = new JSZip();
  const uuid = `urn:uuid:${cryptoRandomUuid()}`;
  const chapters = book.chapters?.length ? book.chapters : [{ id: 'ch1', title: 'Chapter 1', content: '' }];

  zip.file('mimetype', 'application/epub+zip', { compression: 'STORE' });

  zip.folder('META-INF').file('container.xml', `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>`);

  const oebps = zip.folder('OEBPS');

  oebps.file('styles.css', `
body { font-family: Georgia, "Times New Roman", serif; line-height: 1.6; margin: 1.5em; }
h1 { font-size: 1.6em; margin-bottom: 0.6em; }
p { margin: 0 0 1em 0; text-indent: 1.2em; }
.title-page h1 { font-size: 2.2em; text-align: center; margin-top: 3em; }
.title-page p { text-align: center; text-indent: 0; font-style: italic; }
`);

  oebps.file('title.xhtml', `<?xml version="1.0" encoding="UTF-8"?>
<html xmlns="http://www.w3.org/1999/xhtml">
<head><title>${escapeXml(book.title)}</title><link rel="stylesheet" type="text/css" href="styles.css"/></head>
<body class="title-page">
  <h1>${escapeXml(book.title)}</h1>
  <p>by ${escapeXml(book.author || 'Unknown')}</p>
</body>
</html>`);

  chapters.forEach((ch, i) => {
    oebps.file(`chapter${i + 1}.xhtml`, `<?xml version="1.0" encoding="UTF-8"?>
<html xmlns="http://www.w3.org/1999/xhtml">
<head><title>${escapeXml(ch.title)}</title><link rel="stylesheet" type="text/css" href="styles.css"/></head>
<body>
  <h1>${escapeXml(ch.title)}</h1>
  ${htmlToXhtml(ch.content)}
</body>
</html>`);
  });

  const navItems = chapters.map((ch, i) => `<li><a href="chapter${i + 1}.xhtml">${escapeXml(ch.title)}</a></li>`).join('\n      ');
  oebps.file('nav.xhtml', `<?xml version="1.0" encoding="UTF-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops">
<head><title>Table of Contents</title></head>
<body>
  <nav epub:type="toc" id="toc">
    <h1>Table of Contents</h1>
    <ol>
      ${navItems}
    </ol>
  </nav>
</body>
</html>`);

  const manifestItems = [
    '<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>',
    '<item id="title" href="title.xhtml" media-type="application/xhtml+xml"/>',
    '<item id="css" href="styles.css" media-type="text/css"/>',
    ...chapters.map((_, i) => `<item id="chapter${i + 1}" href="chapter${i + 1}.xhtml" media-type="application/xhtml+xml"/>`)
  ].join('\n    ');

  const spineItems = [
    '<itemref idref="title"/>',
    '<itemref idref="nav"/>',
    ...chapters.map((_, i) => `<itemref idref="chapter${i + 1}"/>`)
  ].join('\n    ');

  oebps.file('content.opf', `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="BookId">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="BookId">${uuid}</dc:identifier>
    <dc:title>${escapeXml(book.title)}</dc:title>
    <dc:creator>${escapeXml(book.author || 'Unknown')}</dc:creator>
    <dc:language>en</dc:language>
    <meta property="dcterms:modified">${new Date().toISOString().split('.')[0]}Z</meta>
  </metadata>
  <manifest>
    ${manifestItems}
  </manifest>
  <spine>
    ${spineItems}
  </spine>
</package>`);

  return zip.generateAsync({ type: 'nodebuffer', mimeType: 'application/epub+zip' });
}

function cryptoRandomUuid() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  // Fallback for older Node runtimes
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
