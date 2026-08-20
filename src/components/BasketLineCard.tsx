import { useTranslation } from 'react-i18next'
import type { CartItem } from '../context/cart-context'
import { useCart } from '../context/useCart'
import { cartImageSlot, cartLineDetail } from '../utils/cartLineDetail'
import { formatPrice } from '../utils/currency'
import ImageSlot from './ImageSlot'
import './BasketLineCard.css'

function BasketLineCard({ item }: { item: CartItem }) {
  const { t, i18n } = useTranslation()
  const { removeItem, updateQuantity } = useCart()
  const { title, detail } = cartLineDetail(item, t)
  const lineTotalCents = item.unitPriceCents * item.quantity

  return (
    <article className="basket-line-card">
      <ImageSlot slotId={cartImageSlot(item)} label={title} className="basket-line-image" />

      <div className="basket-line-info">
        <h3>{title}</h3>
        {detail && <p className="basket-line-detail">{detail}</p>}
      </div>

      <div className="basket-line-price">
        <span className="basket-line-total">{formatPrice(lineTotalCents, i18n.language)}</span>
        {item.quantity > 1 && (
          <span className="basket-line-unit">
            {t('basket.unitPrice', { price: formatPrice(item.unitPriceCents, i18n.language) })}
          </span>
        )}
        <div className="stepper">
          <button
            type="button"
            className="stepper-button"
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
          >
            −
          </button>
          <span className="stepper-value">{item.quantity}</span>
          <button
            type="button"
            className="stepper-button"
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
          >
            +
          </button>
        </div>
      </div>

      <button
        type="button"
        className="basket-line-remove"
        aria-label={t('basket.remove')}
        onClick={() => removeItem(item.id)}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="4" y1="4" x2="20" y2="20" />
          <line x1="20" y1="4" x2="4" y2="20" />
        </svg>
      </button>
    </article>
  )
}

export default BasketLineCard
