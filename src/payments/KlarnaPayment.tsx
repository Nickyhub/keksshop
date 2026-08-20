import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { klarnaConfirm, klarnaCreateSession } from '../api/payments'
import { loadScript } from '../utils/loadScript'

declare global {
  interface Window {
    Klarna?: {
      Payments: {
        init: (options: { client_token: string }) => void
        load: (options: { container: string }, callback: (result: { show_form: boolean }) => void) => void
        authorize: (
          options: Record<string, never>,
          data: Record<string, never>,
          callback: (result: { approved: boolean; authorization_token?: string }) => void,
        ) => void
      }
    }
  }
}

const KLARNA_SCRIPT_SRC = 'https://x.klarnacdn.net/kp/lib/v1/api.js'
const CONTAINER_ID = 'klarna-payments-container'

interface PaymentProps {
  orderId: string
  onSuccess: () => void
  onError: (message: string) => void
}

function KlarnaPayment({ orderId, onSuccess, onError }: PaymentProps) {
  const { t } = useTranslation()
  const [configured, setConfigured] = useState<boolean | null>(null)
  const [ready, setReady] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    let cancelled = false

    klarnaCreateSession(orderId).then(async (res) => {
      if (cancelled) return
      if (!res.configured || !res.clientToken) {
        setConfigured(false)
        return
      }
      setConfigured(true)
      await loadScript(KLARNA_SCRIPT_SRC)
      if (cancelled || !window.Klarna) return
      window.Klarna.Payments.init({ client_token: res.clientToken })
      window.Klarna.Payments.load({ container: `#${CONTAINER_ID}` }, () => {
        if (!cancelled) setReady(true)
      })
    })

    return () => {
      cancelled = true
    }
  }, [orderId])

  function handlePay() {
    if (!window.Klarna) return
    setSubmitting(true)
    window.Klarna.Payments.authorize({}, {}, (result) => {
      if (result.approved && result.authorization_token) {
        klarnaConfirm(orderId, result.authorization_token)
          .then((res) => {
            if (res.fraudStatus === 'ACCEPTED') {
              onSuccess()
            } else {
              onError(t('checkout.orderError'))
            }
          })
          .catch(() => onError(t('checkout.orderError')))
          .finally(() => setSubmitting(false))
      } else {
        setSubmitting(false)
        onError(t('checkout.orderError'))
      }
    })
  }

  if (configured === null) return null

  if (!configured) {
    return <p className="payment-method-note">{t('checkout.paymentNotConfigured')}</p>
  }

  return (
    <div>
      <div id={CONTAINER_ID} />
      <button type="button" className="add-to-basket-button" onClick={handlePay} disabled={!ready || submitting}>
        {submitting ? t('checkout.placingOrder') : t('checkout.payNow')}
      </button>
    </div>
  )
}

export default KlarnaPayment
