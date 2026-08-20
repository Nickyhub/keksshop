import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import './Contact.css'

function Contact() {
  const { t } = useTranslation()
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
    window.setTimeout(() => setSent(false), 2000)
  }

  return (
    <div className="contact-page">
      <div className="contact-intro">
        <h1>{t('contact.heading')}</h1>
        <p>{t('contact.intro')}</p>
      </div>

      <div className="contact-layout">
        <div className="contact-info">
          <div>
            <span className="contact-info-label">{t('contact.emailLabel')}</span>
            <span>{t('contact.emailValue')}</span>
          </div>
          <div>
            <span className="contact-info-label">{t('contact.phoneLabel')}</span>
            <span>{t('contact.phoneValue')}</span>
          </div>
          <div>
            <span className="contact-info-label">{t('contact.addressLabel')}</span>
            <span>{t('contact.addressValue')}</span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label className="contact-field">
            <span>{t('contact.formName')}</span>
            <input type="text" required />
          </label>
          <label className="contact-field">
            <span>{t('contact.formEmail')}</span>
            <input type="email" required />
          </label>
          <label className="contact-field">
            <span>{t('contact.formMessage')}</span>
            <textarea rows={4} required />
          </label>
          <button type="submit" className="add-to-basket-button">
            {sent ? '✓' : t('contact.formSubmit')}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Contact
