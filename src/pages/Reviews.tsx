import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Star, ThumbsUp, MessageSquare, ExternalLink } from 'lucide-react'
import data from '../data/portfolio.json'

const p = data

const DISTRIB = [5,4,3,2,1].map(n => ({
  stars: n,
  count: p.reviews.filter(r => Number(r.stars) === n).length,
}))
const MAX_COUNT = Math.max(...DISTRIB.map(d => d.count))

export default function Reviews() {
  const [showAll, setShowAll] = useState(false)
  const filtered = p.reviews.filter(r => r.text.trim().length > 0)
  const displayed = showAll ? filtered : filtered.slice(0, 9)

  return (
    <>
      <Helmet>
        <title>Reviews — {p.name}</title>
        <meta name="description" content={`${p.reviewCount} 5-star Google reviews for BRM Details mobile car detailing in Orange County, CA.`} />
      </Helmet>

      {/* Header */}
      <section className="page bg-grid page-header">
        <div className="glow-top-right" />
        <div className="container relative z-10">
          <div className="label mb-4">Client Testimonials</div>
          <h1 className="services-title mb-8">
            Real <span className="gradient-red">Reviews</span>
          </h1>

          {/* Summary cards */}
          <div className="grid sm:grid-cols-2 gap-5 max-w-xl">
            <div className="card review-card-pad">
              <div className="gradient-red font-display rating-number">{p.rating}</div>
              <div className="stars mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} size={15} fill="#fbbf24" color="#fbbf24" />)}
              </div>
              <div className="text-mist text-sm mb-3">{p.reviewCount} Google Reviews</div>
              <a
                href="https://www.google.com/search?q=BRM+Details+Orange+County"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 label no-underline"
              >
                View on Google <ExternalLink size={10} />
              </a>
            </div>
            <div className="card review-card-pad">
              <div className="flex flex-col gap-2">
                {DISTRIB.map(d => (
                  <div key={d.stars} className="flex items-center gap-2 dist-row">
                    <span className="font-ui text-dust dist-star-num">{d.stars}</span>
                    <Star size={10} fill="#fbbf24" color="#fbbf24" className="shrink-0" />
                    <div className="dist-bar">
                      <div
                        className="dist-bar-fill"
                        style={{
                          width: MAX_COUNT > 0 ? `${(d.count / MAX_COUNT) * 100}%` : '0%',
                          background: d.stars === 5 ? 'var(--red)' : 'rgba(220,38,38,0.35)',
                        }}
                      />
                    </div>
                    <span className="font-ui text-dust dist-count">{d.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="section-lg">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayed.map(r => (
              <div key={r.id} className="review-card review-card-pad">
                <div className="stars mb-4">
                  {[...Array(Number(r.stars))].map((_, j) => <Star key={j} size={13} fill="#fbbf24" color="#fbbf24" />)}
                </div>
                <p className="text-mist text-sm leading-relaxed flex-1 mb-4">
                  "{r.text}"
                </p>
                {r.ownerReply && (
                  <div className="owner-reply mb-4">
                    <div className="owner-reply-label">
                      <MessageSquare size={10} />
                      Owner Reply
                    </div>
                    {r.ownerReply.replace(/Response from the owner\s*/gi,'').replace(/\d+\s+(week|month)s?\s+ago\s*/gi,'').trim()}
                  </div>
                )}
                <hr className="hr-subtle mb-4" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="reviewer-avatar flex items-center justify-center font-display text-white">
                      {r.reviewer.charAt(0)}
                    </div>
                    <div>
                      <div className="text-chrome font-semibold reviewer-name">{r.reviewer}</div>
                      <div className="text-dust reviewer-date">{r.date}</div>
                    </div>
                  </div>
                  {r.localGuide && (
                    <div className="flex items-center gap-1 text-dust local-guide">
                      <ThumbsUp size={10} />{r.localGuide.split('·')[0].trim()}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {!showAll && filtered.length > 9 && (
            <div className="mt-12 text-center">
              <button onClick={() => setShowAll(true)} className="btn-red text-base">
                Load All {filtered.length} Reviews
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
