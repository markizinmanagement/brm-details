import { Phone } from 'lucide-react'
import data from '../data/portfolio.json'

export default function BookingCTA() {
  return (
    <div className="sticky-cta">
      <a href={data.website} target="_blank" rel="noopener noreferrer" className="btn-red sticky-cta-shadow">
        <Phone size={16} />
        <span>Book Now</span>
      </a>
    </div>
  )
}
