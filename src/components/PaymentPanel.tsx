import type { PaymentMethod } from './PaymentMethodSelector'
import StripePayment from '../payments/StripePayment'
import PaypalPayment from '../payments/PaypalPayment'
import KlarnaPayment from '../payments/KlarnaPayment'

interface PaymentPanelProps {
  method: PaymentMethod
  orderId: string
  onSuccess: () => void
  onError: (message: string) => void
}

function PaymentPanel({ method, orderId, onSuccess, onError }: PaymentPanelProps) {
  switch (method) {
    case 'card':
      return <StripePayment orderId={orderId} onSuccess={onSuccess} onError={onError} />
    case 'paypal':
      return <PaypalPayment orderId={orderId} onSuccess={onSuccess} onError={onError} />
    case 'klarna':
      return <KlarnaPayment orderId={orderId} onSuccess={onSuccess} onError={onError} />
  }
}

export default PaymentPanel
