import { Helmet } from 'react-helmet-async'
import { Sparkles, Shield, Zap, Award, CheckCircle, Phone, ArrowRight, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import data from '../data/portfolio.json'

const p = data

const SERVICES = [
  {
    icon: Zap, title: 'Headlight Restoration', tag: 'Most Popular', duration: '45–90 min',
    desc: 'Yellowed, oxidized, or foggy headlights drastically reduce visibility. Our restoration sands down oxidation layers, polishes to optical clarity, then applies a UV sealant coating that protects for up to 3 years.',
    includes: ['Multi-stage wet sanding', 'Machine polishing to clarity', 'UV protective sealant coating', '3-year longevity guarantee', 'Before & after photos'],
    featured: true,
  },
  {
    icon: Sparkles, title: 'Full Detail Package', tag: 'Complete Treatment', duration: '4–6 hours',
    desc: 'Our signature full-car detail covers every surface inside and out — clay bar, paint correction, wax/sealant, deep interior clean. Showroom fresh guaranteed.',
    includes: ['Exterior hand wash & dry', 'Clay bar decontamination', 'Machine polish & wax', 'Interior vacuum & shampoo', 'Leather/upholstery cleaning', 'Dashboard & trim dressing'],
    featured: false,
  },
  {
    icon: Shield, title: 'Exterior Detail', tag: 'Paint Protection', duration: '2–3 hours',
    desc: 'Multi-stage decontamination and polishing followed by a durable wax or sealant layer that repels water, UV rays, and road grime.',
    includes: ['Pre-rinse & hand wash', 'Clay bar decontamination', 'One-step machine polish', 'Carnauba wax or sealant', 'Tire dressing & trim'],
    featured: false,
  },
  {
    icon: Award, title: 'Interior Detail', tag: 'Deep Sanitize', duration: '2–4 hours',
    desc: 'Eliminate odors, allergens, and grime with our comprehensive interior service. Steam cleaning, leather conditioning, carpet shampoo — every inch gets attention.',
    includes: ['Full vacuum & carpet shampoo', 'Leather clean & condition', 'Dashboard & console detail', 'Vent & crevice cleaning', 'Odor elimination treatment'],
    featured: false,
  },
]

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Services — {p.name}</title>
        <meta name="description" content="BRM Details services: headlight restoration, full detail, exterior and interior car detailing in Orange County, CA." />
      </Helmet>

      {/* Header */}
      <section className="page bg-grid page-header">
        <div className="glow-hero" />
        <div className="container relative z-10">
          <div className="label mb-4">What We Offer</div>
          <h1 className="services-title">
            Our <span className="gradient-red">Services</span>
          </h1>
          <p className="text-mist text-base max-w-lg">
            Every service is performed on-site at your location. We bring professional equipment and premium products — you bring your vehicle.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="section-lg">
        <div className="container flex flex-col gap-5">
          {SERVICES.map((s, i) => {
            const Icon = s.icon
            return (
              <div
                key={i}
                className={`service-card overflow-hidden${s.featured ? ' service-featured' : ''}`}
              >
                <div className="grid lg:grid-cols-5">
                  {/* Main content */}
                  <div className="lg:col-span-3 service-card-body">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={s.featured ? 'icon-box-solid' : 'icon-box'}>
                        <Icon size={24} />
                      </div>
                      <div>
                        {s.featured
                          ? <span className="tag-featured label">{s.tag}</span>
                          : <div className="label mb-1">{s.tag}</div>}
                        <h3 className="font-display text-chrome text-4xl">{s.title}</h3>
                      </div>
                    </div>
                    <p className="text-mist text-sm leading-relaxed">{s.desc}</p>
                  </div>

                  {/* Includes */}
                  <div className="lg:col-span-2 service-includes">
                    <div className="label mb-4 text-dust">Includes</div>
                    <div className="flex flex-col gap-2.5 mb-6">
                      {s.includes.map((item, j) => (
                        <div key={j} className="check-item">
                          <CheckCircle size={13} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between mb-4 text-xs font-ui tracking-wide text-dust-var">
                      <span>Est. Time</span>
                      <span className="flex items-center gap-1 text-silver"><Clock size={12} /> {s.duration}</span>
                    </div>
                    <a href={p.website} target="_blank" rel="noopener noreferrer" className="btn-red clip-none w-full justify-center">
                      <Phone size={14} />
                      <span>Book This Service</span>
                    </a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band py-18">
        <div className="container text-center relative z-10">
          <h2 className="section-title mb-4">Not Sure Which Service?</h2>
          <p className="text-mist text-sm mb-8">Call us and we'll recommend the best option for your vehicle and budget.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${p.phone}`} className="btn-red justify-center text-base">
              <Phone size={16} /><span>{p.phone}</span>
            </a>
            <Link to="/reviews" className="btn-ghost justify-center">
              Read Reviews <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
