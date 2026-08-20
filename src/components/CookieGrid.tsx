import { cookies } from '../data/cookies'
import CookieCard from './CookieCard'

interface CookieGridProps {
  onImageClick: (slotId: string) => void
}

function CookieGrid({ onImageClick }: CookieGridProps) {
  return (
    <div className="cookie-grid">
      {cookies.map((cookie) => (
        <CookieCard key={cookie.id} cookie={cookie} onImageClick={onImageClick} />
      ))}
    </div>
  )
}

export default CookieGrid
