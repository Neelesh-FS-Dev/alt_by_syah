import { Link } from 'react-router'
import { business } from '../data/content'
import { logo } from '../lib/media'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__mark">
        <img src={logo} alt="ALT BY SYAH" width={520} height={300} loading="lazy" />
        <p className="site-footer__statement">
          Same soul.<br />Fresh perspective.
        </p>
      </div>
      <div className="site-footer__cols">
        <address>
          {business.addressLines.map((l) => (
            <span key={l}>{l}<br /></span>
          ))}
          <a href={business.mapsHref}>Directions</a>
        </address>
        <p>
          <a href={business.phoneHref}>{business.phone}</a>
          <br />
          <a href={`mailto:${business.email}`}>{business.email}</a>
        </p>
        <nav aria-label="Footer">
          <ul>
            <li><Link to="/visit">Visit</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><a href={business.instagram} rel="noopener noreferrer" target="_blank">Instagram</a></li>
          </ul>
        </nav>
      </div>
      <p className="site-footer__legal">
        An independent concept preview by Codevirel Studio. It is not commissioned, approved or published by ALT BY SYAH or Syah.
      </p>
    </footer>
  )
}
