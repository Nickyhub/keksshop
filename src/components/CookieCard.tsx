import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { cookiePriceCents, type Cookie, type WeightId } from '../data/cookies'
import { useCart } from '../context/useCart'
import { formatPrice } from '../utils/currency'
import ImageSlot from './ImageSlot'

interface CookieCardProps {
  cookie: Cookie
  onImageClick: (slotId: string) => void
}

function CookieCard({ cookie, onImageClick }: CookieCardProps) {
  const { t, i18n } = useTranslation()
  const { addItem } = useCart()
  const [weight, setWeight] = useState<WeightId>('100g')
  const [qty, setQty] = useState(1)
  const [justAdded, setJustAdded] = useState(false)

  const priceCents = cookiePriceCents(cookie.id, weight)

  function handleAdd() {
    addItem({ kind: 'single', cookieId: cookie.id, weight, quantity: qty, unitPriceCents: priceCents })
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1500)
  }

  return (
    <article className="cookie-card">
      <ImageSlot
        slotId={`product-${cookie.id}`}
        label={t(`products.cookies.${cookie.id}.name`)}
        className="cookie-card-image"
        onClick={() => onImageClick(`product-${cookie.id}`)}
      />
      <h3>{t(`products.cookies.${cookie.id}.name`)}</h3>
      <p className="cookie-card-blurb">{t(`products.cookies.${cookie.id}.description`)}</p>

      <div className="weight-toggle">
        <button type="button" className={weight === '100g' ? 'active' : ''} onClick={() => setWeight('100g')}>
          100g
        </button>
        <button type="button" className={weight === '200g' ? 'active' : ''} onClick={() => setWeight('200g')}>
          200g
        </button>
      </div>

      <p className="cookie-card-price">{formatPrice(priceCents, i18n.language)}</p>

      <div className="cookie-card-footer">
        <div className="stepper">
          <button type="button" className="stepper-button" onClick={() => setQty((q) => Math.max(1, q - 1))}>
            −
          </button>
          <span className="stepper-value">{qty}</span>
          <button type="button" className="stepper-button" onClick={() => setQty((q) => q + 1)}>
            +
          </button>
        </div>
        <button type="button" className="add-to-basket-button" onClick={handleAdd}>
          {justAdded ? '✓' : t('common.addToBasket')}
        </button>
      </div>
    </article>
  )
}

export default CookieCard
