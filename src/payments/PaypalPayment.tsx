import { useTranslation } from 'react-i18next'
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js'
import { paypalCapture, paypalCreateOrder } from '../api/payments'

const clientId = import.meta.env.VITE_PAYPAL_CLIENT_ID as string | undefined

interface PaymentProps {
  orderId: string
  onSuccess: () => void
  onError: (message: string) => void
}

function PaypalPayment({ orderId, onSuccess, onError }: PaymentProps) {
  const { t } = useTranslation()

  if (!clientId) {
    return <p className="payment-method-note">{t('checkout.paymentNotConfigured')}</p>
  }

  return (
    <PayPalScriptProvider options={{ clientId, currency: 'EUR' }}>
      <PayPalButtons
        createOrder={async () => {
          const res = await paypalCreateOrder(orderId)
          if (!res.configured || !res.paypalOrderId) {
            onError(t('checkout.paymentNotConfigured'))
            throw new Error('PayPal is not configured')
          }
          return res.paypalOrderId
        }}
        onApprove={async (data) => {
          const res = await paypalCapture(orderId, data.orderID)
          if (res.status === 'COMPLETED') {
            onSuccess()
          } else {
            onError(t('checkout.orderError'))
          }
        }}
        onError={() => onError(t('checkout.orderError'))}
      />
    </PayPalScriptProvider>
  )
}

export default PaypalPayment
