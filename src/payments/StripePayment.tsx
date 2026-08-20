import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js'
import { stripeCreateIntent } from '../api/payments'

const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY as string | undefined
const stripePromise = publishableKey ? loadStripe(publishableKey) : null

interface PaymentProps {
  orderId: string
  onSuccess: () => void
  onError: (message: string) => void
}

function PayButton({ onSuccess, onError }: Pick<PaymentProps, 'onSuccess' | 'onError'>) {
  const { t } = useTranslation()
  const stripe = useStripe()
  const elements = useElements()
  const [submitting, setSubmitting] = useState(false)

  async function handlePay() {
    if (!stripe || !elements) return
    setSubmitting(true)
    const { error } = await stripe.confirmPayment({ elements, redirect: 'if_required' })
    setSubmitting(false)
    if (error) {
      onError(error.message ?? t('checkout.orderError'))
    } else {
      onSuccess()
    }
  }

  return (
    <button type="button" className="add-to-basket-button" onClick={handlePay} disabled={submitting || !stripe}>
      {submitting ? t('checkout.placingOrder') : t('checkout.payNow')}
    </button>
  )
}

function StripePayment({ orderId, onSuccess, onError }: PaymentProps) {
  const { t } = useTranslation()
  const [configured, setConfigured] = useState<boolean | null>(null)
  const [clientSecret, setClientSecret] = useState<string | null>(null)

  useEffect(() => {
    if (!publishableKey) {
      setConfigured(false)
      return
    }
    stripeCreateIntent(orderId).then((res) => {
      setConfigured(res.configured)
      if (res.configured && res.clientSecret) setClientSecret(res.clientSecret)
    })
  }, [orderId])

  if (configured === null) return null

  if (!configured || !clientSecret || !stripePromise) {
    return <p className="payment-method-note">{t('checkout.paymentNotConfigured')}</p>
  }

  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <PaymentElement />
      <PayButton onSuccess={onSuccess} onError={onError} />
    </Elements>
  )
}

export default StripePayment
