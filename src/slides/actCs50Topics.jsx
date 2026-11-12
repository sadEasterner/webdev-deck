import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'
import Cs50Visual from './Cs50Visual'

const BOOTCAMP = 'https://github.com/Pierian-Data/Complete-Python-3-Bootcamp'
const BOOTCAMP_TREE = `${BOOTCAMP}/tree/master`

const LESSONS = {
  // ── Session 2: Jupyter setup ──
  jupyInstall: {
    lang: 'bash',
    en: { title: 'Install Jupyter', kicker: 'Session 2 · Jupyter Setup', lede: 'Jupyter runs Python in a browser. Install it once, then open notebooks for the rest of the session.' },
    fa: { title: 'نصب Jupyter', kicker: 'جلسهٔ ۲ · راه‌اندازی Jupyter', lede: 'Jupyter پایتون را در مرورگر اجرا می‌کند. یک‌بار نصب کنید؛ بقیهٔ جلسه داخل notebook کار می‌کنید.' },
    concepts: [
      ['Python 3', 'Already installed if you finished Session 1 setup', 'اگر راه‌اندازی جلسهٔ ۱ را تمام کرده‌اید، نصب است'],
      ['pip install notebook', 'Adds the jupyter command', 'دستور jupyter را اضافه می‌کند'],
      ['jupyter --version', 'Confirm the install worked', 'مطمئن شوید نصب موفق بوده'],
      ['venv tip', 'Prefer installing inside your project venv', 'ترجیحاً داخل venv پروژه نصب کنید'],
    ],
    visual: {
      type: 'steps',
      steppable: true,
      nodes: [
        { en: 'Python 3', fa: 'پایتون ۳' },
        { en: 'pip install', fa: 'pip install' },
        { en: 'jupyter --version', fa: 'jupyter --version' },
        { en: 'Ready', fa: 'آماده' },
      ],
    },
    code: `python --version\n# Python 3.11+ expected\n\npython -m pip install --upgrade pip\npip install notebook\n\njupyter --version\n# Should print notebook / jupyter versions`,
  },
  jupyClone: {
    lang: 'bash',
    en: { title: 'Clone and Open the Bootcamp', kicker: 'Session 2 · Jupyter Setup', lede: 'We teach from Pierian Data’s Complete Python 3 Bootcamp notebooks. Clone once, open with Jupyter.' },
    fa: { title: 'کلون و باز کردن بوت‌کمپ', kicker: 'جلسهٔ ۲ · راه‌اندازی Jupyter', lede: 'آموزش از notebookهای Complete Python 3 Bootcamp است. یک‌بار clone کنید و با Jupyter باز کنید.' },
    concepts: [
      ['git clone', 'Download the notebook repo', 'دانلود مخزن notebook'],
      ['cd into folder', 'Open a terminal in the bootcamp root', 'ترمینال را در ریشهٔ بوت‌کمپ باز کنید'],
      ['jupyter notebook', 'Starts the server and opens the browser', 'سرور را شروع و مرورگر را باز می‌کند'],
      ['Local path', 'Your copy may live under D:\\Courses\\Python\\…', 'کپی شما ممکن است زیر D:\\Courses\\Python\\… باشد'],
    ],
    visual: {
      type: 'tree',
      rows: [
        { en: 'Complete-Python-3-Bootcamp/', fa: 'Complete-Python-3-Bootcamp/', kind: 'dir', href: BOOTCAMP },
        { en: 'Jupyter Notebooks Guide.ipynb', fa: 'Jupyter Notebooks Guide.ipynb', kind: 'file', depth: 1, href: `${BOOTCAMP}/blob/master/Jupyter%20(iPython)%20Notebooks%20Guide.ipynb` },
        { en: '00-Python Object and Data Structure Basics/', fa: '00-… Data Structure Basics/', kind: 'dir', depth: 1, href: `${BOOTCAMP_TREE}/00-Python%20Object%20and%20Data%20Structure%20Basics` },
        { en: '01-Python Comparison Operators/', fa: '01-… Comparison Operators/', kind: 'dir', depth: 1, href: `${BOOTCAMP_TREE}/01-Python%20Comparison%20Operators` },
        { en: '04-Milestone Project - 1/', fa: '04-Milestone Project - 1/', kind: 'dir', depth: 1, href: `${BOOTCAMP_TREE}/04-Milestone%20Project%20-%201` },
      ],
    },
    links: [
      { en: 'Bootcamp repository', fa: 'مخزن بوت‌کمپ', href: BOOTCAMP },
      { en: 'Jupyter Notebooks Guide', fa: 'راهنمای Jupyter Notebooks', href: `${BOOTCAMP}/blob/master/Jupyter%20(iPython)%20Notebooks%20Guide.ipynb` },
    ],
    code: `git clone https://github.com/Pierian-Data/Complete-Python-3-Bootcamp.git\ncd Complete-Python-3-Bootcamp\n\n# Or if you already have D:\\Courses\\Python\\Complete-Python-3-Bootcamp:\n# cd /d D:\\Courses\\Python\\Complete-Python-3-Bootcamp\n\njupyter notebook\n# Browser opens → click a folder → open a .ipynb file`,
  },
  jupyBasics: {
    lang: 'python',
    en: { title: 'Notebook Basics', kicker: 'Session 2 · Jupyter Setup', lede: 'A notebook is a stack of cells. Code cells run Python; Markdown cells explain. Shift+Enter runs the current cell.' },
    fa: { title: 'مبانی Notebook', kicker: 'جلسهٔ ۲ · راه‌اندازی Jupyter', lede: 'notebook پشته‌ای از سلول است. سلول کد پایتون اجرا می‌کند؛ Markdown توضیح می‌دهد. Shift+Enter سلول جاری را اجرا می‌کند.' },
    concepts: [
      ['Code cell', 'Runs Python; shows output below', 'پایتون را اجرا می‌کند؛ خروجی زیرش می‌آید'],
      ['Markdown cell', 'Headings and notes for humans', 'عنوان و یادداشت برای انسان'],
      ['Shift+Enter', 'Run cell and move to the next', 'اجرا و رفتن به سلول بعدی'],
      ['Kernel', 'Restart clears variables — run from the top', 'Restart متغیرها را پاک می‌کند — از بالا دوباره اجرا کنید'],
    ],
    visual: {
      type: 'mock',
      frames: [
        {
          url: 'localhost:8888/notebooks/00-…/01-Numbers.ipynb',
          lines: [
            { en: 'In [1]: 2 + 2', fa: 'In [1]: 2 + 2' },
            { en: 'Out[1]: 4', fa: 'Out[1]: 4' },
            { en: 'In [2]: # your turn', fa: 'In [2]: # نوبت شما' },
          ],
          highlight: 0,
          caption: { en: 'Code cell with output', fa: 'سلول کد با خروجی' },
        },
        {
          url: 'localhost:8888/notebooks/00-…/01-Numbers.ipynb',
          lines: [
            { en: '# Numbers', fa: '# اعداد' },
            { en: 'Integers and floats…', fa: 'عدد صحیح و اعشاری…' },
          ],
          highlight: 0,
          caption: { en: 'Markdown cell', fa: 'سلول Markdown' },
        },
        {
          url: 'Kernel → Restart & Run All',
          lines: [
            { en: 'Clears memory', fa: 'حافظه پاک می‌شود' },
            { en: 'Re-runs every cell top → bottom', fa: 'همهٔ سلول‌ها از بالا به پایین دوباره اجرا می‌شوند' },
          ],
          caption: { en: 'When variables get weird', fa: 'وقتی متغیرها عجیب شدند' },
        },
        {
          url: 'File → Save and Checkpoint',
          lines: [
            { en: 'Autosave helps — still save before closing', fa: 'ذخیرهٔ خودکار کمک می‌کند — قبل از بستن باز هم Save کنید' },
          ],
          caption: { en: 'Save often', fa: 'زیاد ذخیره کنید' },
        },
      ],
    },
    code: `# In a code cell:\nprint("Hello Jupyter")\nx = 10\nx * 3\n\n# Menu: Kernel → Restart & Run All\n# Menu: File → Save and Checkpoint`,
  },
  bootcampMap: {
    lang: 'bash',
    en: { title: 'Bootcamp Map for Today', kicker: 'Session 2 · Python', lede: 'Two hours, four folders. Follow the numbered notebooks in order. OOP and exceptions are further reading.' },
    fa: { title: 'نقشهٔ بوت‌کمپ برای امروز', kicker: 'جلسهٔ ۲ · پایتون', lede: 'دو ساعت، چهار پوشه. notebookهای شماره‌دار را به ترتیب بروید. OOP و exception مطالعهٔ بیشترند.' },
    concepts: [
      ['00 Basics', 'Numbers, strings, lists, dicts, files', 'عدد، رشته، list، dict، فایل'],
      ['01 Comparisons', '==, <, and, or, in', '==، <، and، or، in'],
      ['02 Statements', 'if / for / while', 'if / for / while'],
      ['03 Functions', 'def, *args, lambda', 'def، *args، lambda'],
    ],
    visual: {
      type: 'tree',
      rows: [
        { en: '00-Python Object and Data Structure Basics', fa: '۰۰ — مبانی داده', kind: 'dir', href: `${BOOTCAMP_TREE}/00-Python%20Object%20and%20Data%20Structure%20Basics` },
        { en: '01-Python Comparison Operators', fa: '۰۱ — عملگرهای مقایسه', kind: 'dir', href: `${BOOTCAMP_TREE}/01-Python%20Comparison%20Operators` },
        { en: '02-Python Statements', fa: '۰۲ — دستورات', kind: 'dir', href: `${BOOTCAMP_TREE}/02-Python%20Statements` },
        { en: '03-Methods and Functions', fa: '۰۳ — متد و تابع', kind: 'dir', href: `${BOOTCAMP_TREE}/03-Methods%20and%20Functions` },
        { en: '05-Object Oriented Programming', fa: '۰۵ — برنامه‌نویسی شیءگرا', kind: 'dir', muted: true, depth: 0, href: `${BOOTCAMP_TREE}/05-Object%20Oriented%20Programming`, note: { en: 'further reading', fa: 'مطالعهٔ بیشتر' } },
        { en: '07-Errors and Exception Handling', fa: '۰۷ — خطا و exception', kind: 'dir', muted: true, href: `${BOOTCAMP_TREE}/07-Errors%20and%20Exception%20Handling`, note: { en: 'further reading', fa: 'مطالعهٔ بیشتر' } },
      ],
    },
    links: [
      { en: 'Bootcamp home', fa: 'صفحهٔ بوت‌کمپ', href: BOOTCAMP },
    ],
    code: `# Suggested order for a 2-hour lab:\n# 1) 00-… Numbers / Strings / Lists / Dictionaries\n# 2) 01-… Comparison Operators\n# 3) 02-… if, for, while\n# 4) 03-… Methods and Functions\n# Stretch: 05 OOP, 07 Exceptions\n# Homework: 04-Milestone Project - 1 (Tic Tac Toe)`,
  },

  // ── Session 6: User Interfaces (no React) ──
  spa: {
    lang: 'js',
    en: { title: 'Single-Page Apps', kicker: 'Session 6 · User Interfaces', lede: 'A multi-page site reloads HTML on every click. An SPA keeps one page and swaps content with JavaScript.' },
    fa: { title: 'اپ تک‌صفحه‌ای', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'سایت چندصفحه‌ای با هر کلیک HTML را دوباره می‌گیرد. SPA یک صفحه نگه می‌دارد و محتوا را با JavaScript عوض می‌کند.' },
    concepts: [
      ['Multi-page', 'Full reload; server sends new HTML', 'بارگذاری کامل؛ سرور HTML تازه می‌فرستد'],
      ['SPA', 'One HTML shell; JS updates the DOM', 'یک پوستهٔ HTML؛ JS دام را به‌روز می‌کند'],
      ['Trade-off', 'Faster feel, harder routing and SEO', 'حس سریع‌تر، مسیریابی و SEO سخت‌تر'],
      ['CS50 Mail', 'Hide/show views without reload', 'نمایش/پنهان کردن view بدون reload'],
    ],
    visual: {
      type: 'compare',
      left: {
        title: { en: 'Multi-page', fa: 'چندصفحه‌ای' },
        items: [
          { en: 'Click → new request', fa: 'کلیک ← درخواست تازه' },
          { en: 'Browser loads HTML', fa: 'مرورگر HTML می‌گیرد' },
          { en: 'White flash possible', fa: 'ممکن است صفحه سفید شود' },
        ],
      },
      right: {
        title: { en: 'SPA', fa: 'SPA' },
        items: [
          { en: 'Click → JS runs', fa: 'کلیک ← JS اجرا می‌شود' },
          { en: 'fetch JSON / swap div', fa: 'fetch JSON / عوض کردن div' },
          { en: 'URL can still update', fa: 'URL همچنان می‌تواند عوض شود' },
        ],
      },
    },
    code: `// Multi-page: <a href="/inbox">Inbox</a> → full reload\n\n// SPA pattern (Mail project):\nfunction showInbox() {\n  document.querySelector("#emails-view").style.display = "block";\n  document.querySelector("#compose-view").style.display = "none";\n  loadMailbox("inbox");\n}`,
  },
  historyApi: {
    lang: 'js',
    en: { title: 'History API', kicker: 'Session 6 · User Interfaces', lede: 'SPAs still need shareable URLs. history.pushState changes the path without a reload; popstate handles Back.' },
    fa: { title: 'History API', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'SPA هم به URL قابل اشتراک نیاز دارد. history.pushState مسیر را بدون reload عوض می‌کند؛ popstate دکمهٔ Back را مدیریت می‌کند.' },
    concepts: [
      ['pushState', 'Change URL + store state', 'عوض کردن URL و ذخیرهٔ state'],
      ['replaceState', 'Update URL without a new history entry', 'به‌روز کردن URL بدون ورودی تازه در تاریخچه'],
      ['popstate', 'Fires when the user hits Back/Forward', 'وقتی کاربر Back/Forward می‌زند'],
      ['pathname', 'Read location.pathname to pick a view', 'از location.pathname برای انتخاب view استفاده کنید'],
    ],
    visual: {
      type: 'mock',
      frames: [
        { url: '/inbox', lines: [{ en: 'Inbox view visible', fa: 'نمای Inbox دیده می‌شود' }], caption: { en: 'Start', fa: 'شروع' } },
        { url: '/compose', lines: [{ en: 'Compose view visible', fa: 'نمای Compose دیده می‌شود' }], caption: { en: 'After pushState', fa: 'بعد از pushState' } },
        { url: '/inbox', lines: [{ en: 'Back → popstate → show inbox', fa: 'Back ← popstate ← نمایش inbox' }], caption: { en: 'Browser Back', fa: 'دکمهٔ Back' } },
      ],
    },
    code: `function goCompose() {\n  history.pushState({ view: "compose" }, "", "/compose");\n  showCompose();\n}\n\nwindow.addEventListener("popstate", (e) => {\n  if (e.state?.view === "compose") showCompose();\n  else showInbox();\n});`,
  },
  scrollEvents: {
    lang: 'js',
    en: { title: 'Scroll Events', kicker: 'Session 6 · User Interfaces', lede: 'Listen for scroll to react when the user reaches a point — sticky headers, progress bars, or loading more.' },
    fa: { title: 'رویدادهای Scroll', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'به scroll گوش دهید تا وقتی کاربر به نقطه‌ای رسید واکنش نشان دهید — هدر چسبان، نوار پیشرفت، یا بارگذاری بیشتر.' },
    concepts: [
      ['scrollY', 'How far the page has scrolled', 'صفحه چقدر اسکرول شده'],
      ['throttle', 'Do not run heavy work on every pixel', 'کار سنگین را روی هر پیکسل اجرا نکنید'],
      ['IntersectionObserver', 'Modern way to watch visibility', 'روش مدرن برای دیدن دیده‌شدن عنصر'],
      ['passive', 'Use { passive: true } for smoother scroll', 'برای اسکرول روان‌تر از { passive: true } استفاده کنید'],
    ],
    visual: {
      type: 'diagram',
      actors: [
        { en: 'User', fa: 'کاربر' },
        { en: 'Browser', fa: 'مرورگر' },
        { en: 'Your JS', fa: 'کد شما' },
      ],
      messages: [
        { from: 0, to: 1, en: 'scrolls', fa: 'اسکرول می‌کند' },
        { from: 1, to: 2, en: 'scroll event', fa: 'رویداد scroll' },
        { from: 2, to: 1, en: 'update UI', fa: 'به‌روز کردن UI' },
        { from: 2, to: 1, en: 'observe elements', fa: 'مشاهدهٔ عناصر' },
      ],
    },
    code: `window.addEventListener("scroll", () => {\n  const y = window.scrollY;\n  document.querySelector("header")\n    .classList.toggle("is-stuck", y > 80);\n}, { passive: true });`,
  },
  infiniteScroll: {
    lang: 'js',
    en: { title: 'Infinite Scroll', kicker: 'Session 6 · User Interfaces', lede: 'Load the next page of posts when the user nears the bottom — pagination without a “Next” click.' },
    fa: { title: 'اسکرول بی‌نهایت', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'وقتی کاربر نزدیک پایین شد صفحهٔ بعدی پست‌ها را بگیرید — صفحه‌بندی بدون کلیک «بعدی».' },
    concepts: [
      ['Sentinel', 'Invisible element at the end of the list', 'عنصر نامرئی در انتهای فهرست'],
      ['Observer', 'Fires when the sentinel enters the viewport', 'وقتی sentinel وارد viewport شد'],
      ['page++', 'Request the next page from the API', 'صفحهٔ بعدی را از API بخواهید'],
      ['Guard', 'Do not fetch twice while one request is open', 'تا وقتی یک درخواست باز است دوباره fetch نکنید'],
    ],
    visual: {
      type: 'mock',
      variant: 'feed',
      lines: [
        { en: 'Post #1', fa: 'پست ۱' },
        { en: 'Post #2', fa: 'پست ۲' },
        { en: 'Post #3', fa: 'پست ۳' },
        { en: '… loading more …', fa: '… در حال بارگذاری …' },
      ],
      highlight: 3,
      caption: { en: 'Sentinel near bottom triggers fetch', fa: 'sentinel نزدیک پایین fetch را شروع می‌کند' },
    },
    code: `const sentinel = document.querySelector("#end");\nlet page = 1, busy = false;\n\nnew IntersectionObserver(async ([entry]) => {\n  if (!entry.isIntersecting || busy) return;\n  busy = true;\n  const posts = await fetch(\`/posts?page=\${++page}\`).then(r => r.json());\n  posts.forEach(appendPost);\n  busy = false;\n}).observe(sentinel);`,
  },
  cssAnim: {
    lang: 'css',
    en: { title: 'CSS Animations', kicker: 'Session 6 · User Interfaces', lede: 'Prefer CSS for simple motion: transitions on hover, keyframes for loops. Save JS for logic.' },
    fa: { title: 'انیمیشن CSS', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'برای حرکت ساده CSS را ترجیح دهید: transition روی hover، keyframes برای حلقه. JS را برای منطق نگه دارید.' },
    concepts: [
      ['transition', 'Animate a property change', 'تغییر یک ویژگی را انیمیت کنید'],
      ['@keyframes', 'Named animation timeline', 'جدول زمانی نام‌دار انیمیشن'],
      ['prefers-reduced-motion', 'Respect users who want less motion', 'به کاربرانی که حرکت کمتر می‌خواهند احترام بگذارید'],
      ['transform', 'Cheap to animate (GPU-friendly)', 'ارزان برای انیمیت (مناسب GPU)'],
    ],
    visual: {
      type: 'mock',
      html: '<div class="cs50-demo-pulse">Like</div>',
      caption: { en: 'CSS pulse on the button', fa: 'پالس CSS روی دکمه' },
      lines: [],
    },
    code: `.like-btn {\n  transition: transform 0.2s ease, background 0.2s ease;\n}\n.like-btn:hover { transform: scale(1.08); }\n\n@keyframes pulse {\n  50% { transform: scale(1.12); }\n}\n.like-btn.is-on {\n  animation: pulse 0.4s ease;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}`,
  },
  animateIn: {
    lang: 'css',
    en: { title: 'Animate Sections In Order', kicker: 'Session 6 · User Interfaces', lede: 'Stagger entrance so the eye follows reading order: title, then visual, then details.' },
    fa: { title: 'ورود بخش‌ها به ترتیب', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'ورود را پله‌پله کنید تا چشم ترتیب خواندن را دنبال کند: عنوان، بعد تصویر، بعد جزئیات.' },
    concepts: [
      ['stagger', 'Delay each child slightly', 'برای هر فرزند کمی تأخیر'],
      ['both', 'Keep the final keyframe state', 'حالت نهایی keyframe را نگه دارید'],
      ['nth-child', 'Or set --i and use calc()', 'یا --i بگذارید و از calc() استفاده کنید'],
      ['Deck tip', 'This course’s slides use the same idea', 'اسلایدهای این دوره از همین ایده استفاده می‌کنند'],
    ],
    visual: {
      type: 'steps',
      steppable: true,
      nodes: [
        { en: 'Kicker', fa: 'کیکی' },
        { en: 'Title', fa: 'عنوان' },
        { en: 'Visual', fa: 'تصویر' },
        { en: 'Code', fa: 'کد' },
      ],
    },
    code: `.stagger > * {\n  animation: riseIn 0.45s ease both;\n}\n.stagger > *:nth-child(1) { animation-delay: 0ms; }\n.stagger > *:nth-child(2) { animation-delay: 70ms; }\n.stagger > *:nth-child(3) { animation-delay: 140ms; }\n\n@keyframes riseIn {\n  from { opacity: 0; transform: translateY(12px); }\n  to   { opacity: 1; transform: none; }\n}`,
  },
  uiPatterns: {
    lang: 'js',
    en: { title: 'UI Patterns You Already Know', kicker: 'Session 6 · User Interfaces', lede: 'Mail and Network are UI problems: async fetch, optimistic updates, and keeping the DOM in sync with the server.' },
    fa: { title: 'الگوهای UI که بلد هستید', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'Mail و Network مسئلهٔ UI هستند: fetch ناهمگام، به‌روزرسانی خوش‌بینانه، و هم‌خوان نگه داشتن DOM با سرور.' },
    concepts: [
      ['Fetch → render', 'Get JSON, build DOM nodes', 'JSON بگیرید، گره DOM بسازید'],
      ['Optimistic UI', 'Update the screen, then confirm with the server', 'صفحه را عوض کنید، بعد با سرور تأیید کنید'],
      ['Loading / empty', 'States users must see', 'حالت‌هایی که کاربر باید ببیند'],
      ['Server is truth', 'If PUT fails, roll the UI back', 'اگر PUT شکست خورد، UI را برگردانید'],
    ],
    visual: {
      type: 'steps',
      steppable: true,
      nodes: [
        { en: 'Click Like', fa: 'کلیک Like' },
        { en: 'UI +1', fa: 'UI +1' },
        { en: 'PUT /like', fa: 'PUT /like' },
        { en: 'Confirm / undo', fa: 'تأیید / برگشت' },
      ],
    },
    code: `likeBtn.onclick = async () => {\n  const was = likeBtn.classList.contains("on");\n  likeBtn.classList.toggle("on");           // optimistic\n  count.textContent = Number(count.textContent) + (was ? -1 : 1);\n  try {\n    await fetch(\`/posts/\${id}/like\`, { method: "PUT" });\n  } catch {\n    likeBtn.classList.toggle("on");         // roll back\n    count.textContent = Number(count.textContent) + (was ? 1 : -1);\n  }\n};`,
  },
  uiActivity: {
    lang: 'js',
    en: { title: 'Activity: Mini SPA Shell', kicker: 'Session 6 · Practice', lede: 'In one HTML file, build two views and switch them with buttons and pushState — no framework.' },
    fa: { title: 'فعالیت: پوستهٔ کوچک SPA', kicker: 'جلسهٔ ۶ · تمرین', lede: 'در یک فایل HTML دو نما بسازید و با دکمه و pushState عوضشان کنید — بدون فریم‌ورک.' },
    concepts: [
      ['Step 1', 'Two divs: #home and #about; hide one', 'دو div: #home و #about؛ یکی را پنهان کنید'],
      ['Step 2', 'Buttons call show(view) + pushState', 'دکمه‌ها show(view) و pushState را صدا بزنند'],
      ['Step 3', 'popstate restores the right view', 'popstate نمای درست را برگرداند'],
      ['Step 4', 'Add a CSS transition on the visible panel', 'روی پنل visible یک transition CSS بگذارید'],
    ],
    visual: {
      type: 'mock',
      frames: [
        { url: '/', lines: [{ en: 'Home content', fa: 'محتوای Home' }], caption: { en: 'View A', fa: 'نمای A' } },
        { url: '/about', lines: [{ en: 'About content', fa: 'محتوای About' }], caption: { en: 'View B after click', fa: 'نمای B بعد از کلیک' } },
      ],
    },
    code: `function show(name) {\n  document.querySelectorAll("[data-view]").forEach((el) => {\n    el.hidden = el.dataset.view !== name;\n  });\n}\ndocument.querySelector("#nav-about").onclick = () => {\n  history.pushState({ view: "about" }, "", "/about");\n  show("about");\n};\nwindow.onpopstate = (e) => show(e.state?.view || "home");`,
  },
}

function TopicLesson({ lesson }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const content = fa ? lesson.fa : lesson.en
  const [active, setActive] = useState(0)
  const concept = lesson.concepts[active]

  return (
    <div className="slide git-act cs50-topic">
      <div className="stagger">
        <p className="kicker">{content.kicker}</p>
        <h1 className="slide-title">{content.title}</h1>
        <p className="lede">{content.lede}</p>
        <div className="fund-grid interactive">
          <div>
            {lesson.visual ? (
              <Cs50Visual visual={lesson.visual} active={active} />
            ) : (
              <div className="fund-visual">
                {lesson.concepts.map(([label], i) => (
                  <div key={label} className={active === i ? 'is-active' : ''}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    <strong>{label}</strong>
                  </div>
                ))}
              </div>
            )}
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
            {lesson.links?.length > 0 && (
              <ul className="cs50-links">
                {lesson.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noreferrer">
                      {fa ? link.fa : link.en}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="fund-inspector">
            <small>{fa ? 'مفهوم انتخاب‌شده' : 'SELECTED CONCEPT'}</small>
            <h3>{concept[0]}</h3>
            <p>{fa ? concept[2] : concept[1]}</p>
            <CodeBlock lang={lesson.lang || 'python'} code={lesson.code} />
          </div>
        </div>
      </div>
    </div>
  )
}

export function topic(key) {
  const lesson = LESSONS[key]
  if (!lesson) throw new Error(`Unknown topic lesson: ${key}`)
  return {
    titleEn: lesson.en.title,
    titleFa: lesson.fa.title,
    Component: function TopicSlide() {
      return <TopicLesson lesson={lesson} />
    },
  }
}
