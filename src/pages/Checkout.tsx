import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate, useNavigate } from 'react-router-dom'
import { useCart } from '../context/useCart'
import { cartImageSlot, cartLineDetail } from '../utils/cartLineDetail'
import { formatPrice } from '../utils/currency'
import { fetchAddresses, createAddress, type Address, type NewAddress } from '../api/addresses'
import { createOrder } from '../api/orders'
import { ApiError } from '../api/client'
import ImageSlot from '../components/ImageSlot'
import PaymentMethodSelector, { type PaymentMethod } from '../components/PaymentMethodSelector'
import PaymentPanel from '../components/PaymentPanel'
import './Checkout.css'

const emptyAddressForm: NewAddress = { label: '', street: '', postalCode: '', city: '', country: 'DE', isDefault: false }

function Checkout() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const { items, subtotalCents, clear } = useCart()

  const [addresses, setAddresses] = useState<Address[]>([])
  const [addressesLoading, setAddressesLoading] = useState(true)
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null)
  const [showNewAddressForm, setShowNewAddressForm] = useState(false)
  const [addressForm, setAddressForm] = useState<NewAddress>(emptyAddressForm)
  const [savingAddress, setSavingAddress] = useState(false)

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card')
  const [orderId, setOrderId] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  // clear() empties the cart once payment succeeds, which would otherwise
  // re-trigger the "redirect to /basket if empty" guard below before
  // navigate('/account') takes effect — this ref tells the guard the
  // emptiness is expected.
  const orderPlacedRef = useRef(false)

  useEffect(() => {
    fetchAddresses()
      .then(({ addresses }) => {
        setAddresses(addresses)
        const preferred = addresses.find((a) => a.isDefault) ?? addresses[0]
        if (preferred) {
          setSelectedAddressId(preferred.id)
        } else {
          setShowNewAddressForm(true)
        }
      })
      .catch(() => setShowNewAddressForm(true))
      .finally(() => setAddressesLoading(false))
  }, [])

  if (items.length === 0 && !orderPlacedRef.current) {
    return <Navigate to="/basket" replace />
  }

  async function handleSaveAddress(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSavingAddress(true)
    setError(null)
    try {
      const { address } = await createAddress(addressForm)
      setAddresses((current) => [...current, address])
      setSelectedAddressId(address.id)
      setShowNewAddressForm(false)
      setAddressForm(emptyAddressForm)
    } catch {
      setError(t('account.errorGeneric'))
    } finally {
      setSavingAddress(false)
    }
  }

  async function handlePlaceOrder() {
    const address = addresses.find((a) => a.id === selectedAddressId)
    if (!address) {
      setError(t('checkout.needAddress'))
      return
    }

    setSubmitting(true)
    setError(null)
    try {
      const { order } = await createOrder(items, {
        addressId: address.id,
        street: address.street,
        postalCode: address.postalCode,
        city: address.city,
        country: address.country,
      })
      setOrderId(order.id)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : t('checkout.orderError'))
    } finally {
      setSubmitting(false)
    }
  }

  function handlePaymentSuccess() {
    orderPlacedRef.current = true
    clear()
    navigate('/account')
  }

  return (
    <div className="checkout-page">
      <h1>{t('checkout.title')}</h1>

      <section className="checkout-section">
        <h2>{t('checkout.reviewTitle')}</h2>
        <div className="checkout-review-list">
          {items.map((item) => {
            const { title, detail } = cartLineDetail(item, t)
            return (
              <div key={item.id} className="checkout-review-line">
                <ImageSlot slotId={cartImageSlot(item)} label={title} className="checkout-review-image" />
                <div className="checkout-review-info">
                  <h4>{title}</h4>
                  {detail && <p>{detail}</p>}
                  <p className="checkout-review-qty">×{item.quantity}</p>
                </div>
                <span className="checkout-review-total">
                  {formatPrice(item.unitPriceCents * item.quantity, i18n.language)}
                </span>
              </div>
            )
          })}
        </div>
        <div className="checkout-subtotal">
          <span>{t('checkout.subtotal')}</span>
          <span>{formatPrice(subtotalCents, i18n.language)}</span>
        </div>
      </section>

      {!orderId && (
        <section className="checkout-section">
          <h2>{t('checkout.addressTitle')}</h2>
          {!addressesLoading && addresses.length > 0 && (
            <div className="checkout-address-list">
              {addresses.map((address) => (
                <label key={address.id} className={`checkout-address-option ${selectedAddressId === address.id ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="address"
                    checked={selectedAddressId === address.id}
                    onChange={() => setSelectedAddressId(address.id)}
                  />
                  <div>
                    <h4>{address.label}</h4>
                    <p>
                      {address.street}, {address.postalCode} {address.city}, {address.country}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          )}
          {!addressesLoading && addresses.length === 0 && !showNewAddressForm && (
            <p className="checkout-empty-note">{t('checkout.noAddresses')}</p>
          )}

          {!showNewAddressForm && (
            <button type="button" className="account-secondary-button" onClick={() => setShowNewAddressForm(true)}>
              {t('checkout.addAddress')}
            </button>
          )}

          {showNewAddressForm && (
            <form className="checkout-address-form" onSubmit={handleSaveAddress}>
              <label className="account-field">
                <span>{t('checkout.fieldLabel')}</span>
                <input
                  required
                  value={addressForm.label}
                  onChange={(e) => setAddressForm((f) => ({ ...f, label: e.target.value }))}
                />
              </label>
              <label className="account-field">
                <span>{t('checkout.fieldStreet')}</span>
                <input
                  required
                  value={addressForm.street}
                  onChange={(e) => setAddressForm((f) => ({ ...f, street: e.target.value }))}
                />
              </label>
              <div className="checkout-address-form-row">
                <label className="account-field">
                  <span>{t('checkout.fieldPostalCode')}</span>
                  <input
                    required
                    value={addressForm.postalCode}
                    onChange={(e) => setAddressForm((f) => ({ ...f, postalCode: e.target.value }))}
                  />
                </label>
                <label className="account-field">
                  <span>{t('checkout.fieldCity')}</span>
                  <input
                    required
                    value={addressForm.city}
                    onChange={(e) => setAddressForm((f) => ({ ...f, city: e.target.value }))}
                  />
                </label>
              </div>
              <label className="account-field">
                <span>{t('checkout.fieldCountry')}</span>
                <input
                  required
                  value={addressForm.country}
                  onChange={(e) => setAddressForm((f) => ({ ...f, country: e.target.value }))}
                />
              </label>
              <button type="submit" className="add-to-basket-button" disabled={savingAddress}>
                {savingAddress ? t('checkout.savingAddress') : t('checkout.saveAddress')}
              </button>
            </form>
          )}
        </section>
      )}

      <section className="checkout-section">
        <h2>{t('checkout.paymentTitle')}</h2>
        <PaymentMethodSelector value={paymentMethod} onChange={setPaymentMethod} />

        {orderId && (
          <div className="checkout-payment-panel">
            <p className="checkout-empty-note">{t('checkout.orderPendingNote')}</p>
            <PaymentPanel method={paymentMethod} orderId={orderId} onSuccess={handlePaymentSuccess} onError={setError} />
          </div>
        )}
      </section>

      {error && <p className="checkout-error">{error}</p>}

      {!orderId && (
        <button type="button" className="add-to-basket-button checkout-place-order" onClick={handlePlaceOrder} disabled={submitting}>
          {submitting ? t('checkout.placingOrder') : t('checkout.placeOrder')}
        </button>
      )}
    </div>
  )
}

export default Checkout
