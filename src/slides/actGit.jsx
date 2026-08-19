import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'

const L = [
  {
    en: { title: 'Why Version Control?', kicker: 'Week 1 · Git', lede: 'Git tracks every change so you can collaborate, experiment, and undo mistakes safely.' },
    fa: { title: 'چرا کنترل نسخه؟', kicker: 'هفتهٔ ۱ · Git', lede: 'Git هر تغییر را ثبت می‌کند تا بتوانید همکاری کنید، آزمایش کنید و اشتباهات را ایمن برگردانید.' },
    concepts: [['snapshot', 'A complete copy of all files at a point in time', 'یک نسخهٔ کامل از همهٔ فایل‌ها در یک لحظه'], ['history', 'The log of every snapshot ever made', 'تاریخچهٔ همهٔ نسخه‌های ذخیره‌شده'], ['revert', 'Jump back to any earlier snapshot', 'برگشتن به هر نسخهٔ قبلی'], ['branch', 'A parallel timeline to try ideas', 'یک خط زمانی موازی برای آزمایش ایده‌ها']],
    code: `# Without Git\n# v1_final.zip, v1_final2.zip, v1_FINAL_USE_THIS.zip …\n\n# With Git\ngit log --oneline\n# a3f91c2  Fix login bug\n# 8b2d44e  Add search page\n# 3c1f00a  Initial commit`,
  },
  {
    en: { title: 'The Three Areas', kicker: 'Working tree · staging · repository', lede: 'Files move through three areas before they become a permanent commit.' },
    fa: { title: 'سه ناحیه', kicker: 'Working tree · staging · مخزن', lede: 'فایل‌ها پیش از اینکه commit دائمی شوند از سه ناحیه عبور می‌کنند.' },
    concepts: [['working tree', 'Files on disk — your edits live here', 'فایل‌های روی دیسک — ویرایش‌ها اینجا هستند'], ['staging area', 'Chosen changes, ready to commit', 'تغییرات انتخاب‌شده، آماده برای commit'], ['repository (.git)', 'Permanent history stored by Git', 'تاریخچهٔ دائمی ذخیره‌شده توسط Git'], ['HEAD', 'Pointer to the current commit', 'اشاره‌گر به commit فعلی']],
    code: `git add index.html      # stage one file\ngit add .               # stage everything changed\ngit status              # see what is staged vs modified\ngit commit -m "Add nav"  # save staged changes permanently`,
  },
  {
    en: { title: 'Commits Tell a Story', kicker: 'Atomic, purposeful messages', lede: 'Each commit should do one thing and explain why, not just what.' },
    fa: { title: 'Commitها داستان می‌گویند', kicker: 'پیام‌های هدفمند و اتمیک', lede: 'هر commit باید یک کار انجام دهد و توضیح دهد چرا، نه فقط چه چیزی.' },
    concepts: [['atomic', 'One logical change per commit', 'یک تغییر منطقی در هر commit'], ['imperative', '"Add feature" not "Added" or "Adding"', '"Add feature" نه "Added" یا "Adding"'], ['why, not what', 'The diff already shows what changed', 'diff قبلاً نشان می‌دهد چه چیزی عوض شد'], ['reference', 'Link to ticket or issue when relevant', 'در صورت لزوم به issue اشاره کنید']],
    code: `# Bad messages\ngit commit -m "fix"\ngit commit -m "changes"\n\n# Good messages\ngit commit -m "Fix login redirect for unauthenticated users"\ngit commit -m "Add auction listing creation form"\ngit commit -m "Enforce minimum bid validation in Place Bid view"`,
  },
  {
    en: { title: 'Branches Isolate Work', kicker: 'Parallel development', lede: 'A branch is a lightweight pointer to a commit. Creating one costs almost nothing.' },
    fa: { title: 'Branch کار را جدا می‌کند', kicker: 'توسعهٔ موازی', lede: 'Branch یک اشاره‌گر سبک به یک commit است. ساختنش تقریباً هیچ هزینه‌ای ندارد.' },
    concepts: [['main / master', 'Stable, deployable code', 'کد پایدار و قابل استقرار'], ['feature branch', 'Isolated work in progress', 'کار جاری جدا از main'], ['merge', 'Join branch history back to main', 'الحاق تاریخچهٔ branch به main'], ['HEAD → branch', 'HEAD moves with you as you commit', 'HEAD با commit کردن جلو می‌رود']],
    code: `git branch feature/search-page   # create branch\ngit switch feature/search-page   # move to it\n# … make commits …\ngit switch main\ngit merge feature/search-page    # bring work back`,
  },
  {
    en: { title: 'GitHub: Remote Repositories', kicker: 'Push, pull, collaborate', lede: 'GitHub stores your repository online so teammates can clone, push, and pull.' },
    fa: { title: 'GitHub: مخزن‌های راه‌دور', kicker: 'Push، pull، همکاری', lede: 'GitHub مخزن شما را آنلاین ذخیره می‌کند تا هم‌تیمی‌ها بتوانند clone، push و pull کنند.' },
    concepts: [['origin', 'Default name for the GitHub remote', 'نام پیش‌فرض remote در GitHub'], ['clone', 'Download a repo for the first time', 'اولین بار یک مخزن را دانلود کنید'], ['push', 'Upload local commits to GitHub', 'commitهای محلی را به GitHub آپلود کنید'], ['pull', 'Download and merge remote changes', 'تغییرات remote را دانلود و ادغام کنید']],
    code: `git clone https://github.com/you/wiki.git\n# … edit files, make commits …\ngit push origin main          # upload commits\ngit pull origin main          # download team's changes`,
  },
  {
    en: { title: 'Pull Requests', kicker: 'Review before merging', lede: 'A pull request asks teammates to review your branch before it joins main.' },
    fa: { title: 'Pull Request', kicker: 'بررسی پیش از merge', lede: 'Pull request از هم‌تیمی‌ها می‌خواهد branch شما را پیش از ادغام بررسی کنند.' },
    concepts: [['open PR', 'Describe your change; request review', 'تغییر را توصیف کنید؛ درخواست بررسی دهید'], ['review', 'Comment, suggest, approve, or request changes', 'نظر، پیشنهاد، تأیید یا درخواست تغییر'], ['CI checks', 'Automated tests run on every PR', 'تست‌های خودکار روی هر PR اجرا می‌شوند'], ['merge', 'Squash, rebase, or merge commit', 'Squash، rebase یا merge commit']],
    code: `# Typical PR workflow\ngit switch -c feature/wiki-edit-page\n# … commits …\ngit push origin feature/wiki-edit-page\n# open PR on GitHub → review → merge → delete branch`,
  },
  {
    en: { title: 'Merge Conflicts', kicker: 'When two histories disagree', lede: "A conflict occurs when two branches change the same line. Git can't choose for you." },
    fa: { title: 'تعارض هنگام Merge', kicker: 'وقتی دو تاریخچه مخالفند', lede: 'تعارض وقتی اتفاق می‌افتد که دو branch یک خط را تغییر داده باشند. Git نمی‌تواند به‌جای شما تصمیم بگیرد.' },
    concepts: [['conflict markers', 'HEAD is yours; the other is theirs', 'HEAD مال شماست؛ دیگری مال آن‌هاست'], ['resolve', 'Edit the file, remove markers, save', 'فایل را ویرایش کنید، نشانه‌ها را حذف کنید'], ['git add', 'Stage the resolved file', 'فایل حل‌شده را stage کنید'], ['git commit', 'Complete the merge', 'merge را کامل کنید']],
    code: `<<<<<<< HEAD\n<h1>Welcome to our Wiki</h1>\n=======\n<h1>Welcome to the CS50 Wiki</h1>\n>>>>>>> feature/rename-heading\n\n# Resolve: keep one (or blend both), then:\ngit add templates/layout.html\ngit commit -m "Resolve heading conflict"`,
  },
  {
    en: { title: '.gitignore', kicker: 'Keep secrets and junk out of Git', lede: 'List files Git should never track: credentials, build artifacts, OS clutter.' },
    fa: { title: '.gitignore', kicker: 'اسرار و فایل‌های اضافه را از Git دور نگه دارید', lede: 'فایل‌هایی را که Git هرگز نباید ردیابی کند فهرست کنید: اطلاعات محرمانه، خروجی build، فایل‌های سیستمی.' },
    concepts: [['*.pyc', 'Compiled Python bytecode', 'Bytecode کامپایل‌شدهٔ Python'], ['__pycache__/', 'Python cache directory', 'پوشهٔ کش Python'], ['.env', 'Secret keys and passwords', 'کلیدهای مخفی و رمزها'], ['db.sqlite3', 'Local dev database', 'پایگاه داده محلی توسعه']],
    code: `# .gitignore for a Django project\n__pycache__/\n*.pyc\n*.pyo\n.env\ndb.sqlite3\nmedia/\n*.log\n\n# Already tracked files must be untracked first:\ngit rm --cached db.sqlite3`,
  },
  {
    en: { title: 'Git Commands Cheatsheet', kicker: 'Daily workflow', lede: 'The ten commands you use every day in a project like CS50W.' },
    fa: { title: 'برگهٔ تقلب Git', kicker: 'گردش کار روزانه', lede: 'ده دستوری که هر روز در پروژه‌ای مثل CS50W استفاده می‌کنید.' },
    concepts: [['init / clone', 'Start a repo locally or from GitHub', 'شروع مخزن محلی یا از GitHub'], ['status / log', 'See current state and history', 'وضعیت فعلی و تاریخچه را ببینید'], ['add / commit', 'Stage and save a snapshot', 'تغییرات را stage و ذخیره کنید'], ['push / pull', 'Sync with the remote', 'با remote هماهنگ کنید']],
    code: `git init                  # new local repo\ngit clone <url>           # copy from GitHub\ngit status                # what has changed?\ngit log --oneline         # history\ngit add .                 # stage all\ngit commit -m "msg"       # save snapshot\ngit push origin main      # upload\ngit pull origin main      # download\ngit switch -c feature     # new branch\ngit merge feature         # merge branch`,
  },
  {
    en: { title: 'Activity: Version Your Search Project', kicker: 'Git for Project 0', lede: 'Set up a Git workflow for your CS50W Search project right now.' },
    fa: { title: 'فعالیت: پروژهٔ Search را نسخه‌بندی کنید', kicker: 'Git برای Project 0', lede: 'همین الان یک گردش کار Git برای پروژهٔ Search در CS50W راه‌اندازی کنید.' },
    concepts: [['Step 1', 'git init inside your project folder', 'git init داخل پوشهٔ پروژه'], ['Step 2', 'Create .gitignore with *.pyc and .env', '.gitignore با *.pyc و .env بسازید'], ['Step 3', 'git add . && git commit -m "Initial Search pages"', 'git add . && git commit'], ['Step 4', 'Push to a GitHub repo you create now', 'به یک repo جدید در GitHub push کنید']],
    code: `cd search-project\ngit init\necho ".env" >> .gitignore\ngit add .\ngit commit -m "Initial Search pages"\ngit remote add origin https://github.com/you/search.git\ngit push -u origin main`,
  },
]

function GitLesson({ index }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const lesson = L[index]
  const content = fa ? lesson.fa : lesson.en
  const [active, setActive] = useState(0)
  const concept = lesson.concepts[active]

  return (
    <div className="slide git-act">
      <p className="kicker">{content.kicker}</p>
      <h1 className="slide-title">{content.title}</h1>
      <p className="lede">{content.lede}</p>
      <div className="fund-grid interactive">
        <div>
          <div className="fund-visual">
            {lesson.concepts.map(([label], i) => (
              <div
                key={label}
                className={active === i ? 'is-active' : ''}
              >
                <span>{String(i + 1).padStart(2, '0')}</span>
                <strong>{label}</strong>
              </div>
            ))}
          </div>
          <div className="fund-tabs">
            {lesson.concepts.map(([label], i) => (
              <button
                type="button"
                key={label}
                className={active === i ? 'is-active' : ''}
                onClick={() => setActive(i)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="fund-inspector">
          <small>{fa ? 'مفهوم انتخاب‌شده' : 'SELECTED CONCEPT'}</small>
          <h3>{concept[0]}</h3>
          <p>{fa ? concept[2] : concept[1]}</p>
          <CodeBlock lang="bash" code={lesson.code} />
        </div>
      </div>
    </div>
  )
}

export const GitSlide1 = () => <GitLesson index={0} />
export const GitSlide2 = () => <GitLesson index={1} />
export const GitSlide3 = () => <GitLesson index={2} />
export const GitSlide4 = () => <GitLesson index={3} />
export const GitSlide5 = () => <GitLesson index={4} />
export const GitSlide6 = () => <GitLesson index={5} />
export const GitSlide7 = () => <GitLesson index={6} />
export const GitSlide8 = () => <GitLesson index={7} />
export const GitSlide9 = () => <GitLesson index={8} />
export const GitSlide10 = () => <GitLesson index={9} />
