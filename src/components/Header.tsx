import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { business } from '../data/content'
import { logo } from '../lib/media'

// Mobile navigation is a native <dialog>: it traps focus, closes on Escape and
// restores focus to the trigger. The body scroll lock is a class on <html>.
export function Header() {
  const [open, setOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  // Solid header after the first screen. Class toggle only, so no re-render on scroll.
  useEffect(() => {
    const onScroll = () => header.current?.classList.toggle('is-solid', window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    document.documentElement.classList.toggle('menu-open', open)
  }, [open])

  return (
    <header ref={header} className="site-header">
      <a className="skip-link" href="#main">Skip to content</a>
      <nav className="site-nav site-nav--left" aria-label="Primary">
        <a href="/#evening">Experience</a>
        <a href="/#atelier">Kitchen</a>
      </nav>
      <Link className="site-logo" to="/" aria-label="ALT BY SYAH, home">
        <img src={logo} alt="" width={520} height={300} />
      </Link>
      <nav className="site-nav site-nav--right" aria-label="Secondary">
        <a href="/#menu">Menu</a>
        <Link to="/visit">Visit</Link>
        <a className="site-nav__reserve" href={business.phoneHref}>Reserve</a>
      </nav>
      <button
        ref={trigger}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
      >
        Menu
      </button>

      <dialog
        id="mobile-menu"
        ref={dialog}
        className="mobile-menu"
        aria-label="Site navigation"
        onClose={() => {
          setOpen(false)
          trigger.current?.focus()
        }}
        onClick={(e) => {
          // Backdrop click or any followed link closes the menu.
          const target = e.target as HTMLElement
          if (target === dialog.current || target.closest('a')) setOpen(false)
        }}
      >
        <div className="mobile-menu__panel">
          <div className="mobile-menu__head">
            <img src={logo} alt="ALT BY SYAH" width={260} height={150} />
            <button type="button" className="mobile-menu__close" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <nav aria-label="Mobile">
            <ul>
              <li><a href="/#evening">Experience</a></li>
              <li><a href="/#atelier">Kitchen</a></li>
              <li><a href="/#menu">Menu</a></li>
              <li><NavLink to="/visit">Visit</NavLink></li>
              <li><NavLink to="/gallery">Gallery</NavLink></li>
            </ul>
          </nav>
          <a className="button button--solid" href={business.phoneHref}>Reserve by phone</a>
        </div>
      </dialog>
    </header>
  )
}
