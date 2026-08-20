import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { cookies, type CookieId, type WeightId } from '../data/cookies'
import { boxDefs, boxPriceCents, type BoxSize } from '../data/giftBoxes'
import { useCart } from '../context/useCart'
import { formatPrice } from '../utils/currency'
import ImageSlot from './ImageSlot'

interface GiftBoxCardProps {
  size: BoxSize
  onImageClick: (slotId: string) => void
}

function GiftBoxCard({ size, onImageClick }: GiftBoxCardProps) {
  const { t, i18n } = useTranslation()
  const { addItem } = useCart()
  const def = boxDefs[size]
  const [configIndex, setConfigIndex] = useState(0)
  const [cookieIds, setCookieIds] = useState<CookieId[]>([])
  const [weight, setWeight] = useState<WeightId>('100g')

  const config = def.configs[configIndex]
  const priceCents = boxPriceCents(size, configIndex, cookieIds, weight)
  const ready = cookieIds.length === config.kinds

  function selectConfig(idx: number) {
    setConfigIndex(idx)
    setCookieIds([])
  }

  function toggleCookie(id: CookieId) {
    setCookieIds((current) => {
      if (current.includes(id)) return current.filter((c) => c !== id)
      if (current.length >= config.kinds) return current
      return [...current, id]
    })
  }

  function handleAdd() {
    if (!ready) return
    addItem({ kind: 'box', boxSize: size, configIndex, cookieIds, weight, quantity: 1, unitPriceCents: priceCents })
    setCookieIds([])
  }

  return (
    <article className="box-card">
      <ImageSlot
        slotId={`box-${size}`}
        label={t('products.boxUnitLabel', { size })}
        className="box-card-image"
        onClick={() => onImageClick(`box-${size}`)}
      />
      <div className="box-card-body">
        <h3>{t('products.boxUnitLabel', { size })}</h3>

        <div className="weight-toggle">
          <button type="button" className={weight === '100g' ? 'active' : ''} onClick={() => setWeight('100g')}>
            100g
          </button>
          <button type="button" className={weight === '200g' ? 'active' : ''} onClick={() => setWeight('200g')}>
            200g
          </button>
        </div>

        <div className="config-pills">
          {def.configs.map((cfg, idx) => (
            <button
              key={idx}
              type="button"
              className={idx === configIndex ? 'active' : ''}
              onClick={() => selectConfig(idx)}
            >
              {t('products.configLabel', { kinds: cfg.kinds, per: cfg.per })}
            </button>
          ))}
        </div>

        <div className="box-pick-grid">
          {cookies.map((cookie) => {
            const selected = cookieIds.includes(cookie.id)
            const disabled = !selected && cookieIds.length >= config.kinds
            return (
              <button
                key={cookie.id}
                type="button"
                disabled={disabled}
                className={`box-pick${selected ? ' selected' : ''}`}
                onClick={() => toggleCookie(cookie.id)}
              >
                {t(`products.cookies.${cookie.id}.name`)}
                {selected && <span className="box-pick-qty">×{config.per}</span>}
              </button>
            )
          })}
        </div>

        <p className="box-progress">{t('products.progressLabel', { done: cookieIds.length, total: config.kinds })}</p>
        <p className="box-price">{formatPrice(priceCents, i18n.language)}</p>
        <button type="button" className="add-to-basket-button" disabled={!ready} onClick={handleAdd}>
          {t('common.addToBasket')}
        </button>
      </div>
    </article>
  )
}

export default GiftBoxCard
