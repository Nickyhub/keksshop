import { useTranslation } from 'react-i18next'
import './PaymentMethodSelector.css'

export type PaymentMethod = 'card' | 'paypal' | 'klarna'

const methods: { id: PaymentMethod; labelKey: string }[] = [
  { id: 'card', labelKey: 'checkout.paymentCard' },
  { id: 'paypal', labelKey: 'checkout.paymentPaypal' },
  { id: 'klarna', labelKey: 'checkout.paymentKlarna' },
]

interface PaymentMethodSelectorProps {
  value: PaymentMethod
  onChange: (method: PaymentMethod) => void
  disabled?: boolean
}

function PaymentMethodSelector({ value, onChange, disabled }: PaymentMethodSelectorProps) {
  const { t } = useTranslation()

  return (
    <div className="payment-method-selector">
      {methods.map((method) => (
        <label key={method.id} className={`payment-method-option ${value === method.id ? 'active' : ''}`}>
          <input
            type="radio"
            name="payment-method"
            value={method.id}
            checked={value === method.id}
            disabled={disabled}
            onChange={() => onChange(method.id)}
          />
          <span>{t(method.labelKey)}</span>
        </label>
      ))}
    </div>
  )
}

export default PaymentMethodSelector
