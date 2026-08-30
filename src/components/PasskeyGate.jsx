import { useState, useRef, useEffect } from 'react'
import { checkPasskey, setUnlocked } from '../auth'
import { useLang } from '../i18n'
import DirArrow from './DirArrow'

export default function PasskeyGate({ deckId, onUnlocked }) {
  const { t, isRtl } = useLang()
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)
  const [shake, setShake] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  function attempt(e) {
    e.preventDefault()
    if (checkPasskey(deckId, value)) {
      setUnlocked(deckId)
      onUnlocked()
    } else {
      setError(true)
      setShake(true)
      setValue('')
      setTimeout(() => setShake(false), 500)
      inputRef.current?.focus()
    }
  }

  return (
    <div className="gate-backdrop" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className={`gate-card${shake ? ' gate-card--shake' : ''}`}>
        <div className="gate-icon" aria-hidden="true">🔑</div>
        <h1 className="gate-title">{t.gateTitle}</h1>
        <p className="gate-lede">{t.gateLede}</p>
        <form className="gate-form" onSubmit={attempt} noValidate>
          <label className="gate-label" htmlFor="passkey-input">{t.gateLabel}</label>
          <input
            ref={inputRef}
            id="passkey-input"
            className={`gate-input${error ? ' gate-input--error' : ''}`}
            type="password"
            autoComplete="off"
            value={value}
            onChange={(e) => { setValue(e.target.value); setError(false) }}
            aria-invalid={error}
            aria-describedby={error ? 'gate-error' : undefined}
          />
          {error && (
            <p id="gate-error" className="gate-error" role="alert">{t.gateError}</p>
          )}
          <button type="submit" className="gate-submit">{t.gateSubmit}</button>
        </form>
        <button
          type="button"
          className="gate-back"
          onClick={() => window.history.pushState({}, '', '/')}
        >
          <DirArrow kind="back" />
          {t.backToHome}
        </button>
      </div>
    </div>
  )
}
