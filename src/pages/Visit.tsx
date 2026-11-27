import { Footer } from '../components/Footer'
import { business, CONFIRM_NOTE } from '../data/content'
import { useTitle } from '../lib/useTitle'

export function Visit() {
  useTitle('Visit | ALT BY SYAH, Udaipur')
  return (
    <main id="main" className="visit">
      <section className="visit__intro" aria-labelledby="visit-title">
        <p className="eyebrow">Visit</p>
        <h1 id="visit-title" className="display">Find the table.</h1>
        <p className="lede">Contemporary dining and drinks on City Palace Road, Udaipur. Reservations by phone.</p>
      </section>

      <section className="visit__grid" aria-label="Contact and hours">
        <div>
          <h2 className="visit__h">Address</h2>
          <address>
            {business.addressLines.map((l) => (
              <span key={l}>{l}<br /></span>
            ))}
          </address>
          <p><a className="button button--ghost" href={business.mapsHref} rel="noopener noreferrer" target="_blank">Open in Google Maps</a></p>
        </div>

        <div>
          <h2 className="visit__h">Reservations</h2>
          <p><a className="visit__big" href={business.phoneHref}>{business.phone}</a></p>
          <p>Email <a href={`mailto:${business.email}`}>{business.email}</a></p>
        </div>

        <div>
          <h2 className="visit__h">Hours</h2>
          <dl className="visit__hours">
            <dt>Lunch</dt>
            <dd>{business.lunch}</dd>
            <dt>Dinner</dt>
            <dd>{business.dinner}</dd>
          </dl>
          <p className="confirm">{CONFIRM_NOTE}</p>
        </div>

        <div>
          <h2 className="visit__h">Follow</h2>
          <p><a href={business.instagram} rel="noopener noreferrer" target="_blank">@alt_by_syah on Instagram</a></p>
          <p>
            Syah, the original restaurant, is a separate business at a different location.
            <br />
            <a href={business.parentInstagram} rel="noopener noreferrer" target="_blank">Syah on Instagram</a>
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
