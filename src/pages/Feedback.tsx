import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/useAuth'
import { submitFeedback, type FeedbackInput } from '../api/feedback'
import { ApiError } from '../api/client'
import { cookies, type CookieId } from '../data/cookies'
import RatingScale from '../components/RatingScale'
import './Feedback.css'

function Feedback() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [overallRating, setOverallRating] = useState(0)
  const [showDetails, setShowDetails] = useState(false)
  const [cookieIds, setCookieIds] = useState<Set<CookieId>>(new Set())
  const [deliveryRating, setDeliveryRating] = useState(0)
  const [tasteRating, setTasteRating] = useState(0)
  const [softnessRating, setSoftnessRating] = useState(0)
  const [freshnessRating, setFreshnessRating] = useState(0)
  const [sweetnessRating, setSweetnessRating] = useState(0)
  const [aromaRating, setAromaRating] = useState(0)
  const [presentationRating, setPresentationRating] = useState(0)
  const [portionRating, setPortionRating] = useState(0)

  function toggleCookie(id: CookieId) {
    setCookieIds((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (overallRating === 0) {
      setError(t('feedback.overallRequired'))
      return
    }

    setSubmitting(true)
    setError(null)
    try {
      const input: FeedbackInput = {
        name: user ? user.name : name,
        message: message || undefined,
        cookieIds: Array.from(cookieIds),
        overallRating,
        deliveryRating: deliveryRating || undefined,
        tasteRating: tasteRating || undefined,
        softnessRating: softnessRating || undefined,
        freshnessRating: freshnessRating || undefined,
        sweetnessRating: sweetnessRating || undefined,
        aromaRating: aromaRating || undefined,
        presentationRating: presentationRating || undefined,
        portionRating: portionRating || undefined,
      }
      await submitFeedback(input)
      setSent(true)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : t('feedback.submitError'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="feedback-page">
      <h1>{t('feedback.heading')}</h1>
      <p>{t('feedback.intro')}</p>

      {sent ? (
        <p className="feedback-thanks">{t('feedback.thanks')}</p>
      ) : (
        <form className="feedback-form" onSubmit={handleSubmit}>
          {!user && (
            <label className="feedback-field">
              <span>{t('feedback.formName')}</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            </label>
          )}

          <RatingScale label={t('feedback.overallRating')} value={overallRating} onChange={setOverallRating} />

          <label className="feedback-field">
            <span>{t('feedback.formMessage')}</span>
            <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>

          <button type="button" className="feedback-details-toggle" onClick={() => setShowDetails((v) => !v)}>
            {showDetails ? t('feedback.hideDetails') : t('feedback.showDetails')}
          </button>

          {showDetails && (
            <div className="feedback-details">
              <div className="feedback-field">
                <span>{t('feedback.cookiesEaten')}</span>
                <div className="feedback-cookie-checkboxes">
                  {cookies.map((cookie) => (
                    <label key={cookie.id} className="feedback-cookie-checkbox">
                      <input
                        type="checkbox"
                        checked={cookieIds.has(cookie.id)}
                        onChange={() => toggleCookie(cookie.id)}
                      />
                      <span>{t(`products.cookies.${cookie.id}.name`)}</span>
                    </label>
                  ))}
                </div>
              </div>

              <RatingScale label={t('feedback.delivery')} value={deliveryRating} onChange={setDeliveryRating} />
              <RatingScale label={t('feedback.taste')} value={tasteRating} onChange={setTasteRating} />
              <RatingScale
                label={t('feedback.softness')}
                value={softnessRating}
                onChange={setSoftnessRating}
                variant="scale"
                lowLabel={t('feedback.softnessLow')}
                highLabel={t('feedback.softnessHigh')}
              />
              <RatingScale label={t('feedback.freshness')} value={freshnessRating} onChange={setFreshnessRating} />
              <RatingScale
                label={t('feedback.sweetness')}
                value={sweetnessRating}
                onChange={setSweetnessRating}
                variant="scale"
                lowLabel={t('feedback.sweetnessLow')}
                highLabel={t('feedback.sweetnessHigh')}
              />
              <RatingScale label={t('feedback.aroma')} value={aromaRating} onChange={setAromaRating} />
              <RatingScale
                label={t('feedback.presentation')}
                value={presentationRating}
                onChange={setPresentationRating}
              />
              <RatingScale label={t('feedback.portionSize')} value={portionRating} onChange={setPortionRating} />
            </div>
          )}

          {error && <p className="feedback-error">{error}</p>}

          <button type="submit" className="add-to-basket-button" disabled={submitting}>
            {t('feedback.formSubmit')}
          </button>
        </form>
      )}
    </div>
  )
}

export default Feedback
