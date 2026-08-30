import { useEffect, useState } from 'react'
import { useLang } from '../../i18n'

export default function FilePane({ files, selected, onSelect, onSave, dirty }) {
  const { lang, t } = useLang()
  const fa = lang === 'fa'
  const [draft, setDraft] = useState(files[selected] || '')

  useEffect(() => {
    setDraft(files[selected] || '')
  }, [selected, files])

  function save() {
    onSave(selected, draft)
  }

  return (
    <div className="file-pane interactive">
      <div className="file-pane__header">
        <span>{fa ? 'search-project/' : 'search-project/'}</span>
      </div>
      <ul className="file-pane__tree">
        {Object.keys(files).sort().map((name) => (
          <li key={name}>
            <button
              type="button"
              className={`file-pane__file ${selected === name ? 'is-active' : ''} ${dirty === name ? 'is-dirty' : ''}`}
              onClick={() => onSelect(name)}
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
      <div className="file-pane__editor">
        <textarea
          className="file-pane__textarea"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          spellCheck={false}
          aria-label={selected}
        />
        <button type="button" className="file-pane__save" onClick={save}>
          {t.pgSaveFile}
        </button>
      </div>
    </div>
  )
}
