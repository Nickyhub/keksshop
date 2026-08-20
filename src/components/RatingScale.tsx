import './RatingScale.css'

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M12 2.5 15 9l7 .9-5.1 4.8 1.3 6.8-6.2-3.4-6.2 3.4 1.3-6.8L2 9.9 9 9Z" />
    </svg>
  )
}

interface RatingScaleProps {
  label: string
  value: number // 0 = unset
  onChange: (value: number) => void
  variant?: 'star' | 'scale'
  lowLabel?: string
  highLabel?: string
}

function RatingScale({ label, value, onChange, variant = 'star', lowLabel, highLabel }: RatingScaleProps) {
  return (
    <div className="rating-scale">
      <span className="rating-scale-label">{label}</span>
      {variant === 'star' ? (
        <div className="rating-scale-stars">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              className={`rating-scale-star ${n <= value ? 'filled' : ''}`}
              onClick={() => onChange(n === value ? 0 : n)}
              aria-label={`${n} / 5`}
            >
              <StarIcon filled={n <= value} />
            </button>
          ))}
        </div>
      ) : (
        <div className="rating-scale-spectrum">
          <span className="rating-scale-pole">{lowLabel}</span>
          <div className="rating-scale-dots">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                className={`rating-scale-dot ${n === value ? 'active' : ''}`}
                onClick={() => onChange(n === value ? 0 : n)}
                aria-label={`${n} / 5`}
              />
            ))}
          </div>
          <span className="rating-scale-pole">{highLabel}</span>
        </div>
      )}
    </div>
  )
}

export default RatingScale
