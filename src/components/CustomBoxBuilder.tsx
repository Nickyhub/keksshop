import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { cookies, cookiePriceCents, type CookieId, type WeightId } from '../data/cookies'
import { CUSTOM_BOX_SIZE, custom12PriceCents, custom12Total, type CustomBoxCounts } from '../data/customCookieBox'
import { useCart } from '../context/useCart'
import { formatPrice } from '../utils/currency'
import ImageSlot from './ImageSlot'

interface CustomBoxBuilderProps {
  onImageClick: (slotId: string) => void
}

function CustomBoxBuilder({ onImageClick }: CustomBoxBuilderProps) {
  const { t, i18n } = useTranslation()
  const { addItem } = useCart()
  const [counts, setCounts] = useState<CustomBoxCounts>({})
  const [weight, setWeight] = useState<WeightId>('100g')

  const total = custom12Total(counts)
  const priceCents = custom12PriceCents(counts, weight)
  const ready = total === CUSTOM_BOX_SIZE

  function changeQty(id: CookieId, change: number) {
    setCounts((current) => {
      if (change > 0 && custom12Total(current) >= CUSTOM_BOX_SIZE) return current
      const next = Math.max(0, (current[id] ?? 0) + change)
      return { ...current, [id]: next }
    })
  }

  function handleAdd() {
    if (!ready) return
    addItem({ kind: 'custom12', counts, weight, quantity: 1, unitPriceCents: priceCents })
    setCounts({})
  }

  return (
    <article className="box-card custom-box-card">
      <ImageSlot
        slotId="box-custom12"
        label={t('products.custom12Title')}
        className="box-card-image"
        onClick={() => onImageClick('box-custom12')}
      />
      <div className="box-card-body">
        <div className="weight-toggle">
          <button type="button" className={weight === '100g' ? 'active' : ''} onClick={() => setWeight('100g')}>
            100g
          </button>
          <button type="button" className={weight === '200g' ? 'active' : ''} onClick={() => setWeight('200g')}>
            200g
          </button>
        </div>

        <div className="custom12-rows">
          {cookies.map((cookie) => (
            <div key={cookie.id} className="custom12-row">
              <span className="custom12-row-name">{t(`products.cookies.${cookie.id}.name`)}</span>
              <span className="custom12-row-price">{formatPrice(cookiePriceCents(cookie.id, weight), i18n.language)}</span>
              <div className="stepper">
                <button type="button" className="stepper-button" onClick={() => changeQty(cookie.id, -1)}>
                  −
                </button>
                <span className="stepper-value">{counts[cookie.id] ?? 0}</span>
                <button type="button" className="stepper-button" onClick={() => changeQty(cookie.id, 1)}>
                  +
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="box-progress">{t('products.progressLabel', { done: total, total: CUSTOM_BOX_SIZE })}</p>
        <p className="box-price">{formatPrice(priceCents, i18n.language)}</p>
        <button type="button" className="add-to-basket-button" disabled={!ready} onClick={handleAdd}>
          {t('common.addToBasket')}
        </button>
      </div>
    </article>
  )
}

export default CustomBoxBuilder
