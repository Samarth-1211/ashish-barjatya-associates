import { useEffect } from 'react'
import { img, wa, PHONE, PHONE_RAW } from '../data'
import { VILLA_FEATURES } from '../estates'
import { VILLAS as v, VILLA_ALBUM_URL } from '../villas'
import { navigate } from '../nav'
import { PhoneIcon, WaIcon, PinIcon, ArrowIcon } from './Icons'
import Footer from './Footer'

const toHome = (e) => { e.preventDefault(); navigate('/'); setTimeout(() => document.querySelector('#villas')?.scrollIntoView(), 60) }

const Explore = ({ className = 'btn btn-primary' }) => (
  <a className={className} href={VILLA_ALBUM_URL} target="_blank" rel="noopener">Explore villas <span className="btn-arrow"><ArrowIcon /></span></a>
)

// Villas landing page (/villas), styled like the project pages.
export default function VillasPage() {
  useEffect(() => {
    const prev = document.title
    document.title = 'Villas in Indore — Ready & upcoming villas | Ashish Barjatya Associates'
    window.scrollTo(0, 0)
    return () => { document.title = prev }
  }, [])

  return (
    <div className="estate">
      <header className="est-bar">
        <div className="wrap est-bar-in">
          <a href="/" className="back" onClick={toHome}><ArrowIcon /><span>Home</span></a>
          <a href="/" className="brand" onClick={(e) => { e.preventDefault(); navigate('/') }}>
            <img src={img('aba-logo.jpeg')} alt="" width="38" height="38" />
            <span><span className="brand-name">Ashish Barjatya</span><span className="brand-sub">Associates · Indore</span></span>
          </a>
          <a className="est-call" href={`tel:+${PHONE_RAW}`}><PhoneIcon />{PHONE}</a>
        </div>
      </header>

      {/* Hero */}
      <section className="est-hero">
        <div className="wrap est-hero-in">
          <div className="est-hero-copy">
            <span className="est-badge">{v.status}</span>
            <span className="label" style={{ marginTop: 16 }}>Villas</span>
            <h1>{v.name}</h1>
            <p className="est-loc"><PinIcon />{v.location}</p>
            <p className="lede">{v.intro}</p>
            <div className="est-offer">{v.offerings.map((o) => <span key={o}>{o}</span>)}</div>
            <div className="est-facts">
              {v.facts.map(([k, val]) => <div key={k}><small>{k}</small><b>{val}</b></div>)}
            </div>
            <div className="est-cta">
              <Explore />
              <a className="btn btn-wa" href={`tel:+${PHONE_RAW}`}><PhoneIcon />Call {PHONE}</a>
            </div>
          </div>
          <div className="est-hero-img"><img src={img(v.hero)} alt="A modern two-storey villa lit up at dusk (illustrative)" /></div>
        </div>
      </section>

      {/* Villa groups */}
      <section className="sec tint">
        <div className="wrap">
          <div className="sec-head"><span className="label">Available villas</span><h2>Choose how you want to move in</h2>
            <p className="lede">A few of the villas in our album right now. Open the album for photos, floor plans and current availability.</p></div>
          <div className="est-amen">
            {v.groups.map((g) => (
              <div className="est-amen-card" key={g.title}>
                <h3>{g.title}</h3>
                <p><b>{g.where}</b></p>
                {g.items.map((i) => <p key={i}>{i}</p>)}
              </div>
            ))}
          </div>
          <div className="est-cta" style={{ marginTop: 28 }}><Explore /></div>
        </div>
      </section>

      {/* Gallery */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><span className="label">Gallery</span><h2>Villas we work with</h2></div>
          <div className="est-gallery">
            {v.gallery.map((g) => <figure key={g.src}><img src={img(g.src)} alt={g.cap} loading="lazy" /><figcaption>{g.cap}</figcaption></figure>)}
          </div>
        </div>
      </section>

      {/* Plot + construction features */}
      <section className="sec tint">
        <div className="wrap">
          <div className="sec-head"><span className="label">Plot + construction</span><h2>Build a villa your way</h2>
            <p className="lede">On a plot of your choice, we plan the home around your family. Features you can ask for:</p></div>
          <div className="est-feat-grid">{VILLA_FEATURES.map(([h, d]) => <div key={h}><b>{h}</b><p>{d}</p></div>)}</div>
          <p className="est-note">Illustrative designs. Options depend on plot size, setbacks, structural review and approvals. Prices and specifications are indicative and subject to change before booking.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="est-cta-band">
        <div className="wrap">
          <h2>Ready to see a villa?</h2>
          <p>Browse the full villa album, or tell us your budget and we’ll shortlist villas worth visiting.</p>
          <div className="est-cta">
            <Explore />
            <a className="btn btn-wa" href={wa(v.wa)} target="_blank" rel="noopener"><WaIcon />WhatsApp us</a>
            <a className="link" href="/" onClick={toHome}>Back to home</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
