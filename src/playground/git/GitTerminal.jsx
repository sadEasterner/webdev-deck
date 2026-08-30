import { useEffect, useRef, useState } from 'react'

function TerminalPrompt({ initialized, branch }) {
  if (initialized && branch) {
    return (
      <span className="terminal__prompt playground-terminal__prompt">
        <span className="playground-terminal__branch">({branch})</span>
        {' $ '}
      </span>
    )
  }
  return <span className="terminal__prompt">$ </span>
}

export default function GitTerminal({ onRun, welcome, lang, initialized, branch }) {
  const [history, setHistory] = useState(() =>
    welcome?.length ? welcome.map((line) => ({ type: 'out', text: line })) : [],
  )
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [histIdx, setHistIdx] = useState(-1)
  const bodyRef = useRef(null)
  const inputRef = useRef(null)
  const onRunRef = useRef(onRun)
  const stickToBottomRef = useRef(true)
  onRunRef.current = onRun

  useEffect(() => {
    const el = bodyRef.current
    if (!el || !stickToBottomRef.current) return
    el.scrollTop = el.scrollHeight
  }, [history])

  function handleScroll() {
    const el = bodyRef.current
    if (!el) return
    const dist = el.scrollHeight - el.scrollTop - el.clientHeight
    stickToBottomRef.current = dist < 48
  }

  function handleWheel(e) {
    e.stopPropagation()
  }

  function submit(e) {
    e?.preventDefault()
    const cmd = input.trim()
    if (!cmd) return

    setInput('')
    setCmdHistory((c) => [...c, cmd])
    setHistIdx(-1)
    stickToBottomRef.current = true

    const result = onRunRef.current(cmd)

    setHistory((h) => {
      if (result?.clear) {
        return welcome?.length ? welcome.map((line) => ({ type: 'out', text: line })) : []
      }

      const next = [...h, { type: 'in', text: cmd, branch: initialized && branch ? branch : null }]
      const outputLines = Array.isArray(result?.output)
        ? result.output
        : result?.output != null && result.output !== ''
          ? [String(result.output)]
          : []
      if (outputLines.length) {
        next.push(
          ...outputLines.map((text) => ({
            type: result.error ? 'err' : 'out',
            text,
          })),
        )
      }
      return next
    })
  }

  function onKeyDown(e) {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!cmdHistory.length) return
      const next = histIdx === -1 ? cmdHistory.length - 1 : Math.max(0, histIdx - 1)
      setHistIdx(next)
      setInput(cmdHistory[next])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (histIdx === -1) return
      const next = histIdx + 1
      if (next >= cmdHistory.length) {
        setHistIdx(-1)
        setInput('')
      } else {
        setHistIdx(next)
        setInput(cmdHistory[next])
      }
    }
  }

  return (
    <div className="terminal playground-terminal interactive" dir="ltr">
      <div className="terminal__bar">
        <span className="terminal__dot" />
        <span className="terminal__dot" />
        <span className="terminal__dot" />
        <span className="playground-terminal__title">
          bash — search-project{initialized && branch ? ` (${branch})` : ''}
        </span>
      </div>
      <div
        className="playground-terminal__scroll"
        ref={bodyRef}
        onScroll={handleScroll}
        onWheel={handleWheel}
      >
        {history.map((line, i) => (
          <div
            key={i}
            className={`terminal__line playground-terminal__line playground-terminal__line--${line.type}`}
            style={{ opacity: 1, animation: 'none' }}
          >
            {line.type === 'in' && (
              line.branch
                ? (
                  <span className="terminal__prompt playground-terminal__prompt">
                    <span className="playground-terminal__branch">({line.branch})</span>
                    {' $ '}
                  </span>
                )
                : <span className="terminal__prompt">$ </span>
            )}
            {line.text || '\u00a0'}
          </div>
        ))}
      </div>
      <form
        className="playground-terminal__form"
        onSubmit={submit}
        onClick={() => inputRef.current?.focus()}
      >
        <TerminalPrompt initialized={initialized} branch={branch} />
        <input
          ref={inputRef}
          className="playground-terminal__input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          spellCheck={false}
          autoComplete="off"
          aria-label={lang === 'fa' ? 'دستور ترمینال' : 'Terminal command'}
        />
      </form>
    </div>
  )
}
