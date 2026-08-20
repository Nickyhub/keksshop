import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher'
import { useTheme } from '../context/useTheme'
import logo from '../assets/logo.png'
import './Header.css'

function GearIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  )
}

function Header() {
  const { t } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const [settingsOpen, setSettingsOpen] = useState(false)
  const settingsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!settingsOpen) return
    function handlePointerDown(event: PointerEvent) {
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setSettingsOpen(false)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [settingsOpen])

  return (
    <header className="site-header">
      <Link to="/" className="brand" onClick={() => setSettingsOpen(false)}>
        <img src={logo} alt="" className="brand-logo" />
        <span className="brand-name">{t('nav.brandName')}</span>
      </Link>

      <div className="header-actions">
        <LanguageSwitcher />
        <span className="header-divider" aria-hidden="true" />
        <div className="settings-menu" ref={settingsRef}>
          <button
            type="button"
            className="settings-button"
            aria-label="Settings"
            onClick={() => setSettingsOpen((open) => !open)}
          >
            <GearIcon />
          </button>
          {settingsOpen && (
            <div className="settings-panel">
              <span className="settings-panel-label">{t('settings.darkMode')}</span>
              <button
                type="button"
                className={`theme-switch${theme === 'dark' ? ' on' : ''}`}
                onClick={toggleTheme}
                aria-pressed={theme === 'dark'}
              >
                <span className="theme-switch-thumb" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
