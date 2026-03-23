import { useState, useEffect, useCallback } from 'react'
import { Helmet } from 'react-helmet-async'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import data from '../data/portfolio.json'

const VALID = data.photoUrls.filter(u => u.startsWith('https://lh3.googleusercontent.com/') && !u.includes('batchexecute'))

export default function Gallery() {
  const [lb, setLb] = useState<number | null>(null)

  const prev = useCallback(() => setLb(i => i === null ? null : (i - 1 + VALID.length) % VALID.length), [])
  const next = useCallback(() => setLb(i => i === null ? null : (i + 1) % VALID.length), [])

  useEffect(() => {
    if (lb === null) return
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'Escape') setLb(null)
    }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [lb, prev, next])

  useEffect(() => {
    document.body.style.overflow = lb !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lb])

  return (
    <>
      <Helmet>
        <title>Gallery — {data.name}</title>
        <meta name="description" content="View photos of BRM Details mobile car detailing and headlight restoration work in Orange County, CA." />
      </Helmet>

      {/* Header */}
      <section className="page bg-grid page-header">
        <div className="glow-hero" />
        <div className="container relative z-10">
          <div className="label mb-4">Our Work</div>
          <h1 className="services-title">
            Photo <span className="gradient-red">Gallery</span>
          </h1>
          <p className="text-mist text-base">
            {VALID.length} real photos from real clients across Orange County. Click any image to view full-size.
          </p>
        </div>
      </section>

      {/* Masonry */}
      <section className="section-lg">
        <div className="container">
          <div className="masonry-grid md:columns-3 lg:columns-4">
            {VALID.map((url, i) => (
              <div key={i} className="gallery-item masonry-item" onClick={() => setLb(i)}>
                <img src={url} alt={`BRM Details work ${i + 1}`} className="w-full block" loading="lazy" />
                <div className="gallery-overlay">
                  <div className="gallery-zoom-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <circle cx="11" cy="11" r="8"/>
                      <path d="m21 21-4.35-4.35"/>
                      <line x1="11" y1="8" x2="11" y2="14"/>
                      <line x1="8" y1="11" x2="14" y2="11"/>
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lb !== null && (
        <div className="lightbox" onClick={() => setLb(null)}>
          <button className="btn-ghost lightbox-close" onClick={() => setLb(null)}>
            <X size={20} />
          </button>
          <div className="font-ui text-dust lightbox-counter">
            {lb + 1} / {VALID.length}
          </div>
          <button className="lightbox-btn lightbox-prev" onClick={e => { e.stopPropagation(); prev() }}>
            <ChevronLeft size={26} />
          </button>
          <button className="lightbox-btn lightbox-next" onClick={e => { e.stopPropagation(); next() }}>
            <ChevronRight size={26} />
          </button>
          <div className="lightbox-inner" onClick={e => e.stopPropagation()}>
            <img src={VALID[lb]} alt={`BRM Details ${lb + 1}`} className="lightbox-img" />
            <div className="font-ui text-dust lightbox-hint">
              ← → to navigate · ESC to close
            </div>
          </div>
        </div>
      )}
    </>
  )
}
