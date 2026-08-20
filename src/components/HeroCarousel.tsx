import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import ImageSlot from './ImageSlot'
import './HeroCarousel.css'

const SLIDE_COUNT = 4

function HeroCarousel() {
  const { t } = useTranslation()
  const [activeSlide, setActiveSlide] = useState(0)

  const goPrev = () => setActiveSlide((current) => (current + SLIDE_COUNT - 1) % SLIDE_COUNT)
  const goNext = () => setActiveSlide((current) => (current + 1) % SLIDE_COUNT)

  return (
    <div className="hero-carousel">
      {Array.from({ length: SLIDE_COUNT }, (_, i) => (
        <div key={i} className="hero-slide" style={{ opacity: i === activeSlide ? 1 : 0, zIndex: i === activeSlide ? 2 : 1 }}>
          <ImageSlot slotId={`hero-banner-${i}`} label={`Hero ${i + 1}`} />
        </div>
      ))}

      <div className="hero-overlay">
        <h1 className="hero-title">{t('home.heroTitle')}</h1>
        <p className="hero-sub">{t('home.heroSub')}</p>
        <div className="hero-ctas">
          <Link to="/products" className="hero-cta hero-cta-primary">
            {t('home.heroCta1')}
          </Link>
          <Link to="/customize" className="hero-cta hero-cta-secondary">
            {t('home.heroCta2')}
          </Link>
        </div>
      </div>

      <button type="button" className="hero-arrow hero-arrow-prev" aria-label="Previous" onClick={goPrev}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button type="button" className="hero-arrow hero-arrow-next" aria-label="Next" onClick={goNext}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      <div className="hero-dots">
        {Array.from({ length: SLIDE_COUNT }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            className={`hero-dot${i === activeSlide ? ' active' : ''}`}
            onClick={() => setActiveSlide(i)}
          />
        ))}
      </div>
    </div>
  )
}

export default HeroCarousel
