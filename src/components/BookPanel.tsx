import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, animate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { Badge, IconButton } from '@aslanzaden/ui-kit'
import type { Book } from '../books'
import { AUTHORS } from '../authors'
import { useStrings } from '../i18n'
import { CoverFace, SpineFace, boardColors } from './BookFaces'

const wait = (s: number) => new Promise((r) => setTimeout(r, s * 1000))

function useViewport() {
  const [size, set] = useState({ vw: innerWidth, vh: innerHeight })
  useEffect(() => {
    const on = () => set({ vw: innerWidth, vh: innerHeight })
    addEventListener('resize', on)
    return () => removeEventListener('resize', on)
  }, [])
  return size
}

/** Book on the left and its text on the right; stacked on narrow screens. */
function layout(vw: number, vh: number) {
  if (vw < 860) {
    const H = Math.min(vh * 0.3, 270)
    const W = H * 0.65
    const top = 64
    return { W, H, left: (vw - W) / 2, top, text: { left: 16, width: vw - 32, top: top + H + 24, bottom: 16 } }
  }
  const H = Math.min(vh - 120, 620, (vw * 0.4) / 0.65)
  const W = H * 0.65
  const gap = 56
  const width = Math.min(520, vw - W - gap - 140)
  const left = (vw - W - gap - width) / 2
  return { W, H, left, top: (vh - H) / 2, text: { left: left + W + gap, width, top: 40, bottom: 40 } }
}

const line = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
}

type Props = { book: Book; card: HTMLElement; onClosed: () => void }

/** The chosen book flies out of the gallery, and the text of its back cover appears beside it. */
export function BookPanel({ book, card, onClosed }: Props) {
  const t = useStrings()
  const { vw, vh } = useViewport()
  const { W, H, left, top, text } = layout(vw, vh)
  const T = Math.round(W * 0.13)
  const reduced = useReducedMotion()
  const [shown, setShown] = useState(false)
  const closing = useRef(false)

  /** Offset and size that put the book exactly over its card in the gallery. */
  const inGallery = useCallback(() => {
    const r = card.getBoundingClientRect()
    return { x: r.left + r.width / 2 - (left + W / 2), y: r.top + r.height / 2 - (top + H / 2), s: r.height / H }
  }, [card, left, top, W, H])

  const [start] = useState(inGallery)
  const x = useMotionValue(start.x)
  const y = useMotionValue(start.y)
  const scale = useMotionValue(start.s)
  const turn = useMotionValue(0)
  const dim = useMotionValue(0)

  // once it has landed, the book leans gently after the pointer
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const leanX = useSpring(useTransform(py, [-1, 1], [5, -5]), { stiffness: 120, damping: 18 })
  const leanY = useSpring(useTransform(px, [-1, 1], [-9, 9]), { stiffness: 120, damping: 18 })
  const rotateY = useTransform([turn, leanY], ([a, b]: number[]) => a + b)

  useEffect(() => {
    let live = true
    const fly = reduced ? { duration: 0.01 } : { type: 'spring' as const, duration: 1, bounce: 0.16 }
    const runs = [animate(dim, 1, { duration: 0.6 }), animate(x, 0, fly), animate(y, 0, fly), animate(scale, 1, fly), animate(turn, 20, fly)]
    wait(reduced ? 0 : 0.45).then(() => live && !closing.current && setShown(true))
    return () => {
      live = false
      runs.forEach((r) => r.stop())
    }
  }, [reduced, dim, x, y, scale, turn])

  const close = useCallback(async () => {
    if (closing.current) return
    closing.current = true
    setShown(false)
    px.set(0)
    py.set(0)
    const home = inGallery()
    const q = reduced ? 0.01 : 1
    const back = { duration: 0.65 * q, delay: 0.12 * q, ease: [0.6, 0, 0.25, 1] as [number, number, number, number] }
    animate(dim, 0, back)
    animate(x, home.x, back)
    animate(y, home.y, back)
    animate(scale, home.s, back)
    animate(turn, 0, back)
    await wait(0.8 * q)
    onClosed()
  }, [inGallery, reduced, dim, x, y, scale, turn, px, py, onClosed])

  useEffect(() => {
    const on = (e: KeyboardEvent) => e.key === 'Escape' && close()
    addEventListener('keydown', on)
    return () => removeEventListener('keydown', on)
  }, [close])

  const [dates, bio] = AUTHORS[book.author]

  return (
    <div
      className="panel"
      role="dialog"
      aria-modal="true"
      aria-label={`${book.author}. ${book.title}`}
      style={boardColors(book)}
      onPointerMove={(e) => {
        if (closing.current || e.pointerType !== 'mouse') return
        px.set((e.clientX / vw) * 2 - 1)
        py.set((e.clientY / vh) * 2 - 1)
      }}
    >
      <motion.div className="dim" style={{ opacity: dim }} onClick={close} />

      <motion.div className="book" style={{ left, top, width: W, height: H, x, y, scale }}>
        <motion.div className="volume" style={{ rotateX: leanX, rotateY }}>
          <div className="side front" style={{ transform: `translateZ(${T / 2}px)` }}><CoverFace book={book} large /></div>
          <div className="side spine-side" style={{ width: T, left: (W - T) / 2, transform: `rotateY(-90deg) translateZ(${W / 2}px)` }}><SpineFace book={book} /></div>
          <div className="side edge" style={{ width: T, left: (W - T) / 2, transform: `rotateY(90deg) translateZ(${W / 2 - 3}px)` }} />
        </motion.div>
      </motion.div>

      <div className="blurb-box" style={text}>
        <motion.article
          className="blurb"
          initial="hidden"
          animate={shown ? 'show' : 'hidden'}
          variants={{
            hidden: { opacity: 0, x: -50, rotateY: -35, transition: { duration: 0.25 } },
            show: { opacity: 1, x: 0, rotateY: 0, transition: { type: 'spring', duration: 0.8, bounce: 0.12, delayChildren: 0.2, staggerChildren: 0.1 } },
          }}
        >
          <motion.p variants={line} className="blurb-bio"><b>{book.author}</b> ({dates}): {bio}</motion.p>
          <motion.p variants={line} className="blurb-hook">{book.hook}</motion.p>
          <motion.p variants={line}>{book.begin}</motion.p>
          <motion.p variants={line}>{book.next}</motion.p>
          <motion.footer variants={line}>
            <strong>{book.title}</strong>
            <div className="facts"><Badge variant="secondary">{book.place}</Badge><Badge variant="secondary">{book.year}</Badge></div>
            <a href={book.cover.page} target="_blank" rel="noreferrer">{t.site}</a>
          </motion.footer>
        </motion.article>
      </div>

      <IconButton autoFocus iconName="Close" iconSize="1.1rem" size="lg" className="panel-close" onClick={close} aria-label={t.close} />
    </div>
  )
}
