import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAdminAuth } from '../context/useAdminAuth'
import PasswordInput from '../components/PasswordInput'
import './AdminLogin.css'

function AdminLogin() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { isAdmin, loading, login } = useAdminAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (loading) return null
  if (isAdmin) return <Navigate to="/admin/dashboard" replace />

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      await login(email, password)
      navigate('/admin/dashboard')
    } catch {
      setError(t('admin.loginError'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="admin-login-page">
      <form className="account-form" onSubmit={handleSubmit}>
        <h1>{t('admin.loginTitle')}</h1>
        <p className="account-form-sub">{t('admin.loginSub')}</p>

        <label className="account-field">
          <span>{t('account.fieldEmail')}</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label className="account-field">
          <span>{t('account.fieldPassword')}</span>
          <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>

        {error && <p className="account-error">{error}</p>}

        <button type="submit" className="add-to-basket-button" disabled={submitting}>
          {t('admin.login')}
        </button>
      </form>
    </div>
  )
}

export default AdminLogin
