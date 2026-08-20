import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/useAuth'
import { changePassword } from '../api/auth'
import { ApiError } from '../api/client'
import PasswordInput from './PasswordInput'
import './ProfileCard.css'

function ProfileCard() {
  const { t } = useTranslation()
  const { user, updateAvatar } = useAuth()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [avatarUploading, setAvatarUploading] = useState(false)
  const [avatarError, setAvatarError] = useState<string | null>(null)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [passwordSubmitting, setPasswordSubmitting] = useState(false)
  const [passwordMessage, setPasswordMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  if (!user) return null

  async function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setAvatarUploading(true)
    setAvatarError(null)
    try {
      await updateAvatar(file)
    } catch (err) {
      setAvatarError(err instanceof ApiError ? err.message : t('account.profile.avatarError'))
    } finally {
      setAvatarUploading(false)
    }
  }

  async function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPasswordSubmitting(true)
    setPasswordMessage(null)
    try {
      await changePassword({ currentPassword, newPassword })
      setPasswordMessage({ type: 'success', text: t('account.profile.passwordChanged') })
      setCurrentPassword('')
      setNewPassword('')
    } catch (err) {
      const text =
        err instanceof ApiError && err.status === 401
          ? t('account.profile.wrongCurrentPassword')
          : t('account.errorGeneric')
      setPasswordMessage({ type: 'error', text })
    } finally {
      setPasswordSubmitting(false)
    }
  }

  return (
    <div className="profile-card">
      <div className="profile-avatar-row">
        <button
          type="button"
          className="profile-avatar"
          onClick={() => fileInputRef.current?.click()}
          disabled={avatarUploading}
          aria-label={t('account.profile.changePhoto')}
        >
          {user.avatarUrl ? <img src={user.avatarUrl} alt={user.name} /> : <span>{user.name.charAt(0).toUpperCase()}</span>}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          hidden
          onChange={handleAvatarChange}
        />
        <div>
          <h3>{user.name}</h3>
          <p className="account-card-sub">{user.email}</p>
          <button
            type="button"
            className="account-secondary-button"
            onClick={() => fileInputRef.current?.click()}
            disabled={avatarUploading}
          >
            {t('account.profile.changePhoto')}
          </button>
        </div>
      </div>
      {avatarError && <p className="account-error">{avatarError}</p>}

      <form className="profile-password-form" onSubmit={handlePasswordSubmit}>
        <h4>{t('account.profile.changePassword')}</h4>
        <label className="account-field">
          <span>{t('account.profile.currentPassword')}</span>
          <PasswordInput value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required />
        </label>
        <label className="account-field">
          <span>{t('account.profile.newPassword')}</span>
          <PasswordInput
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            minLength={8}
            required
          />
        </label>
        {passwordMessage && (
          <p className={passwordMessage.type === 'error' ? 'account-error' : 'profile-success'}>
            {passwordMessage.text}
          </p>
        )}
        <button type="submit" className="account-secondary-button" disabled={passwordSubmitting}>
          {passwordSubmitting ? t('account.profile.saving') : t('account.profile.save')}
        </button>
      </form>
    </div>
  )
}

export default ProfileCard
