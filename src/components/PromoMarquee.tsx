import { useTranslation } from 'react-i18next'
import './PromoMarquee.css'

function PromoMarquee() {
  const { t } = useTranslation()
  const offers = t('products.marquee', { returnObjects: true }) as string[]
  const looped = [...offers, ...offers]

  return (
    <div className="promo-marquee">
      <div className="promo-marquee-track">
        {looped.map((offer, i) => (
          <span key={i} className="promo-marquee-item">
            <span className="promo-marquee-star" aria-hidden="true">
              ✦
            </span>
            {offer}
          </span>
        ))}
      </div>
    </div>
  )
}

export default PromoMarquee
