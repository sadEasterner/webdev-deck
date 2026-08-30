const INITIAL_FILES = {
  'index.html': `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Search</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <h1>Google Search</h1>
  <form action="https://google.com/search" method="get">
    <input name="q" type="search" placeholder="Search…" />
    <button type="submit">Google Search</button>
  </form>
</body>
</html>`,
  'style.css': `body {
  font-family: arial, sans-serif;
  margin: 0;
}
h1 {
  text-align: center;
  margin-top: 10vh;
}`,
}

function shortHash(n) {
  return n.toString(16).padStart(7, '0').slice(-7)
}

function cloneFiles(files) {
  return Object.fromEntries(Object.entries(files).map(([k, v]) => [k, v]))
}

export function createInitialState() {
  return {
    initialized: false,
    files: cloneFiles(INITIAL_FILES),
    staged: {},
    commits: [],
    branches: { main: null },
    HEAD: 'main',
    remotes: {},
    mergeConflict: null,
    commitCounter: 0,
  }
}

function headCommit(state) {
  const id = state.branches[state.HEAD]
  return state.commits.find((c) => c.id === id) || null
}

function committedFiles(state) {
  const c = headCommit(state)
  return c ? { ...c.tree } : {}
}

function fileStatus(state, name) {
  if (!state.files[name]) return null
  if (!state.initialized) return 'untracked'

  const committed = committedFiles(state)[name]
  const working = state.files[name]
  const staged = state.staged[name]

  if (staged !== undefined && staged !== working) return 'staged-and-modified'
  if (staged !== undefined) return 'staged'
  if (committed === undefined) return 'untracked'
  if (committed !== working) return 'modified'
  return 'clean'
}

export function getFileAreas(state) {
  const working = []
  const staging = []
  const repo = []

  if (state.initialized) {
    for (const name of Object.keys(state.files).sort()) {
      const status = fileStatus(state, name)
      if (status === 'staged' || status === 'staged-and-modified') {
        staging.push({ name, status })
      }
      if (status === 'modified' || status === 'untracked' || status === 'staged-and-modified') {
        working.push({ name, status })
      }
    }
  }

  for (const c of state.commits) {
    repo.push({
      id: c.id,
      hash: c.hash,
      message: c.message,
      branch: Object.entries(state.branches).find(([, id]) => id === c.id)?.[0] || null,
    })
  }

  return { working, staging, repo, HEAD: state.HEAD, initialized: state.initialized }
}

function parseGitArgs(tokens) {
  const args = [...tokens]
  const flags = []
  const positional = []
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith('-')) {
      flags.push(args[i])
    } else {
      positional.push(...args.slice(i))
      break
    }
  }
  return { flags, positional }
}

function extractMessage(tokens) {
  const mIdx = tokens.indexOf('-m')
  if (mIdx === -1) return null
  return tokens.slice(mIdx + 1).join(' ').replace(/^["']|["']$/g, '')
}

export function runCommand(state, rawLine, lang = 'en') {
  const line = rawLine.trim()
  if (!line) return { state, output: [], clear: false }

  const tokens = line.match(/(?:[^\s"']+|"[^"]*"|'[^']*')+/g)?.map((t) => t.replace(/^["']|["']$/g, '')) || []
  const [cmd, ...rest] = tokens

  const err = (en, fa) => ({
    state,
    output: [lang === 'fa' ? fa : en],
    error: true,
  })

  if (cmd === 'clear') {
    return { state, output: [], clear: true }
  }

  if (cmd === 'help') {
    return {
      state,
      output: lang === 'fa'
        ? [
            'برای فهرست کامل دستورات، دکمهٔ «راهنما» را در بالا بزنید.',
            'خلاصه: git init | status | add | commit | log | branch | switch | merge | push | pull | restore',
          ]
        : [
            'Open the Help button above for the full command reference.',
            'Quick list: git init | status | add | commit | log | branch | switch | merge | push | pull | restore',
          ],
    }
  }

  if (cmd === 'ls') {
    return { state, output: Object.keys(state.files).sort() }
  }

  if (cmd === 'cat') {
    const file = rest[0]
    if (!file || !state.files[file]) {
      return err(`cat: ${file || '?'}: No such file`, `cat: ${file || '?'}: فایل یافت نشد`)
    }
    return { state, output: state.files[file].split('\n') }
  }

  if (cmd !== 'git') {
    return err(
      `${cmd}: command not found. Type help or try git status`,
      `${cmd}: دستور یافت نشد. help یا git status را امتحان کنید`,
    )
  }

  const sub = rest[0]
  const subArgs = rest.slice(1)

  if (sub === 'init') {
    if (state.initialized) {
      return err('Reinitialized existing Git repository.', 'مخزن Git از قبل وجود دارد.')
    }
    const next = { ...state, initialized: true }
    return {
      state: next,
      output: lang === 'fa'
        ? ['مخزن Git خالی در search-project/ ساخته شد']
        : ['Initialized empty Git repository in search-project/'],
    }
  }

  if (!state.initialized && sub !== 'init') {
    if (sub === 'status') {
      return {
        state,
        output: lang === 'fa'
          ? [
              'fatal: not a git repository (or any of the parent directories): .git',
              'راهنما: ابتدا git init را اجرا کنید، سپس git status فایل‌ها را نشان می‌دهد.',
            ]
          : [
              'fatal: not a git repository (or any of the parent directories): .git',
              'Hint: run git init first, then git status will list your files.',
            ],
        error: true,
      }
    }
    return err('Not a git repository. Run git init first.', 'مخزن Git نیست. ابتدا git init را اجرا کنید.')
  }

  if (sub === 'status') {
    const lines = []
    const branch = state.HEAD
    lines.push(lang === 'fa' ? `روی branch ${branch}` : `On branch ${branch}`)
    if (state.mergeConflict) {
      lines.push(lang === 'fa' ? 'در حال merge — تعارض باید حل شود' : 'You have unmerged paths — fix conflicts then git add')
    }
    const staged = []
    const modified = []
    const untracked = []
    for (const name of Object.keys(state.files).sort()) {
      const s = fileStatus(state, name)
      if (s === 'staged') staged.push(name)
      else if (s === 'staged-and-modified') { staged.push(name); modified.push(name) }
      else if (s === 'modified') modified.push(name)
      else if (s === 'untracked') untracked.push(name)
    }
    if (staged.length) {
      lines.push('')
      lines.push(lang === 'fa' ? 'تغییرات staged برای commit:' : 'Changes to be committed:')
      lines.push(lang === 'fa' ? '  (use "git restore --staged <file>..." to unstage)' : '  (use "git restore --staged <file>..." to unstage)')
      staged.forEach((f) => lines.push(`        ${lang === 'fa' ? 'new file' : 'new file'}:   ${f}`))
    }
    if (modified.length) {
      lines.push('')
      lines.push(lang === 'fa' ? 'تغییرات commit نشده:' : 'Changes not staged for commit:')
      lines.push(lang === 'fa' ? '  (use "git add <file>..." to update what will be committed)' : '  (use "git add <file>..." to update what will be committed)')
      modified.forEach((f) => lines.push(`        ${lang === 'fa' ? 'modified' : 'modified'}:   ${f}`))
    }
    if (untracked.length) {
      lines.push('')
      lines.push(lang === 'fa' ? 'فایل‌های untracked:' : 'Untracked files:')
      lines.push(lang === 'fa' ? '  (use "git add <file>..." to include in what will be committed)' : '  (use "git add <file>..." to include in what will be committed)')
      untracked.forEach((f) => lines.push(`        ${f}`))
    }
    if (!staged.length && !modified.length && !untracked.length) {
      lines.push('')
      lines.push(lang === 'fa' ? 'کاری برای commit نیست، working tree تمیز است' : 'nothing to commit, working tree clean')
    }
    return { state, output: lines }
  }

  if (sub === 'add') {
    const target = subArgs[0]
    if (!target) return err('Nothing specified to add.', 'فایلی برای add مشخص نشده.')
    const names = target === '.' ? Object.keys(state.files) : [target]
    const next = { ...state, staged: { ...state.staged } }
    for (const name of names) {
      if (!state.files[name]) {
        return err(`pathspec '${name}' did not match any files`, `pathspec '${name}' با هیچ فایلی مطابقت ندارد`)
      }
      next.staged[name] = state.files[name]
    }
    return { state: next, output: [] }
  }

  if (sub === 'commit') {
    const msg = extractMessage(subArgs)
    if (!msg) return err('Aborting commit: message required (-m).', 'commit لغو شد: پیام لازم است (-m).')
    const stagedNames = Object.keys(state.staged)
    if (!stagedNames.length && !state.mergeConflict) {
      return err('Nothing staged. Use git add first.', 'چیزی staged نیست. ابتدا git add کنید.')
    }
    const tree = { ...committedFiles(state) }
    for (const [name, content] of Object.entries(state.staged)) {
      tree[name] = content
    }
    state.commitCounter += 1
    const commit = {
      id: state.commitCounter,
      hash: shortHash(state.commitCounter),
      message: msg,
      parent: state.branches[state.HEAD],
      tree,
    }
    const commits = [...state.commits, commit]
    const branches = { ...state.branches, [state.HEAD]: commit.id }
    const staged = {}
    const mergeConflict = state.mergeConflict && stagedNames.includes(state.mergeConflict) ? null : state.mergeConflict
    return {
      state: { ...state, commits, branches, staged, mergeConflict },
      output: [
        lang === 'fa'
          ? `[${state.HEAD} ${commit.hash}] ${msg}`
          : `[${state.HEAD} ${commit.hash}] ${msg}`,
        lang === 'fa' ? `${stagedNames.length} فایل تغییر کرد` : `${stagedNames.length} file(s) changed`,
      ],
    }
  }

  if (sub === 'log') {
    const oneline = subArgs.includes('--oneline')
    const branchTip = state.branches[state.HEAD]
    const chain = []
    let cur = state.commits.find((c) => c.id === branchTip)
    while (cur) {
      chain.push(cur)
      cur = cur.parent ? state.commits.find((c) => c.id === cur.parent) : null
    }
    if (!chain.length) {
      return { state, output: [lang === 'fa' ? 'هنوز commitی نیست' : 'No commits yet'] }
    }
    return {
      state,
      output: chain.map((c) =>
        oneline ? `${c.hash} ${c.message}` : `commit ${c.hash}\n    ${c.message}`,
      ),
    }
  }

  if (sub === 'branch') {
    if (subArgs[0] === '-a' || subArgs.includes('-a')) {
      const lines = Object.keys(state.branches).map((b) => {
        const tip = state.branches[b]
        const mark = b === state.HEAD ? '* ' : '  '
        const hash = tip ? state.commits.find((c) => c.id === tip)?.hash || '' : ''
        return `${mark}${b}${hash ? ` ${hash}` : ''}`
      })
      return { state, output: lines.length ? lines : [lang === 'fa' ? 'هنوز branchی نیست' : 'No branches yet'] }
    }
    const name = subArgs[0]
    if (!name) {
      const lines = Object.keys(state.branches).map((b) => `${b === state.HEAD ? '* ' : '  '}${b}`)
      return { state, output: lines }
    }
    if (state.branches[name]) {
      return err(`A branch named '${name}' already exists.`, `branch '${name}' از قبل وجود دارد.`)
    }
    return { state: { ...state, branches: { ...state.branches, [name]: state.branches[state.HEAD] } }, output: [] }
  }

  if (sub === 'switch' || sub === 'checkout') {
    const create = subArgs[0] === '-c' || subArgs[0] === '-b'
    const name = create ? subArgs[1] : subArgs[0]
    if (!name) return err('Branch name required.', 'نام branch لازم است.')
    let next = { ...state }
    if (create) {
      if (state.branches[name]) {
        return err(`Branch '${name}' already exists.`, `branch '${name}' از قبل وجود دارد.`)
      }
      next.branches = { ...state.branches, [name]: state.branches[state.HEAD] }
    } else if (!state.branches[name]) {
      return err(`Branch '${name}' not found.`, `branch '${name}' یافت نشد.`)
    }
    const tip = next.branches[name]
    const commit = tip ? state.commits.find((c) => c.id === tip) : null
    const files = commit ? cloneFiles(commit.tree) : cloneFiles(INITIAL_FILES)
    next = { ...next, HEAD: name, files, staged: {}, mergeConflict: null }
    return {
      state: next,
      output: [lang === 'fa' ? `به branch '${name}' رفتید` : `Switched to branch '${name}'`],
    }
  }

  if (sub === 'merge') {
    const name = subArgs[0]
    if (!name) return err('Branch to merge required.', 'branch برای merge لازم است.')
    if (!state.branches[name]) return err(`Branch '${name}' not found.`, `branch '${name}' یافت نشد.`)
    if (name === state.HEAD) return err('Cannot merge branch with itself.', 'نمی‌توان branch را با خودش merge کرد.')

    const oursTip = state.branches[state.HEAD]
    const theirsTip = state.branches[name]
    if (!theirsTip) {
      return err(`Branch '${name}' has no commits.`, `branch '${name}' commit ندارد.`)
    }

    const theirsCommit = state.commits.find((c) => c.id === theirsTip)
    const tree = oursTip
      ? { ...state.commits.find((c) => c.id === oursTip).tree }
      : {}

    // Scripted conflict on index.html h1 when branches diverged on title
    const theirsHtml = theirsCommit.tree['index.html'] || ''
    const oursHtml = tree['index.html'] || state.files['index.html'] || ''
    const hasConflict =
      theirsHtml.includes('<h1>') &&
      oursHtml.includes('<h1>') &&
      theirsHtml !== oursHtml &&
      theirsHtml.match(/<h1>[^<]+<\/h1>/)?.[0] !== oursHtml.match(/<h1>[^<]+<\/h1>/)?.[0]

    if (hasConflict) {
      const oursH1 = oursHtml.match(/<h1>[^<]+<\/h1>/)?.[0] || '<h1>Ours</h1>'
      const theirsH1 = theirsHtml.match(/<h1>[^<]+<\/h1>/)?.[0] || '<h1>Theirs</h1>'
      const conflicted = oursHtml.replace(
        /<h1>[^<]+<\/h1>/,
        `<<<<<<< HEAD\n  ${oursH1}\n=======\n  ${theirsH1}\n>>>>>>> ${name}`,
      )
      return {
        state: {
          ...state,
          files: { ...state.files, 'index.html': conflicted },
          mergeConflict: 'index.html',
        },
        output: [
          lang === 'fa' ? `تعارض در index.html — فایل را ویرایش کنید` : `CONFLICT in index.html — edit file to resolve`,
          lang === 'fa' ? 'سپس: git add index.html && git commit -m "Resolve conflict"' : 'Then: git add index.html && git commit -m "Resolve conflict"',
        ],
        error: true,
      }
    }

    // Fast-forward or merge commit
    const merged = { ...tree, ...theirsCommit.tree }
    state.commitCounter += 1
    const commit = {
      id: state.commitCounter,
      hash: shortHash(state.commitCounter),
      message: lang === 'fa' ? `Merge branch '${name}'` : `Merge branch '${name}'`,
      parent: oursTip,
      parent2: theirsTip,
      tree: merged,
    }
    const commits = [...state.commits, commit]
    const branches = { ...state.branches, [state.HEAD]: commit.id }
    return {
      state: { ...state, commits, branches, files: cloneFiles(merged), staged: {} },
      output: [lang === 'fa' ? `Merge branch '${name}' انجام شد` : `Merge made by recursive strategy.`],
    }
  }

  if (sub === 'remote') {
    if (subArgs[0] === 'add' && subArgs[1] === 'origin') {
      const url = subArgs[2] || 'https://github.com/you/search.git'
      return {
        state: { ...state, remotes: { ...state.remotes, origin: { url, branches: {} } } },
        output: [],
      }
    }
    return err('Try: git remote add origin <url>', 'امتحان کنید: git remote add origin <url>')
  }

  if (sub === 'push') {
    const remote = state.remotes.origin
    if (!remote) return err('No remote origin. Run git remote add origin <url>', 'remote origin نیست.')
    const tip = state.branches[state.HEAD]
    if (!tip) return err('Nothing to push — make a commit first.', 'چیزی برای push نیست — ابتدا commit کنید.')
    const branch = subArgs[0] === 'origin'
      ? (subArgs[1] || state.HEAD)
      : (subArgs[0] || state.HEAD)
    const next = {
      ...state,
      remotes: {
        ...state.remotes,
        origin: {
          ...remote,
          branches: { ...remote.branches, [branch]: tip },
        },
      },
    }
    return {
      state: next,
      output: [
        lang === 'fa'
          ? `به origin/${branch} push شد (${state.commits.find((c) => c.id === tip)?.hash})`
          : `Pushed to origin/${branch} (${state.commits.find((c) => c.id === tip)?.hash})`,
      ],
    }
  }

  if (sub === 'pull') {
    const remote = state.remotes.origin
    if (!remote) return err('No remote origin.', 'remote origin نیست.')
    const branch = subArgs[1] === 'origin' ? (subArgs[2] || state.HEAD) : (subArgs[1] || state.HEAD)
    const remoteTip = remote.branches[branch]
    if (!remoteTip) {
      return err('Remote has no commits on this branch.', 'remote روی این branch commit ندارد.')
    }
    const commit = state.commits.find((c) => c.id === remoteTip)
    const branches = { ...state.branches, [branch]: remoteTip }
    return {
      state: { ...state, branches, files: cloneFiles(commit.tree), HEAD: branch, staged: {} },
      output: [lang === 'fa' ? `از origin/${branch} pull شد` : `Already up to date.`],
    }
  }

  if (sub === 'restore') {
    const name = subArgs[subArgs.indexOf('--staged') !== -1 ? subArgs.indexOf('--staged') + 1 : 0] || subArgs[0]
    if (subArgs.includes('--staged')) {
      const next = { ...state, staged: { ...state.staged } }
      delete next.staged[name]
      return { state: next, output: [] }
    }
    const committed = committedFiles(state)[name]
    if (committed === undefined) {
      return err(`Path '${name}' is untracked.`, `مسیر '${name}' untracked است.`)
    }
    return {
      state: { ...state, files: { ...state.files, [name]: committed } },
      output: [],
    }
  }

  if (sub === 'reset' && subArgs[0] === 'HEAD') {
    const name = subArgs[1]
    if (!name) return err('File name required.', 'نام فایل لازم است.')
    const next = { ...state, staged: { ...state.staged } }
    delete next.staged[name]
    return { state: next, output: [] }
  }

  return err(
    `git ${sub}: not supported in this playground. Type help`,
    `git ${sub}: در این playground پشتیبانی نمی‌شود. help را ببینید`,
  )
}

export function updateFile(state, name, content) {
  if (!state.files[name]) return state
  return { ...state, files: { ...state.files, [name]: content } }
}

export function checkMissions(state, completed) {
  const done = new Set(completed)
  const head = headCommit(state)
  const missions = []

  if (!done.has(0) && state.initialized) done.add(0)
  if (!done.has(1) && state.files['index.html'] !== INITIAL_FILES['index.html']) done.add(1)
  if (!done.has(2) && state.staged['index.html'] !== undefined) done.add(2)
  if (!done.has(3) && state.commits.length >= 1) done.add(3)
  if (!done.has(4)) {
    const otherBranch = Object.keys(state.branches).find((b) => b !== 'main' && state.branches[b])
    if (otherBranch && state.commits.length >= 2) done.add(4)
  }
  if (!done.has(5) && (state.mergeConflict === null && state.commits.some((c) => c.parent2))) done.add(5)

  return [...done]
}
