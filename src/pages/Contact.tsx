import { Helmet } from 'react-helmet-async'
import { Phone, Clock, Globe, Star, ExternalLink, MapPin } from 'lucide-react'
import data from '../data/portfolio.json'

const p = data

function parseHour(h: string) {
  const m = h.match(/^([A-Za-z]+)(.+)$/)
  return m ? { day: m[1], time: m[2] } : { day: h, time: '' }
}

const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const today = DAYS[new Date().getDay()]

export default function Contact() {
  const hours = p.hours.map(parseHour)

  return (
    <>
      <Helmet>
        <title>Contact — {p.name}</title>
        <meta name="description" content={`Contact BRM Details. Call ${p.phone} or book online. Mobile detailing in Orange County, CA.`} />
      </Helmet>

      {/* Header */}
      <section className="page bg-grid page-header">
        <div className="glow-accent-top" />
        <div className="container relative z-10">
          <div className="label mb-4">Get In Touch</div>
          <h1 className="services-title">
            Contact <span className="gradient-red">Us</span>
          </h1>
          <p className="text-mist text-base max-w-lg">
            Ready to book? Call us, or use the online booking system. We serve all of Orange County — fully mobile.
          </p>
        </div>
      </section>

      <section className="section-lg">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-8">

            {/* Left: Contact cards */}
            <div className="flex flex-col gap-4">

              {/* Phone */}
              <a href={`tel:${p.phone}`} className="service-card contact-phone-card block no-underline p-8">
                <div className="flex items-center gap-4">
                  <div className="icon-box-solid"><Phone size={24} /></div>
                  <div>
                    <div className="label mb-1">Call or Text</div>
                    <div className="font-display text-chrome contact-phone-num">{p.phone}</div>
                    <div className="text-mist text-sm mt-1">Tap to call directly</div>
                  </div>
                </div>
              </a>

              {/* Book online */}
              <a href={p.website} target="_blank" rel="noopener noreferrer" className="service-card block no-underline p-8">
                <div className="flex items-center gap-4">
                  <div className="icon-box"><Globe size={24} /></div>
                  <div className="flex-1">
                    <div className="label mb-1">Online Booking</div>
                    <div className="font-display text-chrome contact-book-title">Book Online</div>
                    <div className="text-mist text-sm mt-1">Schedule instantly at booking.getdetaild.com</div>
                  </div>
                  <ExternalLink size={17} color="var(--dust)" />
                </div>
              </a>

              {/* Service area */}
              <div className="card p-8">
                <div className="flex items-start gap-4">
                  <div className="icon-box"><MapPin size={22} /></div>
                  <div>
                    <div className="label mb-1">Service Area</div>
                    <div className="font-display text-chrome contact-area-title">Orange County, CA</div>
                    <p className="text-mist text-sm">
                      Fully mobile — we travel to your home, office, or any convenient location across OC. No need to drive to a shop.
                    </p>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="card contact-rating-card p-6">
                <div className="flex items-center gap-4">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#fbbf24" color="#fbbf24" />)}
                  </div>
                  <span className="font-display text-chrome contact-rating-num">{p.rating}</span>
                  <span className="text-mist text-sm">from {p.reviewCount} reviews</span>
                </div>
              </div>
            </div>

            {/* Right: Hours */}
            <div className="card p-9 self-start">
              <div className="flex items-center gap-3 mb-6">
                <div className="icon-box"><Clock size={20} /></div>
                <h3 className="font-display text-chrome contact-hours-title">Business Hours</h3>
              </div>
              <div className="flex flex-col gap-1">
                {hours.map((h, i) => {
                  const isToday = h.day === today
                  return (
                    <div key={i} className={`hours-row${isToday ? ' today' : ''}`}>
                      <div className="flex items-center gap-2">
                        {isToday && <span className="dot-live" />}
                        <span>
                          {h.day}
                          {isToday && <span className="today-badge">Today</span>}
                        </span>
                      </div>
                      <span className="hours-time">{h.time}</span>
                    </div>
                  )
                })}
              </div>
              <div className="hours-footer">
                Open 7 days · Mobile service · OC Area
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
