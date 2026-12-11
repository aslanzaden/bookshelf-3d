import { BOOKS } from './books'

/** Lower case, ё as е, and accents dropped, so "елджернон" or "marquez" still match. */
const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

// Titles and authors in both languages, so either one finds the book.
const TEXT = new Map<string, string>()
for (const b of [...BOOKS.ru, ...BOOKS.en]) TEXT.set(b.id, `${TEXT.get(b.id) ?? ''} ${plain(`${b.title} ${b.author}`)}`)

/** Does the book contain every word of the query? */
export function matches(id: string, query: string) {
  return plain(query).split(/\s+/).every((word) => TEXT.get(id)!.includes(word))
}
