import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'

// CS50 Final — a beginner walkthrough of the CS50W Capstone, shipped as its own deck.
// Students build a small study planner page by page, then turn it into their own idea.
// In lesson text, `backticks` mark code: they render as LTR-isolated <code> so RTL stays readable.

const STAGES = [
  { id: 'rules', en: 'Rules', fa: 'قوانین' },
  { id: 'setup', en: 'Setup', fa: 'راه‌اندازی' },
  { id: 'models', en: 'Models', fa: 'مدل‌ها' },
  { id: 'pages', en: 'Pages', fa: 'صفحه‌ها' },
  { id: 'js', en: 'JavaScript', fa: 'جاوااسکریپت' },
  { id: 'mobile', en: 'Mobile', fa: 'موبایل' },
  { id: 'readme', en: 'README', fa: 'README' },
  { id: 'submit', en: 'Submit', fa: 'ارسال' },
]

const DEFAULT_TABS = [
  ['Do it', 'انجام بده'],
  ['Check it', 'بررسی کن'],
  ['Stuck?', 'گیر کردی؟'],
]

// ── Shared code for the pages (kept here so every step shows the same files) ──

const NAV_BRAND = `<nav class="container nav">
  <a href="{% url 'index' %}" class="brand">Study Planner</a>
</nav>`

const NAV_AUTH = `<nav class="container nav">
  <a href="{% url 'index' %}" class="brand">Study Planner</a>
  {% if user.is_authenticated %}
    <!-- JS in common.js posts this form with fetch (no page reload submit) -->
    <form id="logout-form" action="{% url 'logout' %}">
      {% csrf_token %}
      <button type="submit">Log out ({{ user.username }})</button>
    </form>
  {% else %}
    <a href="{% url 'login' %}">Log in</a>
    <a href="{% url 'register' %}">Register</a>
  {% endif %}
</nav>`

const NAV_TOPICS = `<nav class="container nav">
  <a href="{% url 'index' %}" class="brand">Study Planner</a>
  {% if user.is_authenticated %}
    <a href="{% url 'topics' %}">Topics</a>          <!-- new -->
    <form id="logout-form" action="{% url 'logout' %}">
      {% csrf_token %}
      <button type="submit">Log out ({{ user.username }})</button>
    </form>
  {% else %}
    <a href="{% url 'login' %}">Log in</a>
    <a href="{% url 'register' %}">Register</a>
  {% endif %}
</nav>`

const NAV_FULL = `<nav class="container nav">
  <a href="{% url 'index' %}" class="brand">Study Planner</a>
  {% if user.is_authenticated %}
    <a href="{% url 'topics' %}">Topics</a>
    <a href="{% url 'new_session' %}">New session</a>   <!-- new -->
    <form id="logout-form" action="{% url 'logout' %}">
      {% csrf_token %}
      <button type="submit">Log out ({{ user.username }})</button>
    </form>
  {% else %}
    <a href="{% url 'login' %}">Log in</a>
    <a href="{% url 'register' %}">Register</a>
  {% endif %}
</nav>`

// ── Sample ideas: the same skeleton (owner → parent → child + one JS action) in different apps ──

const IDEAS = [
  {
    id: 'study',
    name: ['Study Planner (our example)', 'برنامه‌ریز مطالعه (مثال ما)'],
    who: [
      'A student plans study sessions per subject and marks them done.',
      'دانشجو جلسه‌های مطالعه را برای هر درس برنامه‌ریزی می‌کند و انجام‌شده‌ها را تیک می‌زند.',
    ],
    parent: ['Topic', 'owner, name, color'],
    child: ['Session', 'topic, minutes, planned_for, completed'],
    pages: ['/  my sessions', '/topics  list + add', '/topics/<id>  one topic', '/sessions/new  form', '/sessions/<id>/edit  edit + delete'],
    js: ['mark a session done without reloading', 'تیک زدن جلسه بدون بارگذاری دوباره'],
    extra: ['minutes done per topic', 'جمع دقیقه‌های انجام‌شده برای هر موضوع'],
    closest: ['Mail — a list of items, but no messages and no inbox.', 'شبیه `Mail` است چون فهرستی از آیتم‌هاست، اما پیام و صندوق نامه ندارد.'],
  },
  {
    id: 'gym',
    name: ['Workout Log', 'دفترچهٔ تمرین'],
    who: [
      'A gym-goer plans routines and ticks off each exercise while training.',
      'ورزشکار برنامهٔ تمرینی می‌چیند و هنگام تمرین هر حرکت را تیک می‌زند.',
    ],
    parent: ['Routine', 'owner, name, weekday'],
    child: ['Exercise', 'routine, name, sets, reps, weight, done'],
    pages: ['/  today’s routine', '/routines  list + add', '/routines/<id>  one routine', '/exercises/new  form', '/progress  weight over time'],
    js: ['tick a set done + rest timer', 'تیک زدن هر ست + تایمر استراحت'],
    extra: ['progress chart per exercise', 'نمودار پیشرفت هر حرکت'],
    closest: ['None of the projects tracks numbers over time.', 'هیچ‌کدام از پروژه‌های درس عدد را در طول زمان دنبال نمی‌کند.'],
  },
  {
    id: 'meals',
    name: ['Meal Planner', 'برنامه‌ریز غذا'],
    who: [
      'A family saves recipes, plans the week’s meals, and gets a shopping list.',
      'یک خانواده دستور غذاها را ذخیره می‌کند، غذای هفته را می‌چیند و فهرست خرید می‌گیرد.',
    ],
    parent: ['Recipe', 'owner, title, servings, steps'],
    child: ['Ingredient', 'recipe, name, amount, unit'],
    pages: ['/  this week', '/recipes  list + add', '/recipes/<id>  one recipe', '/plan  pick a recipe per day', '/shopping  generated list'],
    js: ['change servings and rescale amounts live', 'تغییر تعداد نفرات و محاسبهٔ زندهٔ مقدارها'],
    extra: ['shopping list merged from the week', 'فهرست خرید ادغام‌شده از کل هفته'],
    closest: ['Wiki has pages, but nothing is computed from them.', 'شبیه `Wiki` است چون صفحه دارد، اما در Wiki چیزی از صفحه‌ها محاسبه نمی‌شود.'],
  },
  {
    id: 'tutor',
    name: ['Tutor Booking', 'نوبت‌دهی کلاس خصوصی'],
    who: [
      'A tutor opens time slots; students book and cancel them. No payments.',
      'معلم بازه‌های زمانی باز می‌کند و دانش‌آموزها رزرو یا لغو می‌کنند. بدون پرداخت.',
    ],
    parent: ['Slot', 'tutor, start, length_minutes'],
    child: ['Booking', 'slot, student, note, cancelled'],
    pages: ['/  upcoming slots', '/slots/new  tutor adds slots', '/slots/<id>  book a slot', '/my-bookings  student list', '/schedule  tutor’s week'],
    js: ['book or cancel a slot without reloading', 'رزرو یا لغو نوبت بدون بارگذاری دوباره'],
    extra: ['two roles: tutor and student see different pages', 'دو نقش: معلم و دانش‌آموز صفحه‌های متفاوت می‌بینند'],
    closest: ['Commerce — but nothing is sold, bid on, or paid for.', 'شبیه `Commerce` است، اما چیزی فروخته، مزایده یا پرداخت نمی‌شود.'],
  },
  {
    id: 'plants',
    name: ['Plant Care Tracker', 'مراقبت از گلدان‌ها'],
    who: [
      'A plant owner logs waterings and sees which plant is thirsty today.',
      'صاحب گلدان آبیاری‌ها را ثبت می‌کند و می‌بیند امروز کدام گلدان آب می‌خواهد.',
    ],
    parent: ['Plant', 'owner, name, room, water_every_days'],
    child: ['Watering', 'plant, date, note'],
    pages: ['/  thirsty today', '/plants  list + add', '/plants/<id>  history', '/plants/<id>/edit  edit + delete', '/calendar  next 14 days'],
    js: ['“watered now” button updates the countdown', 'دکمهٔ «الان آب دادم» شمارش معکوس را به‌روز می‌کند'],
    extra: ['next watering date computed per plant', 'محاسبهٔ تاریخ آبیاری بعدی برای هر گلدان'],
    closest: ['None — the app computes dates, it does not just list items.', 'هیچ‌کدام — اپ تاریخ محاسبه می‌کند، فقط فهرست نشان نمی‌دهد.'],
  },
  {
    id: 'habits',
    name: ['Habit Tracker', 'ردیاب عادت‌ها'],
    who: [
      'A person tracks daily habits in a weekly grid and keeps streaks.',
      'یک نفر عادت‌های روزانه را در جدول هفتگی دنبال می‌کند و رکورد پشت‌سرهم نگه می‌دارد.',
    ],
    parent: ['Habit', 'owner, name, goal_per_week'],
    child: ['CheckIn', 'habit, date'],
    pages: ['/  this week’s grid', '/habits  list + add', '/habits/<id>  stats', '/habits/<id>/edit  edit + delete', '/history  month view'],
    js: ['click a cell in the grid to check in / undo', 'کلیک روی خانهٔ جدول برای ثبت یا لغو'],
    extra: ['current and best streak per habit', 'رکورد فعلی و بهترین رکورد هر عادت'],
    closest: ['Network has a “like” toggle, but here nothing is public.', 'پروژهٔ `Network` هم دکمهٔ لایک دارد، اما این‌جا هیچ چیز عمومی نیست.'],
  },
]

const STEPS = [
  // ── Rules ────────────────────────────────────────────────────────────────
  {
    group: 'rules',
    stage: 'rules',
    id: 'ship',
    title: ['What You Must Ship', 'چه چیزی باید تحویل بدهید'],
    lede: [
      'The Capstone is your own web app. Follow Harvard’s official Final Project page first — there is no starter ZIP, but the rules there are the grade.',
      'پروژهٔ نهایی (Capstone) اپ وب خود شماست. اول صفحهٔ رسمی Final Project هاروارد را بخوانید — ZIP آماده نیست، اما قوانین همان صفحه نمره است.',
    ],
    links: [
      { label: ['Official Final Project (Harvard)', 'پروژهٔ نهایی رسمی (هاروارد)'], href: 'https://cs50.harvard.edu/web/2020/projects/final/' },
      { label: ['All CS50W projects', 'همهٔ پروژه‌های CS50W'], href: 'https://cs50.harvard.edu/web/2020/projects/' },
      { label: ['Course home', 'خانهٔ دوره'], href: 'https://cs50.harvard.edu/web/2020/' },
    ],
    tabs: [['Requirements', 'نیازمندی‌ها'], ['How to use these slides', 'روش استفاده'], ['Questions', 'پرسش‌ها']],
    todo: [
      [
        'Django on the back-end with at least one model. We build two: `Topic` and `Session`.',
        'JavaScript on the front-end that does real work: forms and actions use `fetch` (separate `.js` file per page), without a native form submit / full reload.',
        'Mobile-responsive: every page must work on a 375px-wide phone screen.',
        'More complex than Projects 0–4, and clearly different from all of them.',
        'A long `README.md` with a section titled exactly `Distinctiveness and Complexity`.',
        'A `requirements.txt` file if you installed any Python package.',
        'A screencast of at most 5 minutes that shows the app running.',
        'The study planner in these slides is a worked example, not your project. You build your own idea with the same steps; submitting the example would fail.',
        'Read https://cs50.harvard.edu/web/2020/projects/final/ for every official requirement and How to Submit.',
      ],
      [
        'بک‌اند با جنگو و دست‌کم یک مدل. ما دو مدل می‌سازیم: `Topic` و `Session`.',
        'جاوااسکریپت در فرانت‌اند که کار واقعی انجام دهد: فرم‌ها و اکشن‌ها با `fetch` (یک فایل `.js` جدا برای هر صفحه) و بدون submit معمولی / رفرش کامل.',
        'واکنش‌گرا برای موبایل: همهٔ صفحه‌ها باید روی گوشی با عرض ۳۷۵ پیکسل درست کار کنند.',
        'پیچیده‌تر از پروژه‌های ۰ تا ۴ و آشکارا متفاوت با همهٔ آن‌ها.',
        'یک `README.md` مفصل با بخشی دقیقاً با عنوان `Distinctiveness and Complexity`.',
        'فایل `requirements.txt` اگر بستهٔ پایتونی نصب کرده‌اید.',
        'یک ویدیوی ضبط صفحه، حداکثر ۵ دقیقه، که اپ را در حال کار نشان دهد.',
        'برنامه‌ریز مطالعهٔ این اسلایدها یک مثال آموزشی است، نه پروژهٔ شما. ایدهٔ خودتان را با همین گام‌ها می‌سازید؛ تحویل دادن خود مثال رد می‌شود.',
        'هر نیازمندی رسمی و How to Submit را در https://cs50.harvard.edu/web/2020/projects/final/ بخوانید.',
      ],
    ],
    files: [
      {
        name: 'the project you will have at the end',
        lang: 'bash',
        code: `capstone/                      # repository root
├── README.md                  # the long write-up (step {step:readme})
├── requirements.txt           # Python packages (step {step:readme})
├── manage.py
├── capstone/                  # project settings
│   ├── settings.py
│   └── urls.py
└── planner/                   # your app
    ├── models.py              # Topic, Session
    ├── admin.py
    ├── urls.py
    ├── views.py
    ├── templates/
    │   ├── planner/           # layout, index, topics, topic, session_form
    │   └── registration/      # login, register
    └── static/planner/        # common.js + one .js per page, styles.css`,
      },
    ],
    expect: [
      [
        'Every build slide has four tabs: Do it and Check it (the example), Your project (the same step for your idea), and Stuck?',
        'First plan your own idea in step {step:plan}. After that, read “Do it” to learn the step, then do it in your project with “Your project”.',
        'Do the steps in order. Do not move on until "Check it" matches what you see.',
        'Keep two terminals open: one running `python manage.py runserver`, one for every other command.',
        'When a step works, commit it with Git. Then a broken step is easy to undo.',
        'When you see an error, read the last line of the red text first. That line names the problem.',
      ],
      [
        'هر اسلاید ساخت چهار تب دارد: «انجام بده» و «بررسی کن» (برای مثال)، «پروژهٔ شما» (همان گام برای ایدهٔ خودتان) و «گیر کردی؟».',
        'اول در گام {step:plan} ایدهٔ خودتان را طراحی کنید. بعد در هر گام «انجام بده» را برای یادگرفتن بخوانید و با «پروژهٔ شما» آن را در پروژهٔ خودتان پیاده کنید.',
        'گام‌ها را به ترتیب جلو بروید. تا وقتی نتیجهٔ «بررسی کن» با چیزی که می‌بینید یکی نشده، سراغ گام بعد نروید.',
        'دو ترمینال باز نگه دارید: یکی برای `python manage.py runserver` و دیگری برای بقیهٔ دستورها.',
        'هر گامی که درست کار کرد را با گیت کامیت کنید تا اگر گام بعدی خراب شد، برگشتن آسان باشد.',
        'وقتی خطا دیدید، اول آخرین خط متن قرمز را بخوانید؛ همان خط مشکل را می‌گوید.',
      ],
    ],
    stuck: [
      {
        problem: ['Can I use React?', 'می‌توانم از React استفاده کنم؟'],
        fix: [
          'React is JavaScript, so it counts, but Django must still be the back-end with a model. These slides use plain JavaScript because it has fewer moving parts.',
          'React هم جاوااسکریپت است و قبول است، اما بک‌اند باید همچنان جنگو با مدل باشد. این اسلایدها جاوااسکریپت ساده را به کار می‌برند چون قطعات کمتری دارد.',
        ],
      },
      {
        problem: ['Can AI write my code?', 'می‌توانم کد را با هوش مصنوعی بنویسم؟'],
        fix: [
          'No. The course only allows generative AI to help write the README. The code must be yours.',
          'نه. درس فقط اجازه می‌دهد هوش مصنوعی در نوشتن README کمک کند. کد باید کار خودتان باشد.',
        ],
      },
      {
        problem: ['Do I have to put it online?', 'باید آن را روی اینترنت بگذارم؟'],
        fix: [
          'No. Staff run it on their own computer using the "How to run" part of your README, so that part must be correct.',
          'نه. داوران آن را با بخش «How to run» در README روی کامپیوتر خودشان اجرا می‌کنند؛ پس آن بخش باید دقیق باشد.',
        ],
      },
    ],
  },
  {
    group: 'rules',
    stage: 'rules',
    title: ['Pick an Idea That Will Pass', 'ایده‌ای انتخاب کنید که قبول شود'],
    lede: [
      'Most rejections happen before any code: the idea looks like a course project. Check your idea first.',
      'بیشتر ردشدن‌ها پیش از نوشتن حتی یک خط کد اتفاق می‌افتد: ایده شبیه یکی از پروژه‌های درس است. اول ایده را محک بزنید.',
    ],
    tabs: [['Rules', 'قوانین'], ['Check it', 'بررسی کن'], ['Stuck?', 'گیر کردی؟']],
    todo: [
      [
        'Rejected: anything that looks like a social network — posts, followers, likes, a public feed.',
        'Almost always rejected: e-commerce — listings, carts, bids, checkout.',
        'Rejected: copies of Search, Wiki, Mail, Commerce, Network, or the old Pizza project.',
        'Fill in the idea check on the right, one line per question.',
        'The next slide shows six sample ideas that all share one skeleton. The study planner is the one we build in the slides.',
        'Then plan your own idea in step {step:plan}: change the subject (habits, recipes, workouts, bookings…) and add one feature of your own.',
      ],
      [
        'رد می‌شود: هر چیزی که شبیه شبکهٔ اجتماعی باشد؛ پست، دنبال‌کننده، لایک یا فید عمومی.',
        'تقریباً همیشه رد می‌شود: فروشگاه اینترنتی؛ آگهی، سبد خرید، مزایده یا پرداخت.',
        'رد می‌شود: کپی Search، Wiki، Mail، Commerce، Network یا پروژهٔ قدیمی Pizza.',
        'فرم «بررسی ایده» در سمت مقابل را پر کنید؛ برای هر پرسش یک خط.',
        'اسلاید بعد شش ایدهٔ نمونه نشان می‌دهد که همه یک اسکلت دارند. برنامه‌ریز مطالعه همانی است که در اسلایدها می‌سازیم.',
        'بعد در گام {step:plan} ایدهٔ خودتان را طراحی کنید: موضوع را عوض کنید (عادت‌ها، دستور غذا، ورزش، نوبت‌دهی و…) و یک قابلیت از خودتان اضافه کنید.',
      ],
    ],
    files: [
      {
        name: 'idea-check.txt',
        lang: 'text',
        code: `IDEA CHECK — answer each in one line

1. Who uses it, and what problem does it solve?
   Study planner: a student plans study sessions per subject.

2. Which course project is closest? Why is yours different?
   Closest: Mail (a list of items). Different: time planning,
   marking sessions done, totals per topic. No messages.

3. Which models? (two or more, linked by a ForeignKey)
   Topic(owner, name, color) -> Session(topic, minutes,
   planned_for, completed)

4. What does JavaScript do without reloading the page?
   Mark a session done / undone.

5. Your own extra feature (pick one):
   [ ] Pomodoro timer   [ ] weekly chart
   [ ] streaks          [ ] calendar view`,
      },
    ],
    expect: [
      [
        'You can describe the app in one sentence without the words post, follow, like, cart, bid, or inbox.',
        'You have at least two models linked by a `ForeignKey`.',
        'You can name one thing JavaScript does without reloading the page.',
        'You have written down your own extra feature — that is what makes the project yours.',
      ],
      [
        'می‌توانید اپ را در یک جمله توضیح دهید، بدون کلمه‌های پست، دنبال کردن، لایک، سبد خرید، مزایده یا صندوق نامه.',
        'دست‌کم دو مدل دارید که با `ForeignKey` به هم وصل‌اند.',
        'می‌توانید یک کار را نام ببرید که جاوااسکریپت بدون بارگذاری دوبارهٔ صفحه انجام می‌دهد.',
        'قابلیت اضافهٔ خودتان را نوشته‌اید؛ همین است که پروژه را مال شما می‌کند.',
      ],
    ],
    stuck: [
      {
        problem: ['My idea is a blog or a forum.', 'ایدهٔ من وبلاگ یا انجمن است.'],
        fix: [
          'Posts that other users read and react to count as a social network. Remove the public feed and make it a private tool for one user.',
          'پست‌هایی که دیگران می‌خوانند و به آن واکنش نشان می‌دهند، شبکهٔ اجتماعی حساب می‌شود. فید عمومی را حذف کنید و اپ را ابزاری شخصی برای یک کاربر کنید.',
        ],
      },
      {
        problem: ['My idea is a shop for a family business.', 'ایدهٔ من فروشگاهی برای کسب‌وکار خانوادگی است.'],
        fix: [
          'That reads as Commerce. Build the tool behind the shop instead: stock tracking, bookings, or delivery planning.',
          'این شبیه Commerce است. به‌جایش ابزار پشت صحنهٔ فروشگاه را بسازید: پیگیری موجودی انبار، نوبت‌دهی یا برنامه‌ریزی ارسال.',
        ],
      },
      {
        problem: ['I have no idea at all.', 'هیچ ایده‌ای ندارم.'],
        fix: [
          'Think of something you track on paper or in a notes app: study hours, workouts, expenses, recipes, plant watering.',
          'به چیزی فکر کنید که روی کاغذ یا در یادداشت‌های گوشی پیگیری می‌کنید: ساعت مطالعه، ورزش، هزینه‌ها، دستور غذا، آبیاری گلدان‌ها.',
        ],
      },
    ],
  },
  {
    group: 'rules',
    stage: 'rules',
    type: 'ideas',
    title: ['Same Recipe, Different Apps', 'یک دستور پخت، اپ‌های مختلف'],
    lede: [
      'Almost every good capstone has the same skeleton: a user owns parent rows, each parent has child rows, and JavaScript changes a child without reloading. Click an idea to see how it fills that skeleton.',
      'تقریباً هر پروژهٔ نهایی خوب یک اسکلت مشترک دارد: کاربر صاحب ردیف‌های «والد» است، هر والد چند ردیف «فرزند» دارد و جاوااسکریپت یک فرزند را بدون بارگذاری دوباره تغییر می‌دهد. روی هر ایده کلیک کنید تا ببینید این اسکلت را چطور پر می‌کند.',
    ],
  },
  {
    group: 'rules',
    stage: 'rules',
    type: 'map',
    title: ['Map of the Project: Every Page', 'نقشهٔ پروژه: همهٔ صفحه‌ها'],
    lede: [
      'Before typing anything, see the whole app. Each page is one URL, one view, and one template. Click a page to see its pieces and the step that builds it.',
      'پیش از تایپ هر چیزی، کل اپ را ببینید. هر صفحه یعنی یک آدرس، یک ویو و یک قالب. روی هر صفحه کلیک کنید تا اجزایش و گامی را که آن را می‌سازد ببینید.',
    ],
    pages: [
      {
        url: '/',
        name: ['Home: my sessions', 'خانه: جلسه‌های من'],
        desc: [
          'Lists the logged-in user\'s study sessions with Done, Edit, and a short summary.',
          'جلسه‌های مطالعهٔ کاربر واردشده را با دکمه‌های Done و Edit و یک خلاصهٔ کوتاه نشان می‌دهد.',
        ],
        route: 'path("", views.index, name="index")',
        view: 'index',
        template: 'planner/templates/planner/index.html',
        login: false,
        step: 'layout',
      },
      {
        url: '/register',
        name: ['Register', 'ثبت‌نام'],
        desc: ['Creates an account and logs the user in.', 'حساب کاربری می‌سازد و کاربر را وارد می‌کند.'],
        route: 'path("register", views.register, name="register")',
        view: 'register',
        template: 'planner/templates/registration/register.html',
        login: false,
        step: 'auth',
      },
      {
        url: '/login  ·  /logout',
        name: ['Log in / Log out', 'ورود و خروج'],
        desc: [
          'Your login and logout views. Forms post with fetch from `login.js` and `common.js` — not a native browser submit.',
          'ویوهای ورود و خروج خودتان. فرم‌ها با fetch از `login.js` و `common.js` فرستاده می‌شوند؛ نه با submit معمولی مرورگر.',
        ],
        route: 'path("login", views.login_view, name="login")\npath("logout", views.logout_view, name="logout")',
        view: 'login_view + logout_view (JSON on POST)',
        template: 'planner/templates/registration/login.html',
        login: false,
        step: 'auth',
      },
      {
        url: '/topics',
        name: ['Topics', 'موضوع‌ها'],
        desc: [
          'Lists your topics with total planned minutes. Adding a topic is posted by `topics.js` with fetch.',
          'موضوع‌های شما را با جمع دقیقه‌های برنامه‌ریزی‌شده نشان می‌دهد. افزودن موضوع را `topics.js` با fetch می‌فرستد.',
        ],
        route: 'path("topics", views.topics, name="topics")',
        view: 'topics',
        template: 'planner/templates/planner/topics.html',
        login: true,
        step: 'topics',
      },
      {
        url: '/topics/<id>',
        name: ['One topic', 'صفحهٔ یک موضوع'],
        desc: [
          'All sessions of one topic and the minutes already done. Other users get a 404.',
          'همهٔ جلسه‌های یک موضوع و دقیقه‌های انجام‌شده را نشان می‌دهد. کاربر دیگر خطای ۴۰۴ می‌گیرد.',
        ],
        route: 'path("topics/<int:topic_id>", views.topic_detail, name="topic_detail")',
        view: 'topic_detail',
        template: 'planner/templates/planner/topic.html',
        login: true,
        step: 'topic',
      },
      {
        url: '/sessions/new',
        name: ['New session', 'جلسهٔ جدید'],
        desc: ['A form: topic, minutes, date and time.', 'یک فرم: موضوع، دقیقه، تاریخ و ساعت.'],
        route: 'path("sessions/new", views.new_session, name="new_session")',
        view: 'new_session',
        template: 'planner/templates/planner/session_form.html',
        login: true,
        step: 'newchild',
      },
      {
        url: '/sessions/<id>/edit',
        name: ['Edit / delete session', 'ویرایش و حذف جلسه'],
        desc: [
          'The same form, filled in, plus a Delete button that asks for confirmation.',
          'همان فرم، این بار پرشده، به‌همراه دکمهٔ Delete که پیش از حذف تأیید می‌گیرد.',
        ],
        route: `path("sessions/<int:session_id>/edit", views.edit_session, name="edit_session")
path("sessions/<int:session_id>/delete", views.delete_session, name="delete_session")`,
        view: 'edit_session + delete_session',
        template: 'planner/templates/planner/session_form.html',
        login: true,
        step: 'edit',
      },
      {
        url: '/sessions/<id>/toggle',
        name: ['Done button (API)', 'دکمهٔ Done — بدون صفحه، فقط JSON'],
        desc: [
          'Not a page: JavaScript calls it with fetch and gets JSON back.',
          'صفحه نیست: جاوااسکریپت آن را با fetch صدا می‌زند و JSON پس می‌گیرد.',
        ],
        route: 'path("sessions/<int:session_id>/toggle", views.toggle_session, name="toggle_session")',
        view: 'toggle_session',
        template: '— returns JSON',
        login: true,
        step: 'toggle',
      },
    ],
  },

  {
    group: 'rules',
    stage: 'rules',
    id: 'plan',
    type: 'planner',
    title: ['Plan YOUR Project', 'پروژهٔ خودتان را طراحی کنید'],
    lede: [
      'Fill in your own idea. The check tells you what is missing, and the files on the right are generated from your answers. Every build step after this has a “Your project” tab that uses these names. Your answers are saved in this browser.',
      'ایدهٔ خودتان را وارد کنید. بخش «بررسی» می‌گوید چه چیزی کم است و فایل‌های سمت مقابل از جواب‌های شما ساخته می‌شوند. هر گام ساخت بعد از این، تب «پروژهٔ شما» دارد که همین نام‌ها را به کار می‌برد. جواب‌ها در همین مرورگر ذخیره می‌شوند.',
    ],
  },

  // ── Setup ────────────────────────────────────────────────────────────────
  {
    group: 'setup',
    stage: 'setup',
    id: 'create',
    yours: [
      ["This step is the same for every idea: a virtual environment, Django, and `startproject capstone`.", "Keep `capstone` as the project (settings) folder. Your idea’s name goes on the app in the next step.", "Write a first commit message that names your idea: `git commit -m \"Start {app}\"`."],
      ["این گام برای همهٔ ایده‌ها یکی است: محیط مجازی، نصب جنگو و `startproject capstone`.", "پوشهٔ پروژه (تنظیمات) را `capstone` نگه دارید. نام ایدهٔ شما در گام بعد روی اپ می‌نشیند.", "در اولین کامیت نام ایده را بنویسید: `git commit -m \"Start {app}\"`."],
    ],
    title: ['Create the Project', 'پروژه را بسازید'],
    lede: [
      'Make a folder, give it its own Python (a virtual environment), install Django, and create the project.',
      'یک پوشه بسازید، به آن پایتون مخصوص خودش (محیط مجازی) بدهید، جنگو را نصب کنید و پروژه را بسازید.',
    ],
    todo: [
      [
        'Open a terminal and run the commands on the right one at a time.',
        'After `source venv/bin/activate` your prompt starts with `(venv)`. That means the virtual environment is on.',
        'Every new terminal needs the activate command again.',
        'Note the dot at the end of `django-admin startproject capstone .` — it puts `manage.py` right here instead of in an extra folder.',
      ],
      [
        'یک ترمینال باز کنید و دستورهای سمت مقابل را یکی‌یکی اجرا کنید.',
        'بعد از `source venv/bin/activate` ابتدای خط فرمان `(venv)` می‌آید؛ یعنی محیط مجازی روشن است.',
        'در هر ترمینال تازه باید دوباره دستور activate را بزنید.',
        'به نقطهٔ آخر `django-admin startproject capstone .` دقت کنید؛ باعث می‌شود `manage.py` همین‌جا ساخته شود، نه داخل یک پوشهٔ اضافه.',
      ],
    ],
    files: [
      {
        name: 'terminal',
        lang: 'bash',
        code: `# 1. Make a folder for the project and go inside it
mkdir capstone
cd capstone

# 2. Create a virtual environment (a private Python for this project)
python3 -m venv venv

# 3. Turn it on — do this in EVERY new terminal
source venv/bin/activate        # macOS / Linux
# venv\\Scripts\\activate        # Windows (PowerShell / cmd)

# 4. Install Django inside the venv
pip install django

# 5. Create the project in the current folder (note the dot!)
django-admin startproject capstone .`,
      },
    ],
    expect: [
      [
        'Your prompt starts with `(venv)`.',
        '`python -m django --version` prints a version number such as 5.x.',
        '`ls` shows `manage.py`, `venv`, and a `capstone` folder — the same as the tree on the right.',
      ],
      [
        'خط فرمان با `(venv)` شروع می‌شود.',
        'دستور `python -m django --version` شماره نسخه‌ای مثل 5.x چاپ می‌کند.',
        'دستور `ls` فایل `manage.py`، پوشهٔ `venv` و پوشهٔ `capstone` را نشان می‌دهد؛ درست مثل درخت سمت مقابل.',
      ],
    ],
    expectCode: {
      name: 'what ls should show',
      lang: 'bash',
      code: `capstone/              # the folder you made (you are here)
├── manage.py          # you run every Django command with this
├── venv/              # the virtual environment — never edit it
└── capstone/          # settings package
    ├── __init__.py
    ├── settings.py
    ├── urls.py
    ├── asgi.py
    └── wsgi.py`,
    },
    stuck: [
      {
        problem: ['I see `capstone/capstone/capstone/`.', 'سه پوشهٔ تودرتوی `capstone/capstone/capstone/` می‌بینم.'],
        fix: [
          'You forgot the dot. Delete the inner `capstone` folder and run `startproject` again with the dot at the end.',
          'نقطه را جا انداخته‌اید. پوشهٔ `capstone` داخلی را پاک کنید و `startproject` را دوباره با نقطه در انتها اجرا کنید.',
        ],
      },
      {
        problem: ['`(venv)` is gone after I reopened the terminal.', 'بعد از باز کردن دوبارهٔ ترمینال، `(venv)` دیگر نیست.'],
        fix: [
          'That is normal. `cd` into the project folder and run the activate command again.',
          'طبیعی است. با `cd` به پوشهٔ پروژه بروید و دوباره دستور activate را بزنید.',
        ],
      },
    ],
  },
  {
    group: 'setup',
    stage: 'setup',
    id: 'app',
    yours: [
      ["Name the app after your idea: `python manage.py startapp {slug}`.", "Everywhere the slides write `planner`, you write `{slug}`: in `INSTALLED_APPS`, in `include(\"{slug}.urls\")`, and in the folders `{slug}/templates/{slug}/` and `{slug}/static/{slug}/`.", "The first `index` view and its “It works” page are the same for every idea."],
      ["نام اپ را از روی ایده‌تان بگذارید: `python manage.py startapp {slug}`.", "هر جا اسلایدها `planner` نوشته‌اند، شما `{slug}` بنویسید: در `INSTALLED_APPS`، در `include(\"{slug}.urls\")` و در پوشه‌های `{slug}/templates/{slug}/` و `{slug}/static/{slug}/`.", "ویوی اولیهٔ `index` و صفحهٔ «It works» برای همهٔ ایده‌ها یکسان است."],
    ],
    title: ['Add Your App and Run It', 'اپ را اضافه و اجرا کنید'],
    lede: [
      'A Django project holds one or more apps. Create the planner app, tell `settings.py` about it, and start the server.',
      'هر پروژهٔ جنگو یک یا چند اپ دارد. اپ planner را بسازید، آن را به `settings.py` معرفی کنید و سرور را روشن کنید.',
    ],
    todo: [
      [
        'Run `python manage.py startapp planner`. A new `planner` folder appears.',
        'Open `capstone/settings.py` and add `"planner"` as the FIRST item of `INSTALLED_APPS`. Save the file.',
        'Run `python manage.py runserver` and leave this terminal open.',
        'Open `http://127.0.0.1:8000/` in your browser.',
        'Stop the server any time with `Ctrl+C`.',
      ],
      [
        'دستور `python manage.py startapp planner` را اجرا کنید. پوشهٔ تازهٔ `planner` ساخته می‌شود.',
        'فایل `capstone/settings.py` را باز کنید و `"planner"` را اولین مورد `INSTALLED_APPS` قرار دهید. فایل را ذخیره کنید.',
        'دستور `python manage.py runserver` را اجرا کنید و این ترمینال را باز بگذارید.',
        'آدرس `http://127.0.0.1:8000/` را در مرورگر باز کنید.',
        'هر وقت خواستید، سرور را با `Ctrl+C` خاموش کنید.',
      ],
    ],
    files: [
      {
        name: 'terminal',
        lang: 'bash',
        code: `# make sure (venv) is on and you are next to manage.py
python manage.py startapp planner

# start the development server (keep this terminal open)
python manage.py runserver`,
      },
      {
        name: 'capstone/settings.py',
        lang: 'python',
        code: `INSTALLED_APPS = [
    "planner",                     # your app — put it first
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
]`,
      },
    ],
    expect: [
      [
        'The terminal prints `Starting development server at http://127.0.0.1:8000/`.',
        'The browser shows the Django rocket page: "The install worked successfully!"',
        'A red warning about "unapplied migrations" is fine for now. We fix it in step {step:migrate}.',
      ],
      [
        'ترمینال عبارت `Starting development server at http://127.0.0.1:8000/` را چاپ می‌کند.',
        'مرورگر صفحهٔ موشک جنگو را با پیام «The install worked successfully!» نشان می‌دهد.',
        'هشدار قرمز دربارهٔ «unapplied migrations» فعلاً مهم نیست؛ در گام {step:migrate} برطرفش می‌کنیم.',
      ],
    ],
    expectCode: {
      name: 'terminal output',
      lang: 'bash',
      code: `Watching for file changes with StatReloader
Performing system checks...

System check identified no issues (0 silenced).

You have 18 unapplied migration(s). ...   # fine for now
Django version 5.x, using settings 'capstone.settings'
Starting development server at http://127.0.0.1:8000/
Quit the server with CONTROL-C.`,
    },
    stuck: [
      {
        problem: ['Why put `"planner"` first?', 'چرا `"planner"` باید اول باشد؟'],
        fix: [
          "Django looks for templates in app order. With your app first, your login template wins over Django's built-in ones later.",
          'جنگو قالب‌ها را به ترتیب اپ‌ها جست‌وجو می‌کند. وقتی اپ شما اول باشد، بعداً قالب ورود شما به‌جای قالب‌های داخلی جنگو استفاده می‌شود.',
        ],
      },
      {
        problem: ['The page will not load.', 'صفحه باز نمی‌شود.'],
        fix: [
          'Look at the runserver terminal. If it stopped with an error, fix that first — usually a typo in `settings.py`, like a missing comma.',
          'به ترمینال runserver نگاه کنید. اگر با خطا متوقف شده، اول همان را درست کنید؛ معمولاً اشتباه تایپی در `settings.py` است، مثل یک ویرگول جاافتاده.',
        ],
      },
    ],
  },
  {
    group: 'setup',
    stage: 'setup',
    type: 'trouble',
    title: ['Stuck on Setup', 'گیر در راه‌اندازی'],
    lede: [
      'These are the setup errors starters hit most. Find the message you see, read why, then apply the fix.',
      'این‌ها رایج‌ترین خطاهای راه‌اندازی برای تازه‌کارهاست. پیامی را که می‌بینید پیدا کنید، علتش را بخوانید و راه‌حل را اجرا کنید.',
    ],
    issues: [
      {
        error: 'python: command not found',
        why: [
          'On macOS and Linux the command is usually `python3`. On Windows it is often `py`.',
          'در macOS و لینوکس دستور معمولاً `python3` است و در ویندوز اغلب `py`.',
        ],
        fix: [
          'Create the venv with `python3` (or `py`). After activating it, plain `python` works inside the venv.',
          'محیط مجازی را با `python3` (یا `py`) بسازید. بعد از activate، خود `python` هم داخل محیط مجازی کار می‌کند.',
        ],
        code: `python3 --version          # macOS / Linux
py --version               # Windows
python3 -m venv venv
source venv/bin/activate
python --version           # now works inside the venv`,
      },
      {
        error: "ModuleNotFoundError: No module named 'django'",
        why: [
          'The virtual environment is off, or Django was installed outside it.',
          'محیط مجازی خاموش است، یا جنگو بیرون از آن نصب شده.',
        ],
        fix: [
          'Activate the venv, check which Python runs, and install Django again.',
          'محیط مجازی را فعال کنید، ببینید کدام پایتون اجرا می‌شود و جنگو را دوباره نصب کنید.',
        ],
        code: `source venv/bin/activate
which python               # should end in /venv/bin/python
pip install django
python -m django --version`,
      },
      {
        error: "can't open file 'manage.py': No such file or directory",
        why: [
          'You are in the wrong folder. `manage.py` lives in the project root.',
          'در پوشهٔ اشتباه هستید. `manage.py` در ریشهٔ پروژه قرار دارد.',
        ],
        fix: [
          'Use `pwd` to see where you are and `ls` to look for `manage.py`. `cd` until you see it.',
          'با `pwd` ببینید کجا هستید و با `ls` دنبال `manage.py` بگردید. با `cd` جابه‌جا شوید تا آن را ببینید.',
        ],
        code: `pwd          # where am I?
ls           # is manage.py here?
cd ..        # go up one folder
cd capstone  # go into a folder`,
      },
      {
        error: 'Error: That port is already in use.',
        why: [
          'Another runserver is still running, often in a terminal you forgot about.',
          'یک runserver دیگر هنوز روشن است؛ اغلب در ترمینالی که یادتان رفته.',
        ],
        fix: [
          'Find that terminal and press `Ctrl+C`, or start this one on another port.',
          'آن ترمینال را پیدا کنید و `Ctrl+C` بزنید، یا این یکی را روی پورت دیگری اجرا کنید.',
        ],
        code: `# option 1: stop the old server with Ctrl+C in its terminal
# option 2: use another port
python manage.py runserver 8001
# then open http://127.0.0.1:8001/`,
      },
      {
        error: 'venv\\Scripts\\activate cannot be loaded (Windows)',
        why: ['PowerShell blocks scripts by default.', 'پاورشل به‌طور پیش‌فرض اجرای اسکریپت را مسدود می‌کند.'],
        fix: [
          'Allow scripts for your user once, then activate again.',
          'یک بار اجرای اسکریپت را برای کاربر خودتان مجاز کنید و دوباره activate را بزنید.',
        ],
        code: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
venv\\Scripts\\activate`,
      },
    ],
  },

  // ── Models ───────────────────────────────────────────────────────────────
  {
    group: 'models',
    stage: 'models',
    id: 'models',
    yours: [
      ["Your parent model `{A}` plays the role of `Topic`: it has `owner = models.ForeignKey(User, ...)`, so every row belongs to one user.", "Your child model `{B}` plays the role of `Session`: it has `{a} = models.ForeignKey({A}, on_delete=models.CASCADE, related_name=\"{b}s\")`.", "Give `{B}` the field your JavaScript will change — usually a `BooleanField` (like `completed`) or a number.", "The `models.py` on the right is generated from your plan. Check every field type: dates need `DateField`, counts need `PositiveIntegerField`.", "Need a third model? Add it the same way. More real relations make the Complexity section stronger."],
      ["مدل والد شما یعنی `{A}` نقش `Topic` را دارد: فیلد `owner = models.ForeignKey(User, ...)` دارد تا هر ردیف مال یک کاربر باشد.", "مدل فرزند شما یعنی `{B}` نقش `Session` را دارد: فیلد `{a} = models.ForeignKey({A}, on_delete=models.CASCADE, related_name=\"{b}s\")` دارد.", "به `{B}` فیلدی بدهید که جاوااسکریپت تغییرش می‌دهد؛ معمولاً یک `BooleanField` (مثل `completed`) یا یک عدد.", "فایل `models.py` سمت مقابل از روی طرح شما ساخته شده است. نوع هر فیلد را چک کنید: تاریخ `DateField` می‌خواهد و شمارش `PositiveIntegerField`.", "مدل سوم لازم دارید؟ به همین روش اضافه‌اش کنید. رابطه‌های واقعی بیشتر، بخش Complexity را قوی‌تر می‌کند."],
    ],
    yoursCode: 'models',
    title: ['Write the Models', 'مدل‌ها را بنویسید'],
    lede: [
      'A model is a Python class that becomes a database table. Each field becomes a column.',
      'مدل یک کلاس پایتون است که به جدول پایگاه داده تبدیل می‌شود؛ هر فیلد آن یک ستون جدول می‌شود.',
    ],
    todo: [
      [
        'Open `planner/models.py`, delete what is there, and type the code on the right.',
        '`Topic` belongs to a user (`owner`). Each user only sees their own topics.',
        '`Session` belongs to a `Topic` through a `ForeignKey`. One topic has many sessions.',
        '`__str__` decides how an object is shown in the admin and in error messages.',
        'Open `planner/admin.py` and register both models so you can add data in the browser.',
      ],
      [
        'فایل `planner/models.py` را باز کنید، محتوایش را پاک کنید و کد سمت مقابل را تایپ کنید.',
        'هر `Topic` (موضوع) مال یک کاربر است (`owner`) و هر کاربر فقط موضوع‌های خودش را می‌بیند.',
        'هر `Session` (جلسهٔ مطالعه) با یک `ForeignKey` به یک `Topic` وصل است؛ یعنی هر موضوع چند جلسه دارد.',
        'متد `__str__` تعیین می‌کند هر شیء در پنل ادمین و پیام‌های خطا چطور نمایش داده شود.',
        'فایل `planner/admin.py` را باز کنید و هر دو مدل را ثبت کنید تا بتوانید از مرورگر داده وارد کنید.',
      ],
    ],
    files: [
      {
        name: 'planner/models.py',
        lang: 'python',
        code: `from django.contrib.auth.models import User
from django.db import models


class Topic(models.Model):
    # the user who owns this topic; delete the user -> delete their topics
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name="topics")
    name = models.CharField(max_length=80)
    color = models.CharField(max_length=7, default="#4f8cff")  # hex color

    def __str__(self):
        return self.name


class Session(models.Model):
    # many sessions point to one topic; topic.sessions lists them
    topic = models.ForeignKey(Topic, on_delete=models.CASCADE, related_name="sessions")
    minutes = models.PositiveIntegerField(default=25)
    planned_for = models.DateTimeField()
    completed = models.BooleanField(default=False)
    created = models.DateTimeField(auto_now_add=True)  # set automatically

    class Meta:
        ordering = ["planned_for"]  # soonest first

    def __str__(self):
        return f"{self.topic.name} · {self.minutes} min"`,
      },
      {
        name: 'planner/admin.py',
        lang: 'python',
        code: `from django.contrib import admin

from .models import Session, Topic

admin.site.register(Topic)
admin.site.register(Session)`,
      },
    ],
    expect: [
      [
        'The runserver terminal reloads with no red error.',
        'Nothing changes in the database yet. Models only become tables after the next step.',
      ],
      [
        'ترمینال runserver بدون خطای قرمز دوباره بارگذاری می‌شود.',
        'هنوز چیزی در پایگاه داده تغییر نکرده؛ مدل‌ها فقط بعد از گام بعد به جدول تبدیل می‌شوند.',
      ],
    ],
    stuck: [
      {
        problem: ["`NameError: name 'User' is not defined`", "`NameError: name 'User' is not defined`"],
        fix: [
          'The first import line is missing or misspelled. Copy it exactly.',
          'خط import اول جا افتاده یا اشتباه تایپ شده. آن را دقیقاً کپی کنید.',
        ],
      },
      {
        problem: ['`IndentationError`', '`IndentationError`'],
        fix: [
          'Python uses spaces to group code. Fields sit 4 spaces inside the class, and the lines inside `__str__` sit 8 spaces in.',
          'پایتون با فاصلهٔ ابتدای خط کد را گروه‌بندی می‌کند. فیلدها ۴ فاصله داخل کلاس‌اند و خطوط داخل `__str__` هشت فاصله.',
        ],
      },
    ],
  },
  {
    group: 'models',
    stage: 'models',
    id: 'migrate',
    yours: [
      ["Run the same two commands. The migration file will list `{A}` and `{B}`.", "Register both models in `admin.py` (generated on the right).", "In `/admin/`, add three or four rows of realistic data for your idea. Real-looking data makes every later page easier to check.", "Every time you change a field later, run `makemigrations` and `migrate` again."],
      ["همان دو دستور را اجرا کنید. فایل مایگریشن `{A}` و `{B}` را فهرست می‌کند.", "هر دو مدل را در `admin.py` ثبت کنید (نسخهٔ آماده در سمت مقابل است).", "در `/admin/` سه چهار ردیف دادهٔ واقعی برای ایده‌تان بسازید. دادهٔ واقعی بررسی صفحه‌های بعدی را آسان می‌کند.", "هر بار بعداً فیلدی را عوض کردید، دوباره `makemigrations` و `migrate` را اجرا کنید."],
    ],
    yoursCode: 'admin',
    title: ['Create the Tables (Migrations)', 'ساخت جدول‌ها (مایگریشن)'],
    lede: [
      '`makemigrations` writes a plan of the change. `migrate` runs that plan on the database. You need both, every time a model changes.',
      'دستور `makemigrations` نقشهٔ تغییر را می‌نویسد و `migrate` آن نقشه را روی پایگاه داده اجرا می‌کند. هر بار مدلی تغییر کند، هر دو لازم‌اند.',
    ],
    todo: [
      [
        'In your second terminal, run `python manage.py makemigrations planner`.',
        'Open `planner/migrations/0001_initial.py` and look — Django wrote it for you. Never edit it by hand.',
        'Run `python manage.py migrate` to create the tables.',
        'Run `python manage.py createsuperuser` and pick a username and password you will remember.',
        'Open `http://127.0.0.1:8000/admin/`, log in, and add two Topics and three Sessions as test data.',
      ],
      [
        'در ترمینال دوم، دستور `python manage.py makemigrations planner` را اجرا کنید.',
        'فایل `planner/migrations/0001_initial.py` را باز کنید و نگاهی بیندازید؛ جنگو آن را برایتان نوشته. هرگز دستی ویرایشش نکنید.',
        'دستور `python manage.py migrate` را اجرا کنید تا جدول‌ها ساخته شوند.',
        'دستور `python manage.py createsuperuser` را بزنید و نام کاربری و رمزی انتخاب کنید که یادتان بماند.',
        'آدرس `http://127.0.0.1:8000/admin/` را باز کنید، وارد شوید و برای آزمایش دو موضوع و سه جلسه اضافه کنید.',
      ],
    ],
    files: [
      {
        name: 'terminal',
        lang: 'bash',
        code: `# 1. write the migration file from your models
python manage.py makemigrations planner

# 2. apply all migrations (yours + Django's built-in ones)
python manage.py migrate

# 3. create an admin account
python manage.py createsuperuser

# 4. server still running? open http://127.0.0.1:8000/admin/`,
      },
    ],
    expect: [
      [
        '`makemigrations` prints `Create model Topic` and `Create model Session`.',
        '`migrate` ends with lines like `Applying planner.0001_initial... OK`.',
        'The admin shows a PLANNER section with Topics and Sessions.',
        'Sessions you add appear as "Math · 25 min" — that text comes from `__str__`.',
      ],
      [
        'دستور `makemigrations` عبارت‌های `Create model Topic` و `Create model Session` را چاپ می‌کند.',
        'دستور `migrate` با خطوطی مثل `Applying planner.0001_initial... OK` تمام می‌شود.',
        'پنل ادمین بخشی به نام PLANNER با Topics و Sessions دارد.',
        'جلسه‌هایی که اضافه می‌کنید به شکل «Math · 25 min» دیده می‌شوند؛ این متن از `__str__` می‌آید.',
      ],
    ],
    expectCode: {
      name: 'terminal output',
      lang: 'bash',
      code: `$ python manage.py makemigrations planner
Migrations for 'planner':
  planner/migrations/0001_initial.py
    + Create model Topic
    + Create model Session

$ python manage.py migrate
Operations to perform:
  Apply all migrations: admin, auth, contenttypes, planner, sessions
Running migrations:
  Applying contenttypes.0001_initial... OK
  ...
  Applying planner.0001_initial... OK`,
    },
    stuck: [
      {
        problem: ['I forgot my superuser password.', 'رمز superuser را فراموش کرده‌ام.'],
        fix: [
          'Run `python manage.py changepassword yourname`, or just create another superuser.',
          'دستور `python manage.py changepassword yourname` را بزنید، یا یک superuser دیگر بسازید.',
        ],
      },
      {
        problem: ['The admin has no PLANNER section.', 'پنل ادمین بخش PLANNER ندارد.'],
        fix: [
          '`admin.py` was not saved, or the models were not registered. Save it and refresh the page.',
          'فایل `admin.py` ذخیره نشده یا مدل‌ها ثبت نشده‌اند. ذخیره کنید و صفحه را رفرش کنید.',
        ],
      },
    ],
  },
  {
    group: 'models',
    stage: 'models',
    type: 'trouble',
    title: ['Stuck on Models', 'گیر در مدل‌ها'],
    lede: [
      'Migrations confuse almost everyone at first. Rule of thumb: changed `models.py`? Run `makemigrations`, then `migrate`.',
      'مایگریشن‌ها اول کار تقریباً همه را گیج می‌کنند. قاعدهٔ ساده: `models.py` را عوض کردید؟ اول `makemigrations`، بعد `migrate`.',
    ],
    issues: [
      {
        error: 'No changes detected',
        why: [
          'Django did not see your models: the app is missing from `INSTALLED_APPS`, `models.py` is not saved, or the classes are in another file.',
          'جنگو مدل‌های شما را ندیده: یا اپ در `INSTALLED_APPS` نیست، یا `models.py` ذخیره نشده، یا کلاس‌ها در فایل دیگری هستند.',
        ],
        fix: [
          'Save `models.py`, check `"planner"` is in `INSTALLED_APPS`, and name the app in the command.',
          '`models.py` را ذخیره کنید، مطمئن شوید `"planner"` در `INSTALLED_APPS` هست و نام اپ را در دستور بیاورید.',
        ],
        code: `# capstone/settings.py
INSTALLED_APPS = [
    "planner",
    ...
]

python manage.py makemigrations planner`,
      },
      {
        error: 'OperationalError: no such table: planner_topic',
        why: ['You created the migration file but never applied it.', 'فایل مایگریشن را ساخته‌اید اما هیچ‌وقت اعمالش نکرده‌اید.'],
        fix: ['Run `migrate`.', 'دستور `migrate` را اجرا کنید.'],
        code: `python manage.py migrate
python manage.py showmigrations planner   # [X] means applied`,
      },
      {
        error: 'I changed a field but nothing happened',
        why: [
          'The database only changes through a new migration. Editing `models.py` alone does nothing.',
          'پایگاه داده فقط با مایگریشن تازه تغییر می‌کند؛ ویرایش `models.py` به‌تنهایی کاری نمی‌کند.',
        ],
        fix: [
          'Run `makemigrations` again. Django creates `0002_...` next to `0001`. Then `migrate`.',
          'دوباره `makemigrations` بزنید. جنگو فایل `0002_...` را کنار `0001` می‌سازد. بعد `migrate` کنید.',
        ],
        code: `python manage.py makemigrations planner
# planner/migrations/0002_session_note.py
#   + Add field note to session
python manage.py migrate`,
      },
      {
        error: 'You are trying to add a non-nullable field ... without a default',
        why: [
          'You added a field to a table that already has rows. Django needs a value for those old rows.',
          'به جدولی که از قبل ردیف دارد فیلد اضافه کرده‌اید. جنگو برای ردیف‌های قدیمی مقدار لازم دارد.',
        ],
        fix: [
          'Give the field a `default` (or `blank=True`), save, and run `makemigrations` again.',
          'به فیلد یک `default` (یا `blank=True`) بدهید، ذخیره کنید و دوباره `makemigrations` بزنید.',
        ],
        lang: 'python',
        code: `# planner/models.py
note = models.CharField(max_length=200, blank=True, default="")`,
      },
      {
        error: 'Everything is broken and I just want to start over',
        why: ['While you are still learning, your local data is not important.', 'تا وقتی در حال یادگیری هستید، داده‌های محلی‌تان اهمیتی ندارد.'],
        fix: [
          'Delete `db.sqlite3` and the numbered files in `planner/migrations` (keep `__init__.py`), then migrate again from zero.',
          'فایل `db.sqlite3` و فایل‌های شماره‌دار پوشهٔ `planner/migrations` را پاک کنید (`__init__.py` بماند) و از صفر مایگریت کنید.',
        ],
        code: `rm db.sqlite3
rm planner/migrations/0*.py          # keep __init__.py!
python manage.py makemigrations planner
python manage.py migrate
python manage.py createsuperuser     # the old user is gone too`,
      },
    ],
  },

  // ── Pages ────────────────────────────────────────────────────────────────
  {
    group: 'pages',
    stage: 'pages',
    id: 'layout',
    yours: [
      ["Change the brand text in the nav from “Study Planner” to {app}.", "Decide what your home page shows first: today’s items, the next items, or a summary. Usually it is a list of `{B}` rows filtered with `{a}__owner=request.user`.", "Keep the viewport `<meta>` line and the `{% static %}` link exactly as in the example; every idea needs them."],
      ["متن برند در نوار بالا را از «Study Planner» به {app} تغییر دهید.", "تصمیم بگیرید صفحهٔ خانه اول چه چیزی نشان دهد: آیتم‌های امروز، آیتم‌های بعدی یا یک خلاصه. معمولاً فهرستی از ردیف‌های `{B}` است که با `{a}__owner=request.user` فیلتر شده.", "خط `<meta>` مربوط به viewport و لینک `{% static %}` را دقیقاً مثل مثال نگه دارید؛ هر ایده‌ای به آن‌ها نیاز دارد."],
    ],
    title: ['Page 1 · Layout and the Home List', 'صفحهٔ ۱ · قالب پایه و فهرست خانه'],
    lede: [
      'Every page needs a URL, a view (Python function), and a template (HTML). `layout.html` holds the parts shared by all pages; `index.html` is the home list.',
      'هر صفحه سه چیز لازم دارد: آدرس، ویو (تابع پایتون) و قالب (HTML). فایل `layout.html` بخش‌های مشترک همهٔ صفحه‌هاست و `index.html` فهرست صفحهٔ خانه.',
    ],
    todo: [
      [
        'Edit `capstone/urls.py` so the project sends every other URL to your app.',
        'Create a NEW file `planner/urls.py` — `startapp` does not make it.',
        'Write the `index` view in `planner/views.py`.',
        'Create the folders `planner/templates/planner/` — yes, "planner" twice.',
        'Create `layout.html` (shared by every page) and `index.html` (the list).',
        'Log in at `/admin/` first — the list only shows sessions of the logged-in user.',
      ],
      [
        'فایل `capstone/urls.py` را ویرایش کنید تا پروژه بقیهٔ آدرس‌ها را به اپ شما بسپارد.',
        'فایل تازهٔ `planner/urls.py` را بسازید؛ دستور `startapp` آن را نمی‌سازد.',
        'ویوی `index` را در `planner/views.py` بنویسید.',
        'پوشه‌های `planner/templates/planner/` را بسازید؛ بله، دو بار planner.',
        'فایل‌های `layout.html` (مشترک بین همهٔ صفحه‌ها) و `index.html` (فهرست) را بسازید.',
        'اول از `/admin/` وارد شوید؛ فهرست فقط جلسه‌های کاربر واردشده را نشان می‌دهد.',
      ],
    ],
    files: [
      {
        name: 'capstone/urls.py',
        lang: 'python',
        code: `from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("", include("planner.urls")),   # everything else -> planner app
]`,
      },
      {
        name: 'planner/urls.py (new file)',
        lang: 'python',
        code: `from django.urls import path

from . import views

urlpatterns = [
    path("", views.index, name="index"),   # name is used by {% url 'index' %}
]`,
      },
      {
        name: 'planner/views.py',
        lang: 'python',
        code: `from django.shortcuts import render

from .models import Session


def index(request):
    if request.user.is_authenticated:
        # only this user's sessions; select_related avoids one query per row
        sessions = Session.objects.filter(topic__owner=request.user).select_related("topic")
    else:
        sessions = Session.objects.none()
    return render(request, "planner/index.html", {"sessions": sessions})`,
      },
      {
        name: 'templates/planner/layout.html',
        lang: 'html',
        code: `{% load static %}
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <!-- without this line phones show a tiny desktop page (step {step:mobile}) -->
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Study Planner</title>
    <link rel="stylesheet" href="{% static 'planner/styles.css' %}">
  </head>
  <body>
    ${NAV_BRAND.split('\n').join('\n    ')}
    <main class="container">
      {% block body %}{% endblock %}
    </main>
    <!-- common.js is shared; each page adds its own file in {% block scripts %} -->
    <!-- 404 for these is OK until you create them in the JS steps -->
    <script src="{% static 'planner/common.js' %}"></script>
    {% block scripts %}{% endblock %}
  </body>
</html>`,
      },
      {
        name: 'templates/planner/index.html',
        lang: 'html',
        code: `{% extends "planner/layout.html" %}

{% block body %}
  <div class="board">
    <section>
      <h2>My sessions</h2>
      <ul class="sessions">
        {% for s in sessions %}
          <li class="session">
            <span class="session__text">
              {{ s.topic.name }} · {{ s.minutes }} min · {{ s.planned_for|date:"D H:i" }}
            </span>
          </li>
        {% empty %}
          <li>No sessions yet.</li>
        {% endfor %}
      </ul>
    </section>
    <aside>
      <h2>Summary</h2>
      <p>{{ sessions|length }} planned</p>
    </aside>
  </div>
{% endblock %}`,
      },
    ],
    expect: [
      [
        '`http://127.0.0.1:8000/` shows "My sessions" with the sessions you added in admin.',
        'Logged out (open a private window), it shows "No sessions yet."',
        'The template path is `planner/templates/planner/index.html`.',
      ],
      [
        'آدرس `http://127.0.0.1:8000/` عنوان «My sessions» را با جلسه‌هایی که در ادمین ساختید نشان می‌دهد.',
        'بدون ورود (در پنجرهٔ ناشناس) پیام «No sessions yet.» دیده می‌شود.',
        'مسیر قالب `planner/templates/planner/index.html` است.',
      ],
    ],
    expectCode: {
      name: 'folders you should have',
      lang: 'bash',
      code: `planner/
├── urls.py                  # new
├── views.py
└── templates/
    └── planner/             # yes, planner twice
        ├── layout.html
        └── index.html`,
    },
    stuck: [
      {
        problem: ['`TemplateDoesNotExist: planner/index.html`', '`TemplateDoesNotExist: planner/index.html`'],
        fix: [
          'The folder is misnamed (`template` instead of `templates`) or not inside `planner/`. Fix it and restart runserver.',
          'نام پوشه اشتباه است (`template` به‌جای `templates`) یا داخل `planner/` نیست. درستش کنید و runserver را دوباره اجرا کنید.',
        ],
      },
      {
        problem: ['The list is empty but I added sessions.', 'فهرست خالی است، با اینکه جلسه اضافه کرده‌ام.'],
        fix: [
          "Log in at `/admin/` in the same browser. Also check each Topic's owner is your user.",
          'در همان مرورگر از `/admin/` وارد شوید. همچنین بررسی کنید `owner` هر موضوع، کاربر خودتان باشد.',
        ],
      },
    ],
  },
  {
    group: 'pages',
    stage: 'pages',
    id: 'auth',
    yours: [
      ["This step is the same for every idea. Copy the pattern, then write your own page titles and texts for {app}.", "Decide which pages need a login. For a personal tool, almost every page does.", "If your idea has two kinds of users (for example tutor and student), add a field or a group for the role now and test both.", "Each form page gets its own `.js` file. Do not put JavaScript inside the HTML templates."],
      ["این گام برای همهٔ ایده‌ها یکی است. الگو را بردارید و عنوان‌ها و متن‌های صفحه را برای {app} خودتان بنویسید.", "تصمیم بگیرید کدام صفحه‌ها ورود لازم دارند. در یک ابزار شخصی تقریباً همهٔ صفحه‌ها.", "اگر ایده‌تان دو نوع کاربر دارد (مثلاً معلم و دانش‌آموز)، همین حالا یک فیلد یا گروه برای نقش اضافه کنید و هر دو را آزمایش کنید.", "هر صفحهٔ فرم، فایل `.js` خودش را دارد. جاوااسکریپت را داخل قالب HTML نگذارید."],
    ],
    title: ['Page 2 · Register, Log In, Log Out', 'صفحهٔ ۲ · ثبت‌نام، ورود و خروج'],
    lede: [
      'Forms do not use the browser’s normal submit. Each page has its own `.js` file that posts with `fetch` and the view answers with JSON. Then JavaScript redirects or shows the error.',
      'فرم‌ها با submit معمولی مرورگر کار نمی‌کنند. هر صفحه فایل `.js` خودش را دارد که با `fetch` می‌فرستد و ویو با JSON جواب می‌دهد؛ بعد جاوااسکریپت ریدایرکت می‌کند یا خطا را نشان می‌دهد.',
    ],
    todo: [
      [
        'You do not need `LOGIN_REDIRECT_URL` — JavaScript reads `redirect` from the JSON.',
        'Write `login_view`, `logout_view`, and `register` so POST returns `JsonResponse` (GET still renders the HTML).',
        'Add the three URLs in `planner/urls.py`.',
        'Create `login.html` and `register.html` — HTML only, no `<script>` with code inside.',
        'Create `common.js` (helpers + logout) and `login.js` / `register.js`. Load them with `{% block scripts %}` and a `<script src>` only.',
        'Replace the `<nav>` in `layout.html` with the logout form that `common.js` handles.',
      ],
      [
        'دیگر به `LOGIN_REDIRECT_URL` نیازی نیست؛ جاوااسکریپت `redirect` را از JSON می‌خواند.',
        'ویوهای `login_view`، `logout_view` و `register` را بنویسید تا POST با `JsonResponse` جواب بدهد (GET همان HTML را نشان می‌دهد).',
        'سه آدرس را در `planner/urls.py` اضافه کنید.',
        'فایل‌های `login.html` و `register.html` را بسازید؛ فقط HTML، بدون تگ `<script>` که داخلش کد باشد.',
        'فایل‌های `common.js` (کمک‌ها و خروج) و `login.js` / `register.js` را بسازید. فقط با `{% block scripts %}` و `<script src>` بارگذاری‌شان کنید.',
        'تگ `<nav>` در `layout.html` را با فرم خروجی عوض کنید که `common.js` هندل می‌کند.',
      ],
    ],
    files: [
      {
        name: 'planner/views.py',
        lang: 'python',
        code: `# imports — replace the top of the file with these
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.forms import UserCreationForm
from django.http import JsonResponse
from django.shortcuts import render
from django.views.decorators.http import require_POST

from .models import Session

# ... index stays here ...


def login_view(request):
    if request.method == "POST":
        username = request.POST.get("username", "")
        password = request.POST.get("password", "")
        user = authenticate(request, username=username, password=password)
        if user is None:
            return JsonResponse({"ok": False, "error": "Invalid username or password."}, status=400)
        login(request, user)
        return JsonResponse({"ok": True, "redirect": "/"})
    return render(request, "registration/login.html")


@require_POST
def logout_view(request):
    logout(request)
    return JsonResponse({"ok": True, "redirect": "/"})


def register(request):
    if request.method == "POST":
        form = UserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)
            return JsonResponse({"ok": True, "redirect": "/"})
        # flatten form errors into one message for the alert
        error = " ".join(e for errs in form.errors.values() for e in errs)
        return JsonResponse({"ok": False, "error": error or "Could not register."}, status=400)
    return render(request, "registration/register.html", {"form": UserCreationForm()})`,
      },
      {
        name: 'planner/urls.py',
        lang: 'python',
        code: `urlpatterns = [
    path("", views.index, name="index"),
    path("login", views.login_view, name="login"),
    path("logout", views.logout_view, name="logout"),
    path("register", views.register, name="register"),
]`,
      },
      {
        name: 'registration/login.html',
        lang: 'html',
        code: `{% extends "planner/layout.html" %}
{% load static %}

{% block body %}
  <h2>Log in</h2>
  <!-- no method="post": JavaScript in login.js submits with fetch -->
  <form id="login-form" action="{% url 'login' %}" class="form">
    {% csrf_token %}
    <label>Username
      <input name="username" autocomplete="username" required>
    </label>
    <label>Password
      <input type="password" name="password" autocomplete="current-password" required>
    </label>
    <button type="submit">Log in</button>
  </form>
  <p id="login-error" class="form-error" hidden></p>
  <p>No account? <a href="{% url 'register' %}">Register</a></p>
{% endblock %}

{% block scripts %}
  <script src="{% static 'planner/login.js' %}"></script>
{% endblock %}`,
      },
      {
        name: 'registration/register.html',
        lang: 'html',
        code: `{% extends "planner/layout.html" %}
{% load static %}

{% block body %}
  <h2>Register</h2>
  <form id="register-form" action="{% url 'register' %}" class="form">
    {% csrf_token %}
    {{ form.as_p }}
    <button type="submit">Create account</button>
  </form>
  <p id="register-error" class="form-error" hidden></p>
{% endblock %}

{% block scripts %}
  <script src="{% static 'planner/register.js' %}"></script>
{% endblock %}`,
      },
      {
        name: 'static/planner/common.js',
        lang: 'js',
        code: `// shared helpers — loaded on every page from layout.html

function getCookie(name) {
  for (const part of document.cookie.split("; ")) {
    const [key, value] = part.split("=");
    if (key === name) return decodeURIComponent(value);
  }
  return null;
}

function csrfHeaders() {
  return { "X-CSRFToken": getCookie("csrftoken") };
}

// POST a form with fetch + FormData (never the browser's default submit)
async function postForm(form) {
  const response = await fetch(form.getAttribute("action") || window.location.pathname, {
    method: "POST",
    headers: csrfHeaders(),
    body: new FormData(form),
    credentials: "same-origin",
  });
  const data = await response.json().catch(() => ({}));
  return { response, data };
}

document.addEventListener("DOMContentLoaded", () => {
  const logout = document.querySelector("#logout-form");
  if (!logout) return;
  logout.addEventListener("submit", async (event) => {
    event.preventDefault();                       // stop the normal form submit
    const { response, data } = await postForm(logout);
    if (!response.ok) {
      alert(data.error || "Could not log out.");
      return;
    }
    window.location.href = data.redirect || "/";
  });
});`,
      },
      {
        name: 'static/planner/login.js',
        lang: 'js',
        code: `document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#login-form");
  const errorEl = document.querySelector("#login-error");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    errorEl.hidden = true;
    const { response, data } = await postForm(form);
    if (!response.ok) {
      errorEl.textContent = data.error || "Login failed.";
      errorEl.hidden = false;
      return;
    }
    window.location.href = data.redirect || "/";
  });
});`,
      },
      {
        name: 'static/planner/register.js',
        lang: 'js',
        code: `document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#register-form");
  const errorEl = document.querySelector("#register-error");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    errorEl.hidden = true;
    const { response, data } = await postForm(form);
    if (!response.ok) {
      errorEl.textContent = data.error || "Could not create the account.";
      errorEl.hidden = false;
      return;
    }
    window.location.href = data.redirect || "/";
  });
});`,
      },
      { name: 'layout.html (nav)', lang: 'html', code: NAV_AUTH },
    ],
    expect: [
      [
        'Register a new user. You land on the home list without a full form-driven page reload from the server.',
        'Log out with the nav button, then log in again with the same user.',
        'A wrong password shows the error message under the form — the page does not flash white.',
        'In the Network tab, login/register/logout requests return JSON like `{"ok": true, "redirect": "/"}`.',
      ],
      [
        'یک کاربر تازه ثبت‌نام کنید. به فهرست خانه می‌رسید؛ صفحه با submit معمولی سرور رفرش کامل نمی‌شود.',
        'با دکمهٔ نوار بالا خارج شوید و دوباره با همان کاربر وارد شوید.',
        'رمز اشتباه پیام خطا را زیر فرم نشان می‌دهد؛ صفحه سفید چشمک نمی‌زند.',
        'در تب Network، درخواست‌های login/register/logout مثل `{"ok": true, "redirect": "/"}` JSON برمی‌گردانند.',
      ],
    ],
    stuck: [
      {
        problem: ['`405 Method Not Allowed` when logging out', 'خطای `405 Method Not Allowed` هنگام خروج'],
        fix: [
          'Logout only accepts POST. `common.js` must call `event.preventDefault()` and `postForm`, and the view needs `@require_POST`.',
          'خروج فقط POST را می‌پذیرد. `common.js` باید `event.preventDefault()` و `postForm` را صدا بزند و ویو به `@require_POST` نیاز دارد.',
        ],
      },
      {
        problem: ['`postForm is not defined` in login.js', 'در login.js خطای `postForm is not defined`'],
        fix: [
          '`common.js` must load before the page script. Check `layout.html` has the common.js `<script src>` above `{% block scripts %}`.',
          'فایل `common.js` باید قبل از اسکریپت صفحه بارگذاری شود. در `layout.html` تگ `<script src>` مربوط به common.js باید بالای `{% block scripts %}` باشد.',
        ],
      },
      {
        problem: ['My login page looks like the admin login.', 'صفحهٔ ورود من شبیه صفحهٔ ورود ادمین است.'],
        fix: [
          'Django did not find your template. Check the path `planner/templates/registration/login.html` and that `"planner"` is first in `INSTALLED_APPS`.',
          'جنگو قالب شما را پیدا نکرده. مسیر `planner/templates/registration/login.html` را بررسی کنید و مطمئن شوید `"planner"` اولین مورد `INSTALLED_APPS` است.',
        ],
      },
    ],
  },
  {
    group: 'pages',
    stage: 'pages',
    id: 'topics',
    yours: [
      ["Your version is the `{A}` list page: `/{a}s` lists the user’s `{A}` rows and has a form to add one.", "Make a `ModelForm` for `{A}` with only the fields the user types. Never put `owner` in the form; set it in the view with `form.instance.owner = request.user`.", "Add a nav link to this page, the same way “Topics” is added here."],
      ["نسخهٔ شما صفحهٔ فهرست `{A}` است: آدرس `/{a}s` ردیف‌های `{A}` کاربر را نشان می‌دهد و فرمی برای افزودن دارد.", "برای `{A}` یک `ModelForm` بسازید که فقط فیلدهایی را دارد که کاربر تایپ می‌کند. هرگز `owner` را در فرم نگذارید؛ در ویو با `form.instance.owner = request.user` تنظیمش کنید.", "لینک این صفحه را به نوار بالا اضافه کنید، همان‌طور که این‌جا «Topics» اضافه شد."],
    ],
    title: ['Page 3 · Topics: List and Add', 'صفحهٔ ۳ · موضوع‌ها: فهرست و افزودن'],
    lede: [
      'Users create their own topics here. The add form is handled by `topics.js` with `fetch` — the view returns JSON, then JavaScript reloads the list.',
      'کاربرها موضوع‌های خودشان را این‌جا می‌سازند. فرم افزودن را `topics.js` با `fetch` می‌فرستد؛ ویو JSON برمی‌گرداند و جاوااسکریپت فهرست را تازه می‌کند.',
    ],
    todo: [
      [
        'Update the imports, then add the `topics` view: GET renders HTML, POST returns JSON.',
        '`annotate(total=Sum(...))` adds a `total` number to each topic: the sum of its session minutes.',
        'Add the URL, create `topics.html` (no inline JS), and add `topics.js`.',
        'Add a "Topics" link to the nav.',
        '`@login_required` sends logged-out visitors to the login page you made in step {step:auth}.',
      ],
      [
        'importها را به‌روز کنید و ویوی `topics` را اضافه کنید: GET همان HTML را می‌دهد و POST با JSON جواب می‌دهد.',
        'عبارت `annotate(total=Sum(...))` به هر موضوع یک عدد `total` اضافه می‌کند: جمع دقیقه‌های جلسه‌هایش.',
        'آدرس را اضافه کنید، `topics.html` را بسازید (بدون JS توکار) و `topics.js` را بنویسید.',
        'لینک «Topics» را به نوار بالا اضافه کنید.',
        'دکوراتور `@login_required` بازدیدکنندهٔ واردنشده را به صفحهٔ ورودی که در گام {step:auth} ساختید می‌فرستد.',
      ],
    ],
    files: [
      {
        name: 'planner/views.py',
        lang: 'python',
        code: `# add to the imports at the top
from django.contrib.auth.decorators import login_required
from django.db.models import Sum
from django.http import JsonResponse
from django.shortcuts import render

from .models import Session, Topic

# ... index, login_view, logout_view, register stay here ...


@login_required
def topics(request):
    if request.method == "POST":
        name = request.POST.get("name", "").strip()
        if not name:
            return JsonResponse({"ok": False, "error": "Name is required."}, status=400)
        topic = Topic.objects.create(
            owner=request.user,
            name=name,
            color=request.POST.get("color", "#4f8cff"),
        )
        return JsonResponse({"ok": True, "id": topic.id, "name": topic.name, "color": topic.color})
    # total = sum of minutes of all sessions of each topic (None if no sessions)
    topic_list = request.user.topics.annotate(total=Sum("sessions__minutes")).order_by("name")
    return render(request, "planner/topics.html", {"topics": topic_list})`,
      },
      {
        name: 'planner/urls.py',
        lang: 'python',
        code: `urlpatterns = [
    path("", views.index, name="index"),
    path("login", views.login_view, name="login"),
    path("logout", views.logout_view, name="logout"),
    path("register", views.register, name="register"),
    path("topics", views.topics, name="topics"),
]`,
      },
      {
        name: 'templates/planner/topics.html',
        lang: 'html',
        code: `{% extends "planner/layout.html" %}
{% load static %}

{% block body %}
  <h2>My topics</h2>
  <form id="topic-form" action="{% url 'topics' %}" class="form form--inline">
    {% csrf_token %}
    <input name="name" placeholder="New topic, e.g. Math" maxlength="80" required>
    <input type="color" name="color" value="#4f8cff">
    <button type="submit">Add</button>
  </form>
  <p id="topic-error" class="form-error" hidden></p>

  <ul class="topics">
    {% for t in topics %}
      <li class="topic">
        <span><span class="dot" style="background: {{ t.color }}"></span> {{ t.name }}</span>
        <small>{{ t.total|default:0 }} min planned</small>
      </li>
    {% empty %}
      <li>No topics yet. Add your first one above.</li>
    {% endfor %}
  </ul>
{% endblock %}

{% block scripts %}
  <script src="{% static 'planner/topics.js' %}"></script>
{% endblock %}`,
      },
      {
        name: 'static/planner/topics.js',
        lang: 'js',
        code: `document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#topic-form");
  const errorEl = document.querySelector("#topic-error");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    errorEl.hidden = true;
    const { response, data } = await postForm(form);
    if (!response.ok) {
      errorEl.textContent = data.error || "Could not add the topic.";
      errorEl.hidden = false;
      return;
    }
    // simplest reliable refresh of the annotated totals: reload the page
    window.location.reload();
  });
});`,
      },
      { name: 'layout.html (nav)', lang: 'html', code: NAV_TOPICS },
    ],
    expect: [
      [
        'Logged in, the nav shows "Topics". The page lists your topics.',
        'Type "Math", pick a color, press Add: `topics.js` posts with fetch, then the list reloads with "0 min planned".',
        'In the Network tab the POST to `/topics` returns JSON like `{"ok": true, "name": "Math"}`.',
        'Log out and open `/topics`: Django sends you to the login page.',
      ],
      [
        'بعد از ورود، لینک «Topics» در نوار بالا هست و صفحه موضوع‌های شما را فهرست می‌کند.',
        'بنویسید «Math»، رنگی انتخاب کنید و Add را بزنید: `topics.js` با fetch می‌فرستد و فهرست با «0 min planned» تازه می‌شود.',
        'در تب Network، POST به `/topics` چیزی شبیه `{"ok": true, "name": "Math"}` برمی‌گرداند.',
        'خارج شوید و `/topics` را باز کنید: جنگو شما را به صفحهٔ ورود می‌برد.',
      ],
    ],
    stuck: [
      {
        problem: ["`NameError: name 'Sum' is not defined`", "`NameError: name 'Sum' is not defined`"],
        fix: [
          'You added the view but not the new imports. Replace the whole import block at the top of `views.py`.',
          'ویو را اضافه کرده‌اید اما importهای تازه را نه. کل بخش import بالای `views.py` را جایگزین کنید.',
        ],
      },
      {
        problem: ['Every topic says "None min planned".', 'کنار همهٔ موضوع‌ها نوشته «None min planned».'],
        fix: [
          'A topic with no sessions has `total = None`. The `|default:0` filter in the template shows 0 instead.',
          'موضوعی که جلسه ندارد مقدار `total = None` دارد. فیلتر `|default:0` در قالب به‌جایش ۰ نشان می‌دهد.',
        ],
      },
    ],
  },
  {
    group: 'pages',
    stage: 'pages',
    id: 'topic',
    yours: [
      ["`/{a}s/<int:{a}_id>` shows one `{A}` and its children with `{a}.{b}s.all()`.", "Always load it with `get_object_or_404({A}, pk={a}_id, owner=request.user)` so nobody can open another user’s rows.", "Add one computed number that fits your idea — a total, an average, a count, a next date — using `aggregate` or Python. Computed values are part of your complexity."],
      ["آدرس `/{a}s/<int:{a}_id>` یک `{A}` و فرزندانش را با `{a}.{b}s.all()` نشان می‌دهد.", "همیشه آن را با `get_object_or_404({A}, pk={a}_id, owner=request.user)` بخوانید تا کسی نتواند ردیف‌های کاربر دیگر را باز کند.", "یک عدد محاسبه‌شده که به ایده‌تان می‌خورد اضافه کنید: جمع، میانگین، تعداد یا تاریخ بعدی، با `aggregate` یا پایتون. مقدارهای محاسبه‌شده بخشی از پیچیدگی پروژه‌اند."],
    ],
    title: ['Page 4 · One Topic and Its Sessions', 'صفحهٔ ۴ · یک موضوع و جلسه‌هایش'],
    lede: [
      'A detail page takes an id from the URL. `get_object_or_404` with `owner=request.user` makes sure nobody can open another user\'s topic.',
      'صفحهٔ جزئیات یک شناسه (id) را از آدرس می‌گیرد. تابع `get_object_or_404` همراه با `owner=request.user` مطمئن می‌شود هیچ‌کس نتواند موضوع کاربر دیگری را باز کند.',
    ],
    todo: [
      [
        'Add `get_object_or_404` to the shortcuts import, then add the `topic_detail` view.',
        '`<int:topic_id>` in the URL takes the number from the address and passes it to the view.',
        '`aggregate(...)` returns one number for the whole list: the minutes already done.',
        'Create `templates/planner/topic.html`.',
        'Turn each topic name in `topics.html` into a link with `{% url "topic_detail" t.id %}`.',
      ],
      [
        '`get_object_or_404` را به import مربوط به shortcuts اضافه کنید، بعد ویوی `topic_detail` را بنویسید.',
        'بخش `<int:topic_id>` در آدرس، عدد را از URL برمی‌دارد و به ویو می‌دهد.',
        'متد `aggregate(...)` برای کل فهرست یک عدد برمی‌گرداند: دقیقه‌های انجام‌شده.',
        'فایل `templates/planner/topic.html` را بسازید.',
        'نام هر موضوع در `topics.html` را با `{% url "topic_detail" t.id %}` به لینک تبدیل کنید.',
      ],
    ],
    files: [
      {
        name: 'planner/views.py (add)',
        lang: 'python',
        code: `from django.shortcuts import get_object_or_404, redirect, render   # updated


@login_required
def topic_detail(request, topic_id):
    # owner=request.user: another user's topic id gives 404, not their data
    topic = get_object_or_404(Topic, pk=topic_id, owner=request.user)
    sessions = topic.sessions.all()
    # one number for the whole list; "or 0" when nothing is done yet
    done = sessions.filter(completed=True).aggregate(total=Sum("minutes"))["total"] or 0
    return render(request, "planner/topic.html", {
        "topic": topic,
        "sessions": sessions,
        "done_minutes": done,
    })`,
      },
      {
        name: 'planner/urls.py',
        lang: 'python',
        code: `urlpatterns = [
    path("", views.index, name="index"),
    path("register", views.register, name="register"),
    path("topics", views.topics, name="topics"),
    path("topics/<int:topic_id>", views.topic_detail, name="topic_detail"),
]`,
      },
      {
        name: 'templates/planner/topic.html',
        lang: 'html',
        code: `{% extends "planner/layout.html" %}

{% block body %}
  <h2><span class="dot" style="background: {{ topic.color }}"></span> {{ topic.name }}</h2>
  <p>{{ done_minutes }} minutes done · {{ sessions|length }} sessions</p>

  <ul class="sessions">
    {% for s in sessions %}
      <li class="session{% if s.completed %} is-done{% endif %}">
        <span class="session__text">{{ s.minutes }} min · {{ s.planned_for|date:"D d M, H:i" }}</span>
      </li>
    {% empty %}
      <li>No sessions for this topic yet.</li>
    {% endfor %}
  </ul>

  <p><a href="{% url 'topics' %}">← All topics</a></p>
{% endblock %}`,
      },
      {
        name: 'topics.html (the <li>)',
        lang: 'html',
        code: `<li class="topic">
  <span>
    <span class="dot" style="background: {{ t.color }}"></span>
    <a href="{% url 'topic_detail' t.id %}">{{ t.name }}</a>   <!-- now a link -->
  </span>
  <small>{{ t.total|default:0 }} min planned</small>
</li>`,
      },
    ],
    expect: [
      [
        'Click a topic name on `/topics`: you see its sessions and "0 minutes done".',
        'Mark a session completed in `/admin/` and reload: the minutes done go up.',
        'Change the number in the address to a topic of another user (or a number that does not exist): you get a 404.',
      ],
      [
        'در `/topics` روی نام یک موضوع کلیک کنید: جلسه‌هایش و «0 minutes done» را می‌بینید.',
        'در `/admin/` یک جلسه را completed کنید و صفحه را دوباره بار کنید: دقیقه‌های انجام‌شده بیشتر می‌شود.',
        'عدد داخل آدرس را به شناسهٔ موضوع کاربر دیگر (یا عددی که وجود ندارد) عوض کنید: خطای ۴۰۴ می‌گیرید.',
      ],
    ],
    stuck: [
      {
        problem: ["`TypeError: topic_detail() got an unexpected keyword argument 'id'`", "`TypeError: topic_detail() got an unexpected keyword argument 'id'`"],
        fix: [
          'The name inside `<int:...>` must equal the parameter name in the view. Here both are `topic_id`.',
          'نام داخل `<int:...>` باید با نام پارامتر ویو یکی باشد. این‌جا هر دو `topic_id` هستند.',
        ],
      },
      {
        problem: ['Why 404 and not "Permission denied"?', 'چرا ۴۰۴ و نه «دسترسی ندارید»؟'],
        fix: [
          'A 404 does not even tell the other user that the topic exists. That is the safer answer.',
          'خطای ۴۰۴ حتی وجود داشتن موضوع را هم به کاربر دیگر لو نمی‌دهد؛ پس پاسخ امن‌تری است.',
        ],
      },
    ],
  },
  {
    group: 'pages',
    stage: 'pages',
    id: 'newchild',
    yours: [
      ["Your version is `/{b}s/new`: a form for `{B}` submitted by its own `.js` file.", "Limit the `{a}` dropdown to the user’s own rows, like the topic `<select>` in the example.", "Pick the right input for each field: date inputs for dates, number inputs for counts, a checkbox for true/false."],
      ["نسخهٔ شما `/{b}s/new` است: فرمی برای `{B}` که فایل `.js` خودش آن را می‌فرستد.", "گزینه‌های منوی `{a}` را به ردیف‌های خود کاربر محدود کنید، مثل `<select>` موضوع در مثال.", "برای هر فیلد ورودی درست را انتخاب کنید: ورودی تاریخ برای تاریخ، ورودی عدد برای شمارش و چک‌باکس برای درست/نادرست."],
    ],
    title: ['Page 5 · New Session Form', 'صفحهٔ ۵ · فرم جلسهٔ جدید'],
    lede: [
      'The form is submitted by `session_form.js` with `fetch`. The view saves and returns JSON with a `redirect` — so a refresh never posts twice.',
      'فرم را `session_form.js` با `fetch` می‌فرستد. ویو ذخیره می‌کند و JSON با `redirect` برمی‌گرداند تا رفرش دوباره ذخیره نکند.',
    ],
    todo: [
      [
        'Add the two date imports and the `new_session` view (POST returns JSON).',
        'Add its URL and a "New session" link to the nav.',
        'Create `session_form.html` (HTML only) and `session_form.js`. The edit page reuses both.',
        'The topic list only contains the user’s own topics, and the view checks `owner` again — never trust form data.',
      ],
      [
        'دو import مربوط به تاریخ و ویوی `new_session` را اضافه کنید (POST با JSON جواب می‌دهد).',
        'آدرس آن و لینک «New session» را به نوار بالا اضافه کنید.',
        'فایل‌های `session_form.html` (فقط HTML) و `session_form.js` را بسازید. صفحهٔ ویرایش از هر دو دوباره استفاده می‌کند.',
        'فهرست موضوع‌های فرم فقط موضوع‌های خود کاربر است و ویو هم دوباره `owner` را بررسی می‌کند؛ هرگز به دادهٔ فرم اعتماد نکنید.',
      ],
    ],
    files: [
      {
        name: 'planner/views.py (add)',
        lang: 'python',
        code: `from django.utils import timezone                 # new imports
from django.utils.dateparse import parse_datetime


@login_required
def new_session(request):
    topics = request.user.topics.all()       # related_name="topics" from the model
    if request.method == "POST":
        # owner=request.user stops people from posting someone else's topic id
        topic = get_object_or_404(Topic, pk=request.POST["topic"], owner=request.user)
        # "2026-10-22T14:30" from the form -> a timezone-aware datetime
        planned = timezone.make_aware(parse_datetime(request.POST["planned_for"]))
        Session.objects.create(
            topic=topic,
            minutes=int(request.POST["minutes"]),
            planned_for=planned,
        )
        return JsonResponse({"ok": True, "redirect": "/"})
    return render(request, "planner/session_form.html", {"topics": topics})`,
      },
      {
        name: 'planner/urls.py',
        lang: 'python',
        code: `urlpatterns = [
    path("", views.index, name="index"),
    path("login", views.login_view, name="login"),
    path("logout", views.logout_view, name="logout"),
    path("register", views.register, name="register"),
    path("topics", views.topics, name="topics"),
    path("topics/<int:topic_id>", views.topic_detail, name="topic_detail"),
    path("sessions/new", views.new_session, name="new_session"),
]`,
      },
      {
        name: 'templates/planner/session_form.html',
        lang: 'html',
        code: `{% extends "planner/layout.html" %}
{% load static %}

{% block body %}
  <h2>{% if session %}Edit session{% else %}New session{% endif %}</h2>
  {% if not topics %}
    <p>You need a topic first. <a href="{% url 'topics' %}">Add one</a>.</p>
  {% endif %}

  <!-- action is filled for edit in the next step; new session posts to this page -->
  <form id="session-form" action="{% if session %}{% url 'edit_session' session.id %}{% else %}{% url 'new_session' %}{% endif %}" class="form">
    {% csrf_token %}
    <label>Topic
      <select name="topic" required>
        {% for t in topics %}
          <option value="{{ t.id }}" {% if session and t.id == session.topic_id %}selected{% endif %}>{{ t.name }}</option>
        {% endfor %}
      </select>
    </label>
    <label>Minutes
      <input type="number" name="minutes" value="{{ session.minutes|default:25 }}" min="5" max="240" required>
    </label>
    <label>When
      <!-- datetime-local needs the format 2026-10-22T14:30 -->
      <input type="datetime-local" name="planned_for"
             value="{{ session.planned_for|date:'Y-m-d\\TH:i' }}" required>
    </label>
    <button type="submit">Save</button>
  </form>
  <p id="session-error" class="form-error" hidden></p>

  {% if session %}
    <form id="delete-form" action="{% url 'delete_session' session.id %}">
      {% csrf_token %}
      <button type="submit" class="danger">Delete</button>
    </form>
  {% endif %}
{% endblock %}

{% block scripts %}
  <script src="{% static 'planner/session_form.js' %}"></script>
{% endblock %}`,
      },
      {
        name: 'static/planner/session_form.js',
        lang: 'js',
        code: `document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#session-form");
  const errorEl = document.querySelector("#session-error");
  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      errorEl.hidden = true;
      const { response, data } = await postForm(form);
      if (!response.ok) {
        errorEl.textContent = data.error || "Could not save.";
        errorEl.hidden = false;
        return;
      }
      window.location.href = data.redirect || "/";
    });
  }

  const del = document.querySelector("#delete-form");
  if (del) {
    del.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!confirm("Delete this session?")) return;
      const { response, data } = await postForm(del);
      if (!response.ok) {
        alert(data.error || "Could not delete.");
        return;
      }
      window.location.href = data.redirect || "/";
    });
  }
});`,
      },
      { name: 'layout.html (nav)', lang: 'html', code: NAV_FULL },
    ],
    expect: [
      [
        'Clicking "New session" opens the form, with your topics in the dropdown.',
        'Saving runs `session_form.js`: the Network tab shows JSON, then you land on the home list.',
        'Pressing refresh on the list does NOT add another copy.',
        'The topic page from step {step:topic} now shows the new session too.',
      ],
      [
        'کلیک روی «New session» فرم را باز می‌کند و موضوع‌های شما در فهرست کشویی هستند.',
        'ذخیره `session_form.js` را اجرا می‌کند: در تب Network پاسخ JSON است و بعد به فهرست خانه می‌روید.',
        'رفرش کردن فهرست، نسخهٔ دیگری اضافه نمی‌کند.',
        'صفحهٔ موضوع (گام {step:topic}) هم حالا جلسهٔ تازه را نشان می‌دهد.',
      ],
    ],
    stuck: [
      {
        problem: ["`MultiValueDictKeyError: 'topic'`", "`MultiValueDictKeyError: 'topic'`"],
        fix: [
          'The `name=""` in the HTML does not match `request.POST["..."]` in Python. They must be the same word.',
          'مقدار `name=""` در HTML با `request.POST["..."]` در پایتون یکی نیست. هر دو باید یک کلمه باشند.',
        ],
      },
      {
        problem: ['The dropdown is empty.', 'فهرست کشویی خالی است.'],
        fix: [
          'This user has no topics yet. Create one on `/topics` first — the page shows a link for that.',
          'این کاربر هنوز موضوعی ندارد. اول در `/topics` یکی بسازید؛ صفحه لینکش را نشان می‌دهد.',
        ],
      },
    ],
  },
  {
    group: 'pages',
    stage: 'pages',
    id: 'edit',
    yours: [
      ["Reuse one form template and one `.js` file for both create and edit.", "Delete must be a POST protected by `@require_POST`, handled by the same `session_form.js`, and it must check that the `{B}` belongs to `request.user`.", "Do the same for `{A}` if users should be able to rename or delete it."],
      ["برای ساخت و ویرایش یک قالب فرم و یک فایل `.js` مشترک به کار ببرید.", "حذف باید درخواست POST با `@require_POST` باشد، همان `session_form.js` آن را بفرستد، و بررسی کند که `{B}` مال `request.user` است.", "اگر کاربر باید بتواند `{A}` را تغییر نام دهد یا حذف کند، همین کار را برای آن هم انجام دهید."],
    ],
    title: ['Page 6 · Edit and Delete a Session', 'صفحهٔ ۶ · ویرایش و حذف جلسه'],
    lede: [
      'Edit reuses `session_form.html` and `session_form.js` with the old values filled in. Delete is a separate POST-only JSON view — never a plain link.',
      'ویرایش از همان `session_form.html` و `session_form.js` با مقدارهای قبلی استفاده می‌کند. حذف یک ویوی جدا، فقط با POST و JSON است؛ هرگز لینک ساده نباشد.',
    ],
    todo: [
      [
        'Add the `edit_session` and `delete_session` views (both return JSON on POST).',
        'Both find the session with `topic__owner=request.user`.',
        'Add the two URLs.',
        'The delete form and confirm dialog are already in `session_form.html` / `session_form.js` from the previous step.',
        'Add an "Edit" link to each row of `index.html`.',
      ],
      [
        'ویوهای `edit_session` و `delete_session` را اضافه کنید (هر دو روی POST با JSON جواب می‌دهند).',
        'هر دو، جلسه را با `topic__owner=request.user` پیدا می‌کنند.',
        'دو آدرس تازه را اضافه کنید.',
        'فرم حذف و تأیید از گام قبل در `session_form.html` / `session_form.js` هستند.',
        'به هر ردیف `index.html` لینک «Edit» اضافه کنید.',
      ],
    ],
    files: [
      {
        name: 'planner/views.py (add)',
        lang: 'python',
        code: `@login_required
def edit_session(request, session_id):
    session = get_object_or_404(Session, pk=session_id, topic__owner=request.user)
    topics = request.user.topics.all()
    if request.method == "POST":
        session.topic = get_object_or_404(Topic, pk=request.POST["topic"], owner=request.user)
        session.minutes = int(request.POST["minutes"])
        session.planned_for = timezone.make_aware(parse_datetime(request.POST["planned_for"]))
        session.save()                       # without save() nothing is stored
        return JsonResponse({"ok": True, "redirect": "/"})
    # same template + same JS as "new", but with session filled in
    return render(request, "planner/session_form.html", {"session": session, "topics": topics})


@login_required
@require_POST                                # GET (a link) gets 405, never deletes
def delete_session(request, session_id):
    session = get_object_or_404(Session, pk=session_id, topic__owner=request.user)
    session.delete()
    return JsonResponse({"ok": True, "redirect": "/"})`,
      },
      {
        name: 'planner/urls.py',
        lang: 'python',
        code: `urlpatterns = [
    path("", views.index, name="index"),
    path("login", views.login_view, name="login"),
    path("logout", views.logout_view, name="logout"),
    path("register", views.register, name="register"),
    path("topics", views.topics, name="topics"),
    path("topics/<int:topic_id>", views.topic_detail, name="topic_detail"),
    path("sessions/new", views.new_session, name="new_session"),
    path("sessions/<int:session_id>/edit", views.edit_session, name="edit_session"),
    path("sessions/<int:session_id>/delete", views.delete_session, name="delete_session"),
]`,
      },
      {
        name: 'index.html (the <li>)',
        lang: 'html',
        code: `<li class="session">
  <span class="session__text">
    <a href="{% url 'topic_detail' s.topic.id %}">{{ s.topic.name }}</a>
    · {{ s.minutes }} min · {{ s.planned_for|date:"D H:i" }}
  </span>
  <span class="session__actions">
    <a href="{% url 'edit_session' s.id %}">Edit</a>
  </span>
</li>`,
      },
    ],
    expect: [
      [
        'Each row on the home list has an "Edit" link and its topic name links to the topic page.',
        'The edit form opens with the old topic, minutes, and time already filled in.',
        'Save changes: `session_form.js` posts with fetch, then the list shows the new values.',
        'Delete asks "Delete this session?". Cancel keeps it; OK removes it via fetch.',
      ],
      [
        'هر ردیف فهرست خانه لینک «Edit» دارد و نام موضوعش به صفحهٔ آن موضوع لینک شده است.',
        'فرم ویرایش با موضوع، دقیقه و زمان قبلی پرشده باز می‌شود.',
        'ذخیره: `session_form.js` با fetch می‌فرستد و فهرست مقدارهای تازه را نشان می‌دهد.',
        'دکمهٔ Delete می‌پرسد «Delete this session?». با Cancel می‌ماند و با OK از طریق fetch حذف می‌شود.',
      ],
    ],
    stuck: [
      {
        problem: ['The time field is empty on the edit page.', 'فیلد زمان در صفحهٔ ویرایش خالی است.'],
        fix: [
          '`datetime-local` only accepts the format `2026-10-22T14:30`. Use the date filter exactly as written: `Y-m-d\\TH:i`.',
          'فیلد `datetime-local` فقط قالب `2026-10-22T14:30` را می‌پذیرد. فیلتر تاریخ را دقیقاً همان‌طور بنویسید: `Y-m-d\\TH:i`.',
        ],
      },
      {
        problem: ['The delete button does nothing.', 'دکمهٔ حذف کاری نمی‌کند.'],
        fix: [
          'Check `session_form.js` is loaded on the edit page (`{% block scripts %}`) and that `#delete-form` exists only when `session` is set.',
          'بررسی کنید `session_form.js` در صفحهٔ ویرایش بارگذاری شده (`{% block scripts %}`) و `#delete-form` فقط وقتی `session` هست وجود دارد.',
        ],
      },
    ],
  },
  {
    group: 'pages',
    stage: 'pages',
    type: 'trouble',
    title: ['Stuck on Pages', 'گیر در صفحه‌ها'],
    lede: [
      'Page errors show a yellow Django page. Read the title and the "Exception Value" line — they usually name the file and the problem.',
      'خطاهای صفحه یک صفحهٔ زرد جنگو نشان می‌دهند. عنوان و خط «Exception Value» را بخوانید؛ معمولاً نام فایل و مشکل را می‌گویند.',
    ],
    issues: [
      {
        error: 'Page not found (404)',
        why: [
          'No URL pattern matched. Django lists every pattern it tried at the bottom of the page.',
          'هیچ الگوی آدرسی جور نشده. جنگو همهٔ الگوهایی را که امتحان کرده پایین صفحه فهرست می‌کند.',
        ],
        fix: [
          'Compare the address bar with that list. Common causes: `include()` missing in `capstone/urls.py`, or a slash mismatch like `sessions/new/` vs `sessions/new`.',
          'نوار آدرس را با آن فهرست مقایسه کنید. علت‌های رایج: نبودن `include()` در `capstone/urls.py`، یا اختلاف اسلش مثل `sessions/new/` و `sessions/new`.',
        ],
        lang: 'python',
        code: `# capstone/urls.py — is this line there?
path("", include("planner.urls")),

# planner/urls.py — does the path match the address bar exactly?
path("sessions/new", views.new_session, name="new_session"),`,
      },
      {
        error: "NoReverseMatch: Reverse for 'new_session' not found",
        why: [
          'A template uses `{% url "new_session" %}` but no path has `name="new_session"` yet.',
          'قالبی از `{% url "new_session" %}` استفاده می‌کند، اما هنوز هیچ مسیری `name="new_session"` ندارد.',
        ],
        fix: [
          'Make the name in `urls.py` and in the template exactly the same, including underscores. Only add nav links once their page exists.',
          'نام در `urls.py` و در قالب را دقیقاً یکی کنید، حتی خط زیرها را. لینک‌های نوار بالا را فقط وقتی اضافه کنید که صفحه‌شان ساخته شده باشد.',
        ],
        code: `# planner/urls.py
path("sessions/new", views.new_session, name="new_session"),

<!-- template -->
<a href="{% url 'new_session' %}">New session</a>`,
      },
      {
        error: "NoReverseMatch: Reverse for 'topic_detail' with no arguments",
        why: [
          'The URL needs an id, but the template did not pass one.',
          'این آدرس به یک شناسه (id) نیاز دارد، اما قالب آن را نفرستاده.',
        ],
        fix: [
          'Give `{% url %}` the id after the name.',
          'شناسه را بعد از نام، به `{% url %}` بدهید.',
        ],
        lang: 'html',
        code: `<!-- wrong -->
<a href="{% url 'topic_detail' %}">{{ t.name }}</a>
<!-- right -->
<a href="{% url 'topic_detail' t.id %}">{{ t.name }}</a>`,
      },
      {
        error: 'Forbidden (403) CSRF verification failed',
        why: [
          'The POST is missing the CSRF token. With fetch you need `{% csrf_token %}` inside the form (FormData sends it) and usually the `X-CSRFToken` header from `common.js`.',
          'درخواست POST توکن CSRF ندارد. با fetch باید `{% csrf_token %}` داخل فرم باشد (FormData آن را می‌فرستد) و معمولاً هدر `X-CSRFToken` از `common.js` هم لازم است.',
        ],
        fix: [
          'Put `{% csrf_token %}` inside every form, and submit with `postForm` / `csrfHeaders` from `common.js` — never a bare `fetch` without the token.',
          'تگ `{% csrf_token %}` را داخل هر فرم بگذارید و با `postForm` / `csrfHeaders` از `common.js` بفرستید؛ هرگز `fetch` خالی بدون توکن نزنید.',
        ],
        lang: 'js',
        code: `// common.js
headers: { "X-CSRFToken": getCookie("csrftoken") },
body: new FormData(form),   // includes csrfmiddlewaretoken from {% csrf_token %}`,
      },
      {
        error: 'TemplateSyntaxError: Invalid block tag',
        why: [
          'A template tag is misspelled or not closed — for example `{% endfor %}` is missing, or `{% static %}` is used without `{% load static %}` at the top.',
          'یک تگ قالب اشتباه تایپ شده یا بسته نشده؛ مثلاً `{% endfor %}` جا افتاده، یا `{% static %}` بدون `{% load static %}` در بالای فایل آمده.',
        ],
        fix: [
          'Every `{% for %}` needs `{% endfor %}`, every `{% if %}` needs `{% endif %}`, every `{% block %}` needs `{% endblock %}`. Django shows the exact line.',
          'هر `{% for %}` یک `{% endfor %}` می‌خواهد، هر `{% if %}` یک `{% endif %}` و هر `{% block %}` یک `{% endblock %}`. جنگو خط دقیق را نشان می‌دهد.',
        ],
        lang: 'html',
        code: `{% for s in sessions %}
  ...
{% empty %}
  ...
{% endfor %}      <!-- easy to forget -->`,
      },
      {
        error: 'The page loads but shows nothing from the database',
        why: [
          'The view did not pass the data, the template uses a different name, or you are logged out.',
          'ویو داده را نفرستاده، قالب از نام دیگری استفاده می‌کند، یا وارد نشده‌اید.',
        ],
        fix: [
          'The key in the context dictionary must match the name in the template.',
          'کلید دیکشنری context باید با نامی که در قالب استفاده می‌کنید یکی باشد.',
        ],
        code: `# views.py
return render(request, "planner/index.html", {"sessions": sessions})

<!-- index.html: same word -->
{% for s in sessions %}`,
      },
    ],
  },

  // ── JavaScript ───────────────────────────────────────────────────────────
  {
    group: 'js',
    stage: 'js',
    id: 'loadjs',
    yours: [
      ["Put shared helpers in `{slug}/static/{slug}/common.js`.", "Each page that needs JavaScript gets its own file, loaded only on that page with `{% block scripts %}`.", "Test with one `console.log` in `common.js` first, exactly like the example."],
      ["کمک‌های مشترک را در `{slug}/static/{slug}/common.js` بگذارید.", "هر صفحه‌ای که جاوااسکریپت لازم دارد فایل خودش را دارد و فقط در همان صفحه با `{% block scripts %}` بارگذاری می‌شود.", "اول با یک `console.log` در `common.js` آزمایش کنید، دقیقاً مثل مثال."],
    ],
    title: ['Load Your JavaScript Files', 'فایل‌های جاوااسکریپت را بارگذاری کنید'],
    lede: [
      'Static files live in `planner/static/planner/`. `layout.html` already loads `common.js`. Create that shared file now — page-specific files (`login.js`, `topics.js`, …) stay next to it.',
      'فایل‌های استاتیک در `planner/static/planner/` هستند. `layout.html` از قبل `common.js` را بارگذاری می‌کند. همین فایل مشترک را حالا بسازید؛ فایل‌های هر صفحه (`login.js`، `topics.js` و…) کنارش می‌مانند.',
    ],
    todo: [
      [
        'Create the folders `planner/static/planner/` — again "planner" twice.',
        'Create `common.js` with the helpers (and logout handler) on the right.',
        'Create an empty `styles.css` next to it (we fill it in step {step:mobile}).',
        'Restart runserver so Django notices the new static folder.',
        'Open any page, press `F12`, and check the Console.',
      ],
      [
        'پوشه‌های `planner/static/planner/` را بسازید؛ باز هم دو بار planner.',
        'فایل `common.js` را با کمک‌ها (و هندلر خروج) سمت مقابل بسازید.',
        'کنارش یک `styles.css` خالی بسازید (در گام {step:mobile} پرش می‌کنیم).',
        'سرور را دوباره اجرا کنید تا جنگو پوشهٔ استاتیک تازه را ببیند.',
        'هر صفحه‌ای را باز کنید، `F12` را بزنید و Console را ببینید.',
      ],
    ],
    files: [
      {
        name: 'static/planner/common.js',
        lang: 'js',
        code: `// shared on every page — do NOT put this code inside HTML templates

function getCookie(name) {
  for (const part of document.cookie.split("; ")) {
    const [key, value] = part.split("=");
    if (key === name) return decodeURIComponent(value);
  }
  return null;
}

function csrfHeaders() {
  return { "X-CSRFToken": getCookie("csrftoken") };
}

async function postForm(form) {
  const response = await fetch(form.getAttribute("action") || window.location.pathname, {
    method: "POST",
    headers: csrfHeaders(),
    body: new FormData(form),
    credentials: "same-origin",
  });
  const data = await response.json().catch(() => ({}));
  return { response, data };
}

document.addEventListener("DOMContentLoaded", () => {
  console.log("common.js loaded");
  const logout = document.querySelector("#logout-form");
  if (!logout) return;
  logout.addEventListener("submit", async (event) => {
    event.preventDefault();
    const { response, data } = await postForm(logout);
    if (!response.ok) {
      alert(data.error || "Could not log out.");
      return;
    }
    window.location.href = data.redirect || "/";
  });
});`,
      },
      {
        name: 'layout.html (already there)',
        lang: 'html',
        code: `{% load static %}                     <!-- first line of the file -->
...
    <script src="{% static 'planner/common.js' %}"></script>
    {% block scripts %}{% endblock %}  <!-- each page adds its own <script src> here -->
  </body>`,
      },
    ],
    expect: [
      [
        'The Console shows `common.js loaded`.',
        'In the Network tab, `common.js` has status 200.',
        '`styles.css` also shows 200 instead of 404.',
        'You never paste JavaScript into a template — only `<script src="{% static ... %}">`.',
      ],
      [
        'تب Console عبارت `common.js loaded` را نشان می‌دهد.',
        'در تب Network وضعیت `common.js` برابر 200 است.',
        'وضعیت `styles.css` هم به‌جای 404، حالا 200 است.',
        'هرگز جاوااسکریپت را داخل قالب نمی‌چسبانید؛ فقط `<script src="{% static ... %}">`.',
      ],
    ],
    expectCode: {
      name: 'folders you should have',
      lang: 'bash',
      code: `planner/
├── static/
│   └── planner/          # planner twice, like templates
│       ├── common.js     # shared helpers + logout
│       ├── login.js
│       ├── register.js
│       ├── topics.js
│       ├── session_form.js
│       ├── index.js      # Done button (next step)
│       └── styles.css
└── templates/
    └── planner/
        └── layout.html`,
    },
    stuck: [
      {
        problem: ['I changed a `.js` file but the browser runs the old code.', 'فایل `.js` را عوض کردم اما مرورگر هنوز کد قدیمی را اجرا می‌کند.'],
        fix: [
          'The browser cached the old file. Hard refresh with `Ctrl+Shift+R` (`Cmd+Shift+R` on Mac).',
          'مرورگر نسخهٔ قدیمی را در حافظه نگه داشته. با `Ctrl+Shift+R` (در مک `Cmd+Shift+R`) رفرش کامل کنید.',
        ],
      },
      {
        problem: ['The Console is empty.', 'تب Console خالی است.'],
        fix: [
          'Check the Network tab for `common.js`. If it is 404, the folder path is wrong — see "Stuck on JavaScript".',
          'در تب Network دنبال `common.js` بگردید. اگر 404 است، مسیر پوشه اشتباه است؛ اسلاید «گیر در جاوااسکریپت» را ببینید.',
        ],
      },
    ],
  },
  {
    group: 'js',
    stage: 'js',
    id: 'toggle',
    yours: [
      ["Your API view does this: {js}. It accepts a POST, changes one `{B}`, and returns a `JsonResponse`.", "Put the fetch code in a page-specific file (like `index.js`), not inside the HTML.", "Your extra feature ({extra}) is a good second piece of JavaScript: a chart, a timer, a filter, or a live total."],
      ["ویوی API شما این کار را می‌کند: {js}. یک POST می‌گیرد، یک `{B}` را تغییر می‌دهد و `JsonResponse` برمی‌گرداند.", "کد fetch را در فایل مخصوص همان صفحه بگذارید (مثل `index.js`)، نه داخل HTML.", "قابلیت اضافهٔ شما ({extra}) بخش دوم خوبی برای جاوااسکریپت است: نمودار، تایمر، فیلتر یا جمع زنده."],
    ],
    title: ['Mark Done Without Reloading (fetch)', 'تکمیل جلسه بدون رفرش (fetch)'],
    lede: [
      'Same pattern as the forms: a button calls `fetch`, Django answers with JSON, and `index.js` updates the page — no reload.',
      'همان الگوی فرم‌ها: دکمه `fetch` می‌زند، جنگو JSON برمی‌گرداند و `index.js` صفحه را بدون رفرش به‌روز می‌کند.',
    ],
    todo: [
      [
        'Add the `toggle_session` view. It returns JSON, not HTML.',
        'Add its URL.',
        'Add `@ensure_csrf_cookie` above `index` so the `csrftoken` cookie exists for the Done button (no form on that click).',
        'Change the `<li>` in `index.html`: add `data-id` and a Done button.',
        'Create `index.js` and load it only on the home page with `{% block scripts %}`.',
      ],
      [
        'ویوی `toggle_session` را اضافه کنید. این ویو JSON برمی‌گرداند، نه HTML.',
        'آدرسش را اضافه کنید.',
        'دکوراتور `@ensure_csrf_cookie` را بالای `index` بگذارید تا کوکی `csrftoken` برای دکمهٔ Done موجود باشد (این کلیک فرم ندارد).',
        'تگ `<li>` در `index.html` را عوض کنید: `data-id` و یک دکمهٔ Done اضافه کنید.',
        'فایل `index.js` را بسازید و فقط در صفحهٔ خانه با `{% block scripts %}` بارگذاری کنید.',
      ],
    ],
    files: [
      {
        name: 'planner/views.py (add)',
        lang: 'python',
        code: `from django.views.decorators.csrf import ensure_csrf_cookie   # new import


@ensure_csrf_cookie          # add this line above your existing index view
def index(request):
    ...


@login_required
@require_POST                # GET requests get 405
def toggle_session(request, session_id):
    # topic__owner=request.user: users can only change their own sessions
    session = get_object_or_404(Session, pk=session_id, topic__owner=request.user)
    session.completed = not session.completed
    session.save()
    return JsonResponse({"id": session.id, "completed": session.completed})`,
      },
      {
        name: 'planner/urls.py (final)',
        lang: 'python',
        code: `urlpatterns = [
    path("", views.index, name="index"),
    path("login", views.login_view, name="login"),
    path("logout", views.logout_view, name="logout"),
    path("register", views.register, name="register"),
    path("topics", views.topics, name="topics"),
    path("topics/<int:topic_id>", views.topic_detail, name="topic_detail"),
    path("sessions/new", views.new_session, name="new_session"),
    path("sessions/<int:session_id>/edit", views.edit_session, name="edit_session"),
    path("sessions/<int:session_id>/delete", views.delete_session, name="delete_session"),
    path("sessions/<int:session_id>/toggle", views.toggle_session, name="toggle_session"),
]`,
      },
      {
        name: 'templates/planner/index.html',
        lang: 'html',
        code: `{% extends "planner/layout.html" %}
{% load static %}

{% block body %}
  <div class="board">
    <section>
      <h2>My sessions</h2>
      <ul class="sessions">
        {% for s in sessions %}
          <li class="session{% if s.completed %} is-done{% endif %}" data-id="{{ s.id }}">
            <span class="session__text">
              <a href="{% url 'topic_detail' s.topic.id %}">{{ s.topic.name }}</a>
              · {{ s.minutes }} min · {{ s.planned_for|date:"D H:i" }}
            </span>
            <span class="session__actions">
              <a href="{% url 'edit_session' s.id %}">Edit</a>
              <button type="button" class="toggle">
                {% if s.completed %}Undo{% else %}Done{% endif %}
              </button>
            </span>
          </li>
        {% empty %}
          <li>No sessions yet.</li>
        {% endfor %}
      </ul>
    </section>
  </div>
{% endblock %}

{% block scripts %}
  <script src="{% static 'planner/index.js' %}"></script>
{% endblock %}`,
      },
      {
        name: 'static/planner/index.js',
        lang: 'js',
        code: `// home page only — uses getCookie / csrfHeaders from common.js

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".session .toggle").forEach((button) => {
    button.addEventListener("click", async () => {
      const row = button.closest(".session");
      const response = await fetch("/sessions/" + row.dataset.id + "/toggle", {
        method: "POST",
        headers: csrfHeaders(),
      });
      if (!response.ok) {
        alert("Could not save (status " + response.status + ")");
        return;
      }
      const data = await response.json();             // {"id": 3, "completed": true}
      row.classList.toggle("is-done", data.completed);
      button.textContent = data.completed ? "Undo" : "Done";
    });
  });
});`,
      },
    ],
    expect: [
      [
        'Click "Done": the button changes to "Undo", the text is crossed out, and the page does NOT reload.',
        'Refresh the page: the session is still done — it was saved in the database.',
        'Open its topic page: "minutes done" went up.',
        'In the Network tab, the toggle request has status 200 and its Response is JSON.',
      ],
      [
        'روی «Done» کلیک کنید: دکمه «Undo» می‌شود، متن خط می‌خورد و صفحه رفرش نمی‌شود.',
        'صفحه را رفرش کنید: جلسه همچنان انجام‌شده است؛ یعنی در پایگاه داده ذخیره شده.',
        'صفحهٔ موضوعش را باز کنید: «minutes done» بیشتر شده.',
        'در تب Network، درخواست toggle وضعیت 200 دارد و پاسخش (Response) از نوع JSON است.',
      ],
    ],
    expectCode: {
      name: 'Network tab → toggle → Response',
      lang: 'js',
      code: `{"id": 3, "completed": true}`,
    },
    stuck: [
      {
        problem: ['Nothing happens when I click.', 'با کلیک هیچ اتفاقی نمی‌افتد.'],
        fix: [
          'Open the Console: a red error there names the line. Also check `index.js` is loaded on the home page and the button has `class="toggle"`.',
          'تب Console را باز کنید؛ خطای قرمز آن‌جا شمارهٔ خط را می‌گوید. همچنین بررسی کنید `index.js` در صفحهٔ خانه بارگذاری شده و دکمه `class="toggle"` دارد.',
        ],
      },
      {
        problem: ['It works, but after a refresh the old state comes back.', 'کار می‌کند، اما بعد از رفرش وضعیت قبلی برمی‌گردد.'],
        fix: [
          'The view did not call `session.save()`. Without `save()` the change is never written to the database.',
          'ویو `session.save()` را صدا نزده. بدون `save()` تغییر هیچ‌وقت در پایگاه داده نوشته نمی‌شود.',
        ],
      },
    ],
  },
  {
    group: 'js',
    stage: 'js',
    type: 'trouble',
    title: ['Stuck on JavaScript', 'گیر در جاوااسکریپت'],
    lede: [
      'Keep DevTools open (F12) while you work. The Console shows JavaScript errors; the Network tab shows what the server answered.',
      'هنگام کار DevTools را باز نگه دارید (F12). تب Console خطاهای جاوااسکریپت را نشان می‌دهد و تب Network پاسخ سرور را.',
    ],
    issues: [
      {
        error: 'GET /static/planner/common.js 404',
        why: [
          'The file is not where Django looks, or runserver started before the static folder existed.',
          'فایل جایی نیست که جنگو دنبالش می‌گردد، یا runserver پیش از ساخته شدن پوشهٔ استاتیک اجرا شده.',
        ],
        fix: [
          'The path must be `planner/static/planner/common.js` (and the same folder for `login.js`, `topics.js`, …). The template needs `{% load static %}`, then restart runserver.',
          'مسیر باید `planner/static/planner/common.js` باشد (و همان پوشه برای `login.js`، `topics.js` و…). قالب به `{% load static %}` نیاز دارد؛ بعد runserver را دوباره اجرا کنید.',
        ],
        code: `planner/static/planner/common.js      # correct
planner/static/planner.js             # wrong: missing inner planner/
planner/statics/planner/common.js     # wrong: "statics"

{% load static %}                     # first line of layout.html`,
      },
      {
        error: "TypeError: Cannot read properties of null (reading 'addEventListener')",
        why: [
          '`querySelector` found nothing: the script ran before the HTML existed, or the selector has a typo.',
          'متد `querySelector` چیزی پیدا نکرده: اسکریپت پیش از ساخته شدن HTML اجرا شده یا selector اشتباه تایپ شده.',
        ],
        fix: [
          'Load the file with `<script src>` in `{% block scripts %}` (not inline code). Wrap logic in `DOMContentLoaded`. Check class names match exactly.',
          'فایل را با `<script src>` داخل `{% block scripts %}` بارگذاری کنید (نه کد توکار). منطق را داخل `DOMContentLoaded` بگذارید. نام کلاس‌ها را دقیق مقایسه کنید.',
        ],
        lang: 'js',
        code: `document.addEventListener("DOMContentLoaded", () => {
  // ".session .toggle" must match class="session" and class="toggle"
  console.log(document.querySelectorAll(".session .toggle").length);
});`,
      },
      {
        error: 'POST /sessions/3/toggle 403 (Forbidden)',
        why: [
          'Django did not get a valid CSRF token: either the header is missing, or the `csrftoken` cookie was never set.',
          'جنگو توکن CSRF معتبر دریافت نکرده: یا هدر فرستاده نشده، یا کوکی `csrftoken` اصلاً ساخته نشده.',
        ],
        fix: [
          'Send the `X-CSRFToken` header and add `@ensure_csrf_cookie` to the view that renders the page. Check the cookie in the Console.',
          'هدر `X-CSRFToken` را بفرستید و `@ensure_csrf_cookie` را به ویوی آن صفحه اضافه کنید. کوکی را در Console بررسی کنید.',
        ],
        lang: 'js',
        code: `// in the Console:
document.cookie              // should contain "csrftoken=..."

// in fetch:
headers: { "X-CSRFToken": getCookie("csrftoken") },`,
      },
      {
        error: "SyntaxError: Unexpected token '<', \"<!DOCTYPE \"... is not valid JSON",
        why: [
          'The server answered with an HTML page, not JSON — usually a Django error page, or the login page because you were logged out.',
          'سرور به‌جای JSON یک صفحهٔ HTML فرستاده؛ معمولاً صفحهٔ خطای جنگو، یا صفحهٔ ورود چون وارد نبوده‌اید.',
        ],
        fix: [
          'Network tab → click the request → Response. Read that HTML: it shows the real error. Fix it in `views.py`.',
          'تب Network ← روی درخواست کلیک کنید ← Response. آن HTML را بخوانید؛ خطای واقعی را نشان می‌دهد. همان را در `views.py` درست کنید.',
        ],
        lang: 'python',
        code: `# the view must end with JsonResponse, not render:
return JsonResponse({"id": session.id, "completed": session.completed})`,
      },
      {
        error: 'POST ... 405 (Method Not Allowed)',
        why: [
          '`@require_POST` rejected the request because fetch sent GET (the default).',
          'دکوراتور `@require_POST` درخواست را رد کرده، چون fetch به‌طور پیش‌فرض GET فرستاده.',
        ],
        fix: ['Add `method: "POST"` to the fetch options.', 'گزینهٔ `method: "POST"` را به fetch اضافه کنید.'],
        lang: 'js',
        code: `fetch(url, {
  method: "POST",
  headers: { "X-CSRFToken": getCookie("csrftoken") },
});`,
      },
    ],
  },

  // ── Finish: mobile, README, Git, submit ──────────────────────────────────
  {
    group: 'finish',
    stage: 'mobile',
    id: 'mobile',
    yours: [
      ["Open each page of {app} at 375px in DevTools and write down what breaks.", "Tables and wide rows usually break first. Stack them into a column inside `@media (max-width: 600px)`.", "Buttons for your JavaScript action must be big enough to tap with a thumb."],
      ["همهٔ صفحه‌های {app} را در DevTools با عرض ۳۷۵ پیکسل باز کنید و هر چه به‌هم ریخت را یادداشت کنید.", "معمولاً جدول‌ها و ردیف‌های پهن اول خراب می‌شوند. داخل `@media (max-width: 600px)` آن‌ها را زیر هم بچینید.", "دکمه‌های کار جاوااسکریپتی باید آن‌قدر بزرگ باشند که با انگشت شست زده شوند."],
    ],
    title: ['Make Every Page Work on a Phone', 'همهٔ صفحه‌ها روی گوشی'],
    lede: [
      'Mobile-responsive means the layout changes on small screens. One viewport line and one `@media` rule cover every page of this app.',
      'واکنش‌گرا یعنی چیدمان روی صفحه‌های کوچک تغییر کند. یک خط viewport و یک قاعدهٔ `@media` برای همهٔ صفحه‌های این اپ کافی است.',
    ],
    todo: [
      [
        'Check `layout.html` has the viewport `<meta>` line (added in step {step:layout}).',
        'Fill `planner/static/planner/styles.css` with the code on the right.',
        'Above 600px: list and summary sit side by side. Below 600px: they stack.',
        'Open DevTools, press `Ctrl+Shift+M` (`Cmd+Shift+M` on Mac), and choose a 375px phone such as iPhone SE.',
        'Try every page: home, topics, one topic, new session, edit, login, register.',
      ],
      [
        'بررسی کنید خط `<meta>` مربوط به viewport در `layout.html` باشد (در گام {step:layout} اضافه شد).',
        'فایل `planner/static/planner/styles.css` را با کد سمت مقابل پر کنید.',
        'در عرض بیشتر از ۶۰۰ پیکسل، فهرست و خلاصه کنار هم‌اند؛ کمتر از آن، زیر هم قرار می‌گیرند.',
        'DevTools را باز کنید، `Ctrl+Shift+M` (در مک `Cmd+Shift+M`) را بزنید و گوشی ۳۷۵ پیکسلی مثل iPhone SE را انتخاب کنید.',
        'همهٔ صفحه‌ها را امتحان کنید: خانه، موضوع‌ها، یک موضوع، جلسهٔ جدید، ویرایش، ورود و ثبت‌نام.',
      ],
    ],
    files: [
      {
        name: 'planner/static/planner/styles.css',
        lang: 'css',
        code: `* { box-sizing: border-box; }          /* padding stays inside widths */
body { margin: 0; font-family: system-ui, sans-serif; line-height: 1.5; }
img { max-width: 100%; }                  /* images never overflow */

.container { max-width: 960px; margin: 0 auto; padding: 1rem; }
.nav { display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; }
.nav .brand { font-weight: 700; margin-inline-end: auto; }
.nav form { margin: 0; }

.board { display: grid; grid-template-columns: 2fr 1fr; gap: 1rem; }
.sessions, .topics { list-style: none; padding: 0; display: grid; gap: 0.5rem; }
.session, .topic {
  display: flex; justify-content: space-between; align-items: center; gap: 0.75rem;
  padding: 0.75rem; border: 1px solid #ddd; border-radius: 8px;
}
.session.is-done .session__text { text-decoration: line-through; opacity: 0.6; }
.session__actions { display: flex; gap: 0.5rem; align-items: center; }
.dot { display: inline-block; width: 0.75rem; height: 0.75rem; border-radius: 50%; }

.form { display: grid; gap: 0.75rem; max-width: 420px; }
.form label { display: grid; gap: 0.25rem; }
.form--inline { display: flex; flex-wrap: wrap; max-width: none; }
input, select, button { font: inherit; padding: 0.5rem; }
.danger { background: #c0392b; color: white; border: 0; border-radius: 6px; }

/* phones */
@media (max-width: 600px) {
  .board { grid-template-columns: 1fr; }               /* stack the columns */
  .session, .topic { flex-direction: column; align-items: stretch; }
  .session__actions { justify-content: space-between; }
  .form--inline > * { flex: 1 1 100%; }                /* one field per line */
  button { width: 100%; }                              /* easy to tap */
}`,
      },
    ],
    expect: [
      [
        'At 375px no page scrolls sideways.',
        'On the home page the summary moves below the list, and buttons are full width.',
        'On `/topics` the add form puts each field on its own line.',
        'Text is readable without zooming.',
      ],
      [
        'در عرض ۳۷۵ پیکسل، هیچ صفحه‌ای اسکرول افقی ندارد.',
        'در صفحهٔ خانه، خلاصه زیر فهرست می‌رود و دکمه‌ها تمام‌عرض می‌شوند.',
        'در `/topics` هر فیلد فرم افزودن در یک خط جدا قرار می‌گیرد.',
        'متن بدون بزرگ‌نمایی خواناست.',
      ],
    ],
    stuck: [
      {
        problem: ['On my real phone the page looks tiny.', 'روی گوشی واقعی صفحه خیلی ریز است.'],
        fix: [
          'The viewport `<meta>` line is missing or misspelled. Without it, phones pretend to be a 980px desktop.',
          'خط `<meta>` مربوط به viewport جا افتاده یا اشتباه تایپ شده. بدون آن، گوشی وانمود می‌کند نمایشگر دسکتاپ ۹۸۰ پیکسلی است.',
        ],
      },
      {
        problem: ['The page scrolls sideways.', 'صفحه اسکرول افقی دارد.'],
        fix: [
          'Something has a fixed width like `width: 800px`, or a long word or image. Use `max-width` and percentages instead.',
          'چیزی عرض ثابت دارد، مثل `width: 800px`، یا کلمه یا تصویر خیلی پهن است. به‌جایش از `max-width` و درصد استفاده کنید.',
        ],
      },
      {
        problem: ['My CSS changes do not show.', 'تغییرات CSS دیده نمی‌شود.'],
        fix: [
          'Hard refresh with `Ctrl+Shift+R`. If `styles.css` is 404 in the Network tab, check the static folder path.',
          'با `Ctrl+Shift+R` رفرش کامل کنید. اگر `styles.css` در تب Network خطای 404 دارد، مسیر پوشهٔ استاتیک را بررسی کنید.',
        ],
      },
    ],
  },
  {
    group: 'finish',
    stage: 'readme',
    id: 'readme',
    yours: [
      ["The right side is your README outline, generated from your plan. Replace every line with full sentences in your own words.", "Distinctiveness: say why {app} is not a social network or a shop, and how it differs from the closest course project.", "Complexity: list real things — your models and how they relate, the API behind “{js}”, computed values, and {extra}.", "List every file you created with one line about what it does.", "Write the README in English: the staff who grade it read English."],
      ["سمت مقابل طرح کلی README شماست که از روی طرح پروژه ساخته شده. هر خط را با جمله‌های کامل و به زبان خودتان جایگزین کنید.", "Distinctiveness: توضیح دهید چرا {app} شبکهٔ اجتماعی یا فروشگاه نیست و با نزدیک‌ترین پروژهٔ درس چه فرقی دارد.", "Complexity: چیزهای واقعی را بنویسید؛ مدل‌ها و رابطه‌هایشان، API پشت «{js}»، مقدارهای محاسبه‌شده و {extra}.", "همهٔ فایل‌هایی را که ساخته‌اید با یک خط توضیح دربارهٔ کارشان فهرست کنید.", "README را به انگلیسی بنویسید؛ داورانی که نمره می‌دهند انگلیسی می‌خوانند."],
    ],
    yoursCode: 'readme',
    title: ['Write the README', 'README را بنویسید'],
    lede: [
      'The README is the most common reason Capstones fail. Plan for 1,000–1,500 words. "It is different and it was complex" is not enough.',
      'README رایج‌ترین دلیل رد شدن پروژهٔ نهایی است. برای ۱۰۰۰ تا ۱۵۰۰ کلمه وقت بگذارید. جملهٔ «متفاوت است و سخت بود» به هیچ وجه کافی نیست.',
    ],
    todo: [
      [
        'Create `README.md` next to `manage.py`, at the top of the project.',
        'Use the exact heading `Distinctiveness and Complexity` and write several paragraphs under it.',
        'Distinctiveness: name the closest course project and explain, with features, why yours is different.',
        'Complexity: describe what was hard — models and relationships, every page, JavaScript with fetch, permissions, the mobile layout, your own feature.',
        'List every file YOU created or changed, with one or two sentences each.',
        'Write "How to run" so a stranger can start it. Then run `pip freeze > requirements.txt`.',
        'AI may help with the wording of the README — the only place the course allows it.',
      ],
      [
        'فایل `README.md` را کنار `manage.py`، در بالاترین سطح پروژه بسازید.',
        'دقیقاً عنوان `Distinctiveness and Complexity` را به کار ببرید و زیرش چند پاراگراف بنویسید.',
        'تمایز: نزدیک‌ترین پروژهٔ درس را نام ببرید و با ذکر قابلیت‌ها توضیح دهید چرا پروژهٔ شما فرق دارد.',
        'پیچیدگی: بنویسید چه چیزهایی سخت بود؛ مدل‌ها و رابطه‌ها، همهٔ صفحه‌ها، جاوااسکریپت با fetch، کنترل دسترسی، چیدمان موبایل و قابلیت خودتان.',
        'همهٔ فایل‌هایی را که خودتان ساختید یا تغییر دادید، با یکی دو جمله توضیح فهرست کنید.',
        'بخش «How to run» را طوری بنویسید که یک غریبه بتواند اجرایش کند. بعد `pip freeze > requirements.txt` را بزنید.',
        'هوش مصنوعی می‌تواند در نگارش README کمک کند؛ تنها جایی که درس اجازه می‌دهد.',
      ],
    ],
    files: [
      {
        name: 'README.md',
        lang: 'text',
        code: `# Study Planner

One paragraph: what the app does and who it is for.

## Distinctiveness and Complexity

Paragraph 1 — Not a social network or a store: users plan private
study sessions; there is no feed, no followers, no buying.

Paragraph 2 — Closest course project and why this is different
(e.g. Mail lists items; this app plans time and tracks completion).

Paragraph 3 — Models: Topic belongs to a User, Session belongs to a
Topic; every query is filtered by owner so users only see their data.

Paragraph 4 — Pages: home list, topics with totals (annotate/Sum),
topic detail, new/edit/delete with ownership checks.

Paragraph 5 — JavaScript: sessions are marked done with fetch and a
JSON API, with CSRF protection, without reloading the page.

Paragraph 6 — Mobile: grid layout that stacks below 600px; tested
at 375px on every page.

Paragraph 7 — Your own feature, and the hardest problem you solved.

## Files

- \`planner/models.py\` — Topic and Session models ...
- \`planner/views.py\` — index, register, topics, topic_detail,
  new_session, edit_session, delete_session, toggle_session ...
- \`planner/urls.py\` — every route of the app ...
- \`planner/templates/planner/layout.html\` — shared nav and page frame
- \`planner/templates/planner/index.html\` — home list ...
- \`planner/templates/planner/topics.html\` — ...
- \`planner/templates/planner/topic.html\` — ...
- \`planner/templates/planner/session_form.html\` — new and edit ...
- \`planner/templates/registration/login.html\`, \`register.html\` — ...
- \`planner/static/planner/common.js\` + per-page \`.js\` files — ...
- \`planner/static/planner/styles.css\` — ...

## How to run

1. python3 -m venv venv && source venv/bin/activate
2. pip install -r requirements.txt
3. python manage.py migrate
4. python manage.py runserver
5. Open http://127.0.0.1:8000/, register, then add topics

## Additional information

Anything staff should know (test accounts, known limits).`,
      },
      {
        name: 'terminal',
        lang: 'bash',
        code: `# list the packages in your venv into requirements.txt
pip freeze > requirements.txt

# check the result — at least Django should be there
cat requirements.txt
# asgiref==3.x
# Django==5.x
# sqlparse==0.x

# count the words in your README
wc -w README.md`,
      },
    ],
    expect: [
      [
        '`README.md` is at the top level, next to `manage.py`.',
        'It has a heading named exactly `Distinctiveness and Complexity` with several paragraphs.',
        'Every file you created is listed with a description.',
        '`wc -w` shows roughly 1,000 words or more.',
        '`requirements.txt` includes Django.',
      ],
      [
        'فایل `README.md` در بالاترین سطح، کنار `manage.py` است.',
        'عنوانی دقیقاً به نام `Distinctiveness and Complexity` با چند پاراگراف دارد.',
        'همهٔ فایل‌هایی که ساختید با توضیح فهرست شده‌اند.',
        'دستور `wc -w` حدود ۱۰۰۰ کلمه یا بیشتر نشان می‌دهد.',
        'فایل `requirements.txt` شامل Django است.',
      ],
    ],
    stuck: [
      {
        problem: ['I do not know what to write about complexity.', 'نمی‌دانم دربارهٔ پیچیدگی چه بنویسم.'],
        fix: [
          'Open each file and write down the problems you solved in it: the owner filter, the totals, the CSRF header, time zones, the mobile layout.',
          'هر فایل را باز کنید و مشکلاتی را که در آن حل کردید یادداشت کنید: فیلتر owner، جمع دقیقه‌ها، هدر CSRF، منطقهٔ زمانی، چیدمان موبایل.',
        ],
      },
      {
        problem: ['`requirements.txt` has 40 packages.', 'فایل `requirements.txt` چهل بسته دارد.'],
        fix: [
          'You ran `pip freeze` outside the venv. Activate the venv and run it again.',
          'دستور `pip freeze` را بیرون از محیط مجازی زده‌اید. محیط مجازی را فعال کنید و دوباره اجرا کنید.',
        ],
      },
    ],
  },
  {
    group: 'finish',
    stage: 'submit',
    id: 'push',
    yours: [
      ["This step is the same for everyone. The branch name never changes, whatever your idea is.", "Before pushing, check that every file you listed in the README is committed: `git status` must be clean."],
      ["این گام برای همه یکی است. نام برنچ، هر ایده‌ای که داشته باشید، عوض نمی‌شود.", "پیش از پوش مطمئن شوید هر فایلی که در README آورده‌اید کامیت شده است: `git status` باید تمیز باشد."],
    ],
    title: ['Push to the Right Branch', 'پوش به برنچ درست'],
    lede: [
      'CS50 grades only the branch `web50/projects/2020/x/capstone` in your me50 repository, with `README.md` at its top level. Follow How to Submit on the Harvard Final page.',
      'CS50 فقط برنچ `web50/projects/2020/x/capstone` را در مخزن me50 شما بررسی می‌کند و `README.md` باید در بالاترین سطح آن باشد. How to Submit صفحهٔ Final هاروارد را دنبال کنید.',
    ],
    links: [
      { label: ['How to Submit (Final)', 'نحوهٔ ارسال (Final)'], href: 'https://cs50.harvard.edu/web/2020/projects/final/' },
      { label: ['CS50W gradebook', 'کارنامهٔ CS50W'], href: 'https://cs50.me/cs50w' },
    ],
    todo: [
      [
        'Create `.gitignore` first, so the venv and database are never uploaded.',
        'Commit your work.',
        'Push with `submit50`, or with plain Git to the me50 repository.',
        'Only this project goes in the branch — no files from Projects 0–4.',
        'Open the branch on GitHub and check `README.md` shows on the front page.',
        'Submit steps and form: https://cs50.harvard.edu/web/2020/projects/final/',
      ],
      [
        'اول فایل `.gitignore` را بسازید تا محیط مجازی و پایگاه داده هیچ‌وقت آپلود نشوند.',
        'کارتان را کامیت کنید.',
        'با `submit50` یا با گیت معمولی به مخزن me50 پوش کنید.',
        'فقط همین پروژه در برنچ باشد؛ هیچ فایلی از پروژه‌های ۰ تا ۴.',
        'برنچ را در گیت‌هاب باز کنید و ببینید `README.md` در صفحهٔ اول نمایش داده می‌شود.',
        'گام‌های ارسال و فرم: https://cs50.harvard.edu/web/2020/projects/final/',
      ],
    ],
    files: [
      {
        name: '.gitignore',
        lang: 'bash',
        code: `venv/
__pycache__/
*.pyc
db.sqlite3
.env
.DS_Store`,
      },
      {
        name: 'terminal (Git)',
        lang: 'bash',
        code: `git init
git add .
git commit -m "Capstone: study planner"

# replace USERNAME with your GitHub username
git remote add origin https://github.com/me50/USERNAME.git
git checkout -b web50/projects/2020/x/capstone
git push -u origin web50/projects/2020/x/capstone`,
      },
      {
        name: 'terminal (submit50)',
        lang: 'bash',
        code: `pip install submit50
submit50 web50/projects/2020/x/capstone`,
      },
    ],
    expect: [
      [
        'On GitHub, branch `web50/projects/2020/x/capstone` shows `README.md` on its front page.',
        'There is no `venv/` or `db.sqlite3` in the branch.',
        'The file list looks like Projects 1–4: `manage.py` at the top, then your folders.',
      ],
      [
        'در گیت‌هاب، برنچ `web50/projects/2020/x/capstone` فایل `README.md` را در صفحهٔ اول نشان می‌دهد.',
        'هیچ `venv/` یا `db.sqlite3` در برنچ نیست.',
        'فهرست فایل‌ها مثل پروژه‌های ۱ تا ۴ است: `manage.py` در بالا و بعد پوشه‌های شما.',
      ],
    ],
    stuck: [
      {
        problem: ['I already pushed `venv/`.', '`venv/` را قبلاً پوش کرده‌ام.'],
        fix: [
          'Add it to `.gitignore`, then remove it from Git (not from your disk): `git rm -r --cached venv`, commit, push.',
          'آن را به `.gitignore` اضافه کنید و از گیت (نه از دیسک) حذفش کنید: `git rm -r --cached venv`، بعد کامیت و پوش.',
        ],
      },
      {
        problem: ['Push asks for a password and fails.', 'پوش رمز می‌خواهد و شکست می‌خورد.'],
        fix: [
          'GitHub does not accept your account password in the terminal. Use a personal access token, or log in through `submit50`.',
          'گیت‌هاب رمز حسابتان را در ترمینال قبول نمی‌کند. از personal access token استفاده کنید یا از طریق `submit50` وارد شوید.',
        ],
      },
      {
        problem: ['`README.md` is inside a subfolder on GitHub.', 'در گیت‌هاب `README.md` داخل یک زیرپوشه است.'],
        fix: [
          'You committed from one folder too high. Move things so `manage.py` and `README.md` are at the top of the branch.',
          'از یک پوشه بالاتر کامیت کرده‌اید. فایل‌ها را جابه‌جا کنید تا `manage.py` و `README.md` در بالای برنچ باشند.',
        ],
      },
    ],
  },
  {
    group: 'finish',
    stage: 'submit',
    id: 'final',
    yours: [
      ["Open with one sentence: what {app} is and who it is for.", "Show the features in the same order as your README, including {js} and {extra}.", "Show at least one page at phone width."],
      ["با یک جمله شروع کنید: {app} چیست و برای چه کسی است.", "قابلیت‌ها را به همان ترتیب README نشان دهید، از جمله {js} و {extra}.", "دست‌کم یک صفحه را در عرض گوشی نشان دهید."],
    ],
    title: ['Screencast and Final Check', 'ویدیو و بررسی نهایی'],
    lede: [
      'Pretend you are the grader: clone your branch into a new folder and follow your own README. Then record a short video of the app.',
      'خودتان را جای داور بگذارید: برنچ را در پوشه‌ای تازه کلون کنید و فقط README خودتان را دنبال کنید. بعد یک ویدیوی کوتاه از اپ ضبط کنید.',
    ],
    tabs: [['Video', 'ویدیو'], ['Final check', 'بررسی نهایی'], ['Stuck?', 'گیر کردی؟']],
    todo: [
      [
        'At most 5 minutes, horizontal, and not a YouTube Short.',
        'Start with a slide or text showing your edX username and GitHub username.',
        'Show the app running, not your code. Visit every page: register, topics, one topic, new session, Done without reload, edit, delete, phone width.',
        'Show your own extra feature — it proves the project is yours.',
        'Upload to YouTube as Unlisted or Public (not Private), less than a month before you submit the form.',
        'Then submit the form linked from https://cs50.harvard.edu/web/2020/projects/final/ and check https://cs50.me/cs50w.',
      ],
      [
        'حداکثر ۵ دقیقه، افقی، و نه به شکل YouTube Short.',
        'با یک اسلاید یا متن شروع کنید که نام کاربری edX و گیت‌هاب شما را نشان دهد.',
        'اپ را در حال کار نشان دهید، نه کد را. به همهٔ صفحه‌ها سر بزنید: ثبت‌نام، موضوع‌ها، یک موضوع، جلسهٔ جدید، Done بدون رفرش، ویرایش، حذف و نمای گوشی.',
        'قابلیت اضافهٔ خودتان را نشان دهید؛ ثابت می‌کند پروژه مال شماست.',
        'ویدیو را در یوتیوب به‌صورت Unlisted یا Public (نه Private) بگذارید، کمتر از یک ماه پیش از ارسال فرم.',
        'بعد فرم لینک‌شده در https://cs50.harvard.edu/web/2020/projects/final/ را بفرستید و https://cs50.me/cs50w را بررسی کنید.',
      ],
    ],
    links: [
      { label: ['Official Final Project', 'پروژهٔ نهایی رسمی'], href: 'https://cs50.harvard.edu/web/2020/projects/final/' },
      { label: ['CS50W gradebook', 'کارنامهٔ CS50W'], href: 'https://cs50.me/cs50w' },
      { label: ['Course home', 'خانهٔ دوره'], href: 'https://cs50.harvard.edu/web/2020/' },
    ],
    files: [
      {
        name: 'screencast shot list',
        lang: 'text',
        code: `0:00  Title card: project name, edX username, GitHub username
0:10  Register a new account
0:25  Topics page: add two topics
0:45  New session (x2), then the home list
1:15  Click "Done" — no reload; refresh to show it was saved
1:35  Open a topic: minutes done went up
1:55  Edit a session, then delete one (confirm dialog)
2:30  Your own feature (timer, chart, calendar…)
3:30  Phone width (375px): home, topics, form
4:15  Log out, log back in, data is still there
      (stop before 5:00)`,
      },
      {
        name: 'grader test (terminal)',
        lang: 'bash',
        code: `# a fresh copy, exactly like staff will get it
cd /tmp
git clone -b web50/projects/2020/x/capstone https://github.com/me50/USERNAME.git check
cd check

python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
# follow your README's "How to run" — does every step work?`,
      },
    ],
    expect: [
      [
        'The fresh clone runs using only the steps in your README.',
        'Every page from the project map works: home, register, login/logout, topics, one topic, new, edit, delete, Done.',
        'Every page works at 375px.',
        '`README.md` is at the top level with `Distinctiveness and Complexity`.',
        'Your project has a subject and a feature that are not the class example.',
        'The video is under 5 minutes, starts with both usernames, and is Unlisted or Public.',
      ],
      [
        'نسخهٔ تازهٔ کلون‌شده فقط با گام‌های README شما اجرا می‌شود.',
        'همهٔ صفحه‌های نقشهٔ پروژه کار می‌کنند: خانه، ثبت‌نام، ورود و خروج، موضوع‌ها، یک موضوع، جلسهٔ جدید، ویرایش، حذف و Done.',
        'همهٔ صفحه‌ها در عرض ۳۷۵ پیکسل درست کار می‌کنند.',
        'فایل `README.md` در بالاترین سطح است و بخش `Distinctiveness and Complexity` را دارد.',
        'پروژهٔ شما موضوع و قابلیتی دارد که با مثال کلاس فرق می‌کند.',
        'ویدیو کمتر از ۵ دقیقه است، با هر دو نام کاربری شروع می‌شود و Unlisted یا Public است.',
      ],
    ],
    stuck: [
      {
        problem: ['The fresh clone crashes with "no such table".', 'نسخهٔ تازه با خطای «no such table» از کار می‌افتد.'],
        fix: [
          'Your migration files were not committed. Make sure `planner/migrations/0001_initial.py` is in Git — only `db.sqlite3` is ignored.',
          'فایل‌های مایگریشن کامیت نشده‌اند. مطمئن شوید `planner/migrations/0001_initial.py` در گیت هست؛ فقط `db.sqlite3` نادیده گرفته می‌شود.',
        ],
      },
      {
        problem: ['My video is 6 minutes.', 'ویدیوی من ۶ دقیقه است.'],
        fix: [
          'Cut the typing. Prepare test data before recording and show each page once.',
          'تایپ کردن را حذف کنید. داده‌های آزمایشی را پیش از ضبط آماده کنید و هر صفحه را فقط یک بار نشان دهید.',
        ],
      },
      {
        problem: ['My project is still just the study planner.', 'پروژهٔ من هنوز همان برنامه‌ریز مطالعه است.'],
        fix: [
          'Do not submit the class example. Change the subject, rename the models, add your own feature, and rewrite the README about your app.',
          'مثال کلاس را تحویل ندهید. موضوع را عوض کنید، نام مدل‌ها را تغییر دهید، قابلیت خودتان را اضافه کنید و README را دربارهٔ اپ خودتان از نو بنویسید.',
        ],
      },
    ],
  },
]

const STEP_NO = Object.fromEntries(STEPS.map((s, i) => [s.id, i + 1]).filter(([id]) => id))
const PLANNER_STEP = STEPS.findIndex((s) => s.type === 'planner') + 1

function toFaDigits(value) {
  return String(value).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])
}

// `{step:id}` in lesson text becomes the current number of that step.
function stepRefs(text, fa) {
  return text.replace(/\{step:(\w+)\}/g, (_, id) => (fa ? toFaDigits(STEP_NO[id]) : String(STEP_NO[id])))
}

// `code` spans become LTR-isolated <code> so paths and commands keep their order in RTL text.
// Bare https://… URLs become clickable links to Harvard / CS50 pages.
function Rich({ text }) {
  const { lang } = useLang()
  const raw = stepRefs(text, lang === 'fa')
  const chunks = raw.split(/(`[^`]+`|https?:\/\/[^\s,]+)/g)
  return chunks.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} className="cf-inline" dir="ltr">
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

// ── The student's own plan (step "Plan YOUR Project"), kept in localStorage ──

const PLAN_KEY = 'cs50final-plan'

function readPlan() {
  try {
    return JSON.parse(localStorage.getItem(PLAN_KEY)) || {}
  } catch {
    return {}
  }
}

function usePlan() {
  const [plan, setPlan] = useState(readPlan)
  const update = (patch) =>
    setPlan((prev) => {
      const next = patch ? { ...prev, ...patch } : {}
      try {
        localStorage.setItem(PLAN_KEY, JSON.stringify(next))
      } catch {
        /* private mode: keep it in memory */
      }
      return next
    })
  return [plan, update]
}

const toClass = (v = '') =>
  v
    .replace(/[^A-Za-z0-9 _]/g, '')
    .split(/[\s_]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join('')
const toSnake = (v) => v.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase()
const toSlug = (v = '') => v.toLowerCase().replace(/[^a-z0-9]/g, '')
const splitList = (v = '') =>
  v
    .split(/[,،\n]/)
    .map((x) => x.trim())
    .filter(Boolean)
const pageLines = (v = '') =>
  v
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean)

function planNames(plan, fa) {
  const A = toClass(plan.a) || 'Parent'
  const B = toClass(plan.b) || 'Child'
  return {
    A,
    B,
    a: toSnake(A),
    b: toSnake(B),
    slug: toSlug(plan.slug) || toSlug(plan.app) || 'myapp',
    app: plan.app?.trim() || (fa ? 'اپ شما' : 'your app'),
    js: plan.js?.trim() || (fa ? 'کار جاوااسکریپتی شما' : 'your JavaScript action'),
    extra: plan.extra?.trim() || (fa ? 'قابلیت اضافهٔ شما' : 'your extra feature'),
    filled: Boolean(toClass(plan.a) && toClass(plan.b)),
  }
}

function fillPlan(text, nm) {
  return text.replace(/\{(A|B|a|b|slug|app|js|extra)\}/g, (_, k) => nm[k])
}

const USER_FIELDS = ['owner', 'user', 'tutor', 'student', 'author', 'member', 'teacher', 'coach']

function fieldType(name) {
  if (/(^|_)(date|day)$|_for$|^date/.test(name)) return 'models.DateField()'
  if (/(_at|time|start|end)$/.test(name)) return 'models.DateTimeField()'
  if (/^(is_|has_)|done|completed|cancelled|active/.test(name)) return 'models.BooleanField(default=False)'
  if (/weight|amount|price|cost/.test(name)) return 'models.DecimalField(max_digits=7, decimal_places=2, default=0)'
  if (/minutes|count|sets|reps|servings|days|number|qty|quantity|goal|per_week|length|score|age/.test(name))
    return 'models.PositiveIntegerField(default=0)'
  if (/(notes?|description|steps|body|details|text)$/.test(name)) return 'models.TextField(blank=True)'
  if (name === 'color') return 'models.CharField(max_length=7, default="#4f8cff")'
  return 'models.CharField(max_length=100)'
}

function modelBody(fields, skip, userRelated) {
  const names = splitList(fields)
    .map((f) => f.toLowerCase().replace(/[^a-z0-9_ ]/g, '').trim().replace(/\s+/g, '_'))
    .filter((f) => f && !skip.includes(f))
  const lines = names.map((f) =>
    USER_FIELDS.includes(f)
      ? `    ${f} = models.ForeignKey(User, on_delete=models.CASCADE, related_name="${f === 'owner' ? `${userRelated}s` : `${userRelated}s_as_${f}`}")`
      : `    ${f} = ${fieldType(f)}`,
  )
  const label = names.find((f) => !USER_FIELDS.includes(f) && fieldType(f).startsWith('models.CharField'))
  return { names, lines, label }
}

function genModels(plan, nm) {
  const parent = modelBody(plan.fieldsA, [nm.a], nm.a)
  const child = modelBody(plan.fieldsB, [nm.a, nm.b], nm.b)
  const ownerLine = parent.names.some((f) => USER_FIELDS.includes(f))
    ? []
    : [`    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name="${nm.a}s")`]
  const parentLines = [...ownerLine, ...parent.lines]
  const childLines = [
    `    ${nm.a} = models.ForeignKey(${nm.A}, on_delete=models.CASCADE, related_name="${nm.b}s")`,
    ...child.lines,
  ]
  if (!parent.lines.length) parentLines.push('    name = models.CharField(max_length=100)   # add your fields in the plan')
  if (!child.lines.length) childLines.push('    # add your fields in the plan (step ' + PLANNER_STEP + ')')
  return `# ${nm.slug}/models.py — generated from your plan; check every field type
from django.contrib.auth.models import User
from django.db import models


class ${nm.A}(models.Model):          # parent — plays the role of Topic
${parentLines.join('\n')}

    def __str__(self):
        return ${parent.label ? `self.${parent.label}` : parent.lines.length ? 'str(self.pk)' : 'self.name'}


class ${nm.B}(models.Model):          # child — plays the role of Session
${childLines.join('\n')}

    def __str__(self):
        return ${child.label ? `f"{self.${nm.a}} – {self.${child.label}}"` : `f"{self.${nm.a}} #{self.pk}"`}`
}

function genAdmin(nm) {
  return `# ${nm.slug}/admin.py
from django.contrib import admin

from .models import ${nm.A}, ${nm.B}

admin.site.register(${nm.A})
admin.site.register(${nm.B})`
}

function genUrls(plan, nm) {
  const used = new Set(['index', 'register'])
  const rows = []
  for (const line of pageLines(plan.pages)) {
    const [url, ...rest] = line.split(/\s+/)
    if (!url.startsWith('/')) continue
    const clean = url.replace(/^\/+|\/+$/g, '')
    if (!clean) continue
    const route = clean.replace(/<(?:\w+:)?(\w+)>/g, '<int:$1>')
    let name =
      clean
        .replace(/<[^>]+>/g, '')
        .replace(/[^a-z0-9]+/gi, '_')
        .replace(/^_+|_+$/g, '')
        .toLowerCase() || 'page'
    if (/<[^>]+>$/.test(clean)) name += '_detail'
    while (used.has(name)) name += '_2'
    used.add(name)
    rows.push([`path("${route}", views.${name}, name="${name}"),`, rest.join(' ')])
  }
  rows.unshift(['path("", views.index, name="index"),', 'home'])
  rows.push(['path("register", views.register, name="register"),', 'sign up'])
  rows.push([
    `path("api/${nm.b}s/<int:${nm.b}_id>", views.update_${nm.b}, name="update_${nm.b}"),`,
    'JSON for fetch',
  ])
  const width = Math.max(...rows.map(([code]) => code.length)) + 2
  return `# ${nm.slug}/urls.py — one line per page in your plan
from django.urls import path

from . import views

urlpatterns = [
${rows.map(([code, note]) => `    ${code.padEnd(width)}${note ? `# ${note}` : ''}`).join('\n')}
]

# capstone/urls.py also needs:
#     path("", include("${nm.slug}.urls")),`
}

function genReadme(plan, nm) {
  const todo = (v, hint) => (v && v.trim() ? v.trim() : `TODO: ${hint}`)
  const pages = pageLines(plan.pages)
  return `# ${todo(plan.app, 'app name')}

${todo(plan.sentence, 'one sentence: who uses it and for what')}

## Distinctiveness and Complexity

### Distinctiveness
- Not a social network: (explain — no public posts, followers, or likes)
- Not e-commerce: (explain — nothing is sold, bid on, or paid for)
- Closest course project: ${todo(plan.closest, 'name it and say why yours is different')}

### Complexity
- Models: ${nm.A} (${todo(plan.fieldsA, 'fields')}) has many ${nm.B} (${todo(plan.fieldsB, 'fields')}),
  and every ${nm.A} belongs to one user.
- JavaScript: ${todo(plan.js, 'what fetch saves without reloading')} — explain the API view and the JSON it returns.
- Extra feature: ${todo(plan.extra, 'your own feature')} — explain how it works.
- Mobile: (explain the @media rules and what changes on a phone)

## What's in each file
- \`${nm.slug}/models.py\` — ${nm.A} and ${nm.B}
- \`${nm.slug}/views.py\` — (one line per view)
- \`${nm.slug}/urls.py\` — ${pages.length ? pages.length + ' pages' : 'TODO: pages'} + the JSON API
- \`${nm.slug}/templates/${nm.slug}/\` — (one line per template)
- \`${nm.slug}/static/${nm.slug}/${nm.slug}.js\` — (what it does)

## How to run
    pip install -r requirements.txt
    python manage.py migrate
    python manage.py runserver

## Additional information
(anything staff should know)`
}

const BANNED = [
  /\bposts?\b/i,
  /\bfollow(ers?|ing)?\b/i,
  /\blikes?\b/i,
  /\bfriends?\b/i,
  /\bfeed\b/i,
  /\bcart\b/i,
  /\bcheckout\b/i,
  /\bbids?\b/i,
  /\bauctions?\b/i,
  /\blistings?\b/i,
  /\bshop\b/i,
  /\binbox\b/i,
  /\bemails?\b/i,
  /\bwiki\b/i,
  /\bpizza\b/i,
  /پست/,
  /فالو/,
  /لایک/,
  /فروشگاه/,
  /سبد خرید/,
  /مزایده/,
  /حراج/,
]

function planChecks(plan, nm) {
  const all = ['app', 'sentence', 'a', 'b', 'pages', 'js', 'extra'].map((k) => plan[k] || '').join(' ')
  const hit = BANNED.map((re) => all.match(re)).find(Boolean)
  const pages = pageLines(plan.pages).filter((l) => l.startsWith('/')).length
  const childFields = splitList(plan.fieldsB).filter((f) => f.toLowerCase() !== nm.a).length
  return [
    {
      ok: Boolean(plan.sentence?.trim()),
      text: ['One sentence: who uses it and for what.', 'یک جمله: چه کسی و برای چه کاری از آن استفاده می‌کند.'],
    },
    hit
      ? {
          ok: false,
          text: [
            `“${hit[0]}” sounds like a social network or a shop. Rethink that part, or explain clearly why it is not.`,
            `«${hit[0]}» شبیه شبکهٔ اجتماعی یا فروشگاه است. آن بخش را عوض کنید یا روشن توضیح دهید چرا این‌طور نیست.`,
          ],
        }
      : {
          ok: Boolean(all.trim()),
          text: ['No social-network or shop words.', 'کلمه‌ای از شبکهٔ اجتماعی یا فروشگاه دیده نمی‌شود.'],
        },
    {
      ok: nm.filled && nm.A !== nm.B,
      text: ['Two models: a parent and a child linked by a ForeignKey.', 'دو مدل: والد و فرزند که با ForeignKey به هم وصل‌اند.'],
    },
    {
      ok: childFields >= 2,
      text: ['The child model has at least two fields of its own.', 'مدل فرزند دست‌کم دو فیلد مخصوص خودش دارد.'],
    },
    {
      ok: pages >= 4,
      text: [`At least four pages (you have ${pages}).`, `دست‌کم چهار صفحه (الان ${toFaDigits(pages)} صفحه دارید).`],
    },
    {
      ok: Boolean(plan.js?.trim()),
      text: ['One JavaScript action that saves without reloading.', 'یک کار جاوااسکریپتی که بدون بارگذاری دوباره ذخیره می‌کند.'],
    },
    {
      ok: Boolean(plan.extra?.trim()),
      text: ['One extra feature that is your own idea.', 'یک قابلیت اضافه که ایدهٔ خودتان است.'],
    },
    {
      ok: Boolean(plan.closest?.trim()),
      text: ['The closest course project, and why yours is different.', 'نزدیک‌ترین پروژهٔ درس و این‌که چرا پروژهٔ شما فرق دارد.'],
    },
  ]
}

function ideaToPlan(idea, fa) {
  const i = fa ? 1 : 0
  return {
    app: idea.name[i].replace(/\s*\(.*\)$/, ''),
    slug: idea.id,
    sentence: idea.who[i],
    a: idea.parent[0],
    fieldsA: idea.parent[1],
    b: idea.child[0],
    fieldsB: idea.child[1],
    pages: idea.pages.join('\n'),
    js: idea.js[i],
    extra: idea.extra[i],
    closest: idea.closest[i],
  }
}

// ── Shared layout ──

function StepRail({ stage, fa }) {
  const current = STAGES.findIndex((s) => s.id === stage)
  return (
    <ol className="cf-rail" aria-label={fa ? 'مراحل پروژه' : 'Project stages'}>
      {STAGES.map((s, i) => (
        <li key={s.id} className={i < current ? 'is-done' : i === current ? 'is-active' : ''}>
          <span className="cf-rail__dot">{fa ? toFaDigits(i + 1) : i + 1}</span>
          <span className="cf-rail__label">{fa ? s.fa : s.en}</span>
        </li>
      ))}
    </ol>
  )
}

function Header({ step, n, fa }) {
  const stage = STAGES.find((s) => s.id === step.stage)
  const num = String(n).padStart(2, '0')
  const total = String(STEPS.length).padStart(2, '0')
  return (
    <>
      <p className="kicker">
        {fa
          ? `پروژهٔ نهایی CS50 · گام ${toFaDigits(num)} از ${toFaDigits(total)} · ${stage.fa}`
          : `CS50 Final · Step ${num} of ${total} · ${stage.en}`}
      </p>
      <h1 className="slide-title">{fa ? step.title[1] : step.title[0]}</h1>
      <p className="lede">
        <Rich text={fa ? step.lede[1] : step.lede[0]} />
      </p>
      <SpecLinks links={step.links} fa={fa} />
      <StepRail stage={step.stage} fa={fa} />
    </>
  )
}

function Tabs({ tabs, active, onPick, fa }) {
  return (
    <div className="cf-tabs" role="tablist">
      {tabs.map((t, i) => (
        <button
          type="button"
          key={t.key}
          role="tab"
          aria-selected={active === i}
          className={`${active === i ? 'is-active' : ''}${t.key === 'stuck' ? ' cf-tabs__stuck' : ''}${
            t.key === 'yours' ? ' cf-tabs__yours' : ''
          }`}
          onClick={() => onPick(i)}
        >
          {fa ? t.label[1] : t.label[0]}
        </button>
      ))}
    </div>
  )
}

const YOURS_LABEL = ['Your project', 'پروژهٔ شما']
const GENERATORS = {
  models: (plan, nm) => ({ name: `${nm.slug}/models.py (yours)`, lang: 'python', code: genModels(plan, nm) }),
  admin: (plan, nm) => ({ name: `${nm.slug}/admin.py (yours)`, lang: 'python', code: genAdmin(nm) }),
  readme: (plan, nm) => ({ name: 'README.md (your outline)', lang: 'text', code: genReadme(plan, nm) }),
}

function YoursNote({ nm, fa }) {
  const planStep = fa ? toFaDigits(PLANNER_STEP) : PLANNER_STEP
  if (!nm.filled)
    return (
      <p className="cf-yours__note is-empty">
        {fa
          ? `هنوز طرحی ندارید. گام ${planStep} («پروژهٔ خودتان را طراحی کنید») را پر کنید تا این نام‌ها مال پروژهٔ شما شوند.`
          : `No plan yet. Fill in step ${planStep} (“Plan YOUR Project”) and these names become yours.`}
      </p>
    )
  return (
    <p className="cf-yours__note">
      <Rich
        text={
          fa
            ? `طرح شما: والد \`${nm.A}\`، فرزند \`${nm.B}\`، در اپ \`${nm.slug}\`.`
            : `Your plan: parent \`${nm.A}\`, child \`${nm.B}\`, in the app \`${nm.slug}\`.`
        }
      />
    </p>
  )
}

function FinalStep({ step, n }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [plan] = usePlan()
  const nm = planNames(plan, fa)
  const [tab, setTab] = useState(0)
  const [fileIndex, setFileIndex] = useState(0)
  const base = step.tabs || DEFAULT_TABS
  const tabs = [
    { key: 'todo', label: base[0] },
    { key: 'expect', label: base[1] },
    ...(step.yours ? [{ key: 'yours', label: YOURS_LABEL }] : []),
    { key: 'stuck', label: base[2] },
  ]
  const kind = tabs[tab].key
  const generated = kind === 'yours' && step.yoursCode ? GENERATORS[step.yoursCode](plan, nm) : null
  const showExpectCode = kind === 'expect' && step.expectCode
  const file =
    generated || (showExpectCode ? step.expectCode : step.files[Math.min(fileIndex, step.files.length - 1)])
  const list = kind === 'todo' ? step.todo : kind === 'expect' ? step.expect : step.yours

  return (
    <div className="slide cf-slide">
      <Header step={step} n={n} fa={fa} />
      <div className="cf-grid">
        <div className="cf-panel">
          <Tabs tabs={tabs} active={tab} onPick={setTab} fa={fa} />
          {kind === 'yours' && <YoursNote nm={nm} fa={fa} />}
          {kind !== 'stuck' ? (
            <ol className={`cf-list${kind === 'expect' ? ' cf-list--check' : ''}`}>
              {(fa ? list[1] : list[0]).map((item, i) => (
                <li key={i}>
                  <Rich text={kind === 'yours' ? fillPlan(item, nm) : item} />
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
          {!generated && !showExpectCode && step.files.length > 1 && (
            <div className="cf-files" dir="ltr">
              {step.files.map((f, i) => (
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
          <CodeBlock key={file.name} lang={file.lang} label={file.name} code={stepRefs(file.code, false)} />
        </div>
      </div>
    </div>
  )
}

function FinalTrouble({ step, n }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [active, setActive] = useState(0)
  const issue = step.issues[active]

  return (
    <div className="slide cf-slide">
      <Header step={step} n={n} fa={fa} />
      <div className="cf-grid">
        <div className="cf-panel">
          <small className="cf-panel__label">{fa ? 'خطایی که می‌بینید' : 'THE ERROR YOU SEE'}</small>
          <div className="cf-issues">
            {step.issues.map((it, i) => (
              <button
                type="button"
                key={it.error}
                className={active === i ? 'is-active' : ''}
                onClick={() => setActive(i)}
                dir="ltr"
              >
                {it.error}
              </button>
            ))}
          </div>
        </div>
        <div className="cf-code">
          <div className="cf-why">
            <small>{fa ? 'علت' : 'WHY'}</small>
            <p>
              <Rich text={fa ? issue.why[1] : issue.why[0]} />
            </p>
            <small>{fa ? 'راه‌حل' : 'FIX'}</small>
            <p>
              <Rich text={fa ? issue.fix[1] : issue.fix[0]} />
            </p>
          </div>
          <CodeBlock key={issue.error} lang={issue.lang || 'bash'} code={issue.code} />
        </div>
      </div>
    </div>
  )
}

function FinalMap({ step, n }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [active, setActive] = useState(0)
  const page = step.pages[active]
  const builtIn = STEP_NO[page.step]
  const chain = [
    `URL        ${page.url}`,
    `route      ${page.route.split('\n').join('\n           ')}`,
    `view       ${page.view}`,
    `template   ${page.template}`,
    `login      ${page.login ? 'required (@login_required)' : 'not required'}`,
  ].join('\n')

  return (
    <div className="slide cf-slide">
      <Header step={step} n={n} fa={fa} />
      <div className="cf-grid">
        <div className="cf-panel">
          <small className="cf-panel__label">{fa ? 'صفحه‌های اپ نمونه' : 'PAGES OF THE EXAMPLE APP'}</small>
          <div className="cf-map">
            {step.pages.map((p, i) => (
              <button
                type="button"
                key={p.url}
                className={`cf-map__card${active === i ? ' is-active' : ''}${p.login ? ' is-private' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="cf-map__url" dir="ltr">
                  {p.url}
                </span>
                <strong>{fa ? p.name[1] : p.name[0]}</strong>
                <span className="cf-map__step">
                  {fa ? `گام ${toFaDigits(STEP_NO[p.step])}` : `step ${STEP_NO[p.step]}`}
                  {p.login && <span aria-hidden="true"> · 🔒</span>}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="cf-code">
          <div className="cf-why">
            <small>{fa ? 'این صفحه' : 'THIS PAGE'}</small>
            <p>
              <strong>{fa ? page.name[1] : page.name[0]}</strong>
              {' — '}
              <Rich text={fa ? page.desc[1] : page.desc[0]} />
            </p>
            <small>{fa ? `در گام ${toFaDigits(builtIn)} ساخته می‌شود` : `BUILT IN STEP ${builtIn}`}</small>
          </div>
          <CodeBlock key={page.url} lang="text" label="url → view → template" code={chain} />
        </div>
      </div>
    </div>
  )
}

function FinalIdeas({ step, n }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [, updatePlan] = usePlan()
  const [active, setActive] = useState(0)
  const [saved, setSaved] = useState(false)
  const idea = IDEAS[active]
  const i = fa ? 1 : 0
  const parentLine = `${idea.parent[0]}(${idea.parent[1]})`
  const childLine = `└── ${idea.child[0]}(${idea.child[1]})`
  const width = Math.max(parentLine.length, childLine.length) + 3
  const blueprint =
    `${parentLine.padEnd(width)}# parent — like Topic\n${childLine.padEnd(width)}# child  — like Session\n\n` +
    idea.pages
      .map((p) => {
        const [url, ...rest] = p.split(/\s{2,}/)
        return `${url.padEnd(22)}${rest.join(' ')}`
      })
      .join('\n')

  return (
    <div className="slide cf-slide">
      <Header step={step} n={n} fa={fa} />
      <div className="cf-grid">
        <div className="cf-panel">
          <small className="cf-panel__label">{fa ? 'ایده‌های نمونه، یک اسکلت' : 'SAMPLE IDEAS · ONE SKELETON'}</small>
          <div className="cf-map">
            {IDEAS.map((it, k) => (
              <button
                type="button"
                key={it.id}
                className={`cf-map__card${active === k ? ' is-active' : ''}`}
                onClick={() => {
                  setActive(k)
                  setSaved(false)
                }}
              >
                <strong>{it.name[i]}</strong>
                <span className="cf-map__url" dir="ltr">
                  {it.parent[0]} → {it.child[0]}
                </span>
              </button>
            ))}
          </div>
          <p className="cf-ideas__warn">
            {fa
              ? 'این ایده‌ها فقط نمونه‌اند. ایدهٔ نهایی باید مال خودتان باشد و دست‌کم یک قابلیت از خودتان داشته باشد.'
              : 'These are samples only. Your final idea must be your own, with at least one feature you invented.'}
          </p>
        </div>
        <div className="cf-code">
          <div className="cf-why">
            <small>{fa ? 'چه کسی و برای چه' : 'WHO AND WHAT FOR'}</small>
            <p>{idea.who[i]}</p>
            <small>{fa ? 'کار جاوااسکریپت (بدون بارگذاری دوباره)' : 'JAVASCRIPT (NO RELOAD)'}</small>
            <p>{idea.js[i]}</p>
            <small>{fa ? 'قابلیت اضافه' : 'EXTRA FEATURE'}</small>
            <p>{idea.extra[i]}</p>
            <small>{fa ? 'نزدیک‌ترین پروژهٔ درس' : 'CLOSEST COURSE PROJECT'}</small>
            <p>
              <Rich text={idea.closest[i]} />
            </p>
          </div>
          <CodeBlock key={idea.id} lang="text" label="models + pages" code={blueprint} />
          <button
            type="button"
            className="cf-action"
            onClick={() => {
              updatePlan(ideaToPlan(idea, fa))
              setSaved(true)
            }}
          >
            {saved
              ? fa
                ? `در طرح شما ذخیره شد؛ در گام ${toFaDigits(PLANNER_STEP)} تغییرش دهید.`
                : `Saved to your plan — change it in step ${PLANNER_STEP}.`
              : fa
                ? 'شروع طرح من از روی این ایده'
                : 'Start my plan from this idea'}
          </button>
        </div>
      </div>
    </div>
  )
}

const PLAN_INPUTS = [
  { key: 'app', label: ['App name', 'نام اپ'], ph: 'Workout Log' },
  { key: 'slug', label: ['App folder (English, lowercase)', 'نام پوشهٔ اپ (انگلیسی، حروف کوچک)'], ph: 'workouts', ltr: true },
  {
    key: 'sentence',
    label: ['Who uses it, and for what? (one sentence)', 'چه کسی و برای چه کاری؟ (یک جمله)'],
    ph: ['A gym-goer plans routines and ticks off exercises.', 'ورزشکار برنامهٔ تمرین می‌چیند و حرکت‌ها را تیک می‌زند.'],
    area: 2,
  },
  { key: 'a', label: ['Parent model (English, one word)', 'مدل والد (انگلیسی، یک کلمه)'], ph: 'Routine', ltr: true },
  { key: 'fieldsA', label: ['Parent fields, separated by commas', 'فیلدهای والد، جداشده با ویرگول'], ph: 'name, weekday', ltr: true },
  { key: 'b', label: ['Child model (English, one word)', 'مدل فرزند (انگلیسی، یک کلمه)'], ph: 'Exercise', ltr: true },
  { key: 'fieldsB', label: ['Child fields, separated by commas', 'فیلدهای فرزند، جداشده با ویرگول'], ph: 'name, sets, reps, done', ltr: true },
  {
    key: 'pages',
    label: ['Pages: one per line, URL then what it shows', 'صفحه‌ها: هر خط یک صفحه، اول آدرس بعد کارش'],
    ph: '/routines  list + add\n/routines/<id>  one routine\n/exercises/new  form\n/progress  chart',
    area: 4,
    ltr: true,
  },
  {
    key: 'js',
    label: ['JavaScript action (saves without reloading)', 'کار جاوااسکریپت (ذخیره بدون بارگذاری دوباره)'],
    ph: ['tick an exercise done', 'تیک زدن حرکت انجام‌شده'],
  },
  { key: 'extra', label: ['Your own extra feature', 'قابلیت اضافهٔ خودتان'], ph: ['weekly progress chart', 'نمودار پیشرفت هفتگی'] },
  {
    key: 'closest',
    label: ['Closest course project, and why yours is different', 'نزدیک‌ترین پروژهٔ درس و فرق پروژهٔ شما'],
    ph: ['None — it tracks numbers over time.', 'هیچ‌کدام؛ عددها را در طول زمان دنبال می‌کند.'],
    area: 2,
  },
]

const PLAN_TABS = [
  { key: 'check', label: ['Check', 'بررسی'] },
  { key: 'models', label: ['models.py', 'models.py'] },
  { key: 'urls', label: ['urls.py', 'urls.py'] },
  { key: 'readme', label: ['README.md', 'README.md'] },
]

function FinalPlanner({ step, n }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [plan, updatePlan] = usePlan()
  const [tab, setTab] = useState(0)
  const nm = planNames(plan, fa)
  const checks = planChecks(plan, nm)
  const ready = checks.filter((c) => c.ok).length
  const kind = PLAN_TABS[tab].key
  const file =
    kind === 'models'
      ? { name: `${nm.slug}/models.py`, lang: 'python', code: genModels(plan, nm) }
      : kind === 'urls'
        ? { name: `${nm.slug}/urls.py`, lang: 'python', code: genUrls(plan, nm) }
        : kind === 'readme'
          ? { name: 'README.md', lang: 'text', code: genReadme(plan, nm) }
          : null

  return (
    <div className="slide cf-slide">
      <Header step={step} n={n} fa={fa} />
      <div className="cf-grid">
        <div className="cf-panel">
          <div className="cf-form__head">
            <small className="cf-panel__label">{fa ? 'طرح پروژهٔ شما' : 'YOUR PROJECT PLAN'}</small>
            <button type="button" className="cf-form__clear" onClick={() => updatePlan(null)}>
              {fa ? 'پاک کردن' : 'Clear'}
            </button>
          </div>
          <div className="cf-form">
            {PLAN_INPUTS.map((f) => {
              const ph = Array.isArray(f.ph) ? f.ph[fa ? 1 : 0] : f.ph
              const props = {
                id: `cf-plan-${f.key}`,
                value: plan[f.key] || '',
                placeholder: ph,
                dir: f.ltr ? 'ltr' : 'auto',
                spellCheck: false,
                onChange: (e) => updatePlan({ [f.key]: e.target.value }),
              }
              return (
                <label key={f.key} className={f.area ? 'is-wide' : ''} htmlFor={props.id}>
                  <span>{f.label[fa ? 1 : 0]}</span>
                  {f.area ? <textarea rows={f.area} {...props} /> : <input type="text" {...props} />}
                </label>
              )
            })}
          </div>
        </div>
        <div className="cf-code">
          <Tabs tabs={PLAN_TABS} active={tab} onPick={setTab} fa={fa} />
          {file ? (
            <CodeBlock key={file.name + kind} lang={file.lang} label={file.name} code={file.code} />
          ) : (
            <div className="cf-checks">
              <p className="cf-checks__score">
                {fa
                  ? `${toFaDigits(ready)} از ${toFaDigits(checks.length)} آماده`
                  : `${ready} of ${checks.length} ready`}
              </p>
              <ul>
                {checks.map((c, k) => (
                  <li key={k} className={c.ok ? 'is-ok' : 'is-missing'}>
                    <span aria-hidden="true">{c.ok ? '✓' : '•'}</span>
                    <Rich text={c.text[fa ? 1 : 0]} />
                  </li>
                ))}
              </ul>
              <p className="cf-checks__hint">
                {fa
                  ? 'وقتی همه سبز شد، ایده آمادهٔ ساخت است. از این به بعد در هر گام، تب «پروژهٔ شما» را هم ببینید.'
                  : 'When everything is green, the idea is ready to build. From now on, open the “Your project” tab on every step.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const COMPONENTS = { trouble: FinalTrouble, map: FinalMap, ideas: FinalIdeas, planner: FinalPlanner }

const ACTS = {
  rules: ['I', 'cs50FinalRules'],
  setup: ['II', 'cs50FinalSetup'],
  models: ['III', 'cs50FinalModels'],
  pages: ['IV', 'cs50FinalPages'],
  js: ['V', 'cs50FinalJs'],
  finish: ['VI', 'cs50FinalFinish'],
}

export const slides = STEPS.map((step, i) => {
  const n = i + 1
  const View = COMPONENTS[step.type] || FinalStep
  const [act, actNameKey] = ACTS[step.group]
  return {
    id: n,
    act,
    actNameKey,
    titleEn: step.title[0],
    titleFa: step.title[1],
    Component: function CS50FinalSlide() {
      return <View step={step} n={n} />
    },
  }
})
