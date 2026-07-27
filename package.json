async function request(url, options) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Request failed (${res.status})`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export function listBooks() {
  return request('/api/books');
}

export function getBook(id) {
  return request(`/api/books?id=${id}`);
}

export function createBook({ title, author }) {
  return request('/api/books', { method: 'POST', body: JSON.stringify({ title, author }) });
}

export function updateBookMeta(id, patch) {
  return request(`/api/books?id=${id}`, { method: 'PATCH', body: JSON.stringify(patch) });
}

export function deleteBook(id) {
  return request(`/api/books?id=${id}`, { method: 'DELETE' });
}

export function addChapter(bookId, title) {
  return request('/api/chapters', { method: 'POST', body: JSON.stringify({ book_id: bookId, title }) });
}

export function updateChapter(chapterId, patch) {
  return request(`/api/chapters?id=${chapterId}`, { method: 'PATCH', body: JSON.stringify(patch) });
}

export function deleteChapter(chapterId) {
  return request(`/api/chapters?id=${chapterId}`, { method: 'DELETE' });
}
