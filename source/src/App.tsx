import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react'
import {
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  ExternalLink,
  GraduationCap,
  Heart,
  House,
  Mail,
  MessageCircle,
  Music2,
  Plus,
  Rocket,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { posts, profile, tabs, type Card, type Metric, type Post, type TabId } from './content'
import { player } from './music'
import photo from './jimmy.webp'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const tabIcons: Record<TabId, typeof House> = {
  home: House,
  work: Briefcase,
  build: Rocket,
  skills: Sparkles,
  contact: Mail,
}

type Burst = { key: number; post: number; x: number; y: number }

export default function App() {
  const feedRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const activeRef = useRef(0)
  const [liked, setLiked] = useState<Record<string, boolean>>({})
  const [sheet, setSheet] = useState<number | null>(null)
  const sheetTrigger = useRef<HTMLElement | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [bursts, setBursts] = useState<Burst[]>([])
  const wheelLock = useRef(0)
  const drag = useRef<{ y: number; top: number; t: number; from: number; moved: boolean; id: number } | null>(null)
  const swallowClick = useRef(false)
  const [sound, setSound] = useState(false)

  const toggleSound = () => {
    if (sound) {
      player.stop()
      setSound(false)
    } else {
      player.play(posts[activeRef.current].music).catch(() => setSound(false))
      setSound(true)
    }
  }

  useEffect(() => {
    if (sound) player.switchTo(posts[active].music)
  }, [active, sound])

  useEffect(() => {
    const onHide = () => {
      if (document.hidden) {
        player.stop()
        setSound(false)
      }
    }
    document.addEventListener('visibilitychange', onHide)
    return () => document.removeEventListener('visibilitychange', onHide)
  }, [])

  const goTo = useCallback((index: number, instant = false) => {
    const feed = feedRef.current
    if (!feed) return
    const i = Math.max(0, Math.min(posts.length - 1, index))
    const el = feed.children[i] as HTMLElement | undefined
    if (!el) return
    activeRef.current = i // so quick repeated presses keep moving forward
    feed.scrollTo({ top: el.offsetTop, behavior: instant || prefersReducedMotion() ? 'auto' : 'smooth' })
  }, [])

  // Track which post fills the screen.
  useEffect(() => {
    const feed = feedRef.current
    if (!feed) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const i = Number((entry.target as HTMLElement).dataset.i)
            activeRef.current = i
            setActive(i)
          }
        }
      },
      { root: feed, threshold: 0.6 },
    )
    Array.from(feed.children).forEach((child) => observer.observe(child))
    return () => observer.disconnect()
  }, [])

  // Deep links: #nationwide opens that post.
  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      const i = posts.findIndex((p) => p.id === id)
      if (i >= 0 && i !== activeRef.current) goTo(i, true)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [goTo])

  useEffect(() => {
    try {
      const url = active === 0 ? window.location.pathname + window.location.search : `#${posts[active].id}`
      window.history.replaceState(null, '', url)
    } catch {
      /* some preview frames refuse history changes */
    }
  }, [active])

  const closeSheet = useCallback(() => {
    setSheet(null)
    window.setTimeout(() => sheetTrigger.current?.focus(), 0)
  }, [])

  // Keyboard: arrows, PageUp/PageDown, j/k, Home/End.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (sheet !== null) {
        if (e.key === 'Escape') closeSheet()
        return
      }
      if (e.altKey || e.ctrlKey || e.metaKey) return
      const target = e.target as HTMLElement
      if (target.closest('input, textarea, select')) return
      const k = e.key
      if (k === 'ArrowDown' || k === 'PageDown' || k === 'j') {
        e.preventDefault()
        goTo(activeRef.current + 1)
      } else if (k === 'ArrowUp' || k === 'PageUp' || k === 'k') {
        e.preventDefault()
        goTo(activeRef.current - 1)
      } else if (k === 'Home') {
        e.preventDefault()
        goTo(0)
      } else if (k === 'End') {
        e.preventDefault()
        goTo(posts.length - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [sheet, goTo, closeSheet])

  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(null), 2400)
    return () => window.clearTimeout(t)
  }, [toast])

  // Scrolling the page around the phone also moves the feed.
  const onPageWheel = (e: React.WheelEvent) => {
    if (sheet !== null || feedRef.current?.contains(e.target as Node)) return
    if (Math.abs(e.deltaY) < 8) return
    const now = Date.now()
    if (now - wheelLock.current < 650) return
    wheelLock.current = now
    goTo(activeRef.current + (e.deltaY > 0 ? 1 : -1))
  }

  // Click and drag with a mouse, the way a finger swipes on a phone.
  const onFeedPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    if ((e.target as HTMLElement).closest('[data-hscroll]')) return
    const feed = feedRef.current
    if (!feed) return
    drag.current = { y: e.clientY, top: feed.scrollTop, t: performance.now(), from: activeRef.current, moved: false, id: e.pointerId }
  }

  const onFeedPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const d = drag.current
    const feed = feedRef.current
    if (!d || !feed || e.pointerId !== d.id) return
    const dy = e.clientY - d.y
    if (!d.moved) {
      if (Math.abs(dy) < 6) return
      d.moved = true
      feed.setPointerCapture(d.id)
      feed.classList.add('is-dragging')
    }
    feed.scrollTop = d.top - dy
  }

  const onFeedPointerUp = (e: React.PointerEvent<HTMLElement>) => {
    const d = drag.current
    const feed = feedRef.current
    drag.current = null
    if (!d || !feed || !d.moved) return
    swallowClick.current = true
    const dy = e.clientY - d.y
    const v = dy / Math.max(1, performance.now() - d.t)
    const step = dy < -60 || v < -0.45 ? 1 : dy > 60 || v > 0.45 ? -1 : 0
    goTo(d.from + step)
    const release = () => feed.classList.remove('is-dragging')
    feed.addEventListener('scrollend', release, { once: true })
    window.setTimeout(release, 800)
  }

  const toggleLike = (id: string, value?: boolean) =>
    setLiked((prev) => ({ ...prev, [id]: value ?? !prev[id] }))

  const burstId = useRef(0)
  const burst = (post: number, x: number, y: number) => {
    const key = ++burstId.current
    setBursts((b) => [...b, { key, post, x, y }])
    window.setTimeout(() => setBursts((b) => b.filter((item) => item.key !== key)), 900)
  }

  const share = async (post: Post) => {
    const url = `${profile.site}#${post.id}`
    try {
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
        await navigator.share({ title: `${post.title} · ${profile.name}`, url })
        return
      }
    } catch (err) {
      if ((err as Error).name === 'AbortError') return
    }
    try {
      await navigator.clipboard.writeText(url)
      setToast('Link copied')
    } catch {
      setToast(url)
    }
  }

  const openSheet = (i: number, trigger: HTMLElement) => {
    sheetTrigger.current = trigger
    setSheet(i)
  }

  const current = posts[active]
  const screenStyle = {
    '--cur-bg': current.theme.bg,
    '--cur-ink': current.theme.ink,
  } as CSSProperties

  return (
    <div className="page" onWheel={onPageWheel} style={screenStyle}>
      <div className="glow" aria-hidden="true" />

      <aside className="side" aria-label="About this portfolio">
        <p className="side-kicker">Portfolio</p>
        <h1 className="side-name">{profile.name}</h1>
        <p className="side-role">{profile.role}</p>
        <p className="side-text">
          My resume, as a feed. Drag the screen up like a swipe, scroll, or use the arrow keys.
        </p>
        <nav aria-label="Jump to a post">
          <ol className="chapters">
            {posts.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  className={i === active ? 'chapter is-on' : 'chapter'}
                  aria-current={i === active ? 'true' : undefined}
                  onClick={() => goTo(i)}
                  style={{ '--dot': p.theme.bg } as CSSProperties}
                >
                  <span className="chapter-dot" aria-hidden="true" />
                  {p.chapter}
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <div className="side-links">
          <a className="btn btn-ink" href={profile.resumeHref} target="_blank" rel="noreferrer">
            <Download size={18} aria-hidden="true" /> Resume (PDF)
          </a>
          <a className="btn btn-line" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </aside>

      <div className="phone">
        <div className="screen">
          <StatusBar />
          <div className="island" aria-hidden="true" />

          <header className="topbar">
            <div className="progress" aria-hidden="true">
              {posts.map((p, i) => (
                <span key={p.id} className={i <= active ? 'seg is-on' : 'seg'} />
              ))}
            </div>
            <div className="topbar-row">
              <span className="topbar-title">{current.chapter}</span>
              <span className="topbar-right">
                <span className="topbar-count" aria-live="polite">
                  {active + 1} / {posts.length}
                </span>
                <button
                  type="button"
                  className={sound ? 'sound-btn is-on' : 'sound-btn'}
                  aria-pressed={sound}
                  onClick={toggleSound}
                >
                  {sound ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
                  <span>{sound ? 'Sound on' : 'Tap for sound'}</span>
                </button>
              </span>
            </div>
          </header>

          <main
            id="feed"
            className="feed"
            ref={feedRef}
            tabIndex={-1}
            aria-label={`${profile.name}'s resume feed`}
            onPointerDown={onFeedPointerDown}
            onPointerMove={onFeedPointerMove}
            onPointerUp={onFeedPointerUp}
            onPointerCancel={onFeedPointerUp}
            onDragStart={(e) => e.preventDefault()}
            onClickCapture={(e) => {
              if (swallowClick.current) {
                swallowClick.current = false
                e.preventDefault()
                e.stopPropagation()
              }
            }}
          >
            {posts.map((post, i) => (
              <PostView
                key={post.id}
                post={post}
                index={i}
                active={i === active}
                liked={!!liked[post.id]}
                bursts={bursts.filter((b) => b.post === i)}
                onLike={() => toggleLike(post.id)}
                onDoubleTap={(x, y) => {
                  toggleLike(post.id, true)
                  burst(i, x, y)
                }}
                onDetails={(el) => openSheet(i, el)}
                onShare={() => share(post)}
                onRestart={() => goTo(0)}
                sound={sound}
              />
            ))}
          </main>

          <nav className="tabbar" aria-label="Sections">
            {tabs.map((t) => {
              const Icon = tabIcons[t.id]
              const first = posts.findIndex((p) => p.tab === t.id)
              const on = current.tab === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  className={on ? 'tab is-on' : 'tab'}
                  aria-current={on ? 'true' : undefined}
                  onClick={() => goTo(first)}
                >
                  <Icon size={22} aria-hidden="true" strokeWidth={on ? 2.6 : 2} />
                  <span>{t.label}</span>
                </button>
              )
            })}
          </nav>

          {sheet !== null && <DetailsSheet post={posts[sheet]} onClose={closeSheet} />}
          <div className={toast ? 'toast is-on' : 'toast'} role="status">
            {toast}
          </div>
        </div>
      </div>

      <p className="hint" aria-hidden="true">
        Drag the screen up or down, scroll, or press <kbd>↑</kbd> <kbd>↓</kbd>. Double-click a post to like it.
      </p>
    </div>
  )
}

function StatusBar() {
  const [time, setTime] = useState(() => clock())
  useEffect(() => {
    const t = window.setInterval(() => setTime(clock()), 20000)
    return () => window.clearInterval(t)
  }, [])
  return (
    <div className="statusbar" aria-hidden="true">
      <span className="status-time">{time}</span>
      <span className="status-icons">
        <svg width="18" height="12" viewBox="0 0 18 12">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12">
          <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.3-1.4A10.4 10.4 0 0 0 8 .2 10.4 10.4 0 0 0 .7 3.2L2 4.6a8.5 8.5 0 0 1 6-2.4Zm0 3.9c1.3 0 2.5.5 3.4 1.3l1.3-1.4A7 7 0 0 0 8 4.1a7 7 0 0 0-4.7 1.9l1.3 1.4C5.5 6.6 6.7 6.1 8 6.1Zm0 3.7L9.9 8a2.8 2.8 0 0 0-3.8 0L8 9.8Z" />
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13">
          <rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".5" />
          <rect x="2" y="2" width="17" height="9" rx="2" />
          <rect x="24.5" y="4.5" width="2" height="4" rx="1" opacity=".5" />
        </svg>
      </span>
    </div>
  )
}

// Black or white text, whichever reads better on a given background colour.
function inkOn(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  const lum = 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2]
  return (lum + 0.05) / 0.05 > 1.05 / (lum + 0.05) ? '#111111' : '#ffffff'
}

function clock() {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M$/i, '')
}

type PostProps = {
  post: Post
  index: number
  active: boolean
  liked: boolean
  bursts: Burst[]
  onLike: () => void
  onDoubleTap: (x: number, y: number) => void
  onDetails: (trigger: HTMLElement) => void
  onShare: () => void
  onRestart: () => void
  sound: boolean
}

function PostView({ post, index, active, liked, bursts, onLike, onDoubleTap, onDetails, onShare, onRestart, sound }: PostProps) {
  const lastTap = useRef({ t: 0, x: 0, y: 0 })
  const [more, setMore] = useState(false)

  const onPointerUp = (e: ReactPointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('button, a, [data-hscroll]')) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const now = Date.now()
    const prev = lastTap.current
    if (now - prev.t < 320 && Math.hypot(x - prev.x, y - prev.y) < 40) {
      onDoubleTap(x, y)
      lastTap.current = { t: 0, x: 0, y: 0 }
    } else {
      lastTap.current = { t: now, x, y }
    }
  }

  const style = {
    '--bg': post.theme.bg,
    '--ink': post.theme.ink,
    '--accent': post.theme.accent,
    '--soft': post.theme.soft,
    '--on-accent': inkOn(post.theme.accent),
  } as CSSProperties

  return (
    <article
      className={`post post-${post.kind}${active ? ' is-active' : ''}${sound ? ' has-sound' : ''}`}
      data-i={index}
      id={post.id}
      style={style}
      aria-roledescription="post"
      aria-label={`${index + 1} of ${posts.length}: ${post.title}`}
      onPointerUp={onPointerUp}
    >
      <div className="visual">
        <Visual post={post} active={active} onDetails={onDetails} onRestart={onRestart} />
      </div>

      <div className="meta">
        <p className="handle">
          @{profile.handle} <span className="handle-chapter">· {post.chapter}</span>
        </p>
        <p className={more ? 'caption is-open' : 'caption'}>{post.caption}</p>
        {post.caption.length > 80 && (
          <button type="button" className="more" onClick={() => setMore((m) => !m)} aria-expanded={more}>
            {more ? 'less' : 'more'}
          </button>
        )}
        <p className="tags">{post.tags.map((t) => `#${t}`).join(' ')}</p>
        <p className="sound">
          <Music2 size={14} aria-hidden="true" />
          <span className="marquee">
            <span>{post.sound}</span>
          </span>
        </p>
      </div>

      <div className="rail">
        <a className="rail-avatar" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Follow Jimmy on LinkedIn">
          <img src={photo} alt="" width={48} height={48} />
          <span className="rail-plus" aria-hidden="true">
            <Plus size={12} strokeWidth={3} />
          </span>
        </a>
        <button
          type="button"
          className={liked ? 'rail-btn is-liked' : 'rail-btn'}
          aria-pressed={liked}
          onClick={onLike}
        >
          <Heart size={30} aria-hidden="true" fill={liked ? 'currentColor' : 'none'} />
          <span>{liked ? 'Liked' : 'Like'}</span>
        </button>
        {post.details && (
          <button
            type="button"
            className="rail-btn"
            onClick={(e) => onDetails(e.currentTarget)}
            aria-haspopup="dialog"
          >
            <MessageCircle size={30} aria-hidden="true" />
            <span>{post.details.items.length} notes</span>
          </button>
        )}
        <a className="rail-btn" href={profile.resumeHref} target="_blank" rel="noreferrer">
          <Download size={30} aria-hidden="true" />
          <span>Resume</span>
        </a>
        <button type="button" className="rail-btn" onClick={onShare}>
          <Send size={28} aria-hidden="true" />
          <span>Share</span>
        </button>
        <span className="disc" aria-hidden="true">
          <span>{profile.initials}</span>
        </span>
      </div>

      {bursts.map((b) => (
        <span key={b.key} className="burst" style={{ left: b.x, top: b.y }} aria-hidden="true">
          <Heart size={96} fill="currentColor" strokeWidth={0} />
        </span>
      ))}
    </article>
  )
}

function Visual({
  post,
  active,
  onDetails,
  onRestart,
}: {
  post: Post
  active: boolean
  onDetails: (el: HTMLElement) => void
  onRestart: () => void
}) {
  switch (post.kind) {
    case 'intro':
      return (
        <div className="v-intro">
          <img className="avatar-xl anim" src={photo} alt="Jimmy Yoon" width={104} height={104} />
          <h2 className="hero-title" aria-label={post.title}>
            {post.title.split(' ').map((w, i) => (
              <span key={i} aria-hidden="true" className="word anim" style={{ '--d': `${150 + i * 140}ms` } as CSSProperties}>
                {w}
              </span>
            ))}
          </h2>
          <p className="hero-role anim" style={{ '--d': '650ms' } as CSSProperties}>
            {profile.role}
          </p>
          <ul className="pills anim" style={{ '--d': '800ms' } as CSSProperties}>
            <li>Marketing Cloud</li>
            <li>Email development</li>
            <li>Full stack</li>
            <li>AI automation</li>
          </ul>
          <p className="swipe-hint" aria-hidden="true">
            <ChevronUp size={22} /> swipe up
          </p>
        </div>
      )
    case 'stats':
      return (
        <div className="v-stats">
          <h2 className="post-title anim">{post.title}</h2>
          <ul className="stat-grid">
            {post.metrics.map((m, i) => (
              <li key={m.label} className="stat anim" style={{ '--d': `${120 + i * 110}ms` } as CSSProperties}>
                <Counter metric={m} run={active} className="stat-num" />
                <span className="stat-label">{m.label}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    case 'job':
      return (
        <div className="v-job">
          <div className="job-head anim">
            <span className="logo-mark" aria-hidden="true">
              {post.company.charAt(0)}
            </span>
            <span className="date-pill">{post.dates}</span>
          </div>
          <h2 className="post-title anim" style={{ '--d': '100ms' } as CSSProperties}>
            {post.company}
          </h2>
          <p className="job-role anim" style={{ '--d': '180ms' } as CSSProperties}>
            {post.role}
          </p>
          <ol className="flow" aria-label="How the work flows">
            {post.flow.map((step, i) => (
              <li key={step} className="flow-step" style={{ '--d': `${350 + i * 200}ms` } as CSSProperties}>
                {step}
              </li>
            ))}
          </ol>
          <ul className="results">
            {post.results.map((m, i) => (
              <li key={m.label} className="result anim" style={{ '--d': `${450 + post.flow.length * 200 + i * 120}ms` } as CSSProperties}>
                <Counter metric={m} run={active} className="result-num" />
                <span className="result-label">{m.label}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="story-btn anim"
            style={{ '--d': '500ms' } as CSSProperties}
            onClick={(e) => onDetails(e.currentTarget)}
            aria-haspopup="dialog"
          >
            Read the full story <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      )
    case 'carousel':
      return (
        <div className="v-carousel">
          <h2 className="post-title anim">{post.title}</h2>
          <Carousel cards={post.cards} label={post.title} />
        </div>
      )
    case 'skills':
      return <Skills post={post} />
    case 'tickets':
      return (
        <div className="v-edu">
          <h2 className="post-title anim">{post.title}</h2>
          <ul className={post.tickets.length > 2 ? 'tickets tickets-3' : 'tickets'}>
            {post.tickets.map((t, i) => (
              <li
                key={t.what}
                className={i % 2 ? 'ticket slide-r' : 'ticket slide-l'}
                style={{ '--d': `${200 + i * 180}ms` } as CSSProperties}
              >
                {post.id === 'education' ? (
                  <GraduationCap size={26} aria-hidden="true" />
                ) : (
                  <Briefcase size={26} aria-hidden="true" />
                )}
                <div>
                  <h3>{t.what}</h3>
                  <p>
                    {t.name} · <span className="ticket-when">{t.when}</span>
                  </p>
                  {t.text && <p className="ticket-text">{t.text}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )
    case 'contact':
      return (
        <div className="v-contact">
          <span className="check anim" aria-hidden="true">
            <svg viewBox="0 0 52 52">
              <circle cx="26" cy="26" r="24" />
              <path d="M15 27l7 7 15-16" />
            </svg>
          </span>
          <h2 className="post-title anim" style={{ '--d': '250ms' } as CSSProperties}>
            {post.title}
          </h2>
          <p className="contact-sub anim" style={{ '--d': '350ms' } as CSSProperties}>
            Based in {profile.location}.
          </p>
          <div className="contact-grid anim" style={{ '--d': '450ms' } as CSSProperties}>
            <a className="cbtn cbtn-main" href={`mailto:${profile.email}`}>
              <Mail size={20} aria-hidden="true" />
              <span>
                Email me
                <small>{profile.email}</small>
              </span>
            </a>
            <a className="cbtn" href={profile.linkedin} target="_blank" rel="noreferrer">
              <LinkedInMark /> LinkedIn
            </a>
            <a className="cbtn" href={profile.github} target="_blank" rel="noreferrer">
              <GitHubMark /> GitHub
            </a>
            <a className="cbtn" href={profile.resumeHref} target="_blank" rel="noreferrer">
              <Download size={20} aria-hidden="true" /> Resume
            </a>
            <button type="button" className="cbtn" onClick={onRestart}>
              <RotateCcw size={20} aria-hidden="true" /> Watch again
            </button>
          </div>
        </div>
      )
  }
}

function Skills({ post }: { post: Extract<Post, { kind: 'skills' }> }) {
  const [pick, setPick] = useState(0)
  const group = post.groups[pick]
  return (
    <div className="v-skills">
      <h2 className="post-title anim">{post.title}</h2>
      <p className="skills-help anim" style={{ '--d': '80ms' } as CSSProperties}>
        Tap a category to see more.
      </p>
      <div className="skill-tabs anim" role="group" aria-label="Skill categories" style={{ '--d': '140ms' } as CSSProperties}>
        {post.groups.map((g, i) => (
          <button
            key={g.title}
            type="button"
            className={i === pick ? 'skill-tab is-on' : 'skill-tab'}
            aria-pressed={i === pick}
            onClick={() => setPick(i)}
          >
            {g.title}
          </button>
        ))}
      </div>
      <div key={group.title} aria-live="polite">
        {group.earlier && <p className="chips-label">Now</p>}
        <ul className="chips" aria-label={group.earlier ? `${group.title}, now` : group.title}>
          {group.items.map((item, ii) => (
            <li key={item} className="chip pop" style={{ '--d': `${200 + ii * 45}ms` } as CSSProperties}>
              {item}
            </li>
          ))}
        </ul>
        {group.earlier && (
          <>
            <p className="chips-label">Earlier in my career</p>
            <ul className="chips chips-earlier" aria-label={`${group.title}, earlier in my career`}>
              {group.earlier.map((item, ii) => (
                <li key={item} className="chip pop" style={{ '--d': `${200 + (group.items.length + ii) * 45}ms` } as CSSProperties}>
                  {item}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}

function useCount(target: number, run: boolean, decimals = 0) {
  const [value, setValue] = useState(0)
  const reduced = prefersReducedMotion()
  useEffect(() => {
    if (!run || reduced) return
    let frame = 0
    const start = performance.now()
    const duration = 1100
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const f = 10 ** decimals
      setValue(Math.round(target * (1 - (1 - t) ** 3) * f) / f)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      setValue(0)
    }
  }, [target, run, reduced, decimals])
  if (!run) return 0
  return reduced ? target : value
}

function metricText(m: Metric, n = m.value) {
  return `${m.prefix ?? ''}${n.toFixed(m.decimals ?? 0)}${m.suffix ?? ''}`
}

function Counter({ metric, run, className }: { metric: Metric; run: boolean; className: string }) {
  const n = useCount(metric.value, run, metric.decimals ?? 0)
  return (
    <span className={className}>
      <span aria-hidden="true">{metricText(metric, n)}</span>
      <span className="sr-only">{metricText(metric)}</span>
    </span>
  )
}

function Carousel({ cards, label }: { cards: Card[]; label: string }) {
  const ref = useRef<HTMLUListElement>(null)
  const [at, setAt] = useState(0)

  useEffect(() => {
    const list = ref.current
    if (!list) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setAt(Number((e.target as HTMLElement).dataset.c))
      },
      { root: list, threshold: 0.6 },
    )
    Array.from(list.children).forEach((c) => observer.observe(c))
    return () => observer.disconnect()
  }, [])

  const show = (i: number) => {
    const list = ref.current
    const el = list?.children[Math.max(0, Math.min(cards.length - 1, i))] as HTMLElement | undefined
    if (list && el) list.scrollTo({ left: el.offsetLeft, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
  const cdrag = useRef<{ x: number; left: number; t: number; from: number; moved: boolean; id: number } | null>(null)
  const cswallow = useRef(false)

  const onDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !ref.current) return
    cdrag.current = { x: e.clientX, left: ref.current.scrollLeft, t: performance.now(), from: at, moved: false, id: e.pointerId }
  }
  const onMove = (e: React.PointerEvent<HTMLUListElement>) => {
    const d = cdrag.current
    const list = ref.current
    if (!d || !list || e.pointerId !== d.id) return
    const dx = e.clientX - d.x
    if (!d.moved) {
      if (Math.abs(dx) < 6) return
      d.moved = true
      list.setPointerCapture(d.id)
      list.classList.add('is-dragging')
    }
    list.scrollLeft = d.left - dx
  }
  const onUp = (e: React.PointerEvent<HTMLUListElement>) => {
    const d = cdrag.current
    const list = ref.current
    cdrag.current = null
    if (!d || !list || !d.moved) return
    cswallow.current = true
    const dx = e.clientX - d.x
    const v = dx / Math.max(1, performance.now() - d.t)
    const step = dx < -50 || v < -0.45 ? 1 : dx > 50 || v > 0.45 ? -1 : 0
    show(d.from + step)
    window.setTimeout(() => list.classList.remove('is-dragging'), 500)
  }



  return (
    <div className="carousel anim" style={{ '--d': '150ms' } as CSSProperties}>
      <ul
        ref={ref}
        className="slides"
        data-hscroll
        tabIndex={0}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          if (cswallow.current) {
            cswallow.current = false
            e.preventDefault()
            e.stopPropagation()
          }
        }}
        aria-label={`${label}, ${cards.length} cards. Use left and right arrow keys.`}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault()
            show(at + 1)
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault()
            show(at - 1)
          }
        }}
      >
        {cards.map((card, i) => (
          <li key={card.title} className="slide" data-c={i} aria-label={`${i + 1} of ${cards.length}`}>
            <p className="slide-step">
              {i + 1} of {cards.length}
            </p>
            <h3>{card.title}</h3>
            {card.meta && <p className="slide-meta">{card.meta}</p>}
            <p className="slide-text">{card.text}</p>
            {card.tags && (
              <ul className="slide-tags">
                {card.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
            {card.href && (
              <a className="slide-link" href={card.href} target="_blank" rel="noreferrer">
                {card.linkLabel ?? 'Open'} <ExternalLink size={16} aria-hidden="true" />
              </a>
            )}
          </li>
        ))}
      </ul>
      <div className="carousel-nav">
        <button type="button" className="nav-btn" onClick={() => show(at - 1)} disabled={at === 0} aria-label="Previous card">
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <span className="dots" aria-hidden="true">
          {cards.map((c, i) => (
            <span key={c.title} className={i === at ? 'dot is-on' : 'dot'} />
          ))}
        </span>
        <button
          type="button"
          className="nav-btn"
          onClick={() => show(at + 1)}
          disabled={at === cards.length - 1}
          aria-label="Next card"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

function DetailsSheet({ post, onClose }: { post: Post; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    closeRef.current?.focus()
  }, [])
  if (!post.details) return null

  // Keep Tab inside the sheet while it is open.
  const trap = (e: React.KeyboardEvent) => {
    if (e.key !== 'Tab') return
    const focusables = sheetRef.current?.querySelectorAll<HTMLElement>('button, a[href]')
    if (!focusables || focusables.length === 0) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  return (
    <div className="sheet-layer" onKeyDown={trap}>
      <button type="button" className="sheet-backdrop" aria-label="Close notes" tabIndex={-1} onClick={onClose} />
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        ref={sheetRef}
        style={{ '--accent': post.theme.bg, '--on-accent': post.theme.ink } as CSSProperties}
      >
        <span className="sheet-grab" aria-hidden="true" />
        <div className="sheet-head">
          <h2 id="sheet-title">{post.details.heading}</h2>
          <button type="button" className="sheet-close" onClick={onClose} ref={closeRef} aria-label="Close notes">
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <ul className="notes">
          {post.details.items.map((item, i) => (
            <li key={i} className="note" style={{ '--d': `${80 + i * 70}ms` } as CSSProperties}>
              <img className="note-avatar" src={photo} alt="" width={34} height={34} />
              <div>
                <p className="note-handle">
                  @{profile.handle} <Check size={13} aria-hidden="true" />
                </p>
                <p>{item}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function LinkedInMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

function GitHubMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z" />
    </svg>
  )
}
