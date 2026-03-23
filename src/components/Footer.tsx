import { Link } from 'react-router-dom'
import { Phone, Clock, Star, ExternalLink } from 'lucide-react'
import data from '../data/portfolio.json'

const p = data

function parseHour(h: string) {
  const m = h.match(/^([A-Za-z]+)(.+)$/)
  return m ? { day: m[1], time: m[2] } : { day: h, time: '' }
}

export default function Footer() {
  const hours = p.hours.map(parseHour)

  return (
    <footer className="footer-main">
      {/* CTA strip */}
      <div className="cta-band py-10">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-display text-chrome text-3xl">Ready for a Flawless Finish?</div>
            <p className="text-mist text-sm mt-1">Mobile detailing — we come to you, anywhere in OC</p>
          </div>
          <a href={p.website} target="_blank" rel="noopener noreferrer" className="btn-red whitespace-nowrap">
            <ExternalLink size={15} />
            <span>Book Online</span>
          </a>
        </div>
      </div>

      {/* Main */}
      <div className="container py-12 px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4 no-underline">
              <div className="footer-logo-mark flex items-center justify-center font-display text-white">
                BRM
              </div>
              <span className="font-display text-chrome text-lg">{p.name}</span>
            </Link>
            <p className="text-mist text-sm leading-relaxed mb-4">
              Premium mobile car detailing and headlight restoration in Orange County, CA.
            </p>
            <div className="stars flex items-center gap-2">
              {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#fbbf24" color="#fbbf24" />)}
              <span className="text-chrome font-semibold text-sm">{p.rating}</span>
              <span className="text-mist text-sm">({p.reviewCount})</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <div className="label mb-4">Quick Links</div>
            <div className="flex flex-col gap-2">
              {[['Services', '/services'], ['Gallery', '/gallery'], ['Reviews', '/reviews'], ['Contact', '/contact']].map(([l, t]) => (
                <Link key={t} to={t} className="nav-link w-fit no-underline">{l}</Link>
              ))}
            </div>
          </div>

          {/* Hours */}
          <div>
            <div className="label mb-4">Hours & Contact</div>
            <div className="flex flex-col gap-1 mb-4">
              {hours.slice(0, 5).map((h, i) => (
                <div key={i} className="flex justify-between text-mist font-ui text-xs gap-4">
                  <span>{h.day}</span><span>{h.time}</span>
                </div>
              ))}
              <p className="text-xs mt-1 text-dust-var">Open 7 days a week</p>
            </div>
            <a href={`tel:${p.phone}`} className="check-item no-underline mb-2">
              <Phone size={14} color="var(--red)" />
              <span>{p.phone}</span>
            </a>
            <div className="check-item">
              <Clock size={13} color="var(--dust)" />
              <span className="text-xs text-dust-var">8AM–6PM daily</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} {p.name}. All rights reserved. · Orange County, CA
      </div>
    </footer>
  )
}
