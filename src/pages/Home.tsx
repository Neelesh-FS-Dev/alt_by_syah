import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Picture } from '../components/Picture'
import { LoopVideo } from '../components/LoopVideo'
import { Footer } from '../components/Footer'
import {
  business,
  evening,
  familiar,
  liquidLab,
  observedDishes,
  pastaClub,
  volumes,
} from '../data/content'
import { logo } from '../lib/media'
import { reducedMotion } from '../lib/motion'
import { useReveal } from '../lib/useReveal'
import { useTitle } from '../lib/useTitle'

// Chapter 01: the threshold. A scroll-scrubbed camera push into the actual entrance photograph.
// On mobile and with reduced motion, the hero stays static (no pinning).
function Threshold() {
  const ref = useRef<HTMLElement>(null)
  const slot = useRef<HTMLDivElement>(null)

  // Move the static hero (index.html) into the slot. The same element is kept, so the browser
  // does not decode a second copy of the photograph.
  useLayoutEffect(() => {
    const staticHero = document.getElementById('hero-static')
    if (staticHero && slot.current && !slot.current.contains(staticHero)) slot.current.appendChild(staticHero)
  }, [])

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top top', end: '+=120%', scrub: 0.6, pin: true },
      })
      tl.to('.threshold__photo', { scale: 1.22, yPercent: -4, ease: 'none' }, 0)
        .to('.threshold__copy', { yPercent: -22, opacity: 0.15, ease: 'none' }, 0)
        .to('.threshold__cue', { opacity: 0, ease: 'none' }, 0)
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={ref} id="threshold" className="chapter chapter--threshold" aria-labelledby="threshold-title">
      <div ref={slot} className="threshold__media" />
      <div className="threshold__copy">
        <p className="eyebrow">01 · The threshold</p>
        <img className="threshold__logo" src={logo} alt="ALT BY SYAH" width={520} height={300} />
        <h1 id="threshold-title">
          Same soul.<br /><span>Fresh perspective.</span>
        </h1>
        <p className="lede">
          Born from Syah. Brought to life at Manuscript. {business.positioning}
        </p>
        <div className="actions">
          <a className="button button--solid" href={business.phoneHref}>Reserve a table</a>
          <a className="button button--ghost" href="#menu">See the menu</a>
        </div>
        <p className="hours">
          Lunch {business.lunch} <span aria-hidden="true">·</span> Dinner {business.dinner}
        </p>
      </div>
      <p className="threshold__cue" aria-hidden="true">Scroll to enter</p>
    </section>
  )
}

function Statement() {
  return (
    <section className="chapter chapter--paper statement reveal" aria-labelledby="statement-title">
      <div className="grid12">
        <p className="eyebrow eyebrow--dark">02 · Same soul. Fresh perspective.</p>
        <h2 id="statement-title" className="display display--paper">
          Familiar.<br />Not ordinary.
        </h2>
        <p className="statement__body">{familiar.text}</p>
        <Picture
          slug="bw-plating"
          alt="Black and white close-up of a hand plating food on a white plate"
          sizes="(min-width: 900px) 34vw, 90vw"
          ratio="4 / 5"
          className="statement__photo"
        />
        <p className="statement__note">
          Process descriptions in ALT’s published posts: infusion, clarification, fermentation and distillation.
        </p>
      </div>
    </section>
  )
}

function Atelier() {
  const [active, setActive] = useState(0)
  const v = volumes[active]
  const tabs = useRef<Array<HTMLButtonElement | null>>([])

  const onKey = (e: KeyboardEvent, i: number) => {
    const last = volumes.length - 1
    const next = e.key === 'ArrowRight' ? (i === last ? 0 : i + 1) : e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1) : null
    if (next === null) return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="atelier" className="chapter chapter--paper atelier" aria-labelledby="atelier-title">
      <div className="grid12">
        <p className="eyebrow eyebrow--dark">04 · The culinary atelier</p>
        <h2 id="atelier-title" className="display display--paper">A culinary journal</h2>
        <div className="atelier__tabs" role="tablist" aria-label="Culinary volumes">
          {volumes.map((item, i) => (
            <button
              key={item.id}
              ref={(el) => { tabs.current[i] = el }}
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={i === active}
              aria-controls="atelier-panel"
              tabIndex={i === active ? 0 : -1}
              type="button"
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className="atelier__num">Vol. {String(i + 1).padStart(2, '0')}</span>
              {item.title}
            </button>
          ))}
        </div>
        <div className="atelier__panel" id="atelier-panel" role="tabpanel" aria-labelledby={`tab-${v.id}`}>
          <Picture key={v.primary} slug={v.primary} alt={v.alt} sizes="(min-width: 900px) 58vw, 92vw" ratio="4 / 5" className="atelier__primary" />
          <div className="atelier__detail">
            <Picture key={v.secondary} slug={v.secondary} alt={v.secondaryAlt} sizes="(min-width: 900px) 22vw, 60vw" ratio="1 / 1" className="atelier__secondary" />
            <p>{v.text}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function PastaClubFeature() {
  return (
    <section className="chapter chapter--paper pasta-club reveal" aria-labelledby="pasta-title">
      <div className="grid12">
        <Picture
          slug="pasta-club-poster"
          alt="The Pasta Club campaign poster in red type on cream paper, with pasta illustrations"
          sizes="(min-width: 900px) 30vw, 80vw"
          ratio="4 / 5"
          className="pasta-club__poster"
        />
        <div className="pasta-club__copy">
          <p className="eyebrow eyebrow--dark">Campaign</p>
          <h2 id="pasta-title" className="display display--paper">{pastaClub.title}</h2>
          <p>{pastaClub.text}</p>
        </div>
      </div>
    </section>
  )
}

function Fire() {
  return (
    <section id="fire" className="chapter chapter--fire" aria-labelledby="fire-title">
      <LoopVideo slug="fire-loop" label="Open-flame cooking in ALT's kitchen" className="fire__video" />
      <div className="fire__copy reveal">
        <p className="eyebrow">05 · The art of fire</p>
        <h2 id="fire-title" className="display">Nothing stays ordinary.</h2>
        <p>Open-flame cooking from ALT’s published footage.</p>
      </div>
    </section>
  )
}

function Laboratory() {
  return (
    <section id="laboratory" className="chapter chapter--dark laboratory" aria-labelledby="lab-title">
      <div className="grid12">
        <p className="eyebrow">06 · The liquid laboratory</p>
        <h2 id="lab-title" className="display">{liquidLab.headline}</h2>
        <p className="laboratory__body">{liquidLab.text}</p>
        <Picture slug="smoke-glass" alt="A glass held in a cloud of smoke" sizes="(min-width: 900px) 30vw, 88vw" ratio="3 / 4" className="laboratory__a" />
        <Picture slug="amber-ice" alt="An amber drink poured over ice" sizes="(min-width: 900px) 26vw, 60vw" ratio="4 / 5" className="laboratory__b" />
        <Picture slug="red-cocktail" alt="A red cocktail in a coupe glass" sizes="(min-width: 900px) 24vw, 52vw" ratio="4 / 5" className="laboratory__c" />
      </div>
    </section>
  )
}

function MenuSection() {
  return (
    <section id="menu" className="chapter chapter--paper menu" aria-labelledby="menu-title">
      <div className="grid12">
        <p className="eyebrow eyebrow--dark">07 · The menu, reimagined</p>
        <h2 id="menu-title" className="display display--paper">The menu</h2>
        <p className="menu__note">
          The official menu has not yet been supplied for this site, so no prices or descriptions appear here. The dishes below are
          names that ALT used in its published posts. They are not a menu.
        </p>
        <ul className="menu__list">
          {observedDishes.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <div className="menu__actions">
          <a className="button button--ghost-dark" href={business.phoneHref}>Ask for the menu when you reserve</a>
        </div>
      </div>
    </section>
  )
}

function People() {
  return (
    <section className="chapter chapter--dark people reveal" aria-labelledby="people-title">
      <div className="grid12">
        <Picture slug="team-kitchen" alt="Three kitchen team members in green aprons" sizes="(min-width: 900px) 46vw, 92vw" ratio="3 / 2" className="people__photo" />
        <div className="people__copy">
          <p className="eyebrow">08 · People behind the perspective</p>
          <h2 id="people-title" className="display">Behind every different perspective.</h2>
          <p>The kitchen team as shown in ALT’s published posts. Names and roles are not listed until ALT confirms them.</p>
        </div>
      </div>
    </section>
  )
}

function Evening() {
  return (
    <section id="evening" className="chapter chapter--paper evening" aria-labelledby="evening-title">
      <div className="grid12">
        <p className="eyebrow eyebrow--dark">09 · An evening at ALT</p>
        <h2 id="evening-title" className="display display--paper">Table by table.</h2>
        {evening.map((item, i) => (
          <figure key={item.src} className={`evening__item evening__item--${i}`}>
            <Picture slug={item.src} alt={item.alt} sizes="(min-width: 900px) 30vw, 88vw" ratio={i === 1 ? '4 / 3' : '4 / 5'} />
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
        <div className="evening__hours">
          <p>
            <strong>Lunch</strong> {business.lunch}
          </p>
          <p>
            <strong>Dinner</strong> {business.dinner}
          </p>
          <p className="confirm">Hours as published on ALT’s Instagram. Confirm before launch.</p>
        </div>
      </div>
    </section>
  )
}

function FinalInvitation() {
  return (
    <section className="chapter chapter--dark invitation reveal" aria-labelledby="invite-title">
      <div className="invitation__copy">
        <p className="eyebrow">10 · Your next chapter</p>
        <h2 id="invite-title" className="display">Your next chapter awaits.</h2>
        <p>Discover ALT BY SYAH in Udaipur.</p>
        <div className="actions">
          <a className="button button--solid" href={business.phoneHref}>Call to reserve · {business.phone}</a>
          <a className="button button--ghost" href={`mailto:${business.email}`}>Email {business.email}</a>
          <a className="button button--ghost" href="/visit">Visit and directions</a>
        </div>
      </div>
    </section>
  )
}

export function Home() {
  useReveal()
  useTitle('ALT BY SYAH, Udaipur | Through Another Door')

  useEffect(() => {
    if (reducedMotion()) return
    const t = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(t)
  }, [])

  return (
    <main id="main">
      <Threshold />
      <Statement />
      <Atelier />
      <PastaClubFeature />
      <Fire />
      <Laboratory />
      <MenuSection />
      <People />
      <Evening />
      <FinalInvitation />
      <Footer />
    </main>
  )
}
