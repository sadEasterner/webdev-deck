const SQL_KEYWORDS = new Set([
  'SELECT', 'FROM', 'WHERE', 'INSERT', 'UPDATE', 'DELETE', 'JOIN', 'ON',
  'AND', 'OR', 'LIKE', 'ORDER', 'BY', 'INTO', 'VALUES', 'SET', 'INNER',
  'LEFT', 'RIGHT', 'FULL', 'OUTER', 'CROSS', 'NATURAL', 'AS', 'NOT', 'NULL',
  'IN', 'BETWEEN', 'DISTINCT', 'LIMIT', 'OFFSET', 'ASC', 'DESC', 'CREATE',
  'TABLE', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'ALTER', 'DROP',
  'INDEX', 'VIEW', 'TRIGGER', 'BEGIN', 'COMMIT', 'ROLLBACK', 'WITH',
  'RECURSIVE', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'GROUP', 'HAVING',
  'UNION', 'INTERSECT', 'EXCEPT', 'EXISTS', 'IS', 'ALL', 'ANY', 'SOME',
  'CAST', 'DEFAULT', 'CHECK', 'UNIQUE', 'CONSTRAINT', 'AUTOINCREMENT',
  'IF', 'REPLACE', 'IGNORE', 'CASCADE', 'RESTRICT', 'PRAGMA', 'EXPLAIN',
  'QUERY', 'PLAN', 'OVER', 'PARTITION', 'WINDOW', 'FILTER', 'UNBOUNDED',
  'PRECEDING', 'FOLLOWING', 'CURRENT', 'ROW', 'ROWS', 'RANGE', 'SAVEPOINT',
  'RELEASE', 'GLOB', 'REGEXP', 'COLLATE', 'ESCAPE', 'TEMP', 'TEMPORARY',
  'INTEGER', 'TEXT', 'REAL', 'BLOB', 'NUMERIC', 'BOOLEAN', 'TRUE', 'FALSE',
  'ADD', 'COLUMN', 'RENAME', 'TO', 'USING', 'VACUUM', 'ANALYZE', 'ATTACH',
  'DETACH', 'TRANSACTION', 'WITHOUT', 'ROWID', 'STRICT',
])

const SQL_FUNCS = new Set([
  'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'ROUND', 'ABS', 'COALESCE', 'NULLIF',
  'LENGTH', 'LOWER', 'UPPER', 'SUBSTR', 'TRIM', 'REPLACE', 'INSTR',
  'DATE', 'TIME', 'DATETIME', 'STRFTIME', 'JULIANDAY', 'RANK', 'DENSE_RANK',
  'ROW_NUMBER', 'LAG', 'LEAD', 'NTILE', 'FIRST_VALUE', 'LAST_VALUE',
  'GROUP_CONCAT', 'TOTAL', 'HEX', 'QUOTE', 'TYPEOF', 'IFNULL', 'IIF',
  'PRINTF', 'FORMAT', 'JSON', 'JSON_EXTRACT',
])

function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export function highlightSql(code) {
  const tokens = []
  const push = (type, value) => {
    tokens.push({ type, value })
  }
  const src = code
  let pos = 0
  while (pos < src.length) {
    if (src[pos] === '-' && src[pos + 1] === '-') {
      let end = src.indexOf('\n', pos)
      if (end === -1) end = src.length
      push('cm', src.slice(pos, end))
      pos = end
      continue
    }
    if (src[pos] === '/' && src[pos + 1] === '*') {
      let end = src.indexOf('*/', pos + 2)
      if (end === -1) end = src.length
      else end += 2
      push('cm', src.slice(pos, end))
      pos = end
      continue
    }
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
    if (/\d/.test(src[pos]) && (pos === 0 || /[\s(,=:[\]+\-*/%<>!]/.test(src[pos - 1]))) {
      let end = pos
      while (end < src.length && /[\d.]/.test(src[end])) end++
      push('num', src.slice(pos, end))
      pos = end
      continue
    }
    if (/[a-zA-Z_]/.test(src[pos])) {
      let end = pos
      while (end < src.length && /[a-zA-Z0-9_]/.test(src[end])) end++
      const word = src.slice(pos, end)
      const upper = word.toUpperCase()
      if (SQL_KEYWORDS.has(upper)) push('kw', word)
      else if (SQL_FUNCS.has(upper)) push('fn', word)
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
