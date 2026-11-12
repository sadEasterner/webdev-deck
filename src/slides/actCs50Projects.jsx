import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'
import Cs50Visual from './Cs50Visual'

const SUBMIT_FLOW = {
  type: 'steps',
  steppable: true,
  nodes: [
    { en: 'Code', fa: 'کد' },
    { en: 'Commit', fa: 'Commit' },
    { en: 'Push', fa: 'Push' },
    { en: 'Screencast', fa: 'Screencast' },
    { en: 'Form', fa: 'فرم' },
  ],
}

// Shared layout for all project slides
function ProjectSlide({ kicker, title, lede, reqs, code, codeHint, activityTitle, activity, activityCode, activityCodeHint, specUrl, visual }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [tab, setTab] = useState(0)

  return (
    <div className="slide proj-slide cs50-topic">
      <div className="stagger">
        <p className="kicker">{fa ? kicker[1] : kicker[0]}</p>
        <h1 className="slide-title">{fa ? title[1] : title[0]}</h1>
        <p className="lede">{fa ? lede[1] : lede[0]}</p>
        {visual && <Cs50Visual visual={visual} active={0} />}
        <div className="proj-tabs interactive">
          <button type="button" className={tab === 0 ? 'is-active' : ''} onClick={() => setTab(0)}>
            {fa ? 'نیازمندی‌ها' : 'Requirements'}
          </button>
          <button type="button" className={tab === 1 ? 'is-active' : ''} onClick={() => setTab(1)}>
            {fa ? 'فعالیت کلاسی' : 'Class Activity'}
          </button>
        </div>
        {tab === 0 && (
          <div className="proj-body">
            <ul className="proj-reqs">
              {(fa ? reqs[1] : reqs[0]).map((r, i) => (
                <li key={i} style={{ animationDelay: `${i * 50}ms` }}>{r}</li>
              ))}
            </ul>
            <CodeBlock lang={codeHint || 'html'} code={code} />
            {specUrl && (
              <p className="proj-spec">
                {fa ? 'مشخصات رسمی: ' : 'Official spec: '}
                <code>{specUrl}</code>
              </p>
            )}
          </div>
        )}
        {tab === 1 && (
          <div className="proj-body">
            <strong className="proj-activity-title">{fa ? activityTitle[1] : activityTitle[0]}</strong>
            <ul className="proj-reqs">
              {(fa ? activity[1] : activity[0]).map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
            <CodeBlock lang={activityCodeHint || 'html'} code={activityCode} />
          </div>
        )}
      </div>
    </div>
  )
}

// ── Project 0: Search ──────────────────────────────────────────────────────────
export function Proj0Slide1() {
  return (
    <ProjectSlide
      kicker={['Session 1 · Submit Search', 'جلسهٔ ۱ · ارسال Search']}
      title={['Search — Build a Google Front-End', 'Search — یک رابط کاربری شبیه Google بسازید']}
      lede={['Design three pages — Google Search, Image Search, and Advanced Search — using only HTML forms and CSS.', 'سه صفحه طراحی کنید — Google Search، Image Search و Advanced Search — فقط با HTML فرم و CSS.']}
      visual={{
        type: 'tree',
        rows: [
          { en: 'search-project/', fa: 'search-project/', kind: 'dir' },
          { en: 'index.html', fa: 'index.html', kind: 'file', depth: 1 },
          { en: 'image.html', fa: 'image.html', kind: 'file', depth: 1 },
          { en: 'advanced.html', fa: 'advanced.html', kind: 'file', depth: 1 },
          { en: 'style.css', fa: 'style.css', kind: 'file', depth: 1 },
        ],
      }}
      reqs={[
        ['Three pages: index.html, image.html, advanced.html', 'Navigation links between pages (upper-right)', 'Text search submits to google.com/search?q=…', 'Image search submits to google.com/search?tbm=isch&q=…', 'Advanced search with four stacked fields', '"I\'m Feeling Lucky" button on the main page', 'Visual styling close to Google\'s own aesthetic'],
        ['سه صفحه: index.html، image.html، advanced.html', 'لینک‌های پیمایش بین صفحات (بالا-راست)', 'جستجوی متن به google.com/search?q=… می‌رود', 'جستجوی تصویر به google.com/search?tbm=isch&q=… می‌رود', 'جستجوی پیشرفته با چهار فیلد عمودی', 'دکمهٔ «I\'m Feeling Lucky» روی صفحهٔ اصلی', 'ظاهر بصری نزدیک به ظاهر Google'],
      ]}
      code={`<!-- index.html — core form pattern -->\n<form action="https://google.com/search" method="get">\n  <input name="q" type="search" placeholder="Search…" />\n  <button type="submit">Google Search</button>\n  <button type="submit"\n    formaction="https://www.google.com/search"\n    onclick="window.location='https://www.google.com/search?btnI=1&q='+this.form.q.value;return false;">\n    I\'m Feeling Lucky\n  </button>\n</form>\n\n<!-- Advanced search extra fields -->\n<input name="as_epq" placeholder='All these exact words' />\n<input name="as_oq" placeholder='Any of these words' />`}
      codeHint="html"
      activityTitle={['Starter Activity (30 min)', 'فعالیت شروع (۳۰ دقیقه)']}
      activity={[
        ['Open a new folder: search-project/', 'Create index.html with the basic Google form', 'Make the search actually work in the browser', 'Add links to image.html and advanced.html (create as stubs)', 'Commit: git init && git add . && git commit -m "Initial search pages"'],
        ['یک پوشهٔ جدید باز کنید: search-project/', 'index.html با فرم پایهٔ Google بسازید', 'مطمئن شوید جستجو در مرورگر کار می‌کند', 'لینک‌هایی به image.html و advanced.html اضافه کنید (stub)', 'Commit: git init && git add . && git commit -m "Initial search pages"'],
      ]}
      activityCode={`search-project/\n├── index.html      # main search\n├── image.html      # image search\n├── advanced.html   # advanced search\n└── style.css       # shared styles`}
      activityCodeHint="bash"
      specUrl="https://cs50.harvard.edu/web/projects/0/search/"
    />
  )
}

export function Proj0Slide2() {
  return (
    <ProjectSlide
      kicker={['Session 1 · Submit Search', 'جلسهٔ ۱ · ارسال Search']}
      title={['Search — Tips and Common Mistakes', 'Search — نکات و اشتباهات رایج']}
      lede={["Most problems come from wrong form action URLs or GET vs POST confusion. Here's what to watch for.", 'بیشتر مشکلات از URL نادرست action فرم یا اشتباه در GET و POST می‌آیند. این نکات را زیر نظر داشته باشید.']}
      reqs={[
        ['Use method="get" — Google search uses query strings, not POST body', 'Name inputs correctly: q, tbm, as_q, as_epq, as_oq, as_eq', 'Advanced search button must be blue with white text (match Google CSS)', 'Upper-right links must appear on every page, not just index.html', 'Pages must be linkable by URL (no JavaScript-only navigation)', 'Run an HTML validator before submitting'],
        ['از method="get" استفاده کنید — جستجوی Google از query string استفاده می‌کند نه body', 'نام input‌ها را درست بنویسید: q، tbm، as_q، as_epq، as_oq، as_eq', 'دکمهٔ Advanced search باید آبی با متن سفید باشد (مثل CSS گوگل)', 'لینک‌های بالا-راست باید در هر صفحه باشند، نه فقط index.html', 'صفحات باید از طریق URL قابل دسترس باشند (بدون پیمایش فقط JS)', 'قبل از ارسال یک اعتبارسنج HTML اجرا کنید'],
      ]}
      code={`/* style.css — match Google's simple aesthetic */\nbody {\n  font-family: arial, sans-serif;\n  margin: 0;\n}\n.search-box {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding-top: 10vh;\n}\n.search-box input[type="search"] {\n  width: 460px;\n  padding: 8px 16px;\n  border: 1px solid #dfe1e5;\n  border-radius: 24px;\n  font-size: 1rem;\n}\n/* Advanced Search button */\n.btn-advanced {\n  background: #4285f4;\n  color: #fff;\n  border: none;\n  padding: 8px 20px;\n  cursor: pointer;\n}`}
      codeHint="css"
      activityTitle={['Peer Review Checklist', 'چک‌لیست بررسی همتا']}
      activity={[
        ['Does typing in the box and clicking "Google Search" actually search Google?', 'Do all three pages link to each other in the upper right?', 'Does "I\'m Feeling Lucky" go to the first result directly?', 'Does the Advanced Search button look blue with white text?', 'Does the page pass the W3C HTML validator with no errors?'],
        ['آیا تایپ کردن در باکس و کلیک روی "Google Search" واقعاً در گوگل جستجو می‌کند؟', 'آیا هر سه صفحه در بالا-راست به هم لینک دارند؟', 'آیا "I\'m Feeling Lucky" مستقیم به اولین نتیجه می‌رود؟', 'آیا دکمهٔ Advanced Search آبی با متن سفید به نظر می‌رسد؟', 'آیا صفحه از اعتبارسنج HTML W3C بدون خطا رد می‌شود؟'],
      ]}
      activityCode={`# Quick HTML validation\n# Visit: https://validator.w3.org/\n# Paste your HTML or upload the file\n# Goal: 0 errors, minimal warnings`}
      activityCodeHint="bash"
      specUrl="https://cs50.harvard.edu/web/projects/0/search/"
    />
  )
}

// ── Project 1: Wiki ────────────────────────────────────────────────────────────
export function Proj1Slide1() {
  return (
    <ProjectSlide
      kicker={['Session 3 · Submit Wiki', 'جلسهٔ ۳ · ارسال Wiki']}
      title={['Wiki — Build a Markdown Encyclopedia', 'Wiki — یک دانشنامهٔ Markdown بسازید']}
      lede={['Build a Wikipedia-like site where every entry is stored as Markdown and rendered to HTML.', 'یک سایت شبیه ویکی‌پدیا بسازید که هر ورودی به‌صورت Markdown ذخیره و به HTML تبدیل می‌شود.']}
      visual={{
        type: 'steps',
        steppable: true,
        nodes: [
          { en: 'URL', fa: 'URL' },
          { en: 'View', fa: 'View' },
          { en: 'Markdown', fa: 'Markdown' },
          { en: 'HTML', fa: 'HTML' },
        ],
      }}
      reqs={[
        ['Entry page at /wiki/TITLE renders the Markdown entry as HTML', 'Index page lists all entries as clickable links', 'Search: exact match redirects; partial match shows results list', 'Create New Page with title + Markdown textarea; reject duplicate titles', 'Edit Page: pre-populate textarea with existing content', 'Random Page: go to a random entry', 'Markdown to HTML using python-markdown2 or custom converter'],
        ['صفحهٔ ورودی در /wiki/TITLE محتوای Markdown را به HTML تبدیل می‌کند', 'صفحهٔ index همهٔ ورودی‌ها را به‌عنوان لینک قابل کلیک نشان می‌دهد', 'جستجو: تطابق کامل redirect می‌کند؛ تطابق جزئی فهرست نتایج نشان می‌دهد', 'ایجاد صفحهٔ جدید با عنوان + textarea Markdown؛ عنوان تکراری رد می‌شود', 'ویرایش صفحه: textarea با محتوای موجود پر می‌شود', 'صفحهٔ تصادفی: به یک ورودی تصادفی برو', 'تبدیل Markdown به HTML با python-markdown2 یا مبدل سفارشی'],
      ]}
      code={`# encyclopedia/views.py\nfrom django.shortcuts import render, redirect\nfrom . import util\nimport markdown2\n\ndef entry(request, title):\n    content = util.get_entry(title)\n    if content is None:\n        return render(request, "encyclopedia/404.html", {"title": title})\n    return render(request, "encyclopedia/entry.html", {\n        "title": title,\n        "content": markdown2.markdown(content),\n    })\n\ndef search(request):\n    query = request.GET.get("q", "").strip()\n    if util.get_entry(query):\n        return redirect("entry", title=query)\n    results = [e for e in util.list_entries() if query.lower() in e.lower()]\n    return render(request, "encyclopedia/search.html", {"results": results})`}
      codeHint="python"
      activityTitle={['Starter: Get Entries Working', 'شروع: ورودی‌ها را راه‌اندازی کنید']}
      activity={[
        ['Run: python manage.py runserver', 'Visit /wiki/Python — does it show the Python entry?', 'Visit /wiki/DoesNotExist — do you get a proper 404?', 'Try the search box with "Py" — does it find Python?', 'pip install markdown2 and wire up the converter'],
        ['اجرا کنید: python manage.py runserver', 'به /wiki/Python بروید — آیا ورودی Python نشان می‌دهد؟', 'به /wiki/DoesNotExist بروید — آیا یک 404 مناسب می‌گیرید؟', 'جعبهٔ جستجو را با "Py" امتحان کنید — آیا Python پیدا می‌شود؟', 'pip install markdown2 و مبدل را راه‌اندازی کنید'],
      ]}
      activityCode={`pip install markdown2\n\n# util.py already provides:\n# util.list_entries()  → ["CSS", "Django", "Git", "HTML", "Python"]\n# util.get_entry(title) → markdown string or None\n# util.save_entry(title, content) → None`}
      activityCodeHint="bash"
      specUrl="https://cs50.harvard.edu/web/projects/1/wiki/"
    />
  )
}

export function Proj1Slide2() {
  return (
    <ProjectSlide
      kicker={['Session 3 · Submit Wiki', 'جلسهٔ ۳ · ارسال Wiki']}
      title={['Wiki — Tips and Edge Cases', 'Wiki — نکات و حالات مرزی']}
      lede={['Watch out for these before you submit.', 'قبل از ارسال این موارد را بررسی کنید.']}
      reqs={[
        ['Case-sensitive titles: "python" ≠ "Python" — decide on a strategy', 'Edit page must pre-populate the textarea with the raw Markdown, not the HTML', 'The |safe filter is required in the template to render the converted HTML', 'Partial search should match substrings, case-insensitively', 'Saving a new page with a duplicate title must show an error, not overwrite', 'Random Page should use Python\'s random.choice on the entry list'],
        ['عنوان‌های حساس به حروف: "python" ≠ "Python" — یک استراتژی تعیین کنید', 'صفحهٔ ویرایش باید textarea را با Markdown خام پر کند، نه HTML', 'فیلتر |safe در template لازم است تا HTML تبدیل‌شده رندر شود', 'جستجوی جزئی باید زیررشته‌ها را بدون توجه به حروف پیدا کند', 'ذخیرهٔ صفحهٔ جدید با عنوان تکراری باید خطا نشان دهد، نه بازنویسی کند', 'صفحهٔ تصادفی باید از random.choice پایتون روی فهرست ورودی‌ها استفاده کند'],
      ]}
      code={`{# encyclopedia/templates/encyclopedia/entry.html #}\n{% extends "encyclopedia/layout.html" %}\n{% block title %}{{ title }}{% endblock %}\n{% block body %}\n  <h1>{{ title }}</h1>\n  {# |safe is required — markdown2 output is trusted HTML #}\n  <div class="content">{{ content|safe }}</div>\n  <a href="{% url 'edit' title %}">Edit</a>\n{% endblock %}\n\n# Random page view\nimport random\ndef random_page(request):\n    entries = util.list_entries()\n    title = random.choice(entries)\n    return redirect("entry", title=title)`}
      codeHint="html"
      activityTitle={['Peer Review Questions', 'سوالات بررسی همتا']}
      activity={[
        ['Create a new entry — does it appear on the index?', 'Edit an existing entry — does the old Markdown appear in the textarea?', 'Search for "py" (lowercase) — does Python appear in results?', 'Try creating an entry that already exists — is there an error message?', 'Click Random Page multiple times — does it vary?'],
        ['یک ورودی جدید بسازید — آیا در index ظاهر می‌شود؟', 'یک ورودی موجود را ویرایش کنید — آیا Markdown قدیمی در textarea نشان داده می‌شود؟', 'برای "py" (حروف کوچک) جستجو کنید — آیا Python در نتایج ظاهر می‌شود؟', 'سعی کنید یک ورودی که قبلاً وجود دارد بسازید — آیا پیام خطا هست؟', 'چند بار روی صفحهٔ تصادفی کلیک کنید — آیا متفاوت است؟'],
      ]}
      activityCode={`# Common gotcha: using |safe\n# In Django templates, {{ variable }} auto-escapes HTML\n# markdown2 returns real HTML, so you must use |safe:\n\n{# Wrong — shows raw HTML tags as text #}\n{{ content }}\n\n{# Correct — renders the HTML properly #}\n{{ content|safe }}`}
      activityCodeHint="html"
      specUrl="https://cs50.harvard.edu/web/projects/1/wiki/"
    />
  )
}

// ── Project 2: Commerce ────────────────────────────────────────────────────────
export function Proj2Slide1() {
  return (
    <ProjectSlide
      kicker={['Session 4 · Submit Commerce', 'جلسهٔ ۴ · ارسال Commerce']}
      title={['Commerce — Auction Site', 'Commerce — سایت حراجی']}
      lede={["Build an eBay-like auction site with Django models for listings, bids, comments, and a watchlist.", 'یک سایت حراجی شبیه eBay با Model‌های Django برای آگهی، پیشنهاد، نظر و watchlist بسازید.']}
      visual={{
        type: 'diagram',
        actors: [
          { en: 'User', fa: 'کاربر' },
          { en: 'Listing', fa: 'آگهی' },
          { en: 'Bid', fa: 'پیشنهاد' },
          { en: 'Watchlist', fa: 'Watchlist' },
        ],
        messages: [
          { from: 0, to: 1, en: 'owns listing', fa: 'مالک آگهی' },
          { from: 0, to: 2, en: 'places bid', fa: 'پیشنهاد می‌دهد' },
          { from: 2, to: 1, en: 'belongs to', fa: 'متعلق به' },
          { from: 0, to: 3, en: 'saves listing', fa: 'آگهی را ذخیره می‌کند' },
        ],
      }}
      reqs={[
        ['Models: Listing (title, description, starting_bid, image, category, active, owner), Bid (amount, bidder, listing), Comment (text, author, listing)', 'Active listings page shows current price (max bid or starting bid)', 'Listing detail: add to/remove from watchlist, place bid (must exceed current), close auction (owner only)', 'Watchlist page for signed-in users', 'Categories page: list all categories; click to see active listings in that category', 'Django admin: manage listings, bids, and comments'],
        ['Model‌ها: Listing، Bid، Comment', 'صفحهٔ آگهی‌های فعال قیمت فعلی را نشان می‌دهد (بالاترین پیشنهاد یا قیمت شروع)', 'جزئیات آگهی: افزودن/حذف از watchlist، ثبت پیشنهاد، بستن حراج (فقط مالک)', 'صفحهٔ Watchlist برای کاربران وارد شده', 'صفحهٔ دسته‌بندی‌ها: فهرست همه؛ کلیک برای آگهی‌های فعال آن دسته', 'مدیریت از طریق Django admin'],
      ]}
      code={`# auctions/models.py\nfrom django.db import models\nfrom django.contrib.auth.models import User\n\nclass Listing(models.Model):\n    title = models.CharField(max_length=200)\n    description = models.TextField()\n    starting_bid = models.DecimalField(max_digits=10, decimal_places=2)\n    image = models.URLField(blank=True)\n    category = models.CharField(max_length=100, blank=True)\n    active = models.BooleanField(default=True)\n    owner = models.ForeignKey(User, on_delete=models.CASCADE)\n    created_at = models.DateTimeField(auto_now_add=True)\n\n    def current_price(self):\n        top = self.bids.order_by("-amount").first()\n        return top.amount if top else self.starting_bid`}
      codeHint="python"
      activityTitle={['Starter: Set Up Models', 'شروع: Model‌ها را راه‌اندازی کنید']}
      activity={[
        ['Define the three models in auctions/models.py', 'Run makemigrations and migrate', 'Register all models in admin.py', 'Open /admin and create one test listing manually', 'Verify the listing appears on the index page'],
        ['سه model را در auctions/models.py تعریف کنید', 'makemigrations و migrate اجرا کنید', 'همهٔ model‌ها را در admin.py ثبت کنید', '/admin را باز کنید و یک آگهی آزمایشی بسازید', 'مطمئن شوید آگهی در صفحهٔ index ظاهر می‌شود'],
      ]}
      activityCode={`python manage.py makemigrations auctions\npython manage.py migrate\n\n# auctions/admin.py\nfrom django.contrib import admin\nfrom .models import Listing, Bid, Comment\n\nadmin.site.register(Listing)\nadmin.site.register(Bid)\nadmin.site.register(Comment)`}
      activityCodeHint="python"
      specUrl="https://cs50.harvard.edu/web/2020/projects/2/commerce/"
    />
  )
}

export function Proj2Slide2() {
  return (
    <ProjectSlide
      kicker={['Session 4 · Submit Commerce', 'جلسهٔ ۴ · ارسال Commerce']}
      title={['Commerce — Bid Validation & Closing', 'Commerce — اعتبارسنجی پیشنهاد و بستن حراج']}
      lede={['The trickiest parts: bid validation, winner determination, and closing the auction.', 'سخت‌ترین بخش‌ها: اعتبارسنجی پیشنهاد، تعیین برنده و بستن حراج.']}
      reqs={[
        ['Bid must be ≥ starting_bid AND > current highest bid', 'Show an error if bid is too low', 'Owner can close the auction — the highest bidder wins', 'Closed listing shows winner to winner and owner', 'Only signed-in users can bid', 'Watchlist state changes without reloading is a bonus'],
        ['پیشنهاد باید ≥ starting_bid و > بالاترین پیشنهاد فعلی باشد', 'اگر پیشنهاد خیلی کم است خطا نشان دهید', 'مالک می‌تواند حراج را ببندد — بالاترین پیشنهاددهنده برنده می‌شود', 'آگهی بسته‌شده برنده را به برنده و مالک نشان می‌دهد', 'فقط کاربران وارد شده می‌توانند پیشنهاد بدهند', 'تغییر وضعیت watchlist بدون reload یک امکان اضافه است'],
      ]}
      code={`# auctions/views.py\nfrom django.contrib.auth.decorators import login_required\nfrom django.contrib import messages\n\n@login_required\ndef place_bid(request, listing_id):\n    listing = get_object_or_404(Listing, pk=listing_id, active=True)\n    amount = Decimal(request.POST["amount"])\n    if amount < listing.starting_bid or amount <= listing.current_price():\n        messages.error(request, "Bid must exceed the current price.")\n        return redirect("listing", listing_id)\n    Bid.objects.create(listing=listing, bidder=request.user, amount=amount)\n    return redirect("listing", listing_id)\n\n@login_required\ndef close_auction(request, listing_id):\n    listing = get_object_or_404(Listing, pk=listing_id, owner=request.user)\n    listing.active = False\n    listing.save()\n    return redirect("listing", listing_id)`}
      codeHint="python"
      activityTitle={['Edge Case Testing', 'آزمون حالات مرزی']}
      activity={[
        ['Place a bid that is equal to the current price — should fail', 'Place a bid that is lower than starting_bid — should fail', 'Place a valid bid, then try to close the auction as a different user — should fail', 'Close the auction as the owner — highest bidder should be shown as winner', 'View the closed listing while logged in as the winner'],
        ['پیشنهادی برابر قیمت فعلی بدهید — باید رد شود', 'پیشنهادی کمتر از starting_bid بدهید — باید رد شود', 'پیشنهاد معتبر بدهید، سپس به‌عنوان کاربر دیگری سعی کنید حراج را ببندید — باید شکست بخورد', 'به‌عنوان مالک حراج را ببندید — بالاترین پیشنهاددهنده باید برنده نشان داده شود', 'آگهی بسته را در حالی که با حساب برنده وارد شده‌اید ببینید'],
      ]}
      activityCode={`# Quick test in Django shell\npython manage.py shell\n\nfrom auctions.models import Listing, Bid\nfrom django.contrib.auth.models import User\n\nlisting = Listing.objects.get(pk=1)\nprint(listing.current_price())  # should be starting_bid or max bid\n\n# Check bids ordered by amount\nfor bid in listing.bids.order_by("-amount"):\n    print(bid.bidder, bid.amount)`}
      activityCodeHint="python"
      specUrl="https://cs50.harvard.edu/web/2020/projects/2/commerce/"
    />
  )
}

// ── Project 3: Mail ────────────────────────────────────────────────────────────
export function Proj3Slide1() {
  return (
    <ProjectSlide
      kicker={['Session 5 · Submit Mail', 'جلسهٔ ۵ · ارسال Mail']}
      title={['Mail — Single-Page Email Client', 'Mail — کلاینت ایمیل تک‌صفحه‌ای']}
      lede={['Build a Gmail-like SPA entirely in JavaScript using a Django REST API that is already provided.', 'یک SPA شبیه Gmail کاملاً در JavaScript بسازید که از یک REST API آمادهٔ Django استفاده می‌کند.']}
      visual={{
        type: 'compare',
        left: {
          title: { en: 'Django API', fa: 'API جنگو' },
          items: [
            { en: 'GET /emails/inbox', fa: 'GET /emails/inbox' },
            { en: 'POST /emails', fa: 'POST /emails' },
            { en: 'PUT /emails/id', fa: 'PUT /emails/id' },
          ],
        },
        right: {
          title: { en: 'inbox.js SPA', fa: 'SPA در inbox.js' },
          items: [
            { en: 'fetch + render', fa: 'fetch + رندر' },
            { en: 'hide/show views', fa: 'پنهان/نمایش view' },
            { en: 'no full reload', fa: 'بدون reload کامل' },
          ],
        },
      }}
      reqs={[
        ['Send mail: compose form → POST /emails', 'Inbox / Sent / Archive views via GET /emails/{mailbox}', 'View email: GET /emails/{id} — mark as read on open', 'Archive/Unarchive: PUT /emails/{id} {archived: true/false}', 'Reply: pre-fill composition form with Re: subject and quoted body', 'No page reload for any navigation — hide/show divs', 'All work must be in inbox.js only'],
        ['ارسال ایمیل: فرم نوشتن → POST /emails', 'نمای Inbox / Sent / Archive از طریق GET /emails/{mailbox}', 'مشاهدهٔ ایمیل: GET /emails/{id} — هنگام باز کردن به‌عنوان خوانده‌شده علامت‌گذاری کنید', 'آرشیو/لغو آرشیو: PUT /emails/{id} {archived: true/false}', 'پاسخ: فرم نوشتن با Re: موضوع و متن نقل‌شده پر می‌شود', 'هیچ reload صفحه برای هیچ پیمایشی — div ها را نشان/پنهان کنید', 'همهٔ کار باید فقط در inbox.js باشد'],
      ]}
      code={`// inbox.js — fetch helper pattern\nasync function loadMailbox(mailbox) {\n  // Show the mailbox, hide compose and email view\n  document.querySelector("#emails-view").style.display = "block";\n  document.querySelector("#compose-view").style.display = "none";\n\n  document.querySelector("#emails-view").innerHTML =\n    \`<h3>\${mailbox.charAt(0).toUpperCase() + mailbox.slice(1)}</h3>\`;\n\n  const response = await fetch(\`/emails/\${mailbox}\`);\n  const emails = await response.json();\n\n  emails.forEach(email => {\n    const div = document.createElement("div");\n    div.className = \`email-row \${email.read ? "read" : "unread"}\`;\n    div.innerHTML = \`<span>\${email.sender}</span>\n      <span>\${email.subject}</span>\n      <span>\${email.timestamp}</span>\`;\n    div.addEventListener("click", () => viewEmail(email.id));\n    document.querySelector("#emails-view").append(div);\n  });\n}`}
      codeHint="js"
      activityTitle={['Starter: Inbox First', 'شروع: ابتدا Inbox']}
      activity={[
        ['Run python manage.py runserver and log in', 'Open the browser console — no errors?', 'Click "Inbox" — do existing emails appear?', 'Send a test email to yourself', 'Check the Sent mailbox — does it appear?'],
        ['python manage.py runserver اجرا و وارد شوید', 'Console مرورگر را باز کنید — خطایی نیست؟', 'روی "Inbox" کلیک کنید — آیا ایمیل‌های موجود ظاهر می‌شوند؟', 'یک ایمیل آزمایشی برای خودتان ارسال کنید', 'صندوق Sent را بررسی کنید — آیا ظاهر می‌شود؟'],
      ]}
      activityCode={`# API endpoints already implemented for you:\n# GET    /emails/<mailbox>    → list emails in inbox/sent/archive\n# GET    /emails/<id>         → get one email\n# POST   /emails              → send an email\n# PUT    /emails/<id>         → update read/archived status\n\n# Test in browser console:\nfetch("/emails/inbox").then(r=>r.json()).then(console.log)`}
      activityCodeHint="js"
      specUrl="https://cs50.harvard.edu/web/projects/3/mail/"
    />
  )
}

export function Proj3Slide2() {
  return (
    <ProjectSlide
      kicker={['Session 5 · Submit Mail', 'جلسهٔ ۵ · ارسال Mail']}
      title={['Mail — View, Mark Read, Archive', 'Mail — مشاهده، خوانده‌شده، آرشیو']}
      lede={['The trickiest interactions: marking emails read on view and toggling archive state.', 'سخت‌ترین تعاملات: علامت‌گذاری ایمیل‌ها به‌عنوان خوانده‌شده هنگام مشاهده و تغییر وضعیت آرشیو.']}
      reqs={[
        ['viewEmail(id): fetch email, display all fields in a new div', 'Immediately PUT /emails/{id} {read: true} when viewing', 'Archive button visible for Inbox emails, Unarchive for Archive emails', 'After archive/unarchive → load inbox (not the archived mailbox)', 'Reply button: prefill compose with "Re:" subject and body quoting original', 'Unread emails should look visually distinct from read ones'],
        ['viewEmail(id): ایمیل را fetch کنید، همهٔ فیلدها را در یک div جدید نشان دهید', 'فوراً PUT /emails/{id} {read: true} هنگام مشاهده', 'دکمهٔ Archive برای ایمیل‌های Inbox، Unarchive برای آرشیو قابل مشاهده است', 'بعد از آرشیو/لغو آرشیو → inbox را بارگذاری کنید (نه mailbox آرشیو)', 'دکمهٔ Reply: فرم نوشتن را با موضوع "Re:" و متن نقل‌شده پر کنید', 'ایمیل‌های خوانده‌نشده باید بصری از ایمیل‌های خوانده‌شده متمایز باشند'],
      ]}
      code={`// Mark as read and show email\nasync function viewEmail(id) {\n  // Mark read immediately\n  await fetch(\`/emails/\${id}\`, {\n    method: "PUT",\n    body: JSON.stringify({ read: true }),\n  });\n\n  const response = await fetch(\`/emails/\${id}\`);\n  const email = await response.json();\n\n  // Hide other views, show email-view\n  document.querySelector("#emails-view").style.display = "none";\n  document.querySelector("#email-view").style.display = "block";\n  document.querySelector("#email-view").innerHTML = \`\n    <p><strong>From:</strong> \${email.sender}</p>\n    <p><strong>To:</strong> \${email.recipients.join(", ")}</p>\n    <p><strong>Subject:</strong> \${email.subject}</p>\n    <p><strong>Timestamp:</strong> \${email.timestamp}</p>\n    <hr/>\n    <p>\${email.body}</p>\n  \`;\n}`}
      codeHint="js"
      activityTitle={['Test the Full Flow', 'آزمون جریان کامل']}
      activity={[
        ['Send an email → go to Inbox → click it → is it marked read?', 'Archive the email → does it disappear from Inbox?', 'Check Archive mailbox → does it appear there with an Unarchive button?', 'Click Reply → is the compose form pre-filled correctly?', 'Send a reply → does it appear in Sent?'],
        ['یک ایمیل ارسال کنید → به Inbox بروید → روی آن کلیک کنید → آیا خوانده‌شده علامت‌گذاری می‌شود؟', 'ایمیل را آرشیو کنید → آیا از Inbox ناپدید می‌شود؟', 'صندوق آرشیو را بررسی کنید → آیا با دکمهٔ Unarchive ظاهر می‌شود؟', 'روی Reply کلیک کنید → آیا فرم نوشتن درست پر شده است؟', 'یک پاسخ ارسال کنید → آیا در Sent ظاهر می‌شود؟'],
      ]}
      activityCode={`// Reply pre-fill example\nfunction composeReply(email) {\n  document.querySelector("#compose-view").style.display = "block";\n  document.querySelector("#emails-view").style.display = "none";\n\n  document.querySelector("#compose-recipients").value = email.sender;\n  const subject = email.subject.startsWith("Re:")\n    ? email.subject\n    : \`Re: \${email.subject}\`;\n  document.querySelector("#compose-subject").value = subject;\n  document.querySelector("#compose-body").value =\n    \`On \${email.timestamp} \${email.sender} wrote:\\n\${email.body}\\n\\n---\\n\`;\n}`}
      activityCodeHint="js"
      specUrl="https://cs50.harvard.edu/web/projects/3/mail/"
    />
  )
}

// ── Project 4: Network ─────────────────────────────────────────────────────────
export function Proj4Slide1() {
  return (
    <ProjectSlide
      kicker={['Session 7 · Submit Network', 'جلسهٔ ۷ · ارسال Network']}
      title={['Network — Social Network', 'Network — شبکهٔ اجتماعی']}
      lede={['Build a Threads-like social network: posts, profiles, follow/unfollow, likes, and pagination.', 'یک شبکهٔ اجتماعی شبیه Threads بسازید: پست، پروفایل، دنبال کردن، like و صفحه‌بندی.']}
      visual={{
        type: 'steps',
        steppable: true,
        nodes: [
          { en: 'Post', fa: 'پست' },
          { en: 'Profile', fa: 'پروفایل' },
          { en: 'Follow', fa: 'دنبال' },
          { en: 'Like / Edit', fa: 'Like / ویرایش' },
        ],
      }}
      reqs={[
        ['New post: signed-in users submit text via textarea + button', 'All Posts: most recent first, with username/timestamp/likes', 'Profile page: follower count, following count, all posts, Follow/Unfollow button', 'Following feed: posts from followed users only', 'Pagination: 10 posts per page with Next/Previous', 'Edit post: inline textarea, no page reload, only your own posts', '"Like" toggle: async fetch, update count without reload'],
        ['پست جدید: کاربران وارد شده متن ارسال می‌کنند با textarea + دکمه', 'همهٔ پست‌ها: جدیدترین اول، با نام کاربری، زمان و like', 'صفحهٔ پروفایل: تعداد دنبال‌کنندگان، دنبال‌شوندگان، همهٔ پست‌ها، دکمهٔ Follow/Unfollow', 'فید Following: فقط پست‌های کاربران دنبال‌شده', 'صفحه‌بندی: ۱۰ پست در هر صفحه با Next/Previous', 'ویرایش پست: textarea خطی، بدون reload، فقط پست‌های خودت', 'تغییر Like: fetch غیرهمزمان، به‌روزرسانی تعداد بدون reload'],
      ]}
      code={`# network/models.py\nfrom django.db import models\nfrom django.contrib.auth.models import AbstractUser\n\nclass User(AbstractUser):\n    following = models.ManyToManyField(\n        "self", symmetrical=False, related_name="followers", blank=True\n    )\n\nclass Post(models.Model):\n    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name="posts")\n    content = models.TextField()\n    timestamp = models.DateTimeField(auto_now_add=True)\n    likes = models.ManyToManyField(User, related_name="liked_posts", blank=True)\n\n    def likes_count(self):\n        return self.likes.count()\n\n    class Meta:\n        ordering = ["-timestamp"]`}
      codeHint="python"
      activityTitle={['Starter: Posts and Feed', 'شروع: پست‌ها و فید']}
      activity={[
        ['Create a superuser: python manage.py createsuperuser', 'Run the server and register two users', 'Post a message as user A', 'Log in as user B — follow user A via the profile page', 'Check the Following feed — does user A\'s post appear?'],
        ['یک superuser بسازید: python manage.py createsuperuser', 'سرور را اجرا کنید و دو کاربر ثبت‌نام کنید', 'به‌عنوان کاربر A یک پیام ارسال کنید', 'به‌عنوان کاربر B وارد شوید — کاربر A را از صفحهٔ پروفایل دنبال کنید', 'فید Following را بررسی کنید — آیا پست کاربر A ظاهر می‌شود؟'],
      ]}
      activityCode={`# Like toggle API view\nimport json\nfrom django.http import JsonResponse\nfrom django.contrib.auth.decorators import login_required\n\n@login_required\ndef toggle_like(request, post_id):\n    if request.method != "PUT":\n        return JsonResponse({"error": "PUT required"}, status=400)\n    post = Post.objects.get(pk=post_id)\n    if request.user in post.likes.all():\n        post.likes.remove(request.user)\n        liked = False\n    else:\n        post.likes.add(request.user)\n        liked = True\n    return JsonResponse({"liked": liked, "count": post.likes_count()})`}
      activityCodeHint="python"
      specUrl="https://cs50.harvard.edu/web/projects/4/network/"
    />
  )
}

export function Proj4Slide2() {
  return (
    <ProjectSlide
      kicker={['Session 7 · Submit Network', 'جلسهٔ ۷ · ارسال Network']}
      title={['Network — Inline Edit and Pagination', 'Network — ویرایش خطی و صفحه‌بندی']}
      lede={['Two technically interesting features: editing posts in-place with JavaScript and paginating with Django.', 'دو ویژگی جالب فنی: ویرایش پست در جای خود با JavaScript و صفحه‌بندی با Django.']}
      reqs={[
        ['Edit link only visible on your own posts', 'Clicking Edit replaces post content with a textarea', 'Save sends PUT to an API endpoint, updates DOM without reload', 'Cannot edit someone else\'s post via any route (enforce server-side)', 'Pagination: Django Paginator with page=N query param', '"Previous" hidden on page 1; "Next" hidden on last page'],
        ['لینک Edit فقط روی پست‌های خودتان قابل مشاهده است', 'کلیک روی Edit محتوای پست را با textarea جایگزین می‌کند', 'Save یک PUT به endpoint API می‌فرستد، DOM را بدون reload به‌روز می‌کند', 'ویرایش پست دیگری از هر مسیری ممکن نیست (سمت سرور اجرا کنید)', 'صفحه‌بندی: Django Paginator با پارامتر page=N', '"Previous" در صفحهٔ ۱ مخفی است؛ "Next" در آخرین صفحه مخفی است'],
      ]}
      code={`# views.py — pagination\nfrom django.core.paginator import Paginator\n\ndef index(request):\n    posts = Post.objects.all()          # already ordered by -timestamp\n    paginator = Paginator(posts, 10)\n    page_number = request.GET.get("page", 1)\n    page_obj = paginator.get_page(page_number)\n    return render(request, "network/index.html", {"page_obj": page_obj})\n\n# views.py — edit (API)\n@login_required\ndef edit_post(request, post_id):\n    post = get_object_or_404(Post, pk=post_id, author=request.user)\n    data = json.loads(request.body)\n    post.content = data["content"]\n    post.save()\n    return JsonResponse({"content": post.content})`}
      codeHint="python"
      activityTitle={['Security: Prevent Cross-User Edits', 'امنیت: جلوگیری از ویرایش توسط دیگران']}
      activity={[
        ['In the browser console, craft a PUT fetch to /edit/1 while logged in as user B', 'The server should return 403 — does it?', 'Remove the author=request.user filter from the view — what happens?', 'Add it back and re-test', 'Discuss: why can\'t we rely on hiding the Edit button on the front-end only?'],
        ['در Console مرورگر، یک fetch PUT به /edit/1 بسازید در حالی که به‌عنوان کاربر B وارد شده‌اید', 'سرور باید 403 برگرداند — آیا برمی‌گرداند؟', 'فیلتر author=request.user را از view حذف کنید — چه اتفاقی می‌افتد؟', 'آن را برگردانید و دوباره آزمایش کنید', 'بحث: چرا نمی‌توانیم فقط به پنهان کردن دکمهٔ Edit در فرانت‌اند اعتماد کنیم؟'],
      ]}
      activityCode={`// Inline edit JavaScript\nfunction makeEditable(postDiv, postId) {\n  const content = postDiv.querySelector(".post-content");\n  const original = content.innerText;\n  const textarea = document.createElement("textarea");\n  textarea.value = original;\n  content.replaceWith(textarea);\n\n  const saveBtn = document.createElement("button");\n  saveBtn.textContent = "Save";\n  saveBtn.onclick = async () => {\n    const res = await fetch(\`/edit/\${postId}\`, {\n      method: "PUT",\n      body: JSON.stringify({ content: textarea.value }),\n    });\n    const data = await res.json();\n    textarea.replaceWith(content);\n    content.innerText = data.content;\n    saveBtn.remove();\n  };\n  postDiv.append(saveBtn);\n}`}
      activityCodeHint="js"
      specUrl="https://cs50.harvard.edu/web/projects/4/network/"
    />
  )
}

// ── Final Project / Capstone ───────────────────────────────────────────────────
export function FinalSlide1() {
  return (
    <ProjectSlide
      kicker={['Session 8 · Submit Capstone', 'جلسهٔ ۸ · ارسال Capstone']}
      title={['Design Your Own Web Application', 'اپ وب خودتان را طراحی کنید']}
      lede={['The final project is open-ended: build anything meaningful with Django on the back-end and JavaScript on the front-end.', 'پروژهٔ نهایی آزاد است: هر چیز معنادار با Django در بک‌اند و JavaScript در فرانت‌اند بسازید.']}
      visual={{
        type: 'compare',
        left: {
          title: { en: 'Must include', fa: 'باید باشد' },
          items: [
            { en: 'Django + model', fa: 'Django + مدل' },
            { en: 'JavaScript UI', fa: 'رابط JavaScript' },
            { en: 'Responsive layout', fa: 'چیدمان واکنش‌گرا' },
          ],
        },
        right: {
          title: { en: 'Must not copy', fa: 'نباید کپی شود' },
          items: [
            { en: 'Search / Wiki', fa: 'Search / Wiki' },
            { en: 'Commerce / Mail', fa: 'Commerce / Mail' },
            { en: 'Network clone', fa: 'کپی Network' },
          ],
        },
      }}
      reqs={[
        ['Must use Django (at least one model) on the back-end', 'Must use JavaScript on the front-end', 'Must be mobile-responsive', 'Must be distinct from the four assigned projects', 'Must be more complex than any single assigned project', 'README.md required: distinctiveness, complexity, file descriptions, how to run'],
        ['باید از Django (حداقل یک model) در بک‌اند استفاده کند', 'باید از JavaScript در فرانت‌اند استفاده کند', 'باید mobile-responsive باشد', 'باید از چهار پروژهٔ تعیین‌شده متمایز باشد', 'باید پیچیده‌تر از هر پروژهٔ تعیین‌شده‌ای باشد', 'README.md لازم است: تمایز، پیچیدگی، توضیح فایل‌ها، نحوهٔ اجرا'],
      ]}
      code={`# Idea generation — think about a real problem you have:\n# · Study session scheduler with Pomodoro timer\n# · Recipe box with ingredient search and shopping list\n# · Book club tracker with discussion threads\n# · Habit tracker with streak visualization\n# · Collaborative to-do board with real-time updates\n\n# NOT allowed (too similar to assigned projects):\n# · Another e-commerce site → too similar to Commerce\n# · Another social feed → too similar to Network\n# · Another wiki → too similar to Wiki`}
      codeHint="python"
      activityTitle={['Brainstorm and Scope', 'طوفان فکری و تعیین محدوده']}
      activity={[
        ['Write down three ideas in 5 minutes', 'For each: list at least one model and one JavaScript interaction', 'Cross out anything that overlaps too much with Search/Wiki/Commerce/Mail/Network', 'Pick the one that excites you most', 'Write a one-paragraph README draft describing it'],
        ['در ۵ دقیقه سه ایده بنویسید', 'برای هر ایده: حداقل یک model و یک تعامل JavaScript فهرست کنید', 'هر چیزی که خیلی شبیه به Search/Wiki/Commerce/Mail/Network است خط بزنید', 'آنی را انتخاب کنید که بیشتر هیجان‌زده‌تان می‌کند', 'یک پاراگراف پیش‌نویس README بنویسید که آن را توصیف کند'],
      ]}
      activityCode={`# README.md template\n# Distinctiveness and Complexity\n# My app is a [description]. It differs from the course projects because…\n# The complexity comes from [feature 1], [feature 2], and [feature 3].\n\n# Files\n# app/models.py — [describe]\n# app/views.py  — [describe]\n# static/app.js — [describe]\n\n# How to Run\n# 1. pip install -r requirements.txt\n# 2. python manage.py migrate\n# 3. python manage.py runserver`}
      activityCodeHint="bash"
      specUrl="https://cs50.harvard.edu/web/projects/final/capstone/"
    />
  )
}

export function FinalSlide2() {
  return (
    <ProjectSlide
      kicker={['Session 8 · Submit Capstone', 'جلسهٔ ۸ · ارسال Capstone']}
      title={['Final Project — Checklist Before Submitting', 'پروژهٔ نهایی — چک‌لیست قبل از ارسال']}
      lede={['Before recording your screencast and submitting, run through every item below.', 'قبل از ضبط screencast و ارسال، هر آیتم زیر را بررسی کنید.']}
      visual={SUBMIT_FLOW}
      reqs={[
        ['README.md present with all required sections', 'Django model(s) with at least one real relationship', 'JavaScript makes at least one async fetch call', 'Pages are responsive on mobile (test at 375 px wide)', 'SECRET_KEY is in .env, not in settings.py', 'DEBUG = False is configurable via environment', 'python manage.py test runs with no errors', 'App is distinct: clearly different from all four projects'],
        ['README.md با همهٔ بخش‌های لازم موجود است', 'Model(s) Django با حداقل یک رابطهٔ واقعی', 'JavaScript حداقل یک فراخوانی fetch غیرهمزمان انجام می‌دهد', 'صفحات روی موبایل responsive هستند (در عرض ۳۷۵ پیکسل آزمایش کنید)', 'SECRET_KEY در .env است، نه در settings.py', 'DEBUG = False از طریق محیط قابل پیکربندی است', 'python manage.py test بدون خطا اجرا می‌شود', 'اپ متمایز است: به‌وضوح از هر چهار پروژه متفاوت است'],
      ]}
      code={`# Pre-submit checklist commands\npython manage.py test            # all tests pass\npython manage.py check --deploy  # deployment checks\npython -c "import os; print(os.environ.get('SECRET_KEY', 'MISSING'))"\n\n# Screencast requirements:\n# · Max 5 minutes\n# · Begin with edX + GitHub username on screen\n# · Show the app live — no code walkthrough\n# · Timestamp each required feature in the description\n\n# Submit at: https://cs50.me/cs50w`}
      codeHint="bash"
      activityTitle={['Final Peer Demo', 'دمو نهایی همتا']}
      activity={[
        ['Demo your app to a classmate in 3 minutes', 'Show: one model being created, one fetch interaction, one mobile view', 'Classmate asks: "How is this different from Commerce?" — answer in one sentence', 'Exchange README drafts — is the complexity section convincing?', 'Give each other one improvement suggestion'],
        ['اپ خود را در ۳ دقیقه به یک همکلاسی نشان دهید', 'نشان دهید: یک model در حال ساخته شدن، یک تعامل fetch، یک نمای موبایل', 'همکلاسی می‌پرسد: "این چطور با Commerce فرق دارد؟" — در یک جمله پاسخ دهید', 'پیش‌نویس‌های README را عوض کنید — آیا بخش پیچیدگی قانع‌کننده است؟', 'به یکدیگر یک پیشنهاد بهبود بدهید'],
      ]}
      activityCode={`# Record screencast with OBS or built-in tools:\n# Linux:  kazam, simplescreenrecorder, OBS\n# macOS:  QuickTime Player → New Screen Recording\n# Windows: Xbox Game Bar (Win + G)\n\n# Upload to YouTube as Unlisted or Public\n# Add chapter timestamps in the description:\n# 0:00 — Intro (edX + GitHub usernames)\n# 0:15 — Create a new [feature]\n# 1:30 — JavaScript async interaction\n# 2:45 — Mobile view\n# 3:30 — README walkthrough`}
      activityCodeHint="bash"
      specUrl="https://cs50.harvard.edu/web/projects/final/capstone/"
    />
  )
}

function submitSlide({ kicker, title, branch, checklist, peer, specUrl }) {
  return (
    <ProjectSlide
      kicker={kicker}
      title={title}
      lede={[
        'Before you submit, walk this checklist. The flow lights up: code → commit → push → screencast → form.',
        'قبل از ارسال این چک‌لیست را بروید. مسیر روشن می‌شود: کد ← commit ← push ← screencast ← فرم.',
      ]}
      visual={SUBMIT_FLOW}
      reqs={[checklist[0], checklist[1]]}
      code={`# Submit flow\ngit status\ngit add .\ngit commit -m "Submit ${branch.split('/').pop()}"\ngit push origin ${branch}\n\n# Record a short screencast showing every required feature\n# Then fill the submit form at https://cs50.me/cs50w`}
      codeHint="bash"
      activityTitle={['Peer demo before submit', 'دمو همتا قبل از ارسال']}
      activity={[peer[0], peer[1]]}
      activityCode={`# Branch tip\n# git checkout -b ${branch}\n# Keep commits small; push when green.`}
      activityCodeHint="bash"
      specUrl={specUrl}
    />
  )
}

export function Proj0Slide3() {
  return submitSlide({
    kicker: ['Session 1 · Submit Search', 'جلسهٔ ۱ · ارسال Search'],
    title: ['Search — Checklist Before Submitting', 'Search — چک‌لیست قبل از ارسال'],
    branch: 'web50/projects/2020/x/search',
    checklist: [
      ['Three pages linked in the upper right', 'Forms use method="get" with correct field names', 'I\'m Feeling Lucky works', 'Advanced Search button is blue with white text', 'Passes W3C HTML validator', 'Pushed to the correct GitHub branch'],
      ['سه صفحه در بالا-راست به هم لینک دارند', 'فرم‌ها method="get" و نام فیلد درست دارند', 'I\'m Feeling Lucky کار می‌کند', 'دکمهٔ Advanced آبی با متن سفید است', 'از اعتبارسنج W3C رد می‌شود', 'به شاخهٔ درست GitHub push شده'],
    ],
    peer: [
      ['Partner opens your three URLs', 'Partner tries Lucky and Advanced', 'Fix anything they catch before you push'],
      ['هم‌تیمی سه URL شما را باز می‌کند', 'Lucky و Advanced را امتحان می‌کند', 'قبل از push هر ایرادی را درست کنید'],
    ],
    specUrl: 'https://cs50.harvard.edu/web/projects/0/search/',
  })
}

export function Proj1Slide3() {
  return submitSlide({
    kicker: ['Session 3 · Submit Wiki', 'جلسهٔ ۳ · ارسال Wiki'],
    title: ['Wiki — Checklist Before Submitting', 'Wiki — چک‌لیست قبل از ارسال'],
    branch: 'web50/projects/2020/x/wiki',
    checklist: [
      ['Index, entry, search, create, edit, random all work', 'Markdown renders with |safe', 'Duplicate titles rejected', '404 for missing entries', 'Pushed to the correct branch'],
      ['فهرست، ورودی، جستجو، ایجاد، ویرایش، تصادفی کار می‌کنند', 'Markdown با |safe رندر می‌شود', 'عنوان تکراری رد می‌شود', 'برای ورودی نبود ۴۰۴', 'به شاخهٔ درست push شده'],
    ],
    peer: [
      ['Create an entry, edit it, search a substring', 'Try a duplicate title', 'Hit Random twice'],
      ['یک ورودی بسازید، ویرایش و جستجوی جزئی', 'عنوان تکراری را امتحان کنید', 'دو بار Random بزنید'],
    ],
    specUrl: 'https://cs50.harvard.edu/web/projects/1/wiki/',
  })
}

export function Proj2Slide3() {
  return submitSlide({
    kicker: ['Session 4 · Submit Commerce', 'جلسهٔ ۴ · ارسال Commerce'],
    title: ['Commerce — Checklist Before Submitting', 'Commerce — چک‌لیست قبل از ارسال'],
    branch: 'web50/projects/2020/x/commerce',
    checklist: [
      ['Models migrated; admin registered', 'Bid validation rejects low bids', 'Owner can close; winner shown', 'Watchlist add/remove works', 'Categories filter active listings', 'Pushed to the correct branch'],
      ['Migration انجام شده؛ admin ثبت شده', 'پیشنهاد کم رد می‌شود', 'مالک می‌بندد؛ برنده دیده می‌شود', 'Watchlist کار می‌کند', 'دسته‌ها آگهی فعال را فیلتر می‌کنند', 'به شاخهٔ درست push شده'],
    ],
    peer: [
      ['Two accounts: bid war then close', 'Check watchlist and categories', 'Confirm closed listing shows winner'],
      ['دو حساب: رقابت پیشنهاد بعد بستن', 'watchlist و دسته‌ها را چک کنید', 'آگهی بسته برنده را نشان دهد'],
    ],
    specUrl: 'https://cs50.harvard.edu/web/2020/projects/2/commerce/',
  })
}

export function Proj3Slide3() {
  return submitSlide({
    kicker: ['Session 5 · Submit Mail', 'جلسهٔ ۵ · ارسال Mail'],
    title: ['Mail — Checklist Before Submitting', 'Mail — چک‌لیست قبل از ارسال'],
    branch: 'web50/projects/2020/x/mail',
    checklist: [
      ['All logic lives in inbox.js', 'Inbox / Sent / Archive load without reload', 'Open marks read; archive toggles', 'Reply prefills Re: and quote', 'Unread rows look different', 'Pushed to the correct branch'],
      ['همهٔ منطق در inbox.js است', 'Inbox / Sent / Archive بدون reload', 'باز کردن خوانده می‌کند؛ آرشیو عوض می‌شود', 'Reply با Re: و نقل‌قول پر می‌شود', 'خوانده‌نشده ظاهر متفاوت دارد', 'به شاخهٔ درست push شده'],
    ],
    peer: [
      ['Send to yourself, open, archive, reply', 'Watch Network tab — only fetch, no full reload', 'Confirm unread style'],
      ['به خودتان بفرستید، باز، آرشیو، پاسخ', 'تب Network — فقط fetch', 'ظاهر خوانده‌نشده را تأیید کنید'],
    ],
    specUrl: 'https://cs50.harvard.edu/web/projects/3/mail/',
  })
}

export function Proj4Slide3() {
  return submitSlide({
    kicker: ['Session 7 · Submit Network', 'جلسهٔ ۷ · ارسال Network'],
    title: ['Network — Checklist Before Submitting', 'Network — چک‌لیست قبل از ارسال'],
    branch: 'web50/projects/2020/x/network',
    checklist: [
      ['New post, all posts, profile, following feed', 'Pagination 10 per page', 'Inline edit only own posts (server enforced)', 'Like toggles without reload', 'Pushed to the correct branch'],
      ['پست جدید، همه، پروفایل، فید following', 'صفحه‌بندی ۱۰تایی', 'ویرایش خطی فقط پست خود (سمت سرور)', 'Like بدون reload', 'به شاخهٔ درست push شده'],
    ],
    peer: [
      ['Two users: follow, like, edit own post', 'Try editing the other user\'s post via fetch — expect failure', 'Flip pages'],
      ['دو کاربر: follow، like، ویرایش پست خود', 'ویرایش پست دیگری با fetch — باید شکست بخورد', 'صفحه عوض کنید'],
    ],
    specUrl: 'https://cs50.harvard.edu/web/projects/4/network/',
  })
}

export function PyProjSlide1() {
  return (
    <ProjectSlide
      kicker={['Session 2 · Practice', 'جلسهٔ ۲ · تمرین']}
      title={['Practice — Finish Today’s Notebooks', 'تمرین — notebookهای امروز را تمام کنید']}
      lede={[
        'Only what we opened in Session 2: finish the four bootcamp folders from the map, then push your work with Git (from Session 1).',
        'فقط همان چیزی که در جلسهٔ ۲ باز کردیم: چهار پوشهٔ بوت‌کمپ نقشه را تمام کنید، بعد با Git (از جلسهٔ ۱) push کنید.',
      ]}
      visual={{
        type: 'tree',
        rows: [
          { en: '00-… Data Structure Basics', fa: '۰۰ — مبانی داده', kind: 'dir', href: 'https://github.com/Pierian-Data/Complete-Python-3-Bootcamp/tree/master/00-Python%20Object%20and%20Data%20Structure%20Basics' },
          { en: '01-… Comparison Operators', fa: '۰۱ — عملگرهای مقایسه', kind: 'dir', href: 'https://github.com/Pierian-Data/Complete-Python-3-Bootcamp/tree/master/01-Python%20Comparison%20Operators' },
          { en: '02-… Statements', fa: '۰۲ — دستورات', kind: 'dir', href: 'https://github.com/Pierian-Data/Complete-Python-3-Bootcamp/tree/master/02-Python%20Statements' },
          { en: '03-… Methods and Functions', fa: '۰۳ — متد و تابع', kind: 'dir', href: 'https://github.com/Pierian-Data/Complete-Python-3-Bootcamp/tree/master/03-Methods%20and%20Functions' },
        ],
      }}
      reqs={[
        ['Work through notebooks in 00, 01, 02, and 03 in order', 'Fill in the “your turn” / exercise cells yourself', 'Kernel → Restart & Run All on each notebook you touched', 'Commit and push to your GitHub repo'],
        ['notebookهای ۰، ۱، ۲ و ۳ را به ترتیب بروید', 'سلول‌های تمرین / your turn را خودتان پر کنید', 'روی هر notebook که کار کردید Restart & Run All', 'به مخزن GitHub خودتان commit و push کنید'],
      ]}
      code={`# In Jupyter, for each folder on the map:\n# 1) Open the notebook\n# 2) Complete the exercises\n# 3) Kernel → Restart & Run All\n# 4) File → Save and Checkpoint\n\n# Then in the terminal (Git from Session 1):\ngit status\ngit add .\ngit commit -m "Session 2 Python notebooks"\ngit push`}
      codeHint="bash"
      activityTitle={['In class', 'در کلاس']}
      activity={[
        ['Pair up: one drives Jupyter, one checks Restart & Run All', 'Show your partner one list and one function you wrote', 'Push before you leave'],
        ['جفت شوید: یکی Jupyter را می‌راند، یکی Restart & Run All را چک می‌کند', 'یک list و یک تابعی که نوشتید نشان دهید', 'قبل از رفتن push کنید'],
      ]}
      activityCode={`cd Complete-Python-3-Bootcamp\njupyter notebook`}
      activityCodeHint="bash"
      specUrl="https://github.com/Pierian-Data/Complete-Python-3-Bootcamp"
    />
  )
}

export function PyProjSlide2() {
  return (
    <ProjectSlide
      kicker={['Session 2 · Submit practice', 'جلسهٔ ۲ · ارسال تمرین']}
      title={['Practice — Checklist Before Submitting', 'تمرین — چک‌لیست قبل از ارسال']}
      lede={['Confirm the Session 2 work is done and on GitHub. Nothing beyond today’s notebooks.', 'مطمئن شوید کار جلسهٔ ۲ تمام و روی GitHub است. چیزی فراتر از notebookهای امروز نیست.']}
      visual={SUBMIT_FLOW}
      reqs={[
        ['Folders 00–03 completed (exercises filled)', 'Restart & Run All clean on those notebooks', 'Repo pushed; commit message mentions Session 2', 'Partner can clone / open and re-run one notebook'],
        ['پوشه‌های ۰۰ تا ۰۳ تمام شده (تمرین‌ها پر)', 'Restart & Run All بدون خطا', 'مخزن push شده؛ پیام commit به جلسهٔ ۲ اشاره دارد', 'هم‌تیمی بتواند clone کند و یک notebook را دوباره اجرا کند'],
      ]}
      code={`git add .\ngit commit -m "Session 2: Python bootcamp notebooks"\ngit push`}
      codeHint="bash"
      activityTitle={['Peer check', 'بررسی همتا']}
      activity={[
        ['Partner opens one of your notebooks and runs Restart & Run All', 'If a cell fails, fix it together', 'Confirm the remote has your latest commit'],
        ['هم‌تیمی یکی از notebookهای شما را باز و Restart & Run All می‌کند', 'اگر سلولی شکست خورد با هم درست کنید', 'آخرین commit روی remote باشد'],
      ]}
      activityCode={`# Kernel → Restart & Run All\ngit log -1 --oneline`}
      activityCodeHint="bash"
    />
  )
}

export function UiProjSlide1() {
  return (
    <ProjectSlide
      kicker={['Session 6 · Practice', 'جلسهٔ ۶ · تمرین']}
      title={['Practice — Mini SPA from This Session', 'تمرین — SPA کوچک همین جلسه']}
      lede={['Reuse only Session 6 ideas: two views, pushState / popstate, and a CSS transition. No new libraries.', 'فقط ایده‌های جلسهٔ ۶: دو نما، pushState / popstate و یک transition CSS. بدون کتابخانهٔ تازه.']}
      visual={{
        type: 'mock',
        frames: [
          { url: '/', lines: [{ en: 'Home panel', fa: 'پنل Home' }], caption: { en: 'View A', fa: 'نمای A' } },
          { url: '/about', lines: [{ en: 'About panel', fa: 'پنل About' }], caption: { en: 'View B', fa: 'نمای B' } },
        ],
      }}
      reqs={[
        ['index.html with #home and #about panels', 'Nav buttons call show(view) + history.pushState', 'popstate restores the correct view', 'CSS transition when a panel becomes visible', 'No full page reload on navigation'],
        ['index.html با پنل #home و #about', 'دکمه‌ها show(view) و pushState', 'popstate نمای درست را برمی‌گرداند', 'transition CSS هنگام نمایان شدن پنل', 'بدون reload کامل هنگام پیمایش'],
      ]}
      code={`<!doctype html>\n<html>\n<body>\n  <nav>\n    <button id="nav-home">Home</button>\n    <button id="nav-about">About</button>\n  </nav>\n  <section data-view="home">Home</section>\n  <section data-view="about" hidden>About</section>\n  <script src="app.js"></script>\n</body>\n</html>`}
      codeHint="html"
      activityTitle={['Build order', 'ترتیب ساخت']}
      activity={[
        ['Wire hide/show first', 'Add pushState', 'Handle popstate', 'Add a fade transition'],
        ['اول hide/show', 'بعد pushState', 'بعد popstate', 'در پایان transition محو'],
      ]}
      activityCode={`function show(name) {\n  document.querySelectorAll("[data-view]").forEach((el) => {\n    el.hidden = el.dataset.view !== name;\n  });\n}`}
      activityCodeHint="js"
    />
  )
}

export function UiProjSlide2() {
  return (
    <ProjectSlide
      kicker={['Session 6 · Submit practice', 'جلسهٔ ۶ · ارسال تمرین']}
      title={['Practice — Checklist Before Submitting', 'تمرین — چک‌لیست قبل از ارسال']}
      lede={['Submit only the Session 6 practice shell. Show Back/Forward works.', 'فقط پوستهٔ تمرین جلسهٔ ۶ را بفرستید. کار کردن Back/Forward را نشان دهید.']}
      visual={SUBMIT_FLOW}
      reqs={[
        ['Clicking About changes the URL without reload', 'Browser Back returns to Home', 'Visible CSS motion (or reduced-motion safe fallback)', 'Repo on GitHub with README', 'Optional 45s screencast'],
        ['کلیک About بدون reload URL را عوض می‌کند', 'Back مرورگر به Home برمی‌گردد', 'حرکت CSS (یا حالت بدون حرکت)', 'مخزن GitHub با README', 'اختیاری: screencast ۴۵ ثانیه‌ای'],
      ]}
      code={`git init && git add index.html app.js styles.css README.md\ngit commit -m "Mini SPA shell"\ngit push -u origin main`}
      codeHint="bash"
      activityTitle={['Peer navigation test', 'آزمون پیمایش همتا']}
      activity={[
        ['Partner clicks Home/About and uses Back', 'Confirm address bar matches the view', 'Watch for a white flash (should be none)'],
        ['هم‌تیمی Home/About و Back را می‌زند', 'نوار آدرس با نما یکی باشد', 'فلش سفید نباشد'],
      ]}
      activityCode={`# Demo script\n# 1) Open index.html via live server\n# 2) Click About → URL /about\n# 3) Back → Home`}
      activityCodeHint="bash"
    />
  )
}

