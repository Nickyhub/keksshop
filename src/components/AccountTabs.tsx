import { useEffect, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import type { TFunction } from 'i18next'
import { mockDataForLanguage } from '../data/accountMock'
import { fetchAddresses, createAddress, deleteAddress, type Address, type NewAddress } from '../api/addresses'
import { fetchOrders, setOrderFavorite, type OrderDto } from '../api/orders'
import { orderItemLineDetail } from '../utils/orderLineDetail'
import { formatPrice } from '../utils/currency'
import './AccountTabs.css'

type Tab = 'orders' | 'favorites' | 'addresses' | 'presets'

const emptyAddressForm: NewAddress = { label: '', street: '', postalCode: '', city: '', country: 'DE', isDefault: false }

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  )
}

interface OrderCardProps {
  order: OrderDto
  t: TFunction
  language: string
  onToggleFavorite: (order: OrderDto) => void
}

function OrderCard({ order, t, language, onToggleFavorite }: OrderCardProps) {
  const itemsStr = order.items.map((item) => `${orderItemLineDetail(item, t).title} ×${item.quantity}`).join(', ')

  return (
    <div className="account-card">
      <div>
        <h4>#{order.id.slice(0, 8)}</h4>
        <p className="account-card-sub">
          {new Date(order.createdAt).toLocaleDateString(language)} · {itemsStr}
        </p>
      </div>
      <div className="account-card-right">
        <div className="account-card-top-row">
          <button
            type="button"
            className={`account-favorite-button ${order.isFavorite ? 'active' : ''}`}
            aria-label={t(order.isFavorite ? 'account.unfavorite' : 'account.favorite')}
            onClick={() => onToggleFavorite(order)}
          >
            <HeartIcon filled={order.isFavorite} />
          </button>
          <span className="account-tag">{t(`account.orderStatus.${order.status}`)}</span>
        </div>
        <span className="account-card-total">{formatPrice(order.totalCents, language)}</span>
      </div>
    </div>
  )
}

function AccountTabs() {
  const { t, i18n } = useTranslation()
  const [tab, setTab] = useState<Tab>('orders')
  const { presets } = mockDataForLanguage(i18n.language)

  const [orders, setOrders] = useState<OrderDto[]>([])
  const [ordersLoading, setOrdersLoading] = useState(true)

  const [addresses, setAddresses] = useState<Address[]>([])
  const [addressesLoading, setAddressesLoading] = useState(true)
  const [showAddressForm, setShowAddressForm] = useState(false)
  const [addressForm, setAddressForm] = useState<NewAddress>(emptyAddressForm)
  const [savingAddress, setSavingAddress] = useState(false)

  useEffect(() => {
    fetchOrders()
      .then(({ orders }) => setOrders(orders))
      .finally(() => setOrdersLoading(false))
    fetchAddresses()
      .then(({ addresses }) => setAddresses(addresses))
      .finally(() => setAddressesLoading(false))
  }, [])

  async function handleAddAddress(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSavingAddress(true)
    try {
      const { address } = await createAddress(addressForm)
      setAddresses((current) => [...current, address])
      setShowAddressForm(false)
      setAddressForm(emptyAddressForm)
    } finally {
      setSavingAddress(false)
    }
  }

  async function handleRemoveAddress(id: string) {
    await deleteAddress(id)
    setAddresses((current) => current.filter((a) => a.id !== id))
  }

  async function handleToggleFavorite(order: OrderDto) {
    const nextFavorite = !order.isFavorite
    setOrders((current) => current.map((o) => (o.id === order.id ? { ...o, isFavorite: nextFavorite } : o)))
    try {
      await setOrderFavorite(order.id, nextFavorite)
    } catch {
      setOrders((current) => current.map((o) => (o.id === order.id ? { ...o, isFavorite: order.isFavorite } : o)))
    }
  }

  const favoriteOrders = orders.filter((o) => o.isFavorite)

  return (
    <div className="account-tabs">
      <div className="account-tab-bar">
        <button type="button" className={tab === 'orders' ? 'active' : ''} onClick={() => setTab('orders')}>
          {t('account.tabOrders')}
        </button>
        <button type="button" className={tab === 'favorites' ? 'active' : ''} onClick={() => setTab('favorites')}>
          {t('account.tabFavorites')}
        </button>
        <button type="button" className={tab === 'addresses' ? 'active' : ''} onClick={() => setTab('addresses')}>
          {t('account.tabAddresses')}
        </button>
        <button type="button" className={tab === 'presets' ? 'active' : ''} onClick={() => setTab('presets')}>
          {t('account.tabPresets')}
        </button>
      </div>

      {tab === 'orders' && (
        <div className="account-tab-content">
          {ordersLoading && <p className="account-card-sub">{t('account.loading')}</p>}
          {!ordersLoading && orders.length === 0 && <p className="account-card-sub">{t('account.noOrders')}</p>}
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} t={t} language={i18n.language} onToggleFavorite={handleToggleFavorite} />
          ))}
        </div>
      )}

      {tab === 'favorites' && (
        <div className="account-tab-content">
          {!ordersLoading && favoriteOrders.length === 0 && <p className="account-card-sub">{t('account.noFavorites')}</p>}
          {favoriteOrders.map((order) => (
            <OrderCard key={order.id} order={order} t={t} language={i18n.language} onToggleFavorite={handleToggleFavorite} />
          ))}
        </div>
      )}

      {tab === 'addresses' && (
        <div className="account-tab-content">
          {addressesLoading && <p className="account-card-sub">{t('account.loading')}</p>}
          {!addressesLoading && addresses.length === 0 && !showAddressForm && (
            <p className="account-card-sub">{t('account.noAddresses')}</p>
          )}
          {addresses.map((address) => (
            <div key={address.id} className="account-card">
              <div>
                <h4>{address.label}</h4>
                <p className="account-card-sub">
                  {address.street}, {address.postalCode} {address.city}, {address.country}
                </p>
              </div>
              <button type="button" className="account-secondary-button" onClick={() => handleRemoveAddress(address.id)}>
                {t('account.removeAddress')}
              </button>
            </div>
          ))}

          {!showAddressForm && (
            <button type="button" className="account-secondary-button" onClick={() => setShowAddressForm(true)}>
              {t('account.addAddress')}
            </button>
          )}

          {showAddressForm && (
            <form className="checkout-address-form" onSubmit={handleAddAddress}>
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
        </div>
      )}

      {tab === 'presets' && (
        <div className="account-tab-content">
          {presets.map((preset) => (
            <div key={preset.name} className="account-card">
              <div>
                <h4>{preset.name}</h4>
                <p className="account-card-sub">{preset.detail}</p>
              </div>
              <button type="button" className="account-secondary-button">
                {t('account.usePreset')}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AccountTabs
