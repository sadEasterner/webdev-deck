import { useLang } from '../../i18n'
import DirArrow from '../../components/DirArrow'
import { getFileAreas } from './engine'

export default function GitVisual({ state }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const areas = getFileAreas(state)

  const branchTips = Object.entries(state.branches).map(([name, tipId]) => ({
    name,
    tipId,
    isHead: name === state.HEAD,
    hash: tipId ? state.commits.find((c) => c.id === tipId)?.hash : null,
  }))

  return (
    <div className="git-visual interactive">
      <div className="git-visual__areas">
        <section className={`git-visual__col ${areas.initialized ? 'is-live' : ''}`}>
          <h3>{fa ? 'Working tree' : 'Working tree'}</h3>
          <small>{fa ? 'ویرایش‌های روی دیسک' : 'Edits on disk'}</small>
          <ul>
            {!areas.initialized ? (
              <li className="git-visual__empty">{fa ? 'ابتدا git init' : 'Run git init first'}</li>
            ) : (
              <>
                {areas.working.map(({ name, status }) => (
                  <li key={name} className={`git-visual__file is-${status}`}>
                    <span>{name}</span>
                    <em>{status}</em>
                  </li>
                ))}
                {!areas.working.length && (
                  <li className="git-visual__empty">{fa ? 'تمیز' : 'clean'}</li>
                )}
              </>
            )}
          </ul>
        </section>

        <div className="git-visual__arrow dir-arrow dir-arrow--forward" aria-hidden="true">→</div>

        <section className={`git-visual__col git-visual__col--stage ${areas.staging.length ? 'is-active' : ''}`}>
          <h3>{fa ? 'Staging' : 'Staging'}</h3>
          <small>{fa ? 'آماده commit' : 'Ready to commit'}</small>
          <ul>
            {areas.staging.map(({ name }) => (
              <li key={name} className="git-visual__file is-staged">
                <span>{name}</span>
              </li>
            ))}
            {!areas.staging.length && (
              <li className="git-visual__empty">{fa ? 'خالی' : 'empty'}</li>
            )}
          </ul>
        </section>

        <div className="git-visual__arrow dir-arrow dir-arrow--forward" aria-hidden="true">→</div>

        <section className={`git-visual__col git-visual__col--repo ${state.commits.length ? 'is-active' : ''}`}>
          <h3>{fa ? 'Repository' : 'Repository'}</h3>
          <small>.git {areas.initialized ? '✓' : '—'}</small>
          <ul>
            {state.commits.map((c) => (
              <li
                key={c.id}
                className={`git-visual__commit ${state.branches[state.HEAD] === c.id ? 'is-head' : ''}`}
              >
                <code>{c.hash}</code>
                <span>{c.message}</span>
              </li>
            ))}
            {!state.commits.length && (
              <li className="git-visual__empty">{fa ? 'بدون commit' : 'no commits'}</li>
            )}
          </ul>
        </section>
      </div>

      <div className="git-visual__graph">
        <h4>{fa ? 'Branchها' : 'Branches'}</h4>
        <div className="git-visual__branches">
          {branchTips.map(({ name, hash, isHead }) => (
            <div key={name} className={`git-visual__branch ${isHead ? 'is-head' : ''}`}>
              <strong>
                {isHead ? <>HEAD <DirArrow kind="forward" /> </> : null}
                {name}
              </strong>
              {hash && <code>{hash}</code>}
            </div>
          ))}
        </div>
        {state.remotes.origin && (
          <p className="git-visual__remote" dir="ltr">
            origin <DirArrow kind="forward" /> {state.remotes.origin.url}
          </p>
        )}
      </div>
    </div>
  )
}
