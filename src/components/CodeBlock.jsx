import { useState } from 'react'

/**
 * Tiny token-based syntax highlighter — no external deps.
 * Supports html, css, js, bash, sql, python (generic).
 *
 * Important: never re-process highlighter markup. Attribute/property regexes
 * must run before span tags are injected (or only match escaped source text),
 * otherwise strings like class="tok-tag" leak as visible text.
 */
function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function highlightJs(code) {
  // Process comments and strings first via placeholders
  const tokens = []
  const push = (type, value) => {
    tokens.push({ type, value })
  }

  const src = code
  let pos = 0
  while (pos < src.length) {
    // line comment
    if (src[pos] === '/' && src[pos + 1] === '/') {
      let end = src.indexOf('\n', pos)
      if (end === -1) end = src.length
      push('cm', src.slice(pos, end))
      pos = end
      continue
    }
    // string
    if (src[pos] === '"' || src[pos] === "'" || src[pos] === '`') {
      const q = src[pos]
      let end = pos + 1
      while (end < src.length && src[end] !== q) {
        if (src[end] === '\\') end++
        end++
      }
      end = Math.min(end + 1, src.length)
      push('str', src.slice(pos, end))
      pos = end
      continue
    }
    // number
    if (/\d/.test(src[pos]) && (pos === 0 || /[\s(,=:[\]+\-*/%]/.test(src[pos - 1]))) {
      let end = pos
      while (end < src.length && /[\d.]/.test(src[end])) end++
      push('num', src.slice(pos, end))
      pos = end
      continue
    }
    // word
    if (/[a-zA-Z_$]/.test(src[pos])) {
      let end = pos
      while (end < src.length && /[a-zA-Z0-9_$]/.test(src[end])) end++
      const word = src.slice(pos, end)
      const kws = new Set([
        'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for',
        'while', 'new', 'class', 'import', 'export', 'from', 'default',
        'true', 'false', 'null', 'undefined', 'async', 'await', 'of', 'in',
        'typeof', 'addEventListener', 'querySelector', 'classList',
      ])
      if (kws.has(word)) push('kw', word)
      else if (end < src.length && src[end] === '(') push('fn', word)
      else push('plain', word)
      pos = end
      continue
    }
    push('plain', src[pos])
    pos++
  }

  return tokens
    .map((t) => {
      if (t.type === 'plain') return escapeHtml(t.value)
      return `<span class="tok-${t.type}">${escapeHtml(t.value)}</span>`
    })
    .join('')
}

function highlightHtml(code) {
  let html = escapeHtml(code)

  // 1. Attributes FIRST — before any <span> markup exists.
  //    If tags were highlighted first, this regex would re-match
  //    class="tok-tag" on the injected spans and leak markup as text.
  html = html.replace(
    /\s([\w-]+)=("[^"]*"|'[^']*')/g,
    ' <span class="tok-attr">$1</span>=<span class="tok-str">$2</span>'
  )

  // 2. Comments (escaped form)
  html = html.replace(
    /(&lt;!--[\s\S]*?--&gt;)/g,
    '<span class="tok-cm">$1</span>'
  )

  // 3. Tags — only match escaped &lt; so real <span> tags are never re-processed
  html = html.replace(
    /(&lt;\/?)([\w-]+)/g,
    '$1<span class="tok-tag">$2</span>'
  )

  return html
}

function highlightCss(code) {
  // Work on escaped text; never feed already-injected spans back through
  // attribute-like regexes. Selectors first, then props/values on remaining text.
  const parts = []
  let html = escapeHtml(code)

  // Extract comments into placeholders so prop/value rules don't touch them
  html = html.replace(/(\/\*[\s\S]*?\*\/)/g, (m) => {
    parts.push(`<span class="tok-cm">${m}</span>`)
    return `\u0000${parts.length - 1}\u0000`
  })

  // Selectors (line start through {)
  html = html.replace(
    /(^|\n)([^{}@/\n\u0000][^{]*?)(\s*\{)/g,
    '$1<span class="tok-sel">$2</span>$3'
  )

  // Properties — only on source-like identifiers, not inside our placeholders
  html = html.replace(
    /([\w-]+)(\s*:)/g,
    '<span class="tok-prop">$1</span>$2'
  )

  // Values after colons.
  // Strings BEFORE numbers — if numbers ran first, the string regex would
  // re-match class="tok-num" on the injected spans and leak markup as text.
  html = html.replace(
    /(:\s*)([^;{}]+)/g,
    (_, col, val) => {
      if (val.includes('\u0000')) return col + val
      const v = val
        .replace(
          /('(?:\\.|[^'])*'|"(?:\\.|[^"])*")/g,
          '<span class="tok-str">$1</span>'
        )
        .replace(
          /(#[0-9a-fA-F]{3,8}|\d+\.?\d*(px|rem|em|%|vh|vw)?)/g,
          '<span class="tok-num">$1</span>'
        )
      return col + v
    }
  )

  // Restore comments
  return html.replace(/\u0000(\d+)\u0000/g, (_, i) => parts[Number(i)])
}

function highlightBash(code) {
  // Commands first on escaped text, then comments — never re-match span attrs
  let html = escapeHtml(code)
  html = html.replace(
    /^(\s*)(pwd|ls|cd|mkdir|cat|touch|npm|node|git)\b/gm,
    '$1<span class="tok-fn">$2</span>'
  )
  html = html.replace(/(#[^\n]*)$/gm, '<span class="tok-cm">$1</span>')
  return html
}

const SQL_KEYWORDS = new Set([
  'SELECT', 'FROM', 'WHERE', 'INSERT', 'UPDATE', 'DELETE', 'JOIN', 'ON',
  'AND', 'OR', 'LIKE', 'ORDER', 'BY', 'INTO', 'VALUES', 'SET', 'INNER',
  'LEFT', 'RIGHT', 'FULL', 'OUTER', 'AS', 'NOT', 'NULL', 'IN', 'BETWEEN',
  'DISTINCT', 'LIMIT', 'ASC', 'DESC', 'CREATE', 'TABLE', 'PRIMARY', 'KEY',
  'FOREIGN', 'REFERENCES',
])

function highlightSql(code) {
  const tokens = []
  const push = (type, value) => {
    tokens.push({ type, value })
  }

  const src = code
  let pos = 0
  while (pos < src.length) {
    // line comment --
    if (src[pos] === '-' && src[pos + 1] === '-') {
      let end = src.indexOf('\n', pos)
      if (end === -1) end = src.length
      push('cm', src.slice(pos, end))
      pos = end
      continue
    }
    // string
    if (src[pos] === "'" || src[pos] === '"') {
      const q = src[pos]
      let end = pos + 1
      while (end < src.length && src[end] !== q) {
        if (src[end] === q && src[end + 1] === q) end += 2
        else end++
      }
      end = Math.min(end + 1, src.length)
      push('str', src.slice(pos, end))
      pos = end
      continue
    }
    // number
    if (/\d/.test(src[pos]) && (pos === 0 || /[\s(,=:[\]+\-*/%<>!]/.test(src[pos - 1]))) {
      let end = pos
      while (end < src.length && /[\d.]/.test(src[end])) end++
      push('num', src.slice(pos, end))
      pos = end
      continue
    }
    // word / keyword
    if (/[a-zA-Z_]/.test(src[pos])) {
      let end = pos
      while (end < src.length && /[a-zA-Z0-9_]/.test(src[end])) end++
      const word = src.slice(pos, end)
      if (SQL_KEYWORDS.has(word.toUpperCase())) push('kw', word)
      else push('plain', word)
      pos = end
      continue
    }
    push('plain', src[pos])
    pos++
  }

  return tokens
    .map((t) => {
      if (t.type === 'plain') return escapeHtml(t.value)
      return `<span class="tok-${t.type}">${escapeHtml(t.value)}</span>`
    })
    .join('')
}

const PY_KEYWORDS = new Set([
  'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break',
  'break', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except',
  'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda',
  'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with',
  'yield',
])

function highlightPython(code) {
  const tokens = []
  const push = (type, value) => {
    tokens.push({ type, value })
  }

  const src = code
  let pos = 0
  while (pos < src.length) {
    // line comment
    if (src[pos] === '#') {
      let end = src.indexOf('\n', pos)
      if (end === -1) end = src.length
      push('cm', src.slice(pos, end))
      pos = end
      continue
    }
    // string (including triple quotes)
    if (src[pos] === "'" || src[pos] === '"') {
      const q = src[pos]
      const triple = src.slice(pos, pos + 3) === q + q + q
      if (triple) {
        let end = pos + 3
        while (end < src.length && src.slice(end, end + 3) !== q + q + q) end++
        end = Math.min(end + 3, src.length)
        push('str', src.slice(pos, end))
        pos = end
        continue
      }
      let end = pos + 1
      while (end < src.length && src[end] !== q) {
        if (src[end] === '\\') end++
        end++
      }
      end = Math.min(end + 1, src.length)
      push('str', src.slice(pos, end))
      pos = end
      continue
    }
    // number
    if (/\d/.test(src[pos]) && (pos === 0 || /[\s(,=:[\]+\-*/%<>!]/.test(src[pos - 1]))) {
      let end = pos
      while (end < src.length && /[\d.]/.test(src[end])) end++
      push('num', src.slice(pos, end))
      pos = end
      continue
    }
    // word / keyword
    if (/[a-zA-Z_]/.test(src[pos])) {
      let end = pos
      while (end < src.length && /[a-zA-Z0-9_]/.test(src[end])) end++
      const word = src.slice(pos, end)
      if (PY_KEYWORDS.has(word)) push('kw', word)
      else if (end < src.length && src[end] === '(') push('fn', word)
      else push('plain', word)
      pos = end
      continue
    }
    push('plain', src[pos])
    pos++
  }

  return tokens
    .map((t) => {
      if (t.type === 'plain') return escapeHtml(t.value)
      return `<span class="tok-${t.type}">${escapeHtml(t.value)}</span>`
    })
    .join('')
}

function highlight(code, lang) {
  switch (lang) {
    case 'html':
      return highlightHtml(code)
    case 'css':
      return highlightCss(code)
    case 'js':
    case 'javascript':
    case 'jsx':
      return highlightJs(code)
    case 'bash':
    case 'shell':
      return highlightBash(code)
    case 'sql':
      return highlightSql(code)
    case 'py':
    case 'python':
      return highlightPython(code)
    default:
      return escapeHtml(code)
  }
}

function copyTextFallback(text) {
  const ta = document.createElement('textarea')
  ta.value = text
  ta.setAttribute('readonly', '')
  ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:0;'
  document.body.appendChild(ta)
  ta.focus()
  ta.select()
  ta.setSelectionRange(0, text.length)
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  document.body.removeChild(ta)
  return ok
}

async function copyText(text) {
  // navigator.clipboard only works in secure contexts (HTTPS / localhost).
  // Production on http://host:port needs the execCommand fallback.
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      /* fall through */
    }
  }
  return copyTextFallback(text)
}

export default function CodeBlock({ code, lang = 'js', label, highlightLines, copy = true }) {
  const [status, setStatus] = useState('idle') // idle | copied | failed
  const trimmed = code.replace(/^\n|\n$/g, '')
  const lines = trimmed.split('\n')
  const html = lines
    .map((line, idx) => {
      const n = idx + 1
      const hl = highlightLines && highlightLines.includes(n)
      const inner = highlight(line, lang)
      return hl
        ? `<span class="tok-hl">${inner || ' '}</span>`
        : inner
    })
    .join('\n')

  async function copyCode(e) {
    e.preventDefault()
    e.stopPropagation()
    const ok = await copyText(trimmed)
    setStatus(ok ? 'copied' : 'failed')
    window.setTimeout(() => setStatus('idle'), 1400)
  }

  const labelText =
    status === 'copied' ? 'Copied' : status === 'failed' ? 'Failed' : 'Copy'

  return (
    <div className="code-block" dir="ltr">
      {label && <div className="code-block__label">{label}</div>}
      {copy && (
        <button
          type="button"
          className={`code-block__copy interactive${status === 'copied' ? ' is-copied' : ''}${status === 'failed' ? ' is-failed' : ''}`}
          onClick={copyCode}
          onMouseDown={(e) => e.stopPropagation()}
          aria-label={status === 'copied' ? 'Copied' : 'Copy code'}
        >
          {labelText}
        </button>
      )}
      <pre dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  )
}
