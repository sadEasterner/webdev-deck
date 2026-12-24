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

  // ── Session 6: User Interfaces — Harvard CS50W Lecture 6 ──
  uiIntro: {
    lang: 'js',
    en: { title: 'What a User Interface Is', kicker: 'Session 6 · User Interfaces', lede: 'Harvard Lecture 6: a UI is how visitors interact with a page. Today we make those interactions faster and clearer with JavaScript and CSS.' },
    fa: { title: 'رابط کاربری چیست', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'لکچر ۶ هاروارد: رابط کاربری روش تعامل بازدیدکننده با صفحه است. امروز با JavaScript و CSS این تعامل را سریع‌تر و واضح‌تر می‌کنیم.' },
    concepts: [
      ['UI', 'Buttons, forms, pages, motion — everything the user touches', 'دکمه، فرم، صفحه، حرکت — هر چیزی که کاربر لمس می‌کند'],
      ['Goal', 'Pleasant interactions: less waiting, less confusion', 'تعامل دلپذیر: انتظار کمتر، گیجی کمتر'],
      ['Tools today', 'DOM updates, history, scroll, CSS animation, React', 'به‌روز کردن DOM، تاریخچه، اسکرول، انیمیشن CSS، React'],
      ['Harvard notes', 'Read Lecture 6 notes alongside these slides', 'نوت لکچر ۶ را کنار این اسلایدها بخوانید'],
    ],
    visual: {
      type: 'steps',
      steppable: true,
      nodes: [
        { en: 'SPA', fa: 'SPA' },
        { en: 'History', fa: 'تاریخچه' },
        { en: 'Scroll', fa: 'اسکرول' },
        { en: 'Animation', fa: 'انیمیشن' },
        { en: 'React', fa: 'React' },
      ],
    },
    links: [
      { en: 'CS50W Lecture 6 notes', fa: 'نوت لکچر ۶ CS50W', href: 'https://cs50.harvard.edu/web/2020/notes/6/' },
      { en: 'Lecture 6 source code', fa: 'کد منبع لکچر ۶', href: 'https://cdn.cs50.net/web/2020/spring/lectures/6/src6/' },
      { en: 'Lecture 6 video', fa: 'ویدیوی لکچر ۶', href: 'https://video.cs50.io/opddeo3qvg8' },
    ],
    code: `// Session 6 map (Harvard Lecture 6):\n// 1. Single-page apps: hide/show, then fetch sections\n// 2. History API: pushState + onpopstate\n// 3. Scroll + infinite scroll\n// 4. CSS @keyframes + JS play/pause + hide posts\n// 5. React: components, props, useState, Addition`,
  },
  spa: {
    lang: 'js',
    en: { title: 'Single-Page Apps', kicker: 'Session 6 · User Interfaces', lede: 'A multi-page site reloads HTML on every click. An SPA keeps one page and shows one div at a time — Harvard singlepage0.' },
    fa: { title: 'اپ تک‌صفحه‌ای', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'سایت چندصفحه‌ای با هر کلیک HTML را دوباره می‌گیرد. SPA یک صفحه نگه می‌دارد و هر بار یک div نشان می‌دهد — نمونهٔ singlepage0 هاروارد.' },
    concepts: [
      ['Multi-page', 'Full reload; Django sends new HTML', 'بارگذاری کامل؛ جنگو HTML تازه می‌فرستد'],
      ['SPA shell', 'One HTML file; JS swaps which div is visible', 'یک فایل HTML؛ JS مشخص می‌کند کدام div دیده شود'],
      ['dataset.page', 'Buttons store which page to show', 'دکمه‌ها نام صفحه‌ای که باید دیده شود را نگه می‌دارند'],
      ['showPage', 'Hide every div, then display the chosen one', 'همهٔ divها را پنهان کنید، بعد همان انتخاب‌شده را نشان دهید'],
    ],
    visual: {
      type: 'compare',
      left: {
        title: { en: 'Multi-page', fa: 'چندصفحه‌ای' },
        items: [
          { en: 'Click → new request', fa: 'کلیک ← درخواست تازه' },
          { en: 'Browser loads HTML', fa: 'مرورگر HTML می‌گیرد' },
          { en: 'Nav bar rebuilt every time', fa: 'نوار ناوبری هر بار از نو ساخته می‌شود' },
        ],
      },
      right: {
        title: { en: 'SPA', fa: 'SPA' },
        items: [
          { en: 'Click → JS runs', fa: 'کلیک ← JS اجرا می‌شود' },
          { en: 'Only the changing div updates', fa: 'فقط div در حال تغییر عوض می‌شود' },
          { en: 'Nav can stay on screen', fa: 'نوار ناوبری می‌تواند روی صفحه بماند' },
        ],
      },
    },
    links: [
      { en: 'singlepage0.html', fa: 'singlepage0.html', href: 'https://cdn.cs50.net/web/2020/spring/lectures/6/src6/singlepage0.html' },
    ],
    code: `function showPage(page) {\n  document.querySelectorAll("div").forEach((div) => {\n    div.style.display = "none";\n  });\n  document.querySelector(\`#\${page}\`).style.display = "block";\n}\n\ndocument.addEventListener("DOMContentLoaded", () => {\n  document.querySelectorAll("button").forEach((button) => {\n    button.onclick = () => showPage(button.dataset.page);\n  });\n});`,
  },
  spaFetch: {
    lang: 'js',
    en: { title: 'Load a Section from Django', kicker: 'Session 6 · User Interfaces', lede: 'Do not preload every article. Fetch one section from the server and put the text into #content — Harvard singlepage1.' },
    fa: { title: 'بارگذاری بخش از جنگو', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'همهٔ مقاله‌ها را از اول بار نکنید. یک بخش را از سرور بگیرید و متن را در #content بگذارید — نمونهٔ singlepage1 هاروارد.' },
    concepts: [
      ['Why fetch', 'A news site cannot ship every article on first load', 'سایت خبری نمی‌تواند همهٔ مقاله‌ها را در بار اول بفرستد'],
      ['/sections/<num>', 'Django returns the text for that section', 'جنگو متن همان بخش را برمی‌گرداند'],
      ['AJAX', 'fetch without reloading the HTML page', 'fetch بدون بارگذاری دوبارهٔ صفحهٔ HTML'],
      ['#content', 'Replace the empty div with the response text', 'div خالی را با متن پاسخ عوض کنید'],
    ],
    visual: {
      type: 'diagram',
      actors: [
        { en: 'Button', fa: 'دکمه' },
        { en: 'Browser JS', fa: 'JS مرورگر' },
        { en: 'Django', fa: 'جنگو' },
      ],
      messages: [
        { from: 0, to: 1, en: 'click Section 2', fa: 'کلیک Section 2' },
        { from: 1, to: 2, en: 'GET /sections/2', fa: 'GET /sections/2' },
        { from: 2, to: 1, en: 'text body', fa: 'متن پاسخ' },
        { from: 1, to: 1, en: 'write #content', fa: 'نوشتن در #content' },
      ],
    },
    links: [
      { en: 'singlepage1 source', fa: 'منبع singlepage1', href: 'https://cdn.cs50.net/web/2020/spring/lectures/6/src6/singlepage1/' },
    ],
    code: `function showSection(section) {\n  fetch(\`/sections/\${section}\`)\n    .then((response) => response.text())\n    .then((text) => {\n      document.querySelector("#content").innerHTML = text;\n    });\n}\n\n// Django view:\n// def section(request, num):\n//     return HttpResponse(texts[num - 1])`,
  },
  historyApi: {
    lang: 'js',
    en: { title: 'History API', kicker: 'Session 6 · User Interfaces', lede: 'Without history, the URL never changes when you switch sections. pushState updates the path; onpopstate handles Back — Harvard singlepage2.' },
    fa: { title: 'History API', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'بدون تاریخچه، با عوض شدن بخش URL عوض نمی‌شود. pushState مسیر را به‌روز می‌کند؛ onpopstate دکمهٔ Back را مدیریت می‌کند — نمونهٔ singlepage2 هاروارد.' },
    concepts: [
      ['pushState', 'Three args: state object, unused title, new URL', 'سه آرگومان: شیء state، عنوان بی‌استفاده، URL تازه'],
      ['section1', 'URL becomes section1, section2, section3', 'URL می‌شود section1، section2، section3'],
      ['onpopstate', 'Fires when the user hits Back or Forward', 'وقتی کاربر Back یا Forward می‌زند اجرا می‌شود'],
      ['event.state', 'Read the section you stored, then show it again', 'بخشی را که ذخیره کردید بخوانید و دوباره نشان دهید'],
    ],
    visual: {
      type: 'mock',
      frames: [
        { url: '/', lines: [{ en: 'Hello! Pick a section', fa: 'سلام! یک بخش انتخاب کنید' }], caption: { en: 'Start', fa: 'شروع' } },
        { url: 'section2', lines: [{ en: 'Section 2 text from Django', fa: 'متن بخش ۲ از جنگو' }], caption: { en: 'After pushState', fa: 'بعد از pushState' } },
        { url: 'section1', lines: [{ en: 'Back → popstate → section 1', fa: 'Back ← popstate ← بخش ۱' }], caption: { en: 'Browser Back', fa: 'دکمهٔ Back' } },
        { url: 'section2', lines: [{ en: 'Forward restores section 2', fa: 'Forward بخش ۲ را برمی‌گرداند' }], caption: { en: 'Browser Forward', fa: 'دکمهٔ Forward' } },
      ],
    },
    links: [
      { en: 'singlepage2 source', fa: 'منبع singlepage2', href: 'https://cdn.cs50.net/web/2020/spring/lectures/6/src6/singlepage2/' },
    ],
    code: `window.onpopstate = (event) => {\n  showSection(event.state.section);\n};\n\ndocument.querySelectorAll("button").forEach((button) => {\n  button.onclick = () => {\n    const section = button.dataset.section;\n    history.pushState({ section }, "", \`section\${section}\`);\n    showSection(section);\n  };\n});`,
  },
  scrollMetrics: {
    lang: 'js',
    en: { title: 'Window, Document, and Scroll', kicker: 'Session 6 · User Interfaces', lede: 'The window is what you can see. The document is the whole page. Harvard detects the bottom with innerHeight + scrollY >= offsetHeight.' },
    fa: { title: 'پنجره، سند و اسکرول', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'پنجره همان چیزی است که می‌بینید. سند کل صفحه است. هاروارد رسیدن به پایین را با innerHeight + scrollY >= offsetHeight تشخیص می‌دهد.' },
    concepts: [
      ['innerHeight', 'Visible height of the window, in pixels', 'ارتفاع قابل‌دیدن پنجره، به پیکسل'],
      ['scrollY', 'How many pixels the page has scrolled from the top', 'صفحه از بالا چند پیکسل اسکرول شده'],
      ['offsetHeight', 'Height of the whole document body', 'ارتفاع کل بدنهٔ سند'],
      ['onscroll', 'If the sum reaches the bottom, change the UI', 'اگر جمع به پایین رسید، UI را عوض کنید'],
    ],
    visual: {
      type: 'mock',
      frames: [
        { url: 'scroll.html', lines: [{ en: '1 … 20 visible', fa: '۱ تا ۲۰ دیده می‌شود' }, { en: 'scrollY is small', fa: 'scrollY کوچک است' }], caption: { en: 'Top of the page', fa: 'بالای صفحه' } },
        { url: 'scroll.html', lines: [{ en: 'User keeps scrolling', fa: 'کاربر اسکرول می‌کند' }, { en: 'scrollY grows', fa: 'scrollY بزرگ می‌شود' }], caption: { en: 'Middle', fa: 'وسط' } },
        { url: 'scroll.html', lines: [{ en: 'innerHeight + scrollY >= offsetHeight', fa: 'innerHeight + scrollY >= offsetHeight' }, { en: 'body turns green', fa: 'بدنه سبز می‌شود' }], caption: { en: 'Bottom', fa: 'پایین' } },
        { url: 'scroll.html', lines: [{ en: 'Scroll up → background white again', fa: 'اسکرول به بالا → پس‌زمینه دوباره سفید' }], caption: { en: 'Leave the bottom', fa: 'ترک پایین صفحه' } },
      ],
    },
    links: [
      { en: 'scroll.html', fa: 'scroll.html', href: 'https://cdn.cs50.net/web/2020/spring/lectures/6/src6/scroll.html' },
    ],
    code: `window.onscroll = () => {\n  if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {\n    document.querySelector("body").style.background = "green";\n  } else {\n    document.querySelector("body").style.background = "white";\n  }\n};`,
  },
  infiniteScroll: {
    lang: 'js',
    en: { title: 'Infinite Scroll', kicker: 'Session 6 · User Interfaces', lede: 'Load the first posts, then fetch the next batch when the user hits the bottom — Harvard’s posts API with start and end.' },
    fa: { title: 'اسکرول بی‌نهایت', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'اولین پست‌ها را بار کنید؛ وقتی کاربر به پایین رسید دستهٔ بعد را بگیرید — API پست هاروارد با start و end.' },
    concepts: [
      ['/posts?start=&end=', 'Django returns { posts: [...] } for that range', 'جنگو { posts: [...] } همان بازه را برمی‌گرداند'],
      ['load()', 'Ask for start…end, then move the counter forward', 'بازهٔ start تا end را بخواهید، بعد شمارنده را جلو ببرید'],
      ['add_post', 'createElement("div"), class post, append to #posts', 'createElement("div")، کلاس post، افزودن به #posts'],
      ['Bottom test', 'Same formula as the scroll demo: innerHeight + scrollY', 'همان فرمول دموی اسکرول: innerHeight + scrollY'],
    ],
    visual: {
      type: 'mock',
      variant: 'feed',
      lines: [
        { en: 'Post #1', fa: 'پست ۱' },
        { en: 'Post #2', fa: 'پست ۲' },
        { en: 'Post #20', fa: 'پست ۲۰' },
        { en: '… load 21–40 …', fa: '… بارگذاری ۲۱ تا ۴۰ …' },
      ],
      highlight: 3,
      caption: { en: 'Bottom of the page triggers the next fetch', fa: 'پایین صفحه fetch بعدی را شروع می‌کند' },
    },
    links: [
      { en: 'scroll/ source', fa: 'منبع scroll/', href: 'https://cdn.cs50.net/web/2020/spring/lectures/6/src6/scroll/' },
    ],
    code: `let counter = 1;\nconst quantity = 20;\n\ndocument.addEventListener("DOMContentLoaded", load);\nwindow.onscroll = () => {\n  if (window.innerHeight + window.scrollY >= document.body.offsetHeight) load();\n};\n\nfunction load() {\n  const start = counter;\n  const end = start + quantity - 1;\n  counter = end + 1;\n  fetch(\`/posts?start=\${start}&end=\${end}\`)\n    .then((r) => r.json())\n    .then((data) => data.posts.forEach(add_post));\n}\n\nfunction add_post(contents) {\n  const post = document.createElement("div");\n  post.className = "post";\n  post.innerHTML = contents;\n  document.querySelector("#posts").append(post);\n}`,
  },
  cssAnim: {
    lang: 'css',
    en: { title: 'CSS Animations', kicker: 'Session 6 · User Interfaces', lede: 'Harvard animate0–2: name a @keyframes timeline, then set animation-name, duration, and fill-mode on the element.' },
    fa: { title: 'انیمیشن CSS', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'نمونه‌های animate0 تا ۲ هاروارد: یک جدول زمانی @keyframes نام‌گذاری کنید، بعد animation-name، duration و fill-mode را روی عنصر بگذارید.' },
    concepts: [
      ['@keyframes', 'from/to, or 0% / 50% / 100% steps', 'from/to، یا گام‌های ۰٪ / ۵۰٪ / ۱۰۰٪'],
      ['grow / move', 'Animate font-size, or left with position: relative', 'اندازهٔ فونت را انیمیت کنید، یا left با position: relative'],
      ['fill-mode', 'forwards keeps the last keyframe after it ends', 'forwards حالت آخرین keyframe را بعد از پایان نگه می‌دارد'],
      ['iteration-count', 'A number, or infinite to loop forever', 'یک عدد، یا infinite برای حلقهٔ بی‌پایان'],
    ],
    visual: {
      type: 'mock',
      html: '<div class="cs50-demo-pulse">Welcome!</div>',
      caption: { en: 'A heading that grows on load', fa: 'عنوانی که هنگام ورود بزرگ می‌شود' },
      lines: [],
    },
    links: [
      { en: 'animate0.html', fa: 'animate0.html', href: 'https://cdn.cs50.net/web/2020/spring/lectures/6/src6/animate0.html' },
      { en: 'animate1.html', fa: 'animate1.html', href: 'https://cdn.cs50.net/web/2020/spring/lectures/6/src6/animate1.html' },
      { en: 'animate2.html', fa: 'animate2.html', href: 'https://cdn.cs50.net/web/2020/spring/lectures/6/src6/animate2.html' },
    ],
    code: `@keyframes grow {\n  from { font-size: 20px; }\n  to   { font-size: 100px; }\n}\n\nh1 {\n  animation-name: grow;\n  animation-duration: 2s;\n  animation-fill-mode: forwards;\n}\n\n/* Move left → middle → left */\n@keyframes move {\n  0%   { left: 0%; }\n  50%  { left: 50%; }\n  100% { left: 0%; }\n}`,
  },
  animJs: {
    lang: 'js',
    en: { title: 'Start and Pause with JavaScript', kicker: 'Session 6 · User Interfaces', lede: 'Harvard animate3: CSS owns the motion. JavaScript only flips animationPlayState between paused and running.' },
    fa: { title: 'شروع و توقف با جاوااسکریپت', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'نمونهٔ animate3 هاروارد: حرکت مال CSS است. جاوااسکریپت فقط animationPlayState را بین paused و running عوض می‌کند.' },
    concepts: [
      ['paused', 'Start the page with the animation stopped', 'صفحه را با انیمیشن متوقف شروع کنید'],
      ['button', 'One click toggles play and pause', 'یک کلیک پخش و توقف را عوض می‌کند'],
      ['playState', 'Read and write h1.style.animationPlayState', 'مقدار h1.style.animationPlayState را بخوانید و بنویسید'],
      ['infinite', 'The move animation can loop until you pause it', 'انیمیشن move می‌تواند تا توقف شما حلقه بزند'],
    ],
    visual: {
      type: 'steps',
      steppable: true,
      nodes: [
        { en: 'Paused', fa: 'متوقف' },
        { en: 'Click', fa: 'کلیک' },
        { en: 'Running', fa: 'در حال پخش' },
        { en: 'Click again', fa: 'کلیک دوباره' },
      ],
    },
    links: [
      { en: 'animate3.html', fa: 'animate3.html', href: 'https://cdn.cs50.net/web/2020/spring/lectures/6/src6/animate3.html' },
    ],
    code: `document.addEventListener("DOMContentLoaded", () => {\n  const h1 = document.querySelector("h1");\n  h1.style.animationPlayState = "paused";\n\n  document.querySelector("button").onclick = () => {\n    h1.style.animationPlayState =\n      h1.style.animationPlayState === "paused" ? "running" : "paused";\n  };\n});`,
  },
  hidePosts: {
    lang: 'js',
    en: { title: 'Hide a Post with Animation', kicker: 'Session 6 · User Interfaces', lede: 'Harvard hide: a Hide button fades and shrinks the post, then animationend removes it from the DOM.' },
    fa: { title: 'پنهان کردن پست با انیمیشن', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'نمونهٔ hide هاروارد: دکمهٔ Hide پست را محو و جمع می‌کند، بعد animationend آن را از DOM برمی‌دارد.' },
    concepts: [
      ['Delegation', 'One click listener on the page; read event.target', 'یک شنوندهٔ کلیک روی صفحه؛ event.target را بخوانید'],
      ['parentElement', 'The Hide button’s parent is the post div', 'والد دکمهٔ Hide همان div پست است'],
      ['@keyframes hide', '75% fade opacity, then collapse height and padding', 'تا ۷۵٪ محو شدن، بعد جمع شدن ارتفاع و padding'],
      ['animationend', 'Remove the post only after the animation finishes', 'پست را فقط بعد از پایان انیمیشن حذف کنید'],
    ],
    visual: {
      type: 'mock',
      frames: [
        { url: 'posts', lines: [{ en: 'Post #12  [Hide]', fa: 'پست ۱۲  [Hide]' }], caption: { en: 'Visible post', fa: 'پست نمایان' } },
        { url: 'posts', lines: [{ en: 'opacity → 0', fa: 'opacity → ۰' }], caption: { en: 'Fade (0–75%)', fa: 'محو (۰ تا ۷۵٪)' } },
        { url: 'posts', lines: [{ en: 'height / padding → 0', fa: 'ارتفاع / padding → ۰' }], caption: { en: 'Collapse (75–100%)', fa: 'جمع شدن (۷۵ تا ۱۰۰٪)' } },
        { url: 'posts', lines: [{ en: 'animationend → remove()', fa: 'animationend → remove()' }], caption: { en: 'Gone from the DOM', fa: 'از DOM حذف شد' } },
      ],
    },
    links: [
      { en: 'hide/ source', fa: 'منبع hide/', href: 'https://cdn.cs50.net/web/2020/spring/lectures/6/src6/hide/' },
    ],
    code: `document.addEventListener("click", (event) => {\n  const element = event.target;\n  if (element.className === "hide") {\n    element.parentElement.style.animationPlayState = "running";\n    element.parentElement.addEventListener("animationend", () => {\n      element.parentElement.remove();\n    });\n  }\n});\n\n/* .post { animation-name: hide; animation-play-state: paused; } */`,
  },
  reactWhy: {
    lang: 'js',
    en: { title: 'Why React', kicker: 'Session 6 · User Interfaces', lede: 'Big UIs need too much imperative DOM code. React is declarative: describe what the screen should show, and it updates the DOM when state changes.' },
    fa: { title: 'چرا React', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'رابط‌های بزرگ به کد دستوری زیاد برای DOM نیاز دارند. React اعلانی است: بگویید صفحه چه نشان دهد؛ وقتی state عوض شد DOM را خودش به‌روز می‌کند.' },
    concepts: [
      ['Imperative', 'Read the h1, add 1, write the h1 back', 'h1 را بخوانید، ۱ اضافه کنید، دوباره در h1 بنویسید'],
      ['Declarative', 'Show {num}. Change num. React redraws.', '{num} را نشان بده. num را عوض کن. React دوباره می‌کشد.'],
      ['Component', 'A piece of UI: a post, a nav bar, the whole App', 'یک تکهٔ UI: یک پست، نوار ناوبری، کل App'],
      ['State', 'Variables that belong to a component; change them to redraw', 'متغیرهای مال یک کامپوننت؛ با عوض شدنشان صفحه دوباره کشیده می‌شود'],
    ],
    visual: {
      type: 'compare',
      left: {
        title: { en: 'Vanilla JS', fa: 'جاوااسکریپت خام' },
        items: [
          { en: 'querySelector the heading', fa: 'heading را querySelector کنید' },
          { en: 'parseInt, then += 1', fa: 'parseInt، بعد += 1' },
          { en: 'Write innerHTML yourself', fa: 'innerHTML را خودتان بنویسید' },
        ],
      },
      right: {
        title: { en: 'React', fa: 'React' },
        items: [
          { en: '<h1>{num}</h1>', fa: '<h1>{num}</h1>' },
          { en: 'num += 1 in state', fa: 'num += 1 در state' },
          { en: 'React updates the DOM', fa: 'React دام را به‌روز می‌کند' },
        ],
      },
    },
    links: [
      { en: 'counter.html', fa: 'counter.html', href: 'https://cdn.cs50.net/web/2020/spring/lectures/6/src6/counter.html' },
      { en: 'Lecture 6 notes · React', fa: 'نوت لکچر ۶ · React', href: 'https://cs50.harvard.edu/web/2020/notes/6/' },
    ],
    code: `// Imperative counter (Lecture 5 style):\nlet num = parseInt(document.querySelector("h1").innerHTML);\nnum += 1;\ndocument.querySelector("h1").innerHTML = num;\n\n// Declarative React counter:\n// View:  <h1>{num}</h1>\n// Logic: num += 1;`,
  },
  reactSetup: {
    lang: 'js',
    en: { title: 'First React Page', kicker: 'Session 6 · User Interfaces', lede: 'Harvard hello.html: load React, ReactDOM, and Babel from a CDN, then render a component into #app.' },
    fa: { title: 'اولین صفحهٔ React', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'نمونهٔ hello.html هاروارد: React، ReactDOM و Babel را از CDN بگیرید، بعد یک کامپوننت را داخل #app رندر کنید.' },
    concepts: [
      ['React', 'Defines components and their behavior', 'کامپوننت‌ها و رفتارشان را تعریف می‌کند'],
      ['ReactDOM', 'Puts a component into a real DOM node', 'کامپوننت را داخل یک گرهٔ واقعی DOM می‌گذارد'],
      ['Babel + JSX', 'Lets you write HTML-like tags inside JavaScript', 'اجازه می‌دهد تگ شبیه HTML داخل جاوااسکریپت بنویسید'],
      ['#app', 'Leave the div empty; React fills it', 'div را خالی بگذارید؛ React پرش می‌کند'],
    ],
    visual: {
      type: 'tree',
      rows: [
        { en: 'index.html', fa: 'index.html', kind: 'file' },
        { en: 'CDN: react, react-dom, babel', fa: 'CDN: react، react-dom، babel', kind: 'file', depth: 1 },
        { en: '<div id="app"></div>', fa: '<div id="app"></div>', kind: 'file', depth: 1 },
        { en: 'script type="text/babel"', fa: 'script type="text/babel"', kind: 'file', depth: 1 },
        { en: 'function App() { return <div>Hello!</div> }', fa: 'function App() { return <div>Hello!</div> }', kind: 'file', depth: 1 },
      ],
    },
    links: [
      { en: 'hello.html', fa: 'hello.html', href: 'https://cdn.cs50.net/web/2020/spring/lectures/6/src6/hello.html' },
    ],
    code: `<div id="app"></div>\n<script type="text/babel">\n  function App() {\n    return <div>Hello!</div>;\n  }\n  ReactDOM.render(<App />, document.querySelector("#app"));\n</script>`,
  },
  reactProps: {
    lang: 'js',
    en: { title: 'Components and Props', kicker: 'Session 6 · User Interfaces', lede: 'A component can render other components. Props are inputs, written like HTML attributes: <Hello name="Harry" />.' },
    fa: { title: 'کامپوننت و Props', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'یک کامپوننت می‌تواند کامپوننت‌های دیگر را رندر کند. props ورودی‌اند و مثل attribute اچ‌تی‌ام‌ال نوشته می‌شوند: <Hello name="Harry" />.' },
    concepts: [
      ['Nest', 'App returns three Hello components', 'App سه کامپوننت Hello برمی‌گرداند'],
      ['props.name', 'Read the value the parent passed in', 'مقداری را که والد فرستاده بخوانید'],
      ['{ } in JSX', 'Curly braces insert a JavaScript value', 'آکولاد یک مقدار جاوااسکریپت را درج می‌کند'],
      ['Reuse', 'Same component, different names on screen', 'همان کامپوننت، نام‌های مختلف روی صفحه'],
    ],
    visual: {
      type: 'tree',
      rows: [
        { en: 'App', fa: 'App', kind: 'dir' },
        { en: 'Hello name="Harry"', fa: 'Hello name="Harry"', kind: 'file', depth: 1 },
        { en: 'Hello name="Ron"', fa: 'Hello name="Ron"', kind: 'file', depth: 1 },
        { en: 'Hello name="Hermione"', fa: 'Hello name="Hermione"', kind: 'file', depth: 1 },
      ],
    },
    code: `function Hello(props) {\n  return <h1>Hello, {props.name}!</h1>;\n}\n\nfunction App() {\n  return (\n    <div>\n      <Hello name="Harry" />\n      <Hello name="Ron" />\n      <Hello name="Hermione" />\n    </div>\n  );\n}`,
  },
  reactState: {
    lang: 'js',
    en: { title: 'State with useState', kicker: 'Session 6 · User Interfaces', lede: 'React.useState(0) returns the current count and a setter. Clicking the button calls setCount so React redraws the heading.' },
    fa: { title: 'State با useState', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'React.useState(0) شمارندهٔ فعلی و تابع به‌روزرسانی را برمی‌گرداند. کلیک دکمه setCount را صدا می‌زند تا React عنوان را دوباره بکشد.' },
    concepts: [
      ['useState(0)', 'Initial value is 0; returns [count, setCount]', 'مقدار اولیه ۰ است؛ [count, setCount] برمی‌گردد'],
      ['{count}', 'The heading always shows the current state', 'عنوان همیشه state فعلی را نشان می‌دهد'],
      ['onClick', 'React’s event name; pass a function, do not call it yet', 'نام رویداد در React؛ تابع را بدهید، هنوز صدا نزنید'],
      ['setCount', 'Never assign count = count + 1; always use the setter', 'هرگز count = count + 1 ننویسید؛ همیشه setter را صدا بزنید'],
    ],
    visual: {
      type: 'steps',
      steppable: true,
      nodes: [
        { en: 'count = 0', fa: 'count = 0' },
        { en: 'Click Count', fa: 'کلیک Count' },
        { en: 'setCount(1)', fa: 'setCount(1)' },
        { en: 'h1 shows 1', fa: 'h1 عدد ۱ را نشان می‌دهد' },
      ],
    },
    links: [
      { en: 'counter.html', fa: 'counter.html', href: 'https://cdn.cs50.net/web/2020/spring/lectures/6/src6/counter.html' },
    ],
    code: `function App() {\n  const [count, setCount] = React.useState(0);\n\n  function updateCount() {\n    setCount(count + 1);\n  }\n\n  return (\n    <div>\n      <h1>{count}</h1>\n      <button onClick={updateCount}>Count</button>\n    </div>\n  );\n}`,
  },
  reactAdd: {
    lang: 'js',
    en: { title: 'React Addition Game', kicker: 'Session 6 · User Interfaces', lede: 'Harvard addition.html: keep num1, num2, response, and score in one state object. Enter checks the answer; 10 points wins.' },
    fa: { title: 'بازی جمع در React', kicker: 'جلسهٔ ۶ · رابط کاربری', lede: 'نمونهٔ addition.html هاروارد: num1، num2، response و score را در یک شیء state نگه دارید. Enter جواب را چک می‌کند؛ ۱۰ امتیاز یعنی برد.' },
    concepts: [
      ['State object', 'Anything that can change on the page lives in state', 'هر چیزی که روی صفحه عوض می‌شود داخل state است'],
      ['Controlled input', 'value={state.response} plus onChange to type', 'value={state.response} به‌علاوهٔ onChange برای تایپ'],
      ['Spread', 'setState({ ...state, response: event.target.value })', 'setState({ ...state, response: event.target.value })'],
      ['Win', 'If score === 10, return the winner screen instead', 'اگر score === 10، به‌جای بازی صفحهٔ برد را برگردانید'],
    ],
    visual: {
      type: 'mock',
      frames: [
        { url: 'addition.html', lines: [{ en: '3 + 7', fa: '۳ + ۷' }, { en: 'Score: 0', fa: 'امتیاز: ۰' }], caption: { en: 'A new problem', fa: 'یک مسئلهٔ تازه' } },
        { url: 'addition.html', lines: [{ en: 'User types 10, presses Enter', fa: 'کاربر ۱۰ می‌نویسد و Enter می‌زند' }, { en: 'Correct → score + 1', fa: 'درست → امتیاز + ۱' }], caption: { en: 'Right answer', fa: 'جواب درست' } },
        { url: 'addition.html', lines: [{ en: 'Wrong → score − 1', fa: 'غلط → امتیاز − ۱' }, { en: 'response cleared', fa: 'پاسخ پاک می‌شود' }], caption: { en: 'Wrong answer', fa: 'جواب غلط' } },
        { url: 'addition.html', lines: [{ en: 'You won!', fa: 'بردی!' }], caption: { en: 'Score reaches 10', fa: 'امتیاز به ۱۰ می‌رسد' } },
      ],
    },
    links: [
      { en: 'addition.html', fa: 'addition.html', href: 'https://cdn.cs50.net/web/2020/spring/lectures/6/src6/addition.html' },
      { en: 'CS50W Lecture 6 notes', fa: 'نوت لکچر ۶ CS50W', href: 'https://cs50.harvard.edu/web/2020/notes/6/' },
    ],
    code: `const [state, setState] = React.useState({\n  num1: 1, num2: 1, response: "", score: 0,\n});\n\nif (state.score === 10) {\n  return <div id="winner">You won!</div>;\n}\n\nfunction inputKeyPress(event) {\n  if (event.key !== "Enter") return;\n  const answer = parseInt(state.response);\n  if (answer === state.num1 + state.num2) {\n    setState({\n      ...state,\n      score: state.score + 1,\n      response: "",\n      num1: Math.ceil(Math.random() * 10),\n      num2: Math.ceil(Math.random() * 10),\n    });\n  } else {\n    setState({ ...state, score: state.score - 1, response: "" });\n  }\n}`,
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
