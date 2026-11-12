import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'

/**
 * Same shape as the CS50 Final walkthrough (src/slides/actCs50Final.jsx):
 * stage rail, step kicker, tabs Do it / Check it / Stuck?, and a code file.
 * Used for the submit section at the end of each teaching session.
 */

function Rich({ text }) {
  const parts = String(text).split(/(`[^`]+`)/g)
  return parts.map((part, i) =>
    part.startsWith('`') && part.endsWith('`') ? (
      <code key={i} dir="ltr">{part.slice(1, -1)}</code>
    ) : (
      <span key={i}>{part}</span>
    )
  )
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
        'Project 0 is three HTML pages that look like Google and actually search Google. No JavaScript required.',
        'پروژهٔ ۰ سه صفحهٔ HTML است که شبیه Google باشد و واقعاً در Google جستجو کند. JavaScript لازم نیست.',
      ],
      todo: [
        ['Three files: `index.html`, `image.html`, `advanced.html`.', 'Links between them in the upper right of every page.', 'Text search is a GET form to `https://www.google.com/search` with input `name="q"`.', 'Image search adds `tbm=isch`.', 'Advanced search uses Google’s field names (`as_epq`, `as_oq`, …).', 'Include an “I’m Feeling Lucky” control.'],
        ['سه فایل: `index.html`، `image.html`، `advanced.html`.', 'در بالای راست هر صفحه لینک بین آن‌ها.', 'جستجوی متن فرم GET به `https://www.google.com/search` با `name="q"`.', 'جستجوی تصویر `tbm=isch` دارد.', 'جستجوی پیشرفته از نام فیلدهای Google استفاده می‌کند.', 'دکمهٔ I’m Feeling Lucky باشد.'],
      ],
      expect: [
        ['Typing a word and submitting opens Google results for that word.', 'Image page opens Google Images.', 'All three pages link to each other.', 'The page still works with JavaScript disabled.'],
        ['با ارسال یک کلمه، نتایج Google برای همان کلمه باز شود.', 'صفحهٔ تصویر، Google Images را باز کند.', 'هر سه صفحه به هم لینک باشند.', 'بدون JavaScript هم کار کند.'],
      ],
      stuck: [
        { problem: ['Search does nothing or reloads my own page.', 'جستجو کاری نمی‌کند یا صفحهٔ خودم را دوباره باز می‌کند.'], fix: ['The form `action` must be Google’s URL, and `method` must be `get`. The input must be named `q`.', 'مقدار `action` باید آدرس Google باشد و `method` برابر `get`. نام input باید `q` باشد.'] },
        { problem: ['Links only exist on the home page.', 'لینک‌ها فقط در صفحهٔ اصلی هستند.'], fix: ['Copy the same header onto `image.html` and `advanced.html`.', 'همان هدر را در `image.html` و `advanced.html` هم بگذارید.'] },
      ],
      files: [{ name: 'index.html', lang: 'html', code: `<form action="https://www.google.com/search" method="get">\n  <input name="q" type="search" autofocus>\n  <button type="submit">Google Search</button>\n</form>` }],
    },
    {
      stage: 'setup',
      title: ['Create the Folder and Git Repo', 'پوشه و مخزن Git'],
      lede: ['Start from an empty folder, the way Session 1’s Git slides taught.', 'از یک پوشهٔ خالی شروع کنید، همان‌طور که اسلایدهای Git جلسهٔ ۱ گفت.'],
      todo: [
        ['`mkdir search && cd search`', '`git init`', 'Add the three HTML files and one `styles.css`.', 'Commit: `git commit -m "Search pages"`.'],
        ['`mkdir search && cd search`', '`git init`', 'سه فایل HTML و یک `styles.css` اضافه کنید.', 'Commit: `git commit -m "Search pages"`.'],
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
      lede: ['Do not submit until a classmate can use all three pages without you explaining them.', 'تا وقتی هم‌کلاسی بدون توضیح شما هر سه صفحه را استفاده کند، ارسال نکنید.'],
      todo: [
        ['Run the pages through https://validator.w3.org — fix errors.', 'Push to the branch `web50/projects/2020/x/search`.', 'Record a short screencast: text search, image search, advanced, lucky.', 'Submit at https://cs50.me/cs50w'],
        ['صفحه‌ها را در validator.w3.org چک کنید.', 'به شاخهٔ `web50/projects/2020/x/search` پوش کنید.', 'ویدیوی کوتاه: جستجوی متن، تصویر، پیشرفته، lucky.', 'در https://cs50.me/cs50w ارسال کنید.'],
      ],
      expect: [
        ['Validator reports no errors.', '`git log` on that branch contains your pages.', 'The screencast starts with your name visible.'],
        ['اعتبارسنج خطایی ندارد.', '`git log` آن شاخه صفحه‌های شما را دارد.', 'ویدیو با نام شما شروع می‌شود.'],
      ],
      stuck: [
        { problem: ['submit50 says the branch is empty or wrong.', 'submit50 می‌گوید شاخه خالی یا غلط است.'], fix: ['You pushed `main`. Check out and push `web50/projects/2020/x/search`.', 'به `main` پوش کرده‌اید. شاخهٔ `web50/projects/2020/x/search` را پوش کنید.'] },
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
      lede: ['A Markdown encyclopedia: list, read, search, create, edit, and a random page. Use the CS50 distribution.', 'یک دانشنامهٔ Markdown: فهرست، خواندن، جستجو، ساخت، ویرایش و صفحهٔ تصادفی. از توزیع CS50 استفاده کنید.'],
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
      lede: ['Download the Wiki distribution, install Markdown, and see the starter entries before you change anything.', 'توزیع Wiki را بگیرید، Markdown را نصب کنید و قبل از تغییر، مدخل‌های آماده را ببینید.'],
      todo: [
        ['Unzip the distribution and `cd wiki`.', '`pip install markdown2` and add it to `requirements.txt`.', '`python manage.py runserver` and open `/wiki/Python`.'],
        ['توزیع را باز کنید و `cd wiki`.', '`pip install markdown2` و در `requirements.txt` بنویسید.', '`runserver` و `/wiki/Python` را باز کنید.'],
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
      lede: ['Walk the spec once as a stranger: index, entry, missing entry, search, new, duplicate, edit, random.', 'یک بار مثل غریبه مشخصات را بروید: فهرست، مدخل، مدخل نبود، جستجو، جدید، تکراری، ویرایش، تصادفی.'],
      todo: [
        ['Every item above works without the Django debug page.', 'Push branch `web50/projects/2020/x/wiki`.', '`submit50 web50/projects/2020/x/wiki`.'],
        ['همهٔ موارد بالا بدون صفحهٔ دیباگ جنگو کار می‌کنند.', 'شاخهٔ `web50/projects/2020/x/wiki`.', '`submit50 web50/projects/2020/x/wiki`.'],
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
      lede: ['An auction site: listings, bids that must be higher, comments, a watchlist, categories, and closing the auction.', 'سایت حراج: آگهی، پیشنهاد بالاتر، نظر، watchlist، دسته، و بستن حراج.'],
      todo: [
        ['Models: `Listing`, `Bid`, `Comment`, and a watchlist (M2M or its own model).', 'Active listings show the current price (highest bid or starting bid).', 'A bid lower than or equal to the current price is rejected with an error.', 'Only the owner can close. The winner is the highest bidder.', 'Watchlist add/remove. Categories filter active listings.'],
        ['مدل‌ها: `Listing`، `Bid`، `Comment` و watchlist.', 'آگهی فعال قیمت فعلی را نشان می‌دهد.', 'پیشنهاد کمتر یا مساوی رد می‌شود.', 'فقط مالک می‌بندد. برنده بالاترین پیشنهاد است.', 'watchlist و فیلتر دسته.'],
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
      lede: ['Prove the tables exist before you write the public pages.', 'قبل از صفحه‌های عمومی ثابت کنید جدول‌ها وجود دارند.'],
      todo: [
        ['`python manage.py makemigrations auctions`', '`python manage.py migrate`', 'Register Listing, Bid, Comment in `admin.py`.', 'Create a superuser and add one listing by hand.'],
        ['`makemigrations auctions`', '`migrate`', 'مدل‌ها را در `admin.py` ثبت کنید.', 'superuser بسازید و یک آگهی دستی اضافه کنید.'],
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
      lede: ['Use two browser profiles. One is the seller, one is the bidder.', 'دو پروفایل مرورگر. یکی فروشنده، یکی پیشنهاددهنده.'],
      todo: [
        ['Create, bid too low, bid higher, watchlist, category, close, see winner.', 'Push `web50/projects/2020/x/commerce` and run `submit50` on that slug.'],
        ['ساخت، پیشنهاد کم، پیشنهاد بالاتر، watchlist، دسته، بستن، دیدن برنده.', 'شاخهٔ `web50/projects/2020/x/commerce` و `submit50`.'],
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
      lede: ['The API is already written. You only change `inbox.js`. No full page reload for mailbox, read, archive, or reply.', 'API از قبل نوشته شده. فقط `inbox.js` را عوض می‌کنید. بدون بارگذاری کامل برای صندوق، خواندن، آرشیو یا پاسخ.'],
      todo: [
        ['Inbox, Sent, and Archive load with `fetch("/emails/<mailbox>")`.', 'Opening an email `PUT`s `{read: true}` then shows every field.', 'Archive toggles `archived` and returns to the inbox.', 'Reply pre-fills recipient, `Re:` subject, and quoted body.', 'Unread rows look different from read rows.'],
        ['صندوق‌ها با `fetch` پر می‌شوند.', 'باز کردن ایمیل `{read: true}` می‌فرستد.', 'آرشیو برمی‌گردد به inbox.', 'پاسخ گیرنده، `Re:` و نقل‌قول را پر می‌کند.', 'خوانده‌نشده ظاهر متفاوت دارد.'],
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
      lede: ['Before writing UI, prove the API returns JSON in the browser console.', 'قبل از UI، در کنسول مرورگر ثابت کنید API جیسون برمی‌گرداند.'],
      todo: [
        ['`python manage.py runserver` and register a user.', 'In the console: `fetch("/emails/inbox").then(r => r.json()).then(console.log)`.'],
        ['سرور را بالا بیاورید و ثبت‌نام کنید.', 'در کنسول همان `fetch` را بزنید.'],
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
      lede: ['Only `inbox.js` (and maybe CSS) should be yours. Do not rewrite the API.', 'فقط `inbox.js` (و شاید CSS) مال شماست. API را از نو ننویسید.'],
      todo: [
        ['Send, open, archive, unarchive, reply — all without a white flash.', 'Push `web50/projects/2020/x/mail` and `submit50`.'],
        ['ارسال، باز کردن، آرشیو، برگرداندن، پاسخ — بدون فلش سفید.', 'شاخهٔ mail و `submit50`.'],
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
      lede: ['Posts, profiles, follow, a following feed, pagination of 10, inline edit of your own posts, and a like button that does not reload.', 'پست، پروفایل، دنبال کردن، فید دنبال‌شده‌ها، صفحه‌بندی ۱۰تایی، ویرایش خطی پست خودتان، و لایک بدون reload.'],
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
      lede: ['Migrate, register two accounts, and post once before you touch JavaScript.', 'migrate کنید، دو حساب بسازید و یک پست بگذارید، بعد سراغ جاوااسکریپت بروید.'],
      todo: [
        ['`makemigrations` and `migrate`.', 'Register user A and user B in the browser.', 'As A, publish “hello”.'],
        ['`makemigrations` و `migrate`.', 'کاربر A و B را در مرورگر بسازید.', 'به‌عنوان A بنویسید «hello».'],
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
      lede: ['Add the tests from this session’s testing slides if you have them, then submit.', 'اگر تست‌های جلسهٔ ۷ را نوشتید اجرا کنید، بعد ارسال کنید.'],
      todo: [
        ['Two users: post, follow, following feed, paginate, edit own, fail to edit other, like.', 'Push `web50/projects/2020/x/network` and `submit50`.'],
        ['دو کاربر: پست، دنبال کردن، فید، صفحه، ویرایش خود، شکست ویرایش دیگری، لایک.', 'شاخهٔ network و `submit50`.'],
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

const pyPractice = pack(
  { en: 'Session 2 · Practice', fa: 'جلسهٔ ۲ · تمرین' },
  [
    {
      stage: 'rules',
      title: ['Finish Only Today’s Notebooks', 'فقط notebookهای امروز'],
      lede: ['This is not a new app. Finish bootcamp folders 00, 01, 02, and 03, then push them.', 'اپ تازه نیست. پوشه‌های ۰۰ تا ۰۳ بوت‌کمپ را تمام کنید و پوش کنید.'],
      todo: [
        ['Folders: data structures, comparisons, statements, functions.', 'Exercise cells are yours, not left as `pass`.', 'Each notebook survives Kernel → Restart & Run All.'],
        ['پوشه‌ها: داده، مقایسه، دستور، تابع.', 'سلول‌های تمرین پر شده‌اند.', 'هر notebook با Restart & Run All زنده می‌ماند.'],
      ],
      expect: [
        ['No `NameError` when the notebook runs from the top.', 'You can explain one function you wrote, in one sentence.'],
        ['از بالا اجرا شدن `NameError` نمی‌دهد.', 'یک تابعی که نوشتید را در یک جمله توضیح می‌دهید.'],
      ],
      stuck: [
        { problem: ['A later cell says a name is not defined.', 'سلول بعدی می‌گوید نام تعریف نشده.'], fix: ['You ran cells out of order. Restart & Run All, and fix the first red cell.', 'سلول‌ها را بی‌ترتیب اجرا کرده‌اید. Restart & Run All و اولین سلول قرمز را درست کنید.'] },
      ],
      files: [{ name: 'order', lang: 'bash', code: `# Complete-Python-3-Bootcamp\n# 00-Python Object and Data Structure Basics\n# 01-Python Comparison Operators\n# 02-Python Statements\n# 03-Methods and Functions\njupyter notebook` }],
    },
    {
      stage: 'setup',
      title: ['Open Jupyter on the Bootcamp', 'Jupyter را روی بوت‌کمپ باز کنید'],
      lede: ['Same commands as the Jupyter setup slides. Do not install a second Python.', 'همان دستورهای اسلاید راه‌اندازی. پایتون دوم نصب نکنید.'],
      todo: [
        ['`cd` into `Complete-Python-3-Bootcamp`.', '`jupyter notebook`.', 'Open folder 00 and start at the first notebook.'],
        ['وارد پوشهٔ بوت‌کمپ شوید.', '`jupyter notebook`.', 'پوشهٔ ۰۰ و اولین notebook.'],
      ],
      expect: [
        ['The browser lists the numbered folders.', 'A code cell prints an output under it.'],
        ['مرورگر پوشه‌های شماره‌دار را نشان می‌دهد.', 'سلول کد زیر خودش خروجی دارد.'],
      ],
      stuck: [
        { problem: ['`jupyter` is not recognized.', 'دستور `jupyter` شناخته نمی‌شود.'], fix: ['`pip install notebook` in the environment you just activated, then open a new terminal.', 'در همان محیطی که فعال کردید `pip install notebook`، بعد ترمینال تازه.'] },
      ],
      files: [{ name: 'terminal', lang: 'bash', code: `cd Complete-Python-3-Bootcamp\njupyter notebook` }],
    },
    {
      stage: 'build',
      title: ['Write the Exercise Cells', 'سلول‌های تمرین را بنویسید'],
      lede: ['Stay inside the four folders. Skip 05 and 07 until this is green.', 'داخل همین چهار پوشه بمانید. ۰۵ و ۰۷ را تا سبز شدن این‌ها کنار بگذارید.'],
      todo: [
        ['Lists, dicts, and loops in 00.', '`if` / `for` / `while` in 02.', 'At least one `def` with a return value in 03.', 'Save each notebook (checkpoint).'],
        ['لیست، دیکشنری و حلقه در ۰۰.', '`if` / `for` / `while` در ۰۲.', 'دست‌کم یک `def` با return در ۰۳.', 'هر notebook را ذخیره کنید.'],
      ],
      expect: [
        ['Restart & Run All on 03 finishes on the last cell.', 'You did not paste the walkthrough over every answer without reading it.'],
        ['Restart & Run All روی ۰۳ تا سلول آخر می‌رود.', 'راه‌حل را کورکورانه روی همهٔ جواب‌ها نچسبانده‌اید.'],
      ],
      stuck: [
        { problem: ['The walkthrough runs but you cannot change it.', 'راه‌حل اجرا می‌شود ولی نمی‌توانید عوضش کنید.'], fix: ['Work in the Assignment notebook. Use the walkthrough only after ten minutes stuck.', 'در notebook تکلیف کار کنید. راه‌حل را فقط بعد از ده دقیقه گیر کردن باز کنید.'] },
      ],
      files: [{ name: 'function', lang: 'python', code: `def shout(word):\n    return word.upper() + "!"\n\nshout("jupyter")  # 'JUPYTER!'` }],
    },
    {
      stage: 'submit',
      title: ['Push the Notebooks', 'notebookها را پوش کنید'],
      lede: ['There is no submit50 for this practice. Your GitHub repo is the hand-in.', 'برای این تمرین submit50 نیست. مخزن GitHub تحویل شماست.'],
      todo: [
        ['`git add` the notebooks you changed.', 'Commit message mentions Session 2.', '`git push`.'],
        ['notebookهایی که عوض کردید را `git add` کنید.', 'پیام commit به جلسهٔ ۲ اشاره کند.', '`git push`.'],
      ],
      expect: [
        ['The repo on GitHub shows folders 00–03.', 'A partner can clone and Restart & Run All one notebook.'],
        ['مخزن GitHub پوشه‌های ۰۰ تا ۰۳ را نشان می‌دهد.', 'هم‌تیمی می‌تواند clone کند و یک notebook را از نو اجرا کند.'],
      ],
      stuck: [
        { problem: ['GitHub does not show the ipynb files.', 'GitHub فایل‌های ipynb را نشان نمی‌دهد.'], fix: ['You committed outside the repo, or did not push. `git status` and `git remote -v`.', 'بیرون از مخزن commit کرده‌اید یا push نکرده‌اید. `git status` و `git remote -v`.'] },
      ],
      files: [{ name: 'git', lang: 'bash', code: `git add "00-Python Object and Data Structure Basics" "01-Python Comparison Operators" "02-Python Statements" "03-Methods and Functions"\ngit commit -m "Session 2 notebooks"\ngit push` }],
    },
  ],
)

const uiPractice = pack(
  { en: 'Session 6 · Practice', fa: 'جلسهٔ ۶ · تمرین' },
  [
    {
      stage: 'rules',
      title: ['A Two-View Page, Nothing Else', 'یک صفحه با دو نما، نه بیشتر'],
      lede: ['Practice only what Session 6 taught: hide/show, `pushState`, Back button, one CSS transition.', 'فقط آنچه جلسهٔ ۶ گفت: پنهان/نمایان، `pushState`، دکمهٔ Back، یک transition در CSS.'],
      todo: [
        ['One `index.html` and one `app.js`. No React, no framework.', 'Two sections: `#home` and `#about`.', 'Buttons call `history.pushState` and do not load a new document.', '`popstate` shows the matching section.'],
        ['یک `index.html` و یک `app.js`. بدون React.', 'دو بخش: `#home` و `#about`.', 'دکمه‌ها `pushState` می‌زنند.', '`popstate` بخش درست را نشان می‌دهد.'],
      ],
      expect: [
        ['Clicking About changes the path to `/about` with no white flash.', 'Browser Back returns to Home and shows the home section.'],
        ['کلیک About مسیر را `/about` می‌کند بدون فلش سفید.', 'Back مرورگر به Home برمی‌گردد.'],
      ],
      stuck: [
        { problem: ['Back changes the URL but the old section stays on screen.', 'Back آدرس را عوض می‌کند ولی بخش قبلی می‌ماند.'], fix: ['You updated history but not the DOM. `popstate` must call the same `show()` function.', 'تاریخچه را عوض کردید نه DOM را. `popstate` باید همان `show()` را صدا بزند.'] },
      ],
      files: [{ name: 'app.js', lang: 'javascript', code: `function show(name) {\n  document.querySelectorAll("[data-view]").forEach((el) => {\n    el.hidden = el.dataset.view !== name;\n  });\n}\ndocument.querySelector("#nav-about").onclick = () => {\n  history.pushState({ view: "about" }, "", "/about");\n  show("about");\n};\nwindow.onpopstate = (e) => show(e.state?.view || "home");` }],
    },
    {
      stage: 'setup',
      title: ['One Folder, Opened in a Browser', 'یک پوشه، باز شده در مرورگر'],
      lede: ['A static file is enough. Use a tiny server so the path can change.', 'فایل استاتیک کافی است. یک سرور کوچک تا مسیر عوض شود.'],
      todo: [
        ['`mkdir mini-spa && cd mini-spa`', 'Add `index.html`, `app.js`, `styles.css`.', '`python -m http.server` and open the printed URL.'],
        ['پوشهٔ `mini-spa`.', 'سه فایل را بسازید.', '`python -m http.server` و آدرس چاپ‌شده.'],
      ],
      expect: [
        ['The home section is visible.', 'The about section exists in the HTML but is hidden.'],
        ['بخش خانه دیده می‌شود.', 'بخش درباره در HTML هست ولی پنهان است.'],
      ],
      stuck: [
        { problem: ['`pushState` throws a security error.', '`pushState` خطای امنیتی می‌دهد.'], fix: ['You opened the file with `file://`. Use `python -m http.server` instead.', 'فایل را با `file://` باز کرده‌اید. از `http.server` استفاده کنید.'] },
      ],
      files: [{ name: 'index.html', lang: 'html', code: `<nav>\n  <button id="nav-home">Home</button>\n  <button id="nav-about">About</button>\n</nav>\n<section data-view="home">Home</section>\n<section data-view="about" hidden>About</section>\n<script src="app.js"></script>` }],
    },
    {
      stage: 'build',
      title: ['Transition When the View Changes', 'وقتی نما عوض شد، transition'],
      lede: ['One CSS transition on the visible panel. Respect reduced motion if you already know that slide.', 'یک transition روی پنل نمایان. اگر اسلاید reduced motion را دیدید، رعایت کنید.'],
      todo: [
        ['Do not `display: none` if you want a fade; use a class `.is-on` and `opacity`.', 'Or keep `hidden` if a fade is too much — the history behavior matters more.', 'The visible panel should change within one click.'],
        ['برای محو شدن از کلاس و `opacity` استفاده کنید.', 'اگر محو سخت است، `hidden` کافی است؛ تاریخچه مهم‌تر است.', 'پنل نمایان با یک کلیک عوض شود.'],
      ],
      expect: [
        ['Clicking twice does not stack history entries incorrectly: Back once returns Home.', 'There is still only one HTML file.'],
        ['دو کلیک تاریخچه را خراب نمی‌کند: یک Back به خانه برمی‌گردد.', 'هنوز فقط یک فایل HTML است.'],
      ],
      stuck: [
        { problem: ['Every click adds `/about/about`.', 'هر کلیک `/about/about` اضافه می‌کند.'], fix: ['Pass an absolute path `"/about"`, not `"about"`.', 'مسیر مطلق `"/about"` بدهید نه `"about"`.'] },
      ],
      files: [{ name: 'styles.css', lang: 'css', code: `[data-view] { opacity: 0; transition: opacity 0.2s ease; }\n[data-view].is-on { opacity: 1; }\n@media (prefers-reduced-motion: reduce) {\n  [data-view] { transition: none; }\n}` }],
    },
    {
      stage: 'submit',
      title: ['Push the Mini SPA', 'SPA کوچک را پوش کنید'],
      lede: ['Hand-in is the GitHub repo plus a partner who can use Back.', 'تحویل مخزن GitHub است به‌علاوهٔ هم‌تیمی که Back را امتحان کند.'],
      todo: [
        ['Commit `index.html`, `app.js`, `styles.css`.', 'Push to your repo.', 'Partner: open the server, click About, press Back.'],
        ['سه فایل را commit کنید.', 'به مخزن خودتان push کنید.', 'هم‌تیمی About و بعد Back را بزند.'],
      ],
      expect: [
        ['Partner never sees a full white reload.', 'The address bar and the visible section always match.'],
        ['هم‌تیمی reload سفید کامل نمی‌بیند.', 'نوار آدرس و بخش نمایان همیشه یکی‌اند.'],
      ],
      stuck: [
        { problem: ['Partner opens `file://` and history breaks.', 'هم‌تیمی با `file://` باز می‌کند و تاریخچه می‌شکند.'], fix: ['Write in the README: `python -m http.server` then open localhost.', 'در README بنویسید اول `http.server` بعد localhost.'] },
      ],
      files: [{ name: 'git', lang: 'bash', code: `git init\ngit add index.html app.js styles.css README.md\ngit commit -m "Session 6 mini SPA"\ngit push -u origin main` }],
    },
  ],
)

export const sessionWalks = {
  1: search,
  2: pyPractice,
  3: wiki,
  4: commerce,
  5: mail,
  6: uiPractice,
  7: network,
}
