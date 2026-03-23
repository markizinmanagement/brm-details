import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Star, Sparkles, Shield, Zap, Award, CheckCircle, ArrowRight, Phone, MapPin } from 'lucide-react'
import data from '../data/portfolio.json'

const p = data

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold })
    obs.observe(el); return () => obs.disconnect()
  }, [threshold])
  return { ref, vis }
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, vis } = useInView()
  return (
    <div
      ref={ref}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? 'translateY(0)' : 'translateY(26px)',
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0)
  const { ref, vis } = useInView(0.4)
  useEffect(() => {
    if (!vis) return
    const dur = 1400; const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / dur, 1)
      const ease = 1 - Math.pow(1 - t, 3)
      setVal(Math.round(ease * to))
      if (t < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [vis, to])
  return <span ref={ref}>{val}{suffix}</span>
}

const SERVICES = [
  { icon: Zap,      title: 'Headlight Restoration', tag: '3-Year Protection',  body: 'UV-damaged, yellowed lenses sanded back to crystal clarity with our lasting UV sealant coat.' },
  { icon: Sparkles, title: 'Full Detail',            tag: 'Inside & Out',       body: 'Complete interior + exterior treatment. Clay bar, polish, wax, vacuum, shampoo — showroom ready.' },
  { icon: Shield,   title: 'Exterior Detail',        tag: 'Paint Protection',   body: 'Multi-stage wash, clay bar, polish, and sealant for brilliant, fully protected paint.' },
  { icon: Award,    title: 'Interior Detail',        tag: 'Deep Sanitize',      body: 'Full vacuum, upholstery shampoo, steam sanitize, deodorize, and dashboard dressing.' },
]

const STATS = [
  { val: Number(p.reviewCount), suf: '+', label: 'Happy Clients' },
  { val: 50,                    suf: '+', label: 'Perfect Reviews' },
  { val: 3,                     suf: 'yr', label: 'Headlight Warranty' },
  { val: 7,                     suf: '/7', label: 'Days Open' },
]

const VALID = p.photoUrls.filter(u => u.startsWith('https://lh3.googleusercontent.com/') && !u.includes('batchexecute'))
const FEATURED_REVIEWS = p.reviews.filter(r => r.text.length > 60).slice(0, 3)

export default function Home() {
  return (
    <>
      <Helmet>
        <title>{p.name} — Mobile Car Detailing & Headlight Restoration | OC</title>
        <meta name="description" content="BRM Details — 5-star mobile car detailing and headlight restoration in Orange County, CA. We come to you. Book online today." />
      </Helmet>

      {/* HERO */}
      <section className="page bg-grid hero-section">
        <div className="glow-hero" />
        <div className="glow-accent" />
        <div className="hero-slash hidden lg:block" />

        <div className="container hero-content">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Left */}
            <div className="hero-animate">
              <div className="badge-red mb-6">
                <div className="dot-live" />
                <MapPin size={10} />
                Orange County · Mobile Service
              </div>

              <h1 className="mb-2">
                <span className="gradient-red hero-title-brm">BRM</span>
                <span className="text-chrome hero-title-details">DETAILS</span>
              </h1>

              <div className="divider-red my-6" />

              <p className="text-mist text-base leading-relaxed max-w-lg mb-8">
                Premium mobile car detailing and headlight restoration delivered right to your door — anywhere in{' '}
                <strong className="text-chrome">Orange County</strong>.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {['Mobile Service', 'Open 7 Days', '5★ Rated', '3yr Headlight Guarantee'].map(f => (
                  <span key={f} className="font-ui text-mist text-xs tracking-widest uppercase px-3 py-1 border-bright">
                    {f}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 mb-8">
                <a href={p.website} target="_blank" rel="noopener noreferrer" className="btn-red text-base px-9 py-4">
                  <Phone size={16} />
                  <span>Book Online</span>
                  <ArrowRight size={15} />
                </a>
                <a href={`tel:${p.phone}`} className="btn-ghost">
                  <Phone size={15} />
                  <span>{p.phone}</span>
                </a>
              </div>

              <div className="flex items-center gap-3">
                <div className="stars">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#fbbf24" color="#fbbf24" />)}
                </div>
                <span className="font-display text-chrome text-2xl">{p.rating}</span>
                <span className="text-mist text-sm">· {p.reviewCount} Google Reviews</span>
              </div>
            </div>

            {/* Right: photo mosaic */}
            <div className="hero-mosaic hidden lg:block">
              <div className="grid grid-cols-2 gap-3">
                {VALID.slice(0,2).map((url, i) => (
                  <div key={i} className={`gallery-item ${i === 0 ? 'h-gallery-xl' : 'h-gallery-lg mt-gallery'}`}>
                    <img src={url} alt={`BRM work ${i+1}`} className="w-full h-full object-cover block" loading="eager" />
                  </div>
                ))}
                {VALID.slice(2,3).map((url, i) => (
                  <div key={i} className="gallery-item col-span-2 h-gallery-sm">
                    <img src={url} alt="BRM detail" className="w-full h-full object-cover block" loading="eager" />
                  </div>
                ))}
              </div>
              <div className="float-badge float-badge-left card">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle size={16} color="var(--red)" />
                  <span className="font-ui text-chrome font-semibold tracking-wide">3-Year UV Protection</span>
                </div>
              </div>
              <div className="float-badge-delay float-badge-right card">
                <div className="flex items-center gap-2">
                  <Star size={13} fill="#fbbf24" color="#fbbf24" />
                  <span className="font-display text-chrome text-xl">{p.rating} Stars</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-fade" />
      </section>

      {/* STATS BAR */}
      <div className="stats-bar">
        <div className="container stats-bar-inner">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((s, i) => (
              <div key={i} className="text-center">
                <div className="gradient-red font-display stat-number">
                  <Counter to={s.val} suffix={s.suf} />
                </div>
                <div className="label text-dust">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <section className="section-lg">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="label mb-3">What We Do</div>
              <h2 className="section-title">
                Premium <span className="gradient-red">Services</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICES.map((s, i) => {
              const Icon = s.icon
              return (
                <Reveal key={i} delay={i * 80}>
                  <div className="service-card h-full p-7">
                    <div className="icon-box mb-5">
                      <Icon size={22} />
                    </div>
                    <div className="font-display text-chrome text-3xl mb-1">{s.title}</div>
                    <div className="label mb-3">{s.tag}</div>
                    <p className="text-mist text-sm leading-relaxed">{s.body}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={200}>
            <div className="mt-10 text-center">
              <Link to="/services" className="btn-ghost inline-flex items-center gap-2">
                <span>View All Services</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* GALLERY PEEK */}
      <section className="section stats-bar">
        <div className="container">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 section-header">
              <div>
                <div className="label mb-3">Our Work</div>
                <h2 className="section-title">Gallery</h2>
              </div>
              <Link to="/gallery" className="nav-link flex items-center gap-2 no-underline">
                All Photos <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {VALID.slice(3, 9).map((url, i) => (
              <Reveal key={i} delay={i * 50}>
                <Link to="/gallery">
                  <div className="gallery-item h-gallery-sm">
                    <img src={url} alt={`Detail ${i}`} className="w-full h-full object-cover block" loading="lazy" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section-lg">
        <div className="container">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 section-header">
              <div>
                <div className="label mb-3">What Clients Say</div>
                <h2 className="section-title">
                  Real <span className="gradient-red">Reviews</span>
                </h2>
              </div>
              <Link to="/reviews" className="nav-link flex items-center gap-2 no-underline">
                All {p.reviewCount} Reviews <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-5">
            {FEATURED_REVIEWS.map((r, i) => (
              <Reveal key={r.id} delay={i * 90}>
                <div className="review-card review-card-inner">
                  <div className="stars mb-4">
                    {[...Array(5)].map((_, j) => <Star key={j} size={13} fill="#fbbf24" color="#fbbf24" />)}
                  </div>
                  <p className="text-mist text-sm leading-loose flex-1 mb-5">
                    "{r.text}"
                  </p>
                  <hr className="hr-subtle mb-4" />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="reviewer-avatar flex items-center justify-center font-display text-white">
                        {r.reviewer.charAt(0)}
                      </div>
                      <div>
                        <div className="text-chrome font-semibold text-sm leading-none">{r.reviewer}</div>
                        <div className="text-dust text-xs mt-0.5">{r.date}</div>
                      </div>
                    </div>
                    <div className="badge-google">Google</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section-lg stats-bar">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div>
                <div className="label mb-3">Why BRM</div>
                <h2 className="section-title mb-6">
                  We Come<br /><span className="gradient-red">To You</span>
                </h2>
                <p className="text-mist text-sm leading-loose mb-8 max-w-lg">
                  No drop-offs. No waiting. BRM Details is fully mobile — we bring professional-grade equipment directly to your home, office, or anywhere in Orange County.
                </p>
                <div className="flex flex-col gap-3 mb-8">
                  {[
                    'Open 7 days a week, 8AM–6PM',
                    'Headlight restoration lasts up to 3 years',
                    `5.0 stars across ${p.reviewCount} verified Google reviews`,
                    'Fully mobile — we come to you anywhere in OC',
                  ].map((t, i) => (
                    <div key={i} className="check-item">
                      <CheckCircle size={15} />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href={p.website} target="_blank" rel="noopener noreferrer" className="btn-red">
                    <span>Book a Detail</span>
                    <ArrowRight size={15} />
                  </a>
                  <Link to="/contact" className="btn-ghost">Contact Us</Link>
                </div>
              </div>
            </Reveal>
            <div className="grid grid-cols-2 gap-3">
              {VALID.slice(9, 13).map((url, i) => (
                <Reveal key={i} delay={i * 80}>
                  <div className="gallery-item h-gallery-md">
                    <img src={url} alt={`Detail ${i}`} className="w-full h-full object-cover block" loading="lazy" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta-band py-20">
        <div className="container text-center relative z-10">
          <Reveal>
            <div className="label mb-4">Ready?</div>
            <h2 className="cta-title mb-5">
              Ready for a <span className="gradient-red">Flawless</span> Finish?
            </h2>
            <p className="text-mist text-base mb-10">
              Book online or call — we'll come to you.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={p.website} target="_blank" rel="noopener noreferrer" className="btn-red justify-center text-base px-10 py-4">
                <Phone size={17} />
                <span>Book Online Now</span>
              </a>
              <a href={`tel:${p.phone}`} className="btn-ghost justify-center">
                <Phone size={16} />
                <span>{p.phone}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
