import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, animate, useAnimationFrame, useMotionValue, useReducedMotion, useTransform, type PanInfo } from 'motion/react'
import { Button, Input } from '@aslanzaden/ui-kit'
import { matches } from '../search'
import { BOOKS, type Book } from '../books'
import { useStrings, type Lang } from '../i18n'
import { HIDDEN, POSES, mix, type Pose, type Shape } from '../poses'
import { CoverFace } from './BookFaces'

const SHAPES: Shape[] = ['helix', 'barrel', 'ring', 'sphere']
const RAD = Math.PI / 180
const DRIFT = 7 // idle spin, degrees per second
const REST_TILT = -8
const VIEW = 4.6 // camera distance, in radii
// The tall shapes would tip out of the window if tilted as far as the sphere can be.
const MAX_TILT: Record<Shape, number> = { sphere: 80, helix: 10, barrel: 10, ring: 18 }
const CARD = 0.335 // book width, in radii

type Props = {
  lang: Lang
  onLang: (lang: Lang) => void
  open: string | null
  onOpen: (id: string, el: HTMLElement) => void
}

export function Gallery({ lang, onLang, open, onOpen }: Props) {
  const t = useStrings()
  const books = BOOKS[lang]
  const stage = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLButtonElement | null)[]>([])
  const reduced = useReducedMotion()
  const [shape, setShape] = useState<Shape>('sphere')
  const [fx, setFx] = useState(true)
  const [hover, setHover] = useState<string | null>(null)
  const [R, setR] = useState(0)
  const [query, setQuery] = useState('')
  const searching = query.trim() !== ''
  const found = searching ? books.filter((b) => matches(b.id, query.trim())) : books
  const foundIds = new Set(found.map((b) => b.id))

  // Globe rotation in degrees, plus how fast it is spinning.
  const rx = useMotionValue(REST_TILT)
  const ry = useMotionValue(0)
  const globe = useTransform([rx, ry], ([a, b]: number[]) => `rotateX(${a}deg) rotateY(${b}deg)`)
  const spin = useRef({ x: 0, y: 0 })
  const mode = useRef<'free' | 'held' | 'aiming'>('free')

  // Morph between shapes: `morph` runs 0 → 1 from the old poses to the new ones.
  const morph = useMotionValue(0)
  const from = useRef<Pose[]>(books.map(() => HIDDEN))
  const to = useRef<Pose[]>(books.map((_, i) => POSES.sphere(i, books.length)))
  const poseOf = (i: number) => mix(from.current[i], to.current[i], morph.get())

  useEffect(() => {
    const a = animate(morph, 1, { duration: 1.6, ease: [0.2, 0.8, 0.2, 1] })
    return () => a.stop()
  }, [morph])

  useEffect(() => {
    const el = stage.current!
    const measure = () => setR(Math.min(el.clientHeight * 0.41, el.clientWidth * (shape === 'ring' ? 0.27 : 0.39)))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [shape])

  // The two languages don't have quite the same books, so regroup when the list changes.
  const listed = useRef(books)
  useLayoutEffect(() => {
    const before = listed.current
    if (before === books) return
    const now = new Map(before.map((b, i) => [b.id, mix(from.current[i], to.current[i], morph.get())]))
    listed.current = books
    from.current = books.map((b) => now.get(b.id) ?? HIDDEN)
    to.current = books.map((_, i) => POSES[shape](i, books.length))
    morph.jump(0)
    animate(morph, 1, { duration: reduced ? 0.01 : 1, ease: [0.2, 0.8, 0.2, 1] })
  }, [books, shape, morph, reduced])

  const morphTo = (next: Shape) => {
    if (next === shape) return
    from.current = books.map((_, i) => poseOf(i))
    to.current = books.map((_, i) => POSES[next](i, books.length))
    morph.jump(0)
    animate(morph, 1, reduced ? { duration: 0.01 } : { type: 'spring', duration: 1.4, bounce: 0.12 })
    animate(rx, REST_TILT, { duration: 1 })
    setShape(next)
  }

  useAnimationFrame((_, delta) => {
    if (!R) return
    const dt = Math.min(delta, 50) / 1000
    if (mode.current === 'free' && !open) {
      const v = spin.current
      const idle = reduced || hover || searching ? 0 : DRIFT
      const ease = 1 - Math.exp(-dt * 2.2) // a flick settles back into the slow idle spin
      v.y += (idle - v.y) * ease
      v.x += (0 - v.x) * ease
      ry.set(ry.get() + v.y * dt)
      rx.set(Math.max(-MAX_TILT[shape], Math.min(MAX_TILT[shape], rx.get() + v.x * dt)))
    }

    const ax = rx.get() * RAD
    const ay = ry.get() * RAD
    const turn = (x: number, y: number, z: number) => {
      const x1 = x * Math.cos(ay) + z * Math.sin(ay)
      const z1 = -x * Math.sin(ay) + z * Math.cos(ay)
      return [x1, y * Math.cos(ax) - z1 * Math.sin(ax), y * Math.sin(ax) + z1 * Math.cos(ax)]
    }
    cards.current.forEach((el, i) => {
      if (!el) return
      const p = poseOf(i)
      const pos = turn(p.x, p.y, p.z)
      const yaw = p.yaw * RAD
      const pitch = p.pitch * RAD
      const n = turn(Math.sin(yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
      // Seen from behind? Flip it (it is edge-on at that moment) so covers never read mirrored.
      const away = n[0] * -pos[0] + n[1] * -pos[1] + n[2] * (VIEW - pos[2]) < 0
      el.style.transform = `translate(-50%, -50%) translate3d(${p.x * R}px, ${p.y * R}px, ${p.z * R}px) rotateY(${p.yaw}deg) rotateX(${p.pitch}deg) rotateY(${away ? 180 : 0}deg) scale(${p.s})`
      // a book seen almost edge-on is just a jagged line, so let it fade as it turns
      const toCam = [-pos[0], -pos[1], VIEW - pos[2]]
      const facing = Math.abs(n[0] * toCam[0] + n[1] * toCam[1] + n[2] * toCam[2]) / Math.hypot(toCam[0], toCam[1], toCam[2])
      const edge = Math.min(1, Math.max(0, (facing - 0.03) / 0.2))
      const depth = Math.max(0, Math.min(1, (1 - pos[2]) / 2)) // 0 = nearest, 1 = farthest
      const blur = fx ? Math.round(Math.max(0, depth - 0.2) * R * 0.052) / 2 : 0
      // distant books fade into the pale background, like haze
      // while searching, everything else steps back
      const off = searching && !foundIds.has(books[i].id)
      el.style.pointerEvents = off ? 'none' : ''
      el.style.opacity = ((off ? 0.08 : 1) * edge * (1 - Math.max(0, depth - 0.15) * (fx ? 0.75 : 0.3))).toFixed(2)
      const filter = blur ? `blur(${blur}px)` : 'none'
      if (el.style.filter !== filter) el.style.filter = filter
    })
  })

  /** Turn the globe until this book faces you. */
  // After a book is put back, level the globe again so the covers stand upright.
  const wasOpen = useRef(false)
  useEffect(() => {
    if (wasOpen.current && !open) animate(rx, REST_TILT, { duration: 1.2, ease: 'easeInOut' })
    wasOpen.current = open !== null
  }, [open, rx])

  const aims = useRef(0)
  const aim = async (i: number) => {
    const turnId = ++aims.current
    const p = to.current[i]
    const flat = Math.hypot(p.x, p.z)
    const want = -p.yaw
    const nearest = ry.get() + ((((want - ry.get()) % 360) + 540) % 360) - 180
    const tilt = shape === 'sphere' ? Math.atan2(p.y, flat) / RAD : 0
    spin.current = { x: 0, y: 0 }
    const move = reduced ? { duration: 0.01 } : { duration: 0.7, ease: [0.4, 0, 0.15, 1] as [number, number, number, number] }
    mode.current = 'aiming'
    await Promise.all([animate(ry, nearest, move), animate(rx, tilt, move)])
    if (turnId !== aims.current) return false // another book was chosen meanwhile
    mode.current = 'free'
    return true
  }

  const pick = async (i: number) => {
    if (panned.current || open || !(await aim(i))) return
    const el = cards.current[i]
    if (el) onOpen(books[i].id, el)
  }

  const panned = useRef(false)
  const onPan = (_: unknown, info: PanInfo) => {
    if (mode.current !== 'held') return
    ry.set(ry.get() + info.delta.x * 0.28)
    rx.set(Math.max(-MAX_TILT[shape], Math.min(MAX_TILT[shape], rx.get() - info.delta.y * 0.28)))
  }

  const choose = (id: string) => {
    setQuery('')
    pick(books.findIndex((b) => b.id === id))
  }

  const shownId = open ?? hover
  const shown: Book | undefined = books.find((b) => b.id === shownId)

  return (
    <main inert={open !== null}>
      <motion.div className="glow" animate={{ backgroundColor: shown ? shown.cover.color : '#ffffff' }} transition={{ duration: 0.8 }} />
      <header>
        <h1>{t.title}</h1>
        <form
          className="search"
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            if (searching && found.length) choose(found[0].id)
          }}
          onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
        >
          <Input type="search" name="search" label={t.search} placeholder={t.search} value={query} onChange={setQuery} />
          {searching && (
            <ul>
              {found.slice(0, 6).map((b) => (
                <li key={b.id}>
                  <button type="button" onClick={() => choose(b.id)}><b>{b.title}</b><span>{b.author}</span></button>
                </li>
              ))}
              {!found.length && <li className="nothing">{t.nothing}</li>}
            </ul>
          )}
          <span className="sr-only" role="status">{searching ? (found.length || t.nothing) : ''}</span>
        </form>
        <div className="tabs lang" role="group" aria-label={t.language}>
          {(['ru', 'en'] as const).map((id) => (
            <button key={id} type="button" lang={id} aria-pressed={lang === id} aria-label={id === 'ru' ? 'Русский' : 'English'} onClick={() => onLang(id)}>
              {lang === id && <motion.i layoutId="lang" transition={{ type: 'spring', duration: 0.45, bounce: 0.15 }} />}
              <span>{id.toUpperCase()}</span>
            </button>
          ))}
        </div>
      </header>
      <motion.div
        className="stage"
        ref={stage}
        style={{ perspective: R * VIEW || 1400 }}
        onPanStart={() => {
          panned.current = true
          if (mode.current === 'free') mode.current = 'held'
        }}
        onPan={onPan}
        onPanEnd={(_, info) => {
          if (mode.current === 'held') {
            spin.current = { x: -info.velocity.y * 0.22, y: info.velocity.x * 0.22 }
            mode.current = 'free'
          }
          setTimeout(() => (panned.current = false), 0)
        }}
      >
        <motion.div className="globe" style={{ transform: globe }}>
          {books.map((b, i) => (
            <button
              key={b.id}
              ref={(el) => {
                cards.current[i] = el
              }}
              type="button"
              className="card"
              style={{ width: R * CARD, height: (R * CARD) / 0.65, visibility: open === b.id ? 'hidden' : 'visible' }}
              aria-label={`${b.author}. ${b.title}`}
              onClick={() => pick(i)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(b.id)}
              onPointerLeave={() => setHover(null)}
              onKeyUp={(e) => {
                if (e.key === 'Tab' && !open) {
                  setHover(b.id)
                  aim(i)
                }
              }}
              onBlur={() => setHover(null)}
            >
              <CoverFace book={b} />
            </button>
          ))}
        </motion.div>
      </motion.div>

      <div className="bar">
        <p className="caption">
          {shown ? <><b>{shown.title}</b><span>{shown.author}</span></> : <span>{t.hint}</span>}
        </p>
        <div className="tabs" role="group" aria-label={t.shapesLabel}>
          {SHAPES.map((id) => (
            <Button key={id} mode="text" className={shape === id ? 'on' : ''} onClick={() => morphTo(id)}>
              {shape === id && <motion.i layoutId="tab" transition={{ type: 'spring', duration: 0.45, bounce: 0.15 }} />}
              <span>{t.shapes[id]}</span>
              {/* the kit's Button has no aria-pressed, so say it in words */}
              {shape === id && <span className="sr-only"> ({t.selected})</span>}
            </Button>
          ))}
        </div>
        <button type="button" className="fx" role="switch" aria-checked={fx} onClick={() => setFx(!fx)}>
          {t.depth} <i><motion.b layout transition={{ type: 'spring', stiffness: 600, damping: 34 }} /></i>
        </button>
      </div>
    </main>
  )
}
