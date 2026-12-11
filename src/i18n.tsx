import { createContext, useContext } from 'react'
import type { Publisher } from './covers'

export type Lang = 'ru' | 'en'

const ru = {
  title: 'Книжная полка',
  search: 'Поиск книги или автора', nothing: 'Ничего не найдено', selected: 'выбрано',
  hint: 'Вращайте и выбирайте книгу',
  shapes: { helix: 'Спираль', barrel: 'Барабан', ring: 'Кольцо', sphere: 'Сфера' },
  shapesLabel: 'Расположение книг',
  depth: 'Глубина',
  language: 'Язык',
  close: 'Закрыть книгу', site: 'Страница книги',
  publishers: { ast: 'АСТ', eksmo: 'Эксмо', phantom: 'Фантом Пресс', azbuka: 'Азбука', inostranka: 'Иностранка' } as Record<Publisher, string>,
}

const en: typeof ru = {
  title: 'Bookshelf',
  search: 'Search by title or author', nothing: 'No books found', selected: 'selected',
  hint: 'Spin it and pick a book',
  shapes: { helix: 'Helix', barrel: 'Barrel', ring: 'Ring', sphere: 'Sphere' },
  shapesLabel: 'Arrangement of the books',
  depth: 'Depth',
  language: 'Language',
  close: 'Close the book', site: 'See it on Open Library',
  publishers: { ast: 'AST', eksmo: 'Eksmo', phantom: 'Phantom Press', azbuka: 'Azbuka', inostranka: 'Inostranka' },
}

export const STRINGS = { ru, en }
export const LangContext = createContext<Lang>('ru')
export const useStrings = () => STRINGS[useContext(LangContext)]
