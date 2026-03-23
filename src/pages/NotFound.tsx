import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Helmet><title>404 — Page Not Found | BRM Details</title></Helmet>
      <section className="page bg-grid not-found-section">
        <div className="not-found-glow" />
        <div className="container relative z-10">
          <div className="gradient-red font-display not-found-title">404</div>
          <h2 className="font-display text-chrome not-found-heading">Page Not Found</h2>
          <p className="text-mist text-sm mb-10 max-w-xs mx-auto">
            Looks like this page took a detour. Head back home and we'll get you sorted.
          </p>
          <Link to="/" className="btn-red inline-flex">
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>
    </>
  )
}
