import { useCallback, useEffect, useState } from 'react'
import { Gallery } from './components/Gallery'
import { BookPanel } from './components/BookPanel'
import { BOOKS } from './books'
import { LangContext, STRINGS, type Lang } from './i18n'
import './App.css'

function firstLang(): Lang {
  const saved = localStorage.getItem('lang')
  if (saved === 'ru' || saved === 'en') return saved
  return navigator.language.startsWith('ru') ? 'ru' : 'en'
}

export default function App() {
  const [lang, setLang] = useState<Lang>(firstLang)
  const [open, setOpen] = useState<{ id: string; card: HTMLElement } | null>(null)
  const book = open && BOOKS[lang].find((b) => b.id === open.id)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = STRINGS[lang].title
  }, [lang])

  const onLang = (next: Lang) => {
    localStorage.setItem('lang', next)
    setLang(next)
  }

  const onClosed = useCallback(() => {
    const card = open?.card
    setOpen(null)
    // the card is visible again after the next paint, so it can take focus back
    requestAnimationFrame(() => card?.focus({ preventScroll: true }))
  }, [open])

  return (
    <LangContext value={lang}>
      <Gallery lang={lang} onLang={onLang} open={open?.id ?? null} onOpen={(id, card) => setOpen({ id, card })} />
      {open && book && <BookPanel key={open.id} book={book} card={open.card} onClosed={onClosed} />}
    </LangContext>
  )
}
