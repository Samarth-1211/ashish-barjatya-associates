import { img } from '../data'
import { VILLAS as v } from '../villas'
import { navigate } from '../nav'
import { ArrowIcon } from './Icons'

// Home-page card for the Villas page, shown right after the Omaxe City Centre card.
export default function FeaturedVillas() {
  const open = (ev) => { ev.preventDefault(); navigate(v.path) }
  return (
    <section className="sec" id="villas">
      <div className="wrap">
        <div className="sec-head"><span className="label">Villas</span><h2>{v.name}</h2></div>
        <a className="feat" href={v.path} onClick={open} aria-label="View villas in Indore">
          <div className="feat-img"><img src={img(v.hero)} alt="A modern two-storey villa lit up at dusk (illustrative)" loading="lazy" /></div>
          <div className="feat-body">
            <span className="feat-badge">{v.status}</span>
            <h3>Ready, finishing-stage &amp; plot + construction villas</h3>
            <p>3 and 4 BHK independent villas in Omaxe City 1 and Godrej’s estates — move in now, or plan a home on your own plot with us.</p>
            <span className="btn btn-primary">View villas <span className="btn-arrow"><ArrowIcon /></span></span>
          </div>
        </a>
      </div>
    </section>
  )
}
