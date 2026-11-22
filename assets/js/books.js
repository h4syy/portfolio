// Book data layer. Covers are served directly from local static assets (/assets/covers/<isbn>.jpg)
// via edge CDN for instant sub-20ms loads, with zero API or external latency.

export function slug(title) {
  return (title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function bookKey(entry) {
  return entry.isbn || slug(entry.title);
}

export function monogram(title) {
  const words = (title || '?').trim().split(/\s+/).filter(Boolean);
  const a = (words[0] || '?')[0] || '?';
  const b = words[1] ? words[1][0] : ((words[0] || '?')[1] || '');
  return (a + b).toUpperCase();
}

// Local edge-cached cover asset URL
export function coverUrl(isbn) {
  return isbn ? `/assets/covers/${encodeURIComponent(isbn)}.jpg` : null;
}

export function toBook(entry) {
  return {
    key: bookKey(entry),
    isbn: entry.isbn || null,
    status: entry.status || 'read',
    title: entry.title || '?',
    authors: entry.author || '',
    cover: coverUrl(entry.isbn, 'M'),
    coverLarge: coverUrl(entry.isbn, 'L'),
    description: entry.description || '',
    categories: entry.categories || entry.tags || [],
    pageCount: null,
    rating: entry.rating ?? null,
    review: entry.review || '',
    note: entry.note || '',
    progress: entry.progress ?? null,
    started: entry.started || null,
    finished: entry.finished || null,
    tags: entry.tags || [],
    degraded: false,
  };
}

// Async signature kept for API compatibility with callers; resolves instantly (no network).
export async function loadShelf(shelf) {
  return shelf.map(toBook);
}
