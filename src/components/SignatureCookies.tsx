import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import type { CookieId } from '../data/cookies'
import ImageSlot from './ImageSlot'
import './SignatureCookies.css'

const SIGNATURE_IDS: CookieId[] = ['rafaello', 'darkNoir', 'macadamia']

function SignatureCookies() {
  const { t } = useTranslation()

  return (
    <section className="signature-cookies">
      <h2>{t('home.signatureTitle')}</h2>
      <div className="signature-grid">
        {SIGNATURE_IDS.map((id) => (
          <Link key={id} to="/products" className="signature-card">
            <ImageSlot slotId={`home-${id}`} label={t(`products.cookies.${id}.name`)} className="signature-image" />
            <div className="signature-text">
              <h4>{t(`products.cookies.${id}.name`)}</h4>
              <p>{t(`products.cookies.${id}.description`)}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default SignatureCookies
