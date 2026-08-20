import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  MAX_CHOCOLATES,
  MAX_NUTS,
  calculatePriceCents,
  chocolateIds,
  fillingIds,
  nutIds,
  toppingIds,
  type ChocolateId,
  type CustomCookieSelection,
  type FillingId,
  type NutId,
  type ToppingId,
} from '../data/customizer'
import { useCart } from '../context/useCart'
import { formatPrice } from '../utils/currency'
import CookiePreview from '../components/CookiePreview'
import Dropdown from '../components/Dropdown'
import './Customize.css'

type DropdownName = 'choc' | 'nuts' | 'filling' | 'topping'

const initialSelection: CustomCookieSelection = {
  chocolates: [],
  nuts: [],
  filling: null,
  topping: null,
  weight: '100g',
}

function Customize() {
  const { t, i18n } = useTranslation()
  const { addItem } = useCart()
  const [selection, setSelection] = useState<CustomCookieSelection>(initialSelection)
  const [openDropdown, setOpenDropdown] = useState<DropdownName | null>(null)
  const [justAdded, setJustAdded] = useState(false)

  const priceCents = calculatePriceCents(selection)

  function toggleDropdown(name: DropdownName) {
    setOpenDropdown((current) => (current === name ? null : name))
  }

  function toggleChocolate(id: ChocolateId) {
    setSelection((current) => {
      if (current.chocolates.includes(id)) {
        return { ...current, chocolates: current.chocolates.filter((c) => c !== id) }
      }
      if (current.chocolates.length >= MAX_CHOCOLATES) return current
      return { ...current, chocolates: [...current.chocolates, id] }
    })
  }

  function toggleNut(id: NutId) {
    setSelection((current) => {
      if (current.nuts.includes(id)) {
        return { ...current, nuts: current.nuts.filter((n) => n !== id) }
      }
      if (current.nuts.length >= MAX_NUTS) return current
      return { ...current, nuts: [...current.nuts, id] }
    })
  }

  function selectFilling(id: FillingId) {
    setSelection((current) => ({ ...current, filling: current.filling === id ? null : id }))
    setOpenDropdown(null)
  }

  function selectTopping(id: ToppingId) {
    setSelection((current) => ({ ...current, topping: current.topping === id ? null : id }))
    setOpenDropdown(null)
  }

  function handleAdd() {
    addItem({ kind: 'customCookie', selection, quantity: 1, unitPriceCents: priceCents })
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1500)
  }

  const chocSummary = selection.chocolates.length
    ? selection.chocolates.map((c) => t(`customize.options.chocolate.${c}`)).join(', ')
    : t('common.none')
  const nutsSummary = selection.nuts.length
    ? selection.nuts.map((n) => t(`customize.options.nuts.${n}`)).join(', ')
    : t('common.none')
  const fillingSummary = selection.filling ? t(`customize.options.filling.${selection.filling}`) : t('common.choose')
  const toppingSummary = selection.topping ? t(`customize.options.topping.${selection.topping}`) : t('common.choose')

  return (
    <div className="customize-page">
      {openDropdown && <div className="dropdown-overlay" onClick={() => setOpenDropdown(null)} />}

      <div className="customize-form">
        <p className="customize-kicker">{t('customize.kicker')}</p>
        <h1>{t('customize.title')}</h1>

        <div className="customize-field">
          <label className="dropdown-label">{t('customize.fieldWeight')}</label>
          <div className="weight-toggle">
            <button
              type="button"
              className={selection.weight === '100g' ? 'active' : ''}
              onClick={() => setSelection((current) => ({ ...current, weight: '100g' }))}
            >
              100g
            </button>
            <button
              type="button"
              className={selection.weight === '200g' ? 'active' : ''}
              onClick={() => setSelection((current) => ({ ...current, weight: '200g' }))}
            >
              200g
            </button>
          </div>
        </div>

        <Dropdown
          label={t('customize.fieldChoc')}
          summary={chocSummary}
          isOpen={openDropdown === 'choc'}
          onToggle={() => toggleDropdown('choc')}
          options={chocolateIds.map((id) => ({ id, label: t(`customize.options.chocolate.${id}`) }))}
          selectedIds={selection.chocolates}
          disabledIds={selection.chocolates.length >= MAX_CHOCOLATES ? chocolateIds : []}
          onSelect={toggleChocolate}
          zIndex={35}
        />

        <Dropdown
          label={t('customize.fieldNuts')}
          summary={nutsSummary}
          isOpen={openDropdown === 'nuts'}
          onToggle={() => toggleDropdown('nuts')}
          options={nutIds.map((id) => ({ id, label: t(`customize.options.nuts.${id}`) }))}
          selectedIds={selection.nuts}
          disabledIds={selection.nuts.length >= MAX_NUTS ? nutIds : []}
          onSelect={toggleNut}
          zIndex={34}
        />

        <Dropdown
          label={t('customize.fieldFilling')}
          summary={fillingSummary}
          isOpen={openDropdown === 'filling'}
          onToggle={() => toggleDropdown('filling')}
          options={fillingIds.map((id) => ({ id, label: t(`customize.options.filling.${id}`) }))}
          selectedIds={selection.filling ? [selection.filling] : []}
          onSelect={selectFilling}
          zIndex={33}
        />

        <Dropdown
          label={t('customize.fieldTopping')}
          summary={toppingSummary}
          isOpen={openDropdown === 'topping'}
          onToggle={() => toggleDropdown('topping')}
          options={toppingIds.map((id) => ({ id, label: t(`customize.options.topping.${id}`) }))}
          selectedIds={selection.topping ? [selection.topping] : []}
          onSelect={selectTopping}
          zIndex={32}
        />

        <div className="customize-footer">
          <span className="customize-price">{formatPrice(priceCents, i18n.language)}</span>
          <button type="button" className="add-to-basket-button" onClick={handleAdd}>
            {justAdded ? '✓' : t('common.addToBasket')}
          </button>
        </div>
      </div>

      <CookiePreview selection={selection} />
    </div>
  )
}

export default Customize
