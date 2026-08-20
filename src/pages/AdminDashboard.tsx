import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAdminAuth } from '../context/useAdminAuth'
import { fetchAdminOrders, fetchShoppingList, type AdminOrderDto, type ShoppingListDto } from '../api/admin'
import { orderItemLineDetail } from '../utils/orderLineDetail'
import { formatPrice } from '../utils/currency'
import './AdminDashboard.css'

type Tab = 'orders' | 'shoppingList'

const STATUSES = ['PENDING_PAYMENT', 'PAID', 'FAILED', 'FULFILLED', 'CANCELLED'] as const

function AdminDashboard() {
  const { t, i18n } = useTranslation()
  const { logout } = useAdminAuth()
  const [tab, setTab] = useState<Tab>('orders')

  const [orders, setOrders] = useState<AdminOrderDto[]>([])
  const [ordersLoading, setOrdersLoading] = useState(true)

  const [status, setStatus] = useState<string>('PAID')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [shoppingList, setShoppingList] = useState<ShoppingListDto | null>(null)
  const [listLoading, setListLoading] = useState(false)

  useEffect(() => {
    fetchAdminOrders()
      .then(({ orders }) => setOrders(orders))
      .finally(() => setOrdersLoading(false))
  }, [])

  function loadShoppingList() {
    setListLoading(true)
    fetchShoppingList({
      status: status || undefined,
      from: from || undefined,
      to: to || undefined,
    })
      .then(setShoppingList)
      .finally(() => setListLoading(false))
  }

  useEffect(() => {
    if (tab === 'shoppingList' && !shoppingList) {
      loadShoppingList()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab])

  return (
    <div className="admin-dashboard-page">
      <div className="account-header-row">
        <h1>{t('admin.dashboardTitle')}</h1>
        <button type="button" className="account-secondary-button" onClick={() => logout()}>
          {t('admin.logout')}
        </button>
      </div>

      <div className="account-tab-bar">
        <button type="button" className={tab === 'orders' ? 'active' : ''} onClick={() => setTab('orders')}>
          {t('admin.ordersTab')}
        </button>
        <button type="button" className={tab === 'shoppingList' ? 'active' : ''} onClick={() => setTab('shoppingList')}>
          {t('admin.shoppingListTab')}
        </button>
      </div>

      {tab === 'orders' && (
        <div className="account-tab-content">
          {ordersLoading && <p className="account-card-sub">{t('account.loading')}</p>}
          {!ordersLoading && orders.length === 0 && <p className="account-card-sub">{t('admin.ordersEmpty')}</p>}
          {orders.map((order) => {
            const itemsStr = order.items
              .map((item) => `${orderItemLineDetail(item, t).title} ×${item.quantity}`)
              .join(', ')
            return (
              <div key={order.id} className="account-card">
                <div>
                  <h4>
                    #{order.id.slice(0, 8)} — {order.user.name} ({order.user.email})
                  </h4>
                  <p className="account-card-sub">
                    {new Date(order.createdAt).toLocaleDateString(i18n.language)} · {itemsStr}
                  </p>
                </div>
                <div className="account-card-right">
                  <span className="account-tag">{t(`account.orderStatus.${order.status}`)}</span>
                  <span className="account-card-total">{formatPrice(order.totalCents, i18n.language)}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {tab === 'shoppingList' && (
        <div className="account-tab-content">
          <div className="admin-filters">
            <label className="account-field">
              <span>{t('admin.filterStatus')}</span>
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="">{t('admin.statusAll')}</option>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {t(`account.orderStatus.${s}`)}
                  </option>
                ))}
              </select>
            </label>
            <label className="account-field">
              <span>{t('admin.filterFrom')}</span>
              <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
            </label>
            <label className="account-field">
              <span>{t('admin.filterTo')}</span>
              <input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
            </label>
            <button type="button" className="add-to-basket-button" onClick={loadShoppingList}>
              {t('admin.apply')}
            </button>
          </div>

          {listLoading && <p className="account-card-sub">{t('account.loading')}</p>}

          {!listLoading && shoppingList && (
            <>
              <p className="account-card-sub">
                {t('admin.orderCount', { count: shoppingList.orderCount })}
              </p>

              {shoppingList.ingredients.length === 0 && shoppingList.eggs === 0 ? (
                <p className="account-card-sub">{t('admin.shoppingListEmpty')}</p>
              ) : (
                <div className="admin-ingredient-list">
                  {shoppingList.ingredients.map((ingredient) => (
                    <div key={ingredient.name} className="admin-ingredient-row">
                      <span>{ingredient.name}</span>
                      <span>{ingredient.grams} g</span>
                    </div>
                  ))}
                  {shoppingList.eggs > 0 && (
                    <div className="admin-ingredient-row">
                      <span>{t('admin.eggs')}</span>
                      <span>{t('admin.eggsUnit', { count: shoppingList.eggs })}</span>
                    </div>
                  )}
                </div>
              )}

              <p className="admin-approximation-note">{t('admin.approximationNote')}</p>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default AdminDashboard
