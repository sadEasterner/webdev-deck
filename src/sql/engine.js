import { SEED_SQL } from './content'

const IDB_NAME = 'webdev-sql-playground'
const IDB_STORE = 'sqlite'
const IDB_KEY = 'db-v4'

function openIdb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, 1)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE)
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function loadBytes() {
  try {
    const db = await openIdb()
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly')
      const req = tx.objectStore(IDB_STORE).get(IDB_KEY)
      req.onsuccess = () => resolve(req.result || null)
      req.onerror = () => reject(req.error)
    })
  } catch {
    return null
  }
}

async function saveBytes(bytes) {
  try {
    const db = await openIdb()
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite')
      tx.objectStore(IDB_STORE).put(bytes, IDB_KEY)
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
  } catch {
    /* ignore quota / private-mode failures */
  }
}

async function clearBytes() {
  try {
    const db = await openIdb()
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite')
      tx.objectStore(IDB_STORE).delete(IDB_KEY)
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
  } catch {
    /* ignore */
  }
}

export function quoteIdent(name) {
  return `"${String(name).replace(/"/g, '""')}"`
}

export function sqlLiteral(value) {
  if (value === null || value === undefined || value === '') return 'NULL'
  if (typeof value === 'number' && Number.isFinite(value)) return String(value)
  return `'${String(value).replace(/'/g, "''")}'`
}

function sqlJsAsset(file) {
  const base = import.meta.env.BASE_URL || '/'
  return `${base.endsWith('/') ? base : `${base}/`}sqljs/${file}`
}

function loadClassicScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-sqljs-src="${src}"]`)
    if (existing) {
      if (typeof window.initSqlJs === 'function') {
        resolve()
        return
      }
      existing.addEventListener('load', () => resolve(), { once: true })
      existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), { once: true })
      return
    }
    const script = document.createElement('script')
    script.src = src
    script.async = false
    script.dataset.sqljsSrc = src
    script.onload = () => resolve()
    script.onerror = () => reject(new Error(`Failed to load ${src}`))
    document.head.appendChild(script)
  })
}

async function loadInitSqlJs() {
  if (typeof window.initSqlJs === 'function') return window.initSqlJs
  await loadClassicScript(sqlJsAsset('sql-wasm-browser.js'))
  if (typeof window.initSqlJs !== 'function') {
    throw new Error('sql.js loaded but did not expose initSqlJs')
  }
  return window.initSqlJs
}

function newDatabase(SQL, bytes) {
  const db = bytes ? new SQL.Database(bytes) : new SQL.Database()
  db.run('PRAGMA foreign_keys = ON;')
  return db
}

function seedDatabase(SQL) {
  const db = newDatabase(SQL)
  db.run(SEED_SQL)
  return db
}

function formatCell(value) {
  if (value === null || value === undefined) return { kind: 'null', text: 'NULL' }
  if (value instanceof Uint8Array) {
    return { kind: 'blob', text: `BLOB ${value.length}B` }
  }
  if (typeof value === 'number') return { kind: 'num', text: String(value) }
  return { kind: 'text', text: String(value) }
}

export function listSchema(db) {
  const tables = db.exec(`
    SELECT name, type, sql
    FROM sqlite_master
    WHERE type IN ('table', 'view')
      AND name NOT LIKE 'sqlite_%'
    ORDER BY type, name;
  `)
  const rows = tables[0]?.values ?? []
  return rows.map(([name, type, sql]) => {
    const info = db.exec(`PRAGMA table_info(${quoteIdent(name)})`)
    const columns = (info[0]?.values ?? []).map((col) => ({
      cid: col[0],
      name: col[1],
      type: col[2] || 'ANY',
      notnull: Boolean(col[3]),
      dflt: col[4],
      pk: Boolean(col[5]),
    }))
    let count = null
    if (type === 'table') {
      try {
        const counted = db.exec(`SELECT COUNT(*) FROM ${quoteIdent(name)}`)
        count = counted[0]?.values?.[0]?.[0] ?? 0
      } catch {
        count = null
      }
    }
    const fk = db.exec(`PRAGMA foreign_key_list(${quoteIdent(name)})`)
    const foreignKeys = (fk[0]?.values ?? []).map((row) => ({
      table: row[2],
      from: row[3],
      to: row[4],
    }))
    return { name, type, sql, columns, count, foreignKeys }
  })
}

export function execSql(db, sql) {
  const trimmed = sql.trim()
  if (!trimmed) {
    return { ok: false, error: 'Empty query.', results: [], changes: 0 }
  }
  try {
    const raw = db.exec(trimmed)
    const changes = db.getRowsModified()
    const results = raw.map((set) => ({
      columns: set.columns,
      rows: set.values.map((row) => row.map(formatCell)),
    }))
    return { ok: true, results, changes, error: null }
  } catch (err) {
    return {
      ok: false,
      error: err?.message || String(err),
      results: [],
      changes: 0,
    }
  }
}

export function buildCreateTableSql(name, columns) {
  const named = columns.filter((col) => col.name.trim())
  const pkCount = named.filter((col) => col.pk).length
  const defs = named.map((col) => {
    const parts = [`  ${quoteIdent(col.name.trim())} ${col.type || 'TEXT'}`]
    if (col.pk && pkCount === 1) {
      parts.push('PRIMARY KEY')
      if (col.type === 'INTEGER' && col.autoincrement) parts.push('AUTOINCREMENT')
    }
    if (col.notnull && !col.pk) parts.push('NOT NULL')
    if (col.unique && !col.pk) parts.push('UNIQUE')
    if (col.dflt.trim() !== '') parts.push(`DEFAULT ${col.dflt.trim()}`)
    const fk = String(col.fk || '').trim()
    const fkMatch = fk.match(/^([A-Za-z_][A-Za-z0-9_]*)\.([A-Za-z_][A-Za-z0-9_]*)$/)
    if (fkMatch) {
      parts.push(`REFERENCES ${quoteIdent(fkMatch[1])}(${quoteIdent(fkMatch[2])})`)
    }
    return parts.join(' ')
  })
  if (pkCount > 1) {
    const keys = named.filter((col) => col.pk).map((col) => quoteIdent(col.name.trim()))
    defs.push(`  PRIMARY KEY (${keys.join(', ')})`)
  }
  return `CREATE TABLE ${quoteIdent(name.trim())} (\n${defs.join(',\n')}\n);`
}

export function buildInsertSql(table, columns, values) {
  const used = columns.filter((col, i) => {
    const raw = values[i]
    if (raw === undefined || raw === null) return false
    if (String(raw).trim() === '') return !col.pk
    return true
  })
  const names = used.map((col) => quoteIdent(col.name))
  if (names.length === 0) {
    return `INSERT INTO ${quoteIdent(table)} DEFAULT VALUES;`
  }
  const literals = used.map((col) => {
    const i = columns.indexOf(col)
    const raw = values[i]
    if (raw === undefined || String(raw).trim() === '') return 'NULL'
    const type = (col.type || '').toUpperCase()
    if (type.includes('INT') || type.includes('REAL') || type.includes('NUM')) {
      const n = Number(raw)
      if (Number.isFinite(n)) return String(n)
    }
    return sqlLiteral(raw)
  })
  return `INSERT INTO ${quoteIdent(table)} (${names.join(', ')})\nVALUES (${literals.join(', ')});`
}

export async function createSqlEngine() {
  const initSqlJs = await loadInitSqlJs()
  const wasmUrl = sqlJsAsset('sql-wasm-browser.wasm')
  const wasmRes = await fetch(wasmUrl)
  if (!wasmRes.ok) throw new Error(`Could not load SQLite wasm (${wasmRes.status})`)
  const wasmBinary = new Uint8Array(await wasmRes.arrayBuffer())
  const SQL = await initSqlJs({
    wasmBinary,
    locateFile: () => wasmUrl,
  })
  const saved = await loadBytes()
  let db
  try {
    db = saved ? newDatabase(SQL, saved) : seedDatabase(SQL)
    db.run('PRAGMA foreign_keys = ON;')
    listSchema(db)
  } catch {
    db = seedDatabase(SQL)
  }

  const persist = async () => {
    await saveBytes(db.export())
  }

  return {
    exec(sql) {
      return execSql(db, sql)
    },
    schema() {
      return listSchema(db)
    },
    async persist() {
      await persist()
    },
    async reset() {
      db.close()
      await clearBytes()
      db = seedDatabase(SQL)
      await persist()
    },
  }
}
