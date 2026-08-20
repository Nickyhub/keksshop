import { useEffect } from 'react'
import { imageManifest } from '../data/imageManifest'
import './Lightbox.css'

export interface LightboxImage {
  slotId: string
  label: string
}

interface LightboxProps {
  images: LightboxImage[]
  activeIndex: number
  onClose: () => void
  onNavigate: (index: number) => void
}

function Lightbox({ images, activeIndex, onClose, onNavigate }: LightboxProps) {
  const count = images.length
  const current = images[activeIndex]

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onNavigate((activeIndex - 1 + count) % count)
      if (event.key === 'ArrowRight') onNavigate((activeIndex + 1) % count)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex, count, onClose, onNavigate])

  if (!current) return null
  const src = imageManifest[current.slotId]
  if (!src) return null

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <button type="button" className="lightbox-close" aria-label="Close" onClick={onClose}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="4" y1="4" x2="20" y2="20" />
          <line x1="20" y1="4" x2="4" y2="20" />
        </svg>
      </button>

      {count > 1 && (
        <button
          type="button"
          className="lightbox-arrow lightbox-arrow-prev"
          aria-label="Previous image"
          onClick={(event) => {
            event.stopPropagation()
            onNavigate((activeIndex - 1 + count) % count)
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      )}

      <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
        <img src={src} alt={current.label} className="lightbox-image" />
        <figcaption className="lightbox-caption">{current.label}</figcaption>
      </figure>

      {count > 1 && (
        <button
          type="button"
          className="lightbox-arrow lightbox-arrow-next"
          aria-label="Next image"
          onClick={(event) => {
            event.stopPropagation()
            onNavigate((activeIndex + 1) % count)
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      )}
    </div>
  )
}

export default Lightbox
