import { useTranslation } from 'react-i18next'
import './Footer.css'

function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="site-footer">
      <span className="site-footer-brand">{t('nav.brandName')}</span>
      <span className="site-footer-tagline">{t('footer.tagline')}</span>
    </footer>
  )
}

export default Footer
