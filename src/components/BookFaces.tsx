import { useContext, useState, type CSSProperties } from 'react'
import type { Book } from '../books'
import { LangContext, STRINGS } from '../i18n'

/** Board colour from the cover, with whichever ink reads better on it. */
export function boardColors(book: Book) {
  const bg = book.cover.color
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(bg.slice(i, i + 2), 16))
  const light = r * 0.299 + g * 0.587 + b * 0.114 > 140
  return { '--bg': bg, '--fg': light ? '#1f1a17' : '#f6efe2' } as CSSProperties
}

export function SpineFace({ book }: { book: Book }) {
  const strings = STRINGS[useContext(LangContext)]
  const n = book.title.length
  // whatever length the author's name leaves, in hundredths of the spine: one line, or two for long titles
  const room = 74 - book.short.length * 1.5
  const size = n <= 22 ? Math.min(6.6, room / (n * 0.62)) : Math.min(3.5, (room * 1.6) / (n * 0.62))
  return (
    <span className="spine-face" style={boardColors(book)}>
      <span className="spine-text">
        <span className="spine-author">{book.short}</span>
        <span className="spine-title" style={{ fontSize: `${size}cqh` }}>{book.title}</span>
      </span>
      {book.cover.publisher && <span className="spine-mark">{strings.publishers[book.cover.publisher]}</span>}
    </span>
  )
}

/** The real cover; plain lettering on its colour if the picture can't load. */
export function CoverFace({ book, large }: { book: Book; large?: boolean }) {
  const { cover } = book
  // the two largest catalogues also offer a smaller picture, which stays crisp on the little cards
  const thumb = !large && cover.small.includes('__w410') && cover.small.replace('__w410', '__w220')
  const src = large ? cover.large : cover.small
  const [failed, setFailed] = useState('') // the address that failed, so a change of language tries again
  return (
    <span className="cover" style={{ ...boardColors(book), backgroundImage: large && cover.small ? `url("${cover.small}")` : undefined }}>
      {!src || failed === src ? (
        <span className="cover-plain"><span>{book.author}</span><b>{book.title}</b></span>
      ) : (
        <img key={src} src={src} srcSet={thumb ? `${thumb} 220w, ${cover.small} 410w` : undefined} sizes="130px" alt="" draggable={false} referrerPolicy="no-referrer" onError={() => setFailed(src)} />
      )}
    </span>
  )
}
