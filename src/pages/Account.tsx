import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import AccountTabs from '../components/AccountTabs'
import ProfileCard from '../components/ProfileCard'
import PasswordInput from '../components/PasswordInput'
import { useAuth } from '../context/useAuth'
import { ApiError } from '../api/client'
import './Account.css'

interface AccountFormCopy {
  title: string
  sub: string
  action: string
  switchText: string
}

function Account() {
  const { t } = useTranslation()
  const { user, loading, login, register, logout } = useAuth()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      if (mode === 'login') {
        await login(email, password)
      } else {
        await register(email, password, name)
      }
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setError(t('account.errorInvalidCredentials'))
      } else if (err instanceof ApiError && err.status === 409) {
        setError(t('account.errorEmailTaken'))
      } else {
        setError(t('account.errorGeneric'))
      }
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="account-page account-auth">{t('account.loading')}</div>
  }

  if (!user) {
    const formCopy = t(`account.${mode}`, { returnObjects: true }) as AccountFormCopy

    return (
      <div className="account-page account-auth">
        <form className="account-form" onSubmit={handleSubmit}>
          <h1>{formCopy.title}</h1>
          <p className="account-form-sub">{formCopy.sub}</p>

          {mode === 'register' && (
            <label className="account-field">
              <span>{t('account.fieldName')}</span>
              <input value={name} onChange={(e) => setName(e.target.value)} required />
            </label>
          )}
          <label className="account-field">
            <span>{t('account.fieldEmail')}</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label className="account-field">
            <span>{t('account.fieldPassword')}</span>
            <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required />
          </label>

          {error && <p className="account-error">{error}</p>}

          <button type="submit" className="add-to-basket-button" disabled={submitting}>
            {formCopy.action}
          </button>
          <button
            type="button"
            className="account-switch-button"
            onClick={() => {
              setMode((current) => (current === 'login' ? 'register' : 'login'))
              setError(null)
            }}
          >
            {formCopy.switchText}
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="account-page">
      <div className="account-header-row">
        <h1>{t('account.title')}</h1>
        <button type="button" className="account-secondary-button" onClick={() => logout()}>
          {t('account.logout')}
        </button>
      </div>
      <ProfileCard />
      <AccountTabs />
    </div>
  )
}

export default Account
