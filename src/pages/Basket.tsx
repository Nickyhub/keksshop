import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/useCart'
import { formatPrice } from '../utils/currency'
import BasketLineCard from '../components/BasketLineCard'
import './Basket.css'

function Basket() {
  const { t, i18n } = useTranslation()
  const { items, subtotalCents } = useCart()
  const navigate = useNavigate()

  if (items.length === 0) {
    return (
      <div className="basket-page basket-empty">
        <p>{t('basket.empty')}</p>
        <Link to="/products" className="add-to-basket-button">
          {t('basket.backToProducts')}
        </Link>
      </div>
    )
  }

  return (
    <div className="basket-page">
      <h1>{t('basket.title')}</h1>

      <div className="basket-list">
        {items.map((item) => (
          <BasketLineCard key={item.id} item={item} />
        ))}
      </div>

      <div className="basket-summary">
        <span className="basket-subtotal-label">{t('basket.subtotal')}</span>
        <span className="basket-subtotal-value">{formatPrice(subtotalCents, i18n.language)}</span>
      </div>
      <button
        type="button"
        className="add-to-basket-button basket-checkout-button"
        onClick={() => navigate('/checkout')}
      >
        {t('basket.checkout')}
      </button>
    </div>
  )
}

export default Basket
