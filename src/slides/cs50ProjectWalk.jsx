import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'

/**
 * Same shape as the CS50 Final walkthrough (src/slides/actCs50Final.jsx):
 * stage rail, step kicker, tabs Do it / Check it / Stuck?, and a code file.
 * Used for the submit section at the end of each teaching session.
 */

function Rich({ text }) {
  const parts = String(text).split(/(`[^`]+`|https?:\/\/[^\s,]+)/g)
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} dir="ltr">
          {part.slice(1, -1)}
        </code>
      )
    }
    if (/^https?:\/\//.test(part)) {
      return (
        <a key={i} href={part} target="_blank" rel="noreferrer" dir="ltr" className="cf-inline-link">
          {part}
        </a>
      )
    }
    return <span key={i}>{part}</span>
  })
}

function SpecLinks({ links, fa }) {
  if (!links?.length) return null
  return (
    <ul className="cf-links" aria-label={fa ? 'لینک‌های رسمی CS50' : 'Official CS50 links'}>
      {links.map((link) => (
        <li key={link.href}>
          <span className="cf-links__label">{fa ? link.label[1] : link.label[0]}</span>
          <a href={link.href} target="_blank" rel="noreferrer" dir="ltr">
            {link.href}
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Canonical CS50W 2020 project pages (latest Harvard specs). */
const CS50 = {
  course: 'https://cs50.harvard.edu/web/2020/',
  projects: 'https://cs50.harvard.edu/web/2020/projects/',
  gradebook: 'https://cs50.me/cs50w',
  search: 'https://cs50.harvard.edu/web/2020/projects/0/search/',
  searchZip: 'https://cdn.cs50.net/web/2020/spring/projects/0/search.zip',
  wiki: 'https://cs50.harvard.edu/web/2020/projects/1/wiki/',
  wikiZip: 'https://cdn.cs50.net/web/2020/spring/projects/1/wiki.zip',
  commerce: 'https://cs50.harvard.edu/web/2020/projects/2/commerce/',
  commerceZip: 'https://cdn.cs50.net/web/2020/spring/projects/2/commerce.zip',
  mail: 'https://cs50.harvard.edu/web/2020/projects/3/mail/',
  mailZip: 'https://cdn.cs50.net/web/2020/spring/projects/3/mail.zip',
  network: 'https://cs50.harvard.edu/web/2020/projects/4/network/',
  networkZip: 'https://cdn.cs50.net/web/2020/spring/projects/4/network.zip',
  final: 'https://cs50.harvard.edu/web/2020/projects/final/',
  validator: 'https://validator.w3.org',
  markdown: 'https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax',
}

function StepRail({ stages, stage, fa }) {
  const current = stages.findIndex((s) => s.id === stage)
  return (
    <ol className="cf-rail" aria-label={fa ? 'مراحل پروژه' : 'Project stages'}>
      {stages.map((s, i) => (
        <li key={s.id} className={i < current ? 'is-done' : i === current ? 'is-active' : ''}>
          <span className="cf-rail__dot">{fa ? String(i + 1).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]) : i + 1}</span>
          <span className="cf-rail__label">{fa ? s.fa : s.en}</span>
        </li>
      ))}
    </ol>
  )
}

function WalkStep({ course, stages, steps, step, n }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [tab, setTab] = useState(0)
  const [fileIndex, setFileIndex] = useState(0)
  const stage = stages.find((s) => s.id === step.stage) || stages[0]
  const tabs = [
    { key: 'todo', label: fa ? 'انجام بده' : 'Do it' },
    { key: 'expect', label: fa ? 'بررسی کن' : 'Check it' },
    { key: 'stuck', label: fa ? 'گیر کردی؟' : 'Stuck?' },
  ]
  const kind = tabs[tab].key
  const files = step.files || []
  const file = files[Math.min(fileIndex, Math.max(0, files.length - 1))]
  const digits = (value) => {
    const text = String(value).padStart(2, '0')
    return fa ? text.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]) : text
  }
  const num = digits(n)
  const total = digits(steps.length)

  return (
    <div className="slide cf-slide">
      <p className="kicker">
        {fa
          ? `${course.fa} · گام ${num} از ${total} · ${stage.fa}`
          : `${course.en} · Step ${num} of ${total} · ${stage.en}`}
      </p>
      <h1 className="slide-title">{fa ? step.title[1] : step.title[0]}</h1>
      <p className="lede">
        <Rich text={fa ? step.lede[1] : step.lede[0]} />
      </p>
      <SpecLinks links={step.links} fa={fa} />
      <StepRail stages={stages} stage={step.stage} fa={fa} />
      <div className="cf-grid">
        <div className="cf-panel">
          <div className="cf-tabs" role="tablist">
            {tabs.map((t, i) => (
              <button
                type="button"
                key={t.key}
                role="tab"
                className={`${tab === i ? 'is-active' : ''}${t.key === 'stuck' ? ' cf-tabs__stuck' : ''}`}
                onClick={() => setTab(i)}
              >
                {t.label}
              </button>
            ))}
          </div>
          {kind !== 'stuck' ? (
            <ol className={`cf-list${kind === 'expect' ? ' cf-list--check' : ''}`}>
              {(fa ? step[kind][1] : step[kind][0]).map((item, i) => (
                <li key={i}>
                  <Rich text={item} />
                </li>
              ))}
            </ol>
          ) : (
            <div className="cf-stuck">
              {step.stuck.map((item, i) => (
                <div key={i} className="cf-stuck__item">
                  <strong>
                    <Rich text={fa ? item.problem[1] : item.problem[0]} />
                  </strong>
                  <p>
                    <Rich text={fa ? item.fix[1] : item.fix[0]} />
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="cf-code">
          {files.length > 1 && (
            <div className="cf-files" dir="ltr">
              {files.map((f, i) => (
                <button
                  type="button"
                  key={f.name}
                  className={fileIndex === i ? 'is-active' : ''}
                  onClick={() => setFileIndex(i)}
                >
                  {f.name}
                </button>
              ))}
            </div>
          )}
          {file && <CodeBlock key={file.name} lang={file.lang || 'text'} label={file.name} code={file.code} />}
        </div>
      </div>
    </div>
  )
}

const STAGES = [
  { id: 'rules', en: 'Rules', fa: 'قوانین' },
  { id: 'setup', en: 'Setup', fa: 'راه‌اندازی' },
  { id: 'build', en: 'Build', fa: 'ساخت' },
  { id: 'submit', en: 'Submit', fa: 'ارسال' },
]

function pack(course, steps) {
  return steps.map((step, i) => ({
    titleEn: step.title[0],
    titleFa: step.title[1],
    Component: function SessionWalk() {
      return <WalkStep course={course} stages={STAGES} steps={steps} step={step} n={i + 1} />
    },
  }))
}

const search = pack(
  { en: 'Session 1 · Search', fa: 'جلسهٔ ۱ · Search' },
  [
    {
      stage: 'rules',
      title: ['What Search Must Do', 'Search چه باید بکند'],
      lede: [
        'Project 0 from Harvard CS50W: three HTML pages that look like Google and actually search Google. Follow the official specification — open it before you code.',
        'پروژهٔ ۰ از CS50W هاروارد: سه صفحهٔ HTML شبیه Google که واقعاً در Google جستجو کنند. قبل از کدنویسی مشخصات رسمی را باز کنید.',
      ],
      links: [
        { label: ['Official spec (Harvard)', 'مشخصات رسمی (هاروارد)'], href: CS50.search },
        { label: ['Distribution ZIP', 'فایل توزیع'], href: CS50.searchZip },
        { label: ['All CS50W projects', 'همهٔ پروژه‌های CS50W'], href: CS50.projects },
      ],
      todo: [
        ['Three pages: `index.html`, Image Search, Advanced Search — as listed on the Harvard page.', 'Upper-right links between pages.', 'Text search: GET form to `https://www.google.com/search` with `name="q"`.', 'Image search includes `tbm=isch`.', 'Advanced: four fields — all / exact / any / none (`as_q`, `as_epq`, `as_oq`, `as_eq`).', '“I’m Feeling Lucky” on the main page.', 'CSS close to Google’s look.'],
        ['سه صفحه طبق صفحهٔ هاروارد: `index.html`، Image Search، Advanced Search.', 'لینک بالا-راست بین صفحات.', 'جستجوی متن: فرم GET به `https://www.google.com/search` با `name="q"`.', 'جستجوی تصویر با `tbm=isch`.', 'پیشرفته: چهار فیلد all / exact / any / none.', 'دکمهٔ I’m Feeling Lucky در صفحهٔ اصلی.', 'CSS نزدیک به ظاهر Google.'],
      ],
      expect: [
        ['Typing a word and submitting opens Google results for that word.', 'Image page opens Google Images.', 'All three pages link to each other.', 'The page still works with JavaScript disabled.'],
        ['با ارسال یک کلمه، نتایج Google برای همان کلمه باز شود.', 'صفحهٔ تصویر، Google Images را باز کند.', 'هر سه صفحه به هم لینک باشند.', 'بدون JavaScript هم کار کند.'],
      ],
      stuck: [
        { problem: ['Search does nothing or reloads my own page.', 'جستجو کاری نمی‌کند یا صفحهٔ خودم را دوباره باز می‌کند.'], fix: ['The form `action` must be Google’s URL, and `method` must be `get`. The input must be named `q`. Re-read the Background on the Harvard page.', 'مقدار `action` باید آدرس Google باشد و `method` برابر `get`. نام input باید `q` باشد. بخش Background صفحهٔ هاروارد را دوباره بخوانید.'] },
        { problem: ['Links only exist on the home page.', 'لینک‌ها فقط در صفحهٔ اصلی هستند.'], fix: ['Copy the same header onto `image.html` and `advanced.html`.', 'همان هدر را در `image.html` و `advanced.html` هم بگذارید.'] },
      ],
      files: [{ name: 'index.html', lang: 'html', code: `<form action="https://www.google.com/search" method="get">\n  <input name="q" type="search" autofocus>\n  <button type="submit">Google Search</button>\n</form>` }],
    },
    {
      stage: 'setup',
      title: ['Create the Folder and Git Repo', 'پوشه و مخزن Git'],
      lede: [
        `Download the Harvard distribution (${CS50.searchZip}) or start from an empty folder — structure must match the spec.`,
        `توزیع هاروارد را بگیرید (${CS50.searchZip}) یا از پوشهٔ خالی شروع کنید — ساختار باید با مشخصات یکی باشد.`,
      ],
      links: [
        { label: ['Distribution ZIP', 'فایل توزیع'], href: CS50.searchZip },
        { label: ['Official spec', 'مشخصات رسمی'], href: CS50.search },
      ],
      todo: [
        ['Unzip the distribution, or `mkdir search && cd search`.', '`git init`', 'Add the three HTML files and one stylesheet.', 'Commit: `git commit -m "Search pages"`.'],
        ['توزیع را باز کنید، یا `mkdir search && cd search`.', '`git init`', 'سه فایل HTML و یک stylesheet اضافه کنید.', 'Commit: `git commit -m "Search pages"`.'],
      ],
      expect: [
        ['`git status` is clean after the commit.', '`git log` shows one commit.', 'Opening `index.html` in the browser shows the form.'],
        ['بعد از commit، `git status` تمیز است.', '`git log` یک commit نشان می‌دهد.', 'باز کردن `index.html` فرم را نشان می‌دهد.'],
      ],
      stuck: [
        { problem: ['`git commit` says nothing to commit.', '`git commit` می‌گوید چیزی برای commit نیست.'], fix: ['You skipped `git add`. Stage the files first.', 'مرحلهٔ `git add` جا افتاده. اول فایل‌ها را stage کنید.'] },
      ],
      files: [{ name: 'terminal', lang: 'bash', code: `mkdir search && cd search\ngit init\n# create index.html image.html advanced.html styles.css\ngit add .\ngit commit -m "Search pages"` }],
    },
    {
      stage: 'build',
      title: ['Wire the Three Forms', 'سه فرم را وصل کنید'],
      lede: ['Each page is the same idea: a form whose query string is what Google expects.', 'هر صفحه همان ایده است: فرمی که query string آن همان چیزی است که Google می‌خواهد.'],
      todo: [
        ['Home: `action="https://www.google.com/search"` and `name="q"`.', 'Images: same action, plus a hidden input `name="tbm" value="isch"`.', 'Advanced: inputs named `as_q`, `as_epq`, `as_oq`, `as_eq`.', 'Style the advanced button blue with white text, close to Google.'],
        ['خانه: `action` به search و `name="q"`.', 'تصویر: همان action به‌علاوه input مخفی `tbm=isch`.', 'پیشرفته: فیلدهای `as_q`، `as_epq`، `as_oq`، `as_eq`.', 'دکمهٔ پیشرفته آبی با متن سفید، نزدیک به ظاهر Google.'],
      ],
      expect: [
        ['Image search URL contains `tbm=isch`.', 'Advanced search URL contains the `as_` fields you filled.', 'Lucky goes toward the first result (Google’s `btnI`).'],
        ['آدرس جستجوی تصویر `tbm=isch` دارد.', 'آدرس جستجوی پیشرفته فیلدهای `as_` را دارد.', 'Lucky به سمت اولین نتیجه می‌رود (`btnI`).'],
      ],
      stuck: [
        { problem: ['Advanced fields are ignored.', 'فیلدهای پیشرفته نادیده گرفته می‌شوند.'], fix: ['The `name` attributes must match Google’s names exactly. `method` stays `get`.', 'مقدار `name` باید دقیقاً نام Google باشد. `method` همان `get` بماند.'] },
      ],
      files: [
        { name: 'image.html', lang: 'html', code: `<form action="https://www.google.com/search" method="get">\n  <input type="hidden" name="tbm" value="isch">\n  <input name="q" type="search">\n  <button>Image Search</button>\n</form>` },
        { name: 'advanced.html', lang: 'html', code: `<form action="https://www.google.com/search" method="get">\n  <input name="as_q" placeholder="all these words">\n  <input name="as_epq" placeholder="this exact word or phrase">\n  <input name="as_oq" placeholder="any of these words">\n  <button class="advanced">Advanced Search</button>\n</form>` },
      ],
    },
    {
      stage: 'submit',
      title: ['Check, Then Submit Search', 'بررسی، بعد ارسال Search'],
      lede: [
        'Follow Harvard’s How to Submit on the Search page: authorize cs50, push the required branch, screencast, then the form. Gradebook: cs50.me/cs50w.',
        'طبق How to Submit صفحهٔ Search هاروارد: authorize cs50، پوش شاخهٔ لازم، screencast، بعد فرم. کارنامه: cs50.me/cs50w.',
      ],
      links: [
        { label: ['How to Submit (Search)', 'نحوهٔ ارسال (Search)'], href: CS50.search },
        { label: ['HTML validator', 'اعتبارسنج HTML'], href: CS50.validator },
        { label: ['CS50W gradebook', 'کارنامهٔ CS50W'], href: CS50.gradebook },
        { label: ['Course home', 'خانهٔ دوره'], href: CS50.course },
      ],
      todo: [
        [
          `Run the pages through ${CS50.validator} — fix errors.`,
          'Push branch `web50/projects/2020/x/search` (files at branch root, not nested).',
          '`submit50 web50/projects/2020/x/search` or push to me50.',
          'Screencast ≤5 min: text, image, advanced, lucky — start with edX + GitHub usernames.',
          `Submit the form linked from ${CS50.search}, then check ${CS50.gradebook}.`,
        ],
        [
          `صفحه‌ها را در ${CS50.validator} چک کنید.`,
          'شاخهٔ `web50/projects/2020/x/search` (فایل‌ها در ریشهٔ شاخه).',
          '`submit50 web50/projects/2020/x/search` یا پوش به me50.',
          'ویدیو ≤۵ دقیقه: متن، تصویر، پیشرفته، lucky — با نام کاربری edX و GitHub شروع شود.',
          `فرم لینک‌شده در ${CS50.search} را بفرستید، بعد ${CS50.gradebook} را ببینید.`,
        ],
      ],
      expect: [
        ['Validator reports no errors.', '`git log` on that branch contains your pages.', 'The screencast starts with your usernames visible.'],
        ['اعتبارسنج خطایی ندارد.', '`git log` آن شاخه صفحه‌های شما را دارد.', 'ویدیو با نام‌های کاربری شما شروع می‌شود.'],
      ],
      stuck: [
        { problem: ['submit50 says the branch is empty or wrong.', 'submit50 می‌گوید شاخه خالی یا غلط است.'], fix: ['You pushed `main`. Check out and push `web50/projects/2020/x/search`. File layout must match the distribution.', 'به `main` پوش کرده‌اید. شاخهٔ `web50/projects/2020/x/search` را پوش کنید. ساختار فایل باید مثل توزیع باشد.'] },
      ],
      files: [{ name: 'submit', lang: 'bash', code: `git checkout -b web50/projects/2020/x/search\ngit push -u origin web50/projects/2020/x/search\nsubmit50 web50/projects/2020/x/search` }],
    },
  ],
)

const wiki = pack(
  { en: 'Session 3 · Wiki', fa: 'جلسهٔ ۳ · Wiki' },
  [
    {
      stage: 'rules',
      title: ['What Wiki Must Do', 'Wiki چه باید بکند'],
      lede: [
        'Project 1 from Harvard CS50W: a Markdown encyclopedia — list, read, search, create, edit, random. Open the official spec first.',
        'پروژهٔ ۱ از CS50W هاروارد: دانشنامهٔ Markdown — فهرست، خواندن، جستجو، ساخت، ویرایش، تصادفی. اول مشخصات رسمی را باز کنید.',
      ],
      links: [
        { label: ['Official spec (Harvard)', 'مشخصات رسمی (هاروارد)'], href: CS50.wiki },
        { label: ['Distribution ZIP', 'فایل توزیع'], href: CS50.wikiZip },
        { label: ['Markdown guide', 'راهنمای Markdown'], href: CS50.markdown },
      ],
      todo: [
        ['`/wiki/TITLE` renders that entry’s Markdown as HTML.', 'Index lists every entry as a link.', 'Search: exact title redirects; otherwise show partial matches.', 'New page rejects a duplicate title.', 'Edit page loads the raw Markdown, not the HTML.', 'Random page picks `random.choice` of the entries.'],
        ['`/wiki/TITLE` مارک‌داون را HTML می‌کند.', 'فهرست همهٔ مدخل‌ها را لینک می‌کند.', 'جستجو: عنوان دقیق redirect؛ وگرنه تطبیق جزئی.', 'صفحهٔ جدید عنوان تکراری را رد می‌کند.', 'ویرایش، مارک‌داون خام را می‌آورد نه HTML.', 'صفحهٔ تصادفی با `random.choice`.'],
      ],
      expect: [
        ['`/wiki/Python` shows the Python entry.', '`/wiki/Nope` is a real 404 page you wrote.', 'Search for `py` lists Python.'],
        ['`/wiki/Python` مدخل Python را نشان می‌دهد.', '`/wiki/Nope` صفحهٔ ۴۰۴ خودتان است.', 'جستجوی `py` پایتون را فهرست می‌کند.'],
      ],
      stuck: [
        { problem: ['The page shows the tags `<p>` as text.', 'صفحه تگ `<p>` را به‌صورت متن نشان می‌دهد.'], fix: ['Markdown was converted to HTML. In the template use `{{ content|safe }}`.', 'مارک‌داون به HTML تبدیل شده. در قالب از `{{ content|safe }}` استفاده کنید.'] },
      ],
      files: [{ name: 'views.py', lang: 'python', code: `def entry(request, title):\n    content = util.get_entry(title)\n    if content is None:\n        return render(request, "encyclopedia/404.html", status=404)\n    html = markdown2.markdown(content)\n    return render(request, "encyclopedia/entry.html", {"title": title, "content": html})` }],
    },
    {
      stage: 'setup',
      title: ['Run the Distribution', 'توزیع را اجرا کنید'],
      lede: [
        `Download the Wiki distribution from Harvard, install Markdown, and see the starter entries before you change anything.`,
        `توزیع Wiki را از هاروارد بگیرید، Markdown را نصب کنید و قبل از تغییر، مدخل‌های آماده را ببینید.`,
      ],
      links: [
        { label: ['Distribution ZIP', 'فایل توزیع'], href: CS50.wikiZip },
        { label: ['Official spec', 'مشخصات رسمی'], href: CS50.wiki },
      ],
      todo: [
        [`Unzip ${CS50.wikiZip} and \`cd wiki\`.`, '`pip install markdown2` and add it to `requirements.txt`.', '`python manage.py runserver` and open `/wiki/Python`.'],
        [`فایل ${CS50.wikiZip} را باز کنید و \`cd wiki\`.`, '`pip install markdown2` و در `requirements.txt` بنویسید.', '`runserver` و `/wiki/Python` را باز کنید.'],
      ],
      expect: [
        ['The server starts with no import error.', 'You can read Python, HTML, and CSS entries.', '`util.list_entries()` in the shell returns those names.'],
        ['سرور بدون خطای import بالا می‌آید.', 'مدخل‌های Python و HTML و CSS خوانده می‌شوند.', '`util.list_entries()` همان نام‌ها را برمی‌گرداند.'],
      ],
      stuck: [
        { problem: ['`ModuleNotFoundError: markdown2`', 'خطای `ModuleNotFoundError: markdown2`'], fix: ['Install it in the same venv that runs `manage.py`.', 'آن را در همان venv که `manage.py` را اجرا می‌کند نصب کنید.'] },
      ],
      files: [{ name: 'terminal', lang: 'bash', code: `pip install markdown2\npython manage.py runserver\n# visit http://127.0.0.1:8000/wiki/Python` }],
    },
    {
      stage: 'build',
      title: ['Search, Create, Edit, Random', 'جستجو، ساخت، ویرایش، تصادفی'],
      lede: ['One view per requirement. Save with `util.save_entry`. Never overwrite on create.', 'برای هر نیازمندی یک view. با `util.save_entry` ذخیره کنید. در ساخت، روی مدخل موجود ننویسید.'],
      todo: [
        ['Search view reads `request.GET["q"]`.', 'If `util.get_entry(query)` exists, `redirect` to that entry.', 'Else filter `list_entries()` with a case-insensitive substring.', 'Create: if the title exists, re-render the form with an error.', 'Edit: textarea `value` is the Markdown string.', 'Random: `redirect` to `random.choice(util.list_entries())`.'],
        ['View جستجو `request.GET["q"]` را می‌خواند.', 'اگر مدخل هست، `redirect`.', 'وگرنه زیررشتهٔ بدون حساسیت به حروف.', 'ساخت: اگر عنوان هست، فرم را با خطا دوباره نشان دهید.', 'ویرایش: مقدار textarea مارک‌داون است.', 'تصادفی: `redirect` به `random.choice`.'],
      ],
      expect: [
        ['Creating “Test” adds it to the index.', 'Creating “Test” again shows an error and keeps the old text.', 'Edit shows `#` headings as Markdown, not HTML.', 'Random changes when you click it again.'],
        ['ساخت «Test» آن را به فهرست اضافه می‌کند.', 'ساخت دوباره خطا می‌دهد و متن قدیمی می‌ماند.', 'ویرایش سرفصل `#` را به‌صورت مارک‌داون نشان می‌دهد.', 'تصادفی با کلیک دوباره عوض می‌شود.'],
      ],
      stuck: [
        { problem: ['Edit saves HTML back into the file.', 'ویرایش HTML را داخل فایل ذخیره می‌کند.'], fix: ['Load `util.get_entry`, not the converted HTML, into the textarea.', 'در textarea همان `util.get_entry` را بگذارید، نه HTML تبدیل‌شده.'] },
      ],
      files: [{ name: 'search', lang: 'python', code: `def search(request):\n    q = request.GET.get("q", "").strip()\n    if util.get_entry(q):\n        return redirect("entry", title=q)\n    hits = [e for e in util.list_entries() if q.lower() in e.lower()]\n    return render(request, "encyclopedia/search.html", {"results": hits, "query": q})` }],
    },
    {
      stage: 'submit',
      title: ['Check, Then Submit Wiki', 'بررسی، بعد ارسال Wiki'],
      lede: [
        'Walk Harvard’s Wiki checklist once as a stranger, then follow How to Submit on the official page.',
        'یک بار چک‌لیست Wiki هاروارد را مثل غریبه بروید، بعد How to Submit صفحهٔ رسمی را دنبال کنید.',
      ],
      links: [
        { label: ['How to Submit (Wiki)', 'نحوهٔ ارسال (Wiki)'], href: CS50.wiki },
        { label: ['CS50W gradebook', 'کارنامهٔ CS50W'], href: CS50.gradebook },
        { label: ['All projects', 'همهٔ پروژه‌ها'], href: CS50.projects },
      ],
      todo: [
        [
          'Index, entry, 404, search, new, duplicate, edit, random — no Django debug page.',
          'Push branch `web50/projects/2020/x/wiki`.',
          '`submit50 web50/projects/2020/x/wiki`.',
          `Submit the form on ${CS50.wiki}, then check ${CS50.gradebook}.`,
        ],
        [
          'فهرست، مدخل، ۴۰۴، جستجو، جدید، تکراری، ویرایش، تصادفی — بدون صفحهٔ دیباگ جنگو.',
          'شاخهٔ `web50/projects/2020/x/wiki`.',
          '`submit50 web50/projects/2020/x/wiki`.',
          `فرم ${CS50.wiki} را بفرستید، بعد ${CS50.gradebook} را ببینید.`,
        ],
      ],
      expect: [
        ['A new user can create and edit an entry in under two minutes.', 'Duplicate title does not destroy the old file on disk.'],
        ['کاربر جدید در کمتر از دو دقیقه مدخل می‌سازد و ویرایش می‌کند.', 'عنوان تکراری فایل قدیمی روی دیسک را خراب نمی‌کند.'],
      ],
      stuck: [
        { problem: ['submit50 cannot find `encyclopedia`.', 'submit50 پوشهٔ `encyclopedia` را پیدا نمی‌کند.'], fix: ['Push from the project root that contains `manage.py`, on the required branch.', 'از ریشهٔ پروژه که `manage.py` آنجاست، روی شاخهٔ لازم پوش کنید.'] },
      ],
      files: [{ name: 'submit', lang: 'bash', code: `git checkout -b web50/projects/2020/x/wiki\ngit push -u origin web50/projects/2020/x/wiki\nsubmit50 web50/projects/2020/x/wiki` }],
    },
  ],
)

const commerce = pack(
  { en: 'Session 4 · Commerce', fa: 'جلسهٔ ۴ · Commerce' },
  [
    {
      stage: 'rules',
      title: ['What Commerce Must Do', 'Commerce چه باید بکند'],
      lede: [
        'Project 2 from Harvard CS50W: an eBay-like auction — listings, bids, comments, watchlist, categories, close. Open the official spec first.',
        'پروژهٔ ۲ از CS50W هاروارد: حراج شبیه eBay — آگهی، پیشنهاد، نظر، watchlist، دسته، بستن. اول مشخصات رسمی را باز کنید.',
      ],
      links: [
        { label: ['Official spec (Harvard)', 'مشخصات رسمی (هاروارد)'], href: CS50.commerce },
        { label: ['Distribution ZIP', 'فایل توزیع'], href: CS50.commerceZip },
        { label: ['All CS50W projects', 'همهٔ پروژه‌های CS50W'], href: CS50.projects },
      ],
      todo: [
        ['Models: `Listing`, `Bid`, `Comment`, and a watchlist (M2M or its own model).', 'Active listings show the current price (highest bid or starting bid).', 'A bid must beat starting bid and every prior bid — else error.', 'Only the owner can close. The winner is the highest bidder.', 'Watchlist add/remove. Categories filter active listings.'],
        ['مدل‌ها: `Listing`، `Bid`، `Comment` و watchlist.', 'آگهی فعال قیمت فعلی را نشان می‌دهد.', 'پیشنهاد باید از قیمت شروع و همهٔ پیشنهادهای قبلی بیشتر باشد — وگرنه خطا.', 'فقط مالک می‌بندد. برنده بالاترین پیشنهاد است.', 'watchlist و فیلتر دسته.'],
      ],
      expect: [
        ['You can create a listing in the admin or via your form.', 'Two users can bid; the low bid fails.', 'After close, the page says who won.'],
        ['می‌توانید آگهی بسازید.', 'دو کاربر پیشنهاد می‌دهند؛ پیشنهاد کم شکست می‌خورد.', 'بعد از بستن، برنده نوشته شده.'],
      ],
      stuck: [
        { problem: ['`no such table: auctions_listing`', 'خطای `no such table`'], fix: ['You added models and did not migrate. `makemigrations` then `migrate`.', 'مدل را اضافه کردید و migrate نکردید.'] },
      ],
      files: [{ name: 'models.py', lang: 'python', code: `class Listing(models.Model):\n    title = models.CharField(max_length=64)\n    starting_bid = models.DecimalField(max_digits=10, decimal_places=2)\n    active = models.BooleanField(default=True)\n    owner = models.ForeignKey(User, on_delete=models.CASCADE)\n\nclass Bid(models.Model):\n    listing = models.ForeignKey(Listing, related_name="bids", on_delete=models.CASCADE)\n    bidder = models.ForeignKey(User, on_delete=models.CASCADE)\n    amount = models.DecimalField(max_digits=10, decimal_places=2)` }],
    },
    {
      stage: 'setup',
      title: ['Migrate and Register Admin', 'migrate و ثبت در admin'],
      lede: [
        'Start from the Harvard Commerce distribution. Prove the tables exist before you write the public pages.',
        'از توزیع Commerce هاروارد شروع کنید. قبل از صفحه‌های عمومی ثابت کنید جدول‌ها وجود دارند.',
      ],
      links: [
        { label: ['Distribution ZIP', 'فایل توزیع'], href: CS50.commerceZip },
        { label: ['Official spec', 'مشخصات رسمی'], href: CS50.commerce },
      ],
      todo: [
        [`Unzip ${CS50.commerceZip}.`, '`python manage.py makemigrations auctions`', '`python manage.py migrate`', 'Register Listing, Bid, Comment in `admin.py`.', 'Create a superuser and add one listing by hand.'],
        [`فایل ${CS50.commerceZip} را باز کنید.`, '`makemigrations auctions`', '`migrate`', 'مدل‌ها را در `admin.py` ثبت کنید.', 'superuser بسازید و یک آگهی دستی اضافه کنید.'],
      ],
      expect: [
        ['`/admin` lists your models.', 'The listing you created appears on the active-listings page.'],
        ['`/admin` مدل‌ها را نشان می‌دهد.', 'آگهی‌ای که ساختید در صفحهٔ آگهی‌های فعال است.'],
      ],
      stuck: [
        { problem: ['Admin says the model is not registered.', 'admin می‌گوید مدل ثبت نشده.'], fix: ['`admin.site.register(Listing)` in `auctions/admin.py`, then refresh.', 'در `admin.py` مدل را register کنید.'] },
      ],
      files: [{ name: 'admin.py', lang: 'python', code: `from django.contrib import admin\nfrom .models import Listing, Bid, Comment\nadmin.site.register(Listing)\nadmin.site.register(Bid)\nadmin.site.register(Comment)` }],
    },
    {
      stage: 'build',
      title: ['Bids, Close, Watchlist', 'پیشنهاد، بستن، watchlist'],
      lede: ['The grade is won or lost on the bid rule and on who is allowed to close.', 'نمره روی قانون پیشنهاد و این‌که چه کسی حق بستن دارد تعیین می‌شود.'],
      todo: [
        ['Current price = max bid, or `starting_bid` if there are none.', 'Reject a bid that is not strictly greater.', 'Close view uses `get_object_or_404(..., owner=request.user)`.', 'Closed listing shows the winner to everyone.', 'Watchlist is per `request.user`.'],
        ['قیمت فعلی = بیشترین پیشنهاد، یا قیمت شروع.', 'پیشنهادی که اکیداً بزرگ‌تر نیست رد شود.', 'بستن فقط برای `owner=request.user`.', 'آگهی بسته برنده را نشان می‌دهد.', 'watchlist برای `request.user` است.'],
      ],
      expect: [
        ['A bid equal to the current price shows your error, not a new row.', 'Another user hitting the close URL gets 404.', 'The winner’s username is on the page after close.'],
        ['پیشنهاد مساوی خطا می‌دهد نه سطر جدید.', 'کاربر دیگر با URL بستن ۴۰۴ می‌گیرد.', 'بعد از بستن نام برنده روی صفحه است.'],
      ],
      stuck: [
        { problem: ['Every bid is accepted.', 'هر پیشنهادی قبول می‌شود.'], fix: ['Compare against `max(bids)` using Decimal, not a string from the form.', 'با Decimal با بیشترین پیشنهاد مقایسه کنید، نه رشتهٔ فرم.'] },
      ],
      files: [{ name: 'place_bid', lang: 'python', code: `amount = Decimal(request.POST["amount"])\ncurrent = listing.bids.order_by("-amount").first()\nfloor = current.amount if current else listing.starting_bid\nif amount <= floor:\n    messages.error(request, "Bid must be higher than the current price.")\nelse:\n    Bid.objects.create(listing=listing, bidder=request.user, amount=amount)` }],
    },
    {
      stage: 'submit',
      title: ['Check, Then Submit Commerce', 'بررسی، بعد ارسال Commerce'],
      lede: [
        'Use two browser profiles (seller + bidder), then follow How to Submit on the Harvard Commerce page.',
        'دو پروفایل مرورگر (فروشنده + پیشنهاددهنده)، بعد How to Submit صفحهٔ Commerce هاروارد را دنبال کنید.',
      ],
      links: [
        { label: ['How to Submit (Commerce)', 'نحوهٔ ارسال (Commerce)'], href: CS50.commerce },
        { label: ['CS50W gradebook', 'کارنامهٔ CS50W'], href: CS50.gradebook },
        { label: ['All projects', 'همهٔ پروژه‌ها'], href: CS50.projects },
      ],
      todo: [
        [
          'Create, bid too low, bid higher, watchlist, category, close, see winner.',
          'Push `web50/projects/2020/x/commerce` and `submit50` on that slug.',
          `Submit the form on ${CS50.commerce}, then check ${CS50.gradebook}.`,
        ],
        [
          'ساخت، پیشنهاد کم، پیشنهاد بالاتر، watchlist، دسته، بستن، دیدن برنده.',
          'شاخهٔ `web50/projects/2020/x/commerce` و `submit50`.',
          `فرم ${CS50.commerce} را بفرستید، بعد ${CS50.gradebook} را ببینید.`,
        ],
      ],
      expect: [
        ['The database file is not required in Git if it is gitignored; migrations are required.', 'A fresh `migrate` plus your code reproduces the site.'],
        ['اگر db در gitignore است لازم نیست؛ migrationها لازم‌اند.', 'یک `migrate` تازه به‌علاوهٔ کد شما سایت را می‌سازد.'],
      ],
      stuck: [
        { problem: ['Staff cannot migrate your project.', 'مصحح نمی‌تواند migrate کند.'], fix: ['Commit the `migrations/` folder. Do not only commit `models.py`.', 'پوشهٔ `migrations/` را commit کنید، نه فقط `models.py`.'] },
      ],
      files: [{ name: 'submit', lang: 'bash', code: `git add auctions/migrations\ngit commit -m "Commerce auctions"\ngit push -u origin web50/projects/2020/x/commerce\nsubmit50 web50/projects/2020/x/commerce` }],
    },
  ],
)

const mail = pack(
  { en: 'Session 5 · Mail', fa: 'جلسهٔ ۵ · Mail' },
  [
    {
      stage: 'rules',
      title: ['What Mail Must Do', 'Mail چه باید بکند'],
      lede: [
        'Project 3 from Harvard CS50W: front-end for an email client. The API is done — you change `inbox.js`. Open the official spec first.',
        'پروژهٔ ۳ از CS50W هاروارد: فرانت‌اند کلاینت ایمیل. API تمام است — فقط `inbox.js` را عوض می‌کنید. اول مشخصات رسمی را باز کنید.',
      ],
      links: [
        { label: ['Official spec (Harvard)', 'مشخصات رسمی (هاروارد)'], href: CS50.mail },
        { label: ['Distribution ZIP', 'فایل توزیع'], href: CS50.mailZip },
        { label: ['All CS50W projects', 'همهٔ پروژه‌های CS50W'], href: CS50.projects },
      ],
      todo: [
        ['Inbox, Sent, and Archive load with `fetch("/emails/<mailbox>")`.', 'Opening an email `PUT`s `{read: true}` then shows every field.', 'Archive toggles `archived` and returns to the inbox.', 'Reply pre-fills recipient, `Re:` subject, and quoted body.', 'Unread rows look different from read rows.', 'No full page reload for mailbox, read, archive, or reply.'],
        ['صندوق‌ها با `fetch` پر می‌شوند.', 'باز کردن ایمیل `{read: true}` می‌فرستد.', 'آرشیو برمی‌گردد به inbox.', 'پاسخ گیرنده، `Re:` و نقل‌قول را پر می‌کند.', 'خوانده‌نشده ظاهر متفاوت دارد.', 'بدون بارگذاری کامل برای صندوق، خواندن، آرشیو یا پاسخ.'],
      ],
      expect: [
        ['The Network tab shows `fetch` calls, not document reloads.', 'An archived mail leaves the inbox and appears under Archive.'],
        ['تب Network درخواست fetch نشان می‌دهد نه reload سند.', 'ایمیل آرشیو شده از inbox می‌رود و در Archive می‌آید.'],
      ],
      stuck: [
        { problem: ['Clicking a mailbox reloads the whole page.', 'کلیک روی صندوق کل صفحه را reload می‌کند.'], fix: ['Use `<button>` or `preventDefault` on the link. Do not navigate to a new HTML URL.', 'از دکمه استفاده کنید یا `preventDefault`. به URL جدید HTML نروید.'] },
      ],
      files: [{ name: 'inbox.js', lang: 'javascript', code: `async function loadMailbox(mailbox) {\n  document.querySelector("#emails-view").style.display = "block";\n  document.querySelector("#compose-view").style.display = "none";\n  const emails = await fetch(\`/emails/\${mailbox}\`).then(r => r.json());\n  // render each email; click → viewEmail(email.id)\n}` }],
    },
    {
      stage: 'setup',
      title: ['Log In and See the API', 'وارد شوید و API را ببینید'],
      lede: [
        'Start from the Harvard Mail distribution. Before writing UI, prove the API returns JSON in the browser console.',
        'از توزیع Mail هاروارد شروع کنید. قبل از UI، در کنسول مرورگر ثابت کنید API جیسون برمی‌گرداند.',
      ],
      links: [
        { label: ['Distribution ZIP', 'فایل توزیع'], href: CS50.mailZip },
        { label: ['Official spec', 'مشخصات رسمی'], href: CS50.mail },
      ],
      todo: [
        [`Unzip ${CS50.mailZip}.`, '`python manage.py runserver` and register a user.', 'In the console: `fetch("/emails/inbox").then(r => r.json()).then(console.log)`.'],
        [`فایل ${CS50.mailZip} را باز کنید.`, 'سرور را بالا بیاورید و ثبت‌نام کنید.', 'در کنسول همان `fetch` را بزنید.'],
      ],
      expect: [
        ['The console prints an array (maybe empty).', 'Sending a mail to yourself makes it appear in that array.'],
        ['کنسول یک آرایه چاپ می‌کند.', 'فرستادن ایمیل به خودتان آن را در آرایه نشان می‌دهد.'],
      ],
      stuck: [
        { problem: ['fetch returns the login HTML.', 'fetch صفحهٔ ورود را برمی‌گرداند.'], fix: ['You are not logged in. Register, log in, then run fetch again.', 'وارد نشده‌اید. ثبت‌نام و ورود، بعد دوباره fetch.'] },
      ],
      files: [{ name: 'console', lang: 'javascript', code: `fetch("/emails/inbox").then(r => r.json()).then(console.log)` }],
    },
    {
      stage: 'build',
      title: ['Read, Archive, Reply', 'خواندن، آرشیو، پاسخ'],
      lede: ['These three functions are the part students skip and then fail the check.', 'این سه تابع همان بخشی است که دانشجو جا می‌اندازد و بعد رد می‌شود.'],
      todo: [
        ['`viewEmail`: PUT read, then GET the email, then fill `#email-view`.', 'Archive button: PUT `{archived: true}` for inbox mails, `false` for archived mails, then `loadMailbox("inbox")`.', 'Reply: show compose, set recipients to `email.sender`, prefix subject with `Re:` once.'],
        ['`viewEmail`: اول PUT خوانده‌شدن، بعد GET.', 'آرشیو PUT می‌کند و بعد inbox را بارگذاری می‌کند.', 'پاسخ: compose را نشان دهید، گیرنده فرستندهٔ اصلی، موضوع یک بار `Re:`.'],
      ],
      expect: [
        ['After opening a mail, refreshing the inbox shows it as read.', 'Archive removes it from inbox immediately.', 'Reply does not stack `Re: Re: Re:`.'],
        ['بعد از باز کردن، inbox آن را خوانده نشان می‌دهد.', 'آرشیو فوراً از inbox حذف می‌کند.', 'پاسخ `Re:` را پشت سر هم تکرار نمی‌کند.'],
      ],
      stuck: [
        { problem: ['PUT returns 400 or does nothing.', 'PUT خطای ۴۰۰ می‌دهد یا هیچ نمی‌کند.'], fix: ['Send a JSON body and `Content-Type: application/json`. Include the CSRF cookie if the view requires it — the distribution’s API usually accepts the JSON body as documented.', 'بدنهٔ JSON و هدر `Content-Type` را بفرستید.'] },
      ],
      files: [{ name: 'viewEmail', lang: 'javascript', code: `async function viewEmail(id) {\n  await fetch(\`/emails/\${id}\`, {\n    method: "PUT",\n    body: JSON.stringify({ read: true }),\n  });\n  const email = await fetch(\`/emails/\${id}\`).then(r => r.json());\n  // hide mailbox, show #email-view with sender, recipients, subject, body\n}` }],
    },
    {
      stage: 'submit',
      title: ['Check, Then Submit Mail', 'بررسی، بعد ارسال Mail'],
      lede: [
        'Only `inbox.js` (and maybe CSS) should be yours. Follow How to Submit on the Harvard Mail page.',
        'فقط `inbox.js` (و شاید CSS) مال شماست. How to Submit صفحهٔ Mail هاروارد را دنبال کنید.',
      ],
      links: [
        { label: ['How to Submit (Mail)', 'نحوهٔ ارسال (Mail)'], href: CS50.mail },
        { label: ['CS50W gradebook', 'کارنامهٔ CS50W'], href: CS50.gradebook },
        { label: ['All projects', 'همهٔ پروژه‌ها'], href: CS50.projects },
      ],
      todo: [
        [
          'Send, open, archive, unarchive, reply — all without a white flash.',
          'Push `web50/projects/2020/x/mail` and `submit50`.',
          `Submit the form on ${CS50.mail}, then check ${CS50.gradebook}.`,
        ],
        [
          'ارسال، باز کردن، آرشیو، برگرداندن، پاسخ — بدون فلش سفید.',
          'شاخهٔ mail و `submit50`.',
          `فرم ${CS50.mail} را بفرستید، بعد ${CS50.gradebook} را ببینید.`,
        ],
      ],
      expect: [
        ['`git diff` is almost entirely `mail/static/mail/inbox.js`.', 'The compose form still uses the provided POST behavior or your fetch equivalent.'],
        ['`git diff` تقریباً فقط `inbox.js` است.', 'فرم نوشتن هنوز کار می‌کند.'],
      ],
      stuck: [
        { problem: ['You edited `views.py` and the grader’s API tests fail.', 'شما `views.py` را عوض کردید و تست مصحح می‌شکند.'], fix: ['Restore the distribution views. The assignment says the API is done.', 'viewهای توزیع را برگردانید. API تمام شده است.'] },
      ],
      files: [{ name: 'submit', lang: 'bash', code: `git checkout -b web50/projects/2020/x/mail\ngit push -u origin web50/projects/2020/x/mail\nsubmit50 web50/projects/2020/x/mail` }],
    },
  ],
)

const network = pack(
  { en: 'Session 7 · Network', fa: 'جلسهٔ ۷ · Network' },
  [
    {
      stage: 'rules',
      title: ['What Network Must Do', 'Network چه باید بکند'],
      lede: [
        'Project 4 from Harvard CS50W: a social network — posts, profiles, follow, following feed, pagination of 10, edit, like. Open the official spec first.',
        'پروژهٔ ۴ از CS50W هاروارد: شبکهٔ اجتماعی — پست، پروفایل، دنبال کردن، فید، صفحه‌بندی ۱۰تایی، ویرایش، لایک. اول مشخصات رسمی را باز کنید.',
      ],
      links: [
        { label: ['Official spec (Harvard)', 'مشخصات رسمی (هاروارد)'], href: CS50.network },
        { label: ['Distribution ZIP', 'فایل توزیع'], href: CS50.networkZip },
        { label: ['All CS50W projects', 'همهٔ پروژه‌های CS50W'], href: CS50.projects },
      ],
      todo: [
        ['New post form for logged-in users.', 'All Posts ordered newest first.', 'Profile shows counts and that user’s posts, plus Follow.', 'Following page shows only followed users’ posts.', '`Paginator(..., 10)`.', 'Edit and like go through `fetch` PUT and update the DOM.'],
        ['فرم پست برای کاربر واردشده.', 'همهٔ پست‌ها از جدید به قدیم.', 'پروفایل شمارنده‌ها و دکمهٔ Follow.', 'صفحهٔ Following فقط دنبال‌شده‌ها.', 'صفحه‌بندی ۱۰تایی.', 'ویرایش و لایک با fetch.'],
      ],
      expect: [
        ['User B sees user A’s post on Following only after following A.', 'User B cannot edit A’s post, even with a hand-written fetch.'],
        ['کاربر B پست A را فقط بعد از دنبال کردن در Following می‌بیند.', 'کاربر B حتی با fetch دستی پست A را ویرایش نمی‌کند.'],
      ],
      stuck: [
        { problem: ['Follow does nothing.', 'Follow کاری نمی‌کند.'], fix: ['`User.following` must be a non-symmetrical `ManyToManyField` to `"self"`.', '`following` باید ManyToMany غیرمتقارن به `"self"` باشد.'] },
      ],
      files: [{ name: 'models.py', lang: 'python', code: `class User(AbstractUser):\n    following = models.ManyToManyField("self", symmetrical=False, related_name="followers", blank=True)\n\nclass Post(models.Model):\n    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name="posts")\n    content = models.TextField()\n    timestamp = models.DateTimeField(auto_now_add=True)\n    likes = models.ManyToManyField(User, blank=True, related_name="liked")\n    class Meta:\n        ordering = ["-timestamp"]` }],
    },
    {
      stage: 'setup',
      title: ['Two Users and a Post', 'دو کاربر و یک پست'],
      lede: [
        'Start from the Harvard Network distribution. Migrate, register two accounts, and post once before you touch JavaScript.',
        'از توزیع Network هاروارد شروع کنید. migrate کنید، دو حساب بسازید و یک پست بگذارید، بعد سراغ جاوااسکریپت بروید.',
      ],
      links: [
        { label: ['Distribution ZIP', 'فایل توزیع'], href: CS50.networkZip },
        { label: ['Official spec', 'مشخصات رسمی'], href: CS50.network },
      ],
      todo: [
        [`Unzip ${CS50.networkZip}.`, '`makemigrations` and `migrate`.', 'Register user A and user B in the browser.', 'As A, publish “hello”.'],
        [`فایل ${CS50.networkZip} را باز کنید.`, '`makemigrations` و `migrate`.', 'کاربر A و B را در مرورگر بسازید.', 'به‌عنوان A بنویسید «hello».'],
      ],
      expect: [
        ['Both accounts can log in.', '“hello” is on All Posts for both.'],
        ['هر دو حساب وارد می‌شوند.', '«hello» برای هر دو در All Posts است.'],
      ],
      stuck: [
        { problem: ['`AbstractUser` change crashes migrate.', 'تغییر `AbstractUser` مهاجرت را می‌شکند.'], fix: ['Set `AUTH_USER_MODEL` before the first migrate, as the distribution does. Do not switch it later.', '`AUTH_USER_MODEL` را قبل از اولین migrate بگذارید. بعداً عوضش نکنید.'] },
      ],
      files: [{ name: 'terminal', lang: 'bash', code: `python manage.py makemigrations network\npython manage.py migrate\npython manage.py runserver` }],
    },
    {
      stage: 'build',
      title: ['Edit and Like on the Server', 'ویرایش و لایک در سرور'],
      lede: ['Hiding the button is not enough. The view must refuse other people’s posts.', 'پنهان کردن دکمه کافی نیست. view باید پست دیگران را رد کند.'],
      todo: [
        ['Edit route: `get_object_or_404(Post, pk=id, author=request.user)`.', 'Like route: add/remove `request.user` on `post.likes` and return `{count, liked}`.', 'JavaScript replaces the paragraph with a textarea, PUTs, then puts the text back.', 'Pagination links pass `?page=`.'],
        ['ویرایش فقط `author=request.user`.', 'لایک کاربر را اضافه/حذف می‌کند و شمارنده برمی‌گرداند.', 'جاوااسکریپت textarea می‌گذارد و PUT می‌کند.', 'صفحه‌بندی `?page=` دارد.'],
      ],
      expect: [
        ['As B, `fetch("/edit/1")` does not change A’s post.', 'Like count updates with no reload.', 'Page 2 does not repeat page 1’s ten posts.'],
        ['به‌عنوان B، fetch ویرایش پست A را عوض نمی‌کند.', 'شمارندهٔ لایک بدون reload عوض می‌شود.', 'صفحهٔ ۲ ده پست صفحهٔ ۱ را تکرار نمی‌کند.'],
      ],
      stuck: [
        { problem: ['Edit returns 200 but the text is unchanged.', 'ویرایش ۲۰۰ برمی‌گرداند ولی متن همان است.'], fix: ['You filtered wrong and updated nothing, or you read `request.POST` on a JSON body. Use `json.loads(request.body)`.', 'بدنه JSON است. `json.loads(request.body)` بخوانید.'] },
      ],
      files: [{ name: 'edit', lang: 'python', code: `@login_required\ndef edit(request, post_id):\n    post = get_object_or_404(Post, pk=post_id, author=request.user)\n    data = json.loads(request.body)\n    post.content = data["content"]\n    post.save()\n    return JsonResponse({"content": post.content})` }],
    },
    {
      stage: 'submit',
      title: ['Check, Then Submit Network', 'بررسی، بعد ارسال Network'],
      lede: [
        'Walk Harvard’s Network checklist with two users, then follow How to Submit on the official page.',
        'چک‌لیست Network هاروارد را با دو کاربر بروید، بعد How to Submit صفحهٔ رسمی را دنبال کنید.',
      ],
      links: [
        { label: ['How to Submit (Network)', 'نحوهٔ ارسال (Network)'], href: CS50.network },
        { label: ['CS50W gradebook', 'کارنامهٔ CS50W'], href: CS50.gradebook },
        { label: ['All projects', 'همهٔ پروژه‌ها'], href: CS50.projects },
      ],
      todo: [
        [
          'Two users: post, follow, following feed, paginate, edit own, fail to edit other, like.',
          'Push `web50/projects/2020/x/network` and `submit50`.',
          `Submit the form on ${CS50.network}, then check ${CS50.gradebook}.`,
        ],
        [
          'دو کاربر: پست، دنبال کردن، فید، صفحه، ویرایش خود، شکست ویرایش دیگری، لایک.',
          'شاخهٔ network و `submit50`.',
          `فرم ${CS50.network} را بفرستید، بعد ${CS50.gradebook} را ببینید.`,
        ],
      ],
      expect: [
        ['`python manage.py test` is green if you added tests.', 'Migrations are committed.'],
        ['اگر تست نوشتید `manage.py test` سبز است.', 'migrationها commit شده‌اند.'],
      ],
      stuck: [
        { problem: ['Following page is empty after you follow someone.', 'بعد از دنبال کردن، صفحهٔ Following خالی است.'], fix: ['Query `Post.objects.filter(author__in=request.user.following.all())`, not posts you wrote.', 'پست‌های `author__in=following` را بگیرید، نه پست‌های خودتان.'] },
      ],
      files: [{ name: 'submit', lang: 'bash', code: `python manage.py test\ngit push -u origin web50/projects/2020/x/network\nsubmit50 web50/projects/2020/x/network` }],
    },
  ],
)

/** Official CS50W projects only — sessions without a Harvard project have no walk. */
export const sessionWalks = {
  1: search,
  3: wiki,
  4: commerce,
  5: mail,
  7: network,
}
