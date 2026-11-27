import { useRef, useState } from 'react'
import { Footer } from '../components/Footer'
import { Picture } from '../components/Picture'
import { galleryItems } from '../data/content'
import { useTitle } from '../lib/useTitle'

// Lightbox is a native <dialog>: focus is trapped, Escape closes it, and focus returns to the tile.
export function Gallery() {
  useTitle('Gallery | ALT BY SYAH, Udaipur')
  const [index, setIndex] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const item = index !== null ? galleryItems[index] : null

  const open = (i: number) => {
    setIndex(i)
    dialog.current?.showModal()
  }
  const close = () => dialog.current?.close()
  const step = (delta: number) =>
    setIndex((i) => (i === null ? 0 : (i + delta + galleryItems.length) % galleryItems.length))

  return (
    <main id="main" className="gallery">
      <section className="gallery__intro">
        <p className="eyebrow">Gallery</p>
        <h1 className="display">Imagery from ALT’s published posts</h1>
        <p className="lede">Each image is ALT’s own published photography. Permission to use them on the live site must be confirmed.</p>
      </section>

      <ul className="gallery__grid">
        {galleryItems.map((g, i) => (
          <li key={g.src}>
            <button type="button" className="gallery__tile" onClick={() => open(i)} aria-label={`Open ${g.caption}`}>
              <Picture slug={g.src} alt="" sizes="(min-width: 900px) 25vw, 46vw" ratio="4 / 5" />
              <span>{g.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Gallery image"
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === dialog.current) close()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        {item && (
          <figure className="lightbox__figure">
            <Picture slug={item.src} alt={item.alt} sizes="90vw" />
            <figcaption>{item.caption} · {(index ?? 0) + 1} of {galleryItems.length}</figcaption>
          </figure>
        )}
        <div className="lightbox__controls">
          <button type="button" onClick={() => step(-1)}>Previous</button>
          <button type="button" onClick={close}>Close</button>
          <button type="button" onClick={() => step(1)}>Next</button>
        </div>
      </dialog>

      <Footer />
    </main>
  )
}
