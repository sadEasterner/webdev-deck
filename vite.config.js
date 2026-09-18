import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const root = dirname(fileURLToPath(import.meta.url))

function copySqlJsAssets() {
  const copy = () => {
    const dest = resolve(root, 'public/sqljs')
    mkdirSync(dest, { recursive: true })
    const jsDest = resolve(dest, 'sql-wasm-browser.js')
    copyFileSync(resolve(root, 'node_modules/sql.js/dist/sql-wasm-browser.js'), jsDest)
    copyFileSync(
      resolve(root, 'node_modules/sql.js/dist/sql-wasm-browser.wasm'),
      resolve(dest, 'sql-wasm-browser.wasm')
    )
    const js = readFileSync(jsDest, 'utf8')
    if (!js.includes('window.initSqlJs = initSqlJs')) {
      writeFileSync(jsDest, `${js}\n;window.initSqlJs = initSqlJs;\n`)
    }
  }
  return {
    name: 'copy-sqljs-assets',
    buildStart() {
      copy()
    },
  }
}

export default defineConfig({
  plugins: [react(), copySqlJsAssets()],
  base: '/',
  assetsInclude: ['**/*.wasm'],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
