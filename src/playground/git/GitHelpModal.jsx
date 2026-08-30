import { useEffect } from 'react'
import { useLang } from '../../i18n'

export default function GitHelpModal({ open, onClose }) {
  const { t, isRtl } = useLang()

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="help-modal-backdrop interactive"
      dir={isRtl ? 'rtl' : 'ltr'}
      onClick={onClose}
      role="presentation"
    >
      <div
        className="help-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="git-help-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="help-modal__header">
          <div>
            <h2 id="git-help-title" className="help-modal__title">{t.pgHelpModalTitle}</h2>
            <p className="help-modal__lede">{t.pgHelpModalLede}</p>
          </div>
          <button type="button" className="help-modal__close" onClick={onClose} aria-label={t.pgHelpClose}>
            ×
          </button>
        </header>

        <div className="help-modal__body">
          {t.pgHelpSections.map((section) => (
            <section key={section.title} className="help-modal__section">
              <h3>{section.title}</h3>
              <ul>
                {section.items.map((item) => (
                  <li key={item.cmd}>
                    <code dir="ltr">{item.cmd}</code>
                    <span>{item.desc}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <footer className="help-modal__footer">
          <p>{t.pgHelpModalTip}</p>
          <button type="button" className="help-modal__done" onClick={onClose}>
            {t.pgHelpClose}
          </button>
        </footer>
      </div>
    </div>
  )
}
