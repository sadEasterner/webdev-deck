import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'

const L = [
  {
    en: { title: 'Scalability: The Problem', kicker: 'Week 8 · Scalability and Security', lede: "When traffic grows faster than one server can handle, you need a plan before you need it." },
    fa: { title: 'مقیاس‌پذیری: مسئله', kicker: 'هفتهٔ ۸ · مقیاس‌پذیری و امنیت', lede: 'وقتی ترافیک سریع‌تر از آنچه یک سرور می‌تواند اداره کند رشد می‌کند، قبل از اینکه نیاز باشد باید برنامه داشته باشید.' },
    concepts: [['vertical scaling', 'Give the server more CPU and RAM', 'CPU و RAM بیشتری به سرور بدهید'], ['horizontal scaling', 'Add more server instances', 'سرورهای بیشتری اضافه کنید'], ['bottleneck', 'The slowest part limits overall speed', 'کندترین بخش سرعت کلی را محدود می‌کند'], ['stateless', 'Any instance can serve any request', 'هر instance می‌تواند هر درخواستی را پاسخ دهد']],
    code: `# Vertical scaling (simpler, has limits)\n# server: 2 vCPU + 4 GB RAM  →  16 vCPU + 64 GB RAM\n\n# Horizontal scaling (harder, nearly unlimited)\n# 1 server  →  3 servers behind a load balancer\n\n# Django note: make your app stateless\n# Store session in DB or Redis, not in-process memory\n# Store media files in S3 or object storage, not local disk`,
  },
  {
    en: { title: 'Load Balancers', kicker: 'Distribute traffic across instances', lede: 'A load balancer sits in front of your servers and routes each request to a healthy instance.' },
    fa: { title: 'Load Balancer', kicker: 'توزیع ترافیک بین instance‌ها', lede: 'Load balancer جلوی سرورهای شما قرار می‌گیرد و هر درخواست را به یک instance سالم هدایت می‌کند.' },
    concepts: [['round-robin', 'Rotate through servers in order', 'به نوبت بین سرورها بچرخد'], ['least connections', 'Send to the server with fewest active requests', 'به سروری بفرستد که کمترین درخواست فعال دارد'], ['health checks', 'Remove failed instances automatically', 'instance‌های خراب را خودکار حذف کنید'], ['sticky sessions', 'Same client → same server (avoid if possible)', 'کلاینت یکسان ← سرور یکسان (در صورت امکان اجتناب کنید)']],
    code: `# nginx as a simple load balancer\nupstream django {\n    server 10.0.0.1:8000;\n    server 10.0.0.2:8000;\n    server 10.0.0.3:8000;\n}\n\nserver {\n    location / {\n        proxy_pass http://django;\n    }\n}`,
  },
  {
    en: { title: 'Caching', kicker: 'Serve repeated responses fast', lede: 'Caching avoids repeating expensive work — database queries, API calls, rendered pages.' },
    fa: { title: 'کش', kicker: 'پاسخ‌های تکراری را سریع ارائه دهید', lede: 'کش از تکرار کارهای پرهزینه جلوگیری می‌کند — پرسش پایگاه داده، فراخوانی API، صفحات رندر‌شده.' },
    concepts: [['browser cache', 'Files stored in the user\'s browser', 'فایل‌های ذخیره‌شده در مرورگر کاربر'], ['CDN', 'Edge servers close to the user', 'سرورهای لبه نزدیک به کاربر'], ['server cache (Redis)', 'Store query results in memory', 'نتایج پرسش را در حافظه ذخیره کنید'], ['cache invalidation', 'Remove stale cache when data changes', 'کش کهنه را هنگام تغییر داده حذف کنید']],
    code: `# Django + Redis cache example\nfrom django.core.cache import cache\n\ndef get_auction_listings():\n    key = "all_active_listings"\n    listings = cache.get(key)\n    if listings is None:\n        listings = list(Listing.objects.filter(active=True))\n        cache.set(key, listings, timeout=60)  # cache 60s\n    return listings\n\n# Invalidate on new listing\ndef create_listing(data):\n    listing = Listing.objects.create(**data)\n    cache.delete("all_active_listings")\n    return listing`,
  },
  {
    en: { title: 'SQL Injection', kicker: 'Never trust user input', lede: 'SQL injection sneaks SQL into your queries via form fields. Django ORM prevents it by default.' },
    fa: { title: 'SQL Injection', kicker: 'هرگز به ورودی کاربر اعتماد نکنید', lede: 'SQL injection از طریق فیلدهای فرم SQL را به پرسش‌های شما تزریق می‌کند. Django ORM به‌طور پیش‌فرض از آن جلوگیری می‌کند.' },
    concepts: [['attack vector', 'User input placed directly in SQL', 'ورودی کاربر مستقیماً در SQL قرار می‌گیرد'], ['effect', 'Read, delete, or alter any data', 'خواندن، حذف یا تغییر هر داده'], ['prevention', 'Use parameterized queries / ORM', 'از parameterized queries / ORM استفاده کنید'], ['Django ORM', 'Automatically parameterized — safe by default', 'به‌طور خودکار parameterized — پیش‌فرض امن']],
    code: `# VULNERABLE — never do this\nusername = request.POST["username"]\nquery = f"SELECT * FROM users WHERE name='{username}'\"\n# Input: ' OR '1'='1  →  returns ALL rows!\n\n# SAFE — Django ORM (parameterized automatically)\nfrom django.contrib.auth.models import User\nuser = User.objects.get(username=username)\n# Equivalent safe raw SQL:\nUser.objects.raw(\n    "SELECT * FROM auth_user WHERE username = %s",\n    [username]\n)`,
  },
  {
    en: { title: 'Cross-Site Scripting (XSS)', kicker: 'Injecting scripts into pages', lede: "XSS lets attackers run their JavaScript in your users' browsers by storing it in your database." },
    fa: { title: 'XSS — اسکریپت از سایت دیگر', kicker: 'تزریق اسکریپت به صفحات', lede: 'XSS به مهاجمان اجازه می‌دهد JavaScript خود را در مرورگر کاربران شما اجرا کنند.' },
    concepts: [['stored XSS', 'Malicious script saved in the database', 'اسکریپت مخرب در پایگاه داده ذخیره می‌شود'], ['reflected XSS', 'Script echoed back in a response', 'اسکریپت در پاسخ برگردانده می‌شود'], ['Django escaping', 'Django templates auto-escape HTML', 'template‌های Django به‌طور خودکار HTML را escape می‌کنند'], ['Content-Security-Policy', 'HTTP header that restricts script sources', 'هدر HTTP که منابع اسکریپت را محدود می‌کند']],
    code: `{# Django template — auto-escaped, SAFE #}\n<p>{{ user_bio }}</p>\n{# <script>alert(1)</script>  →  &lt;script&gt;… #}\n\n{# Dangerous — only use when you trust the content! #}\n<p>{{ user_bio|safe }}</p>\n\n# Never store unsanitized HTML from users\n# Use bleach or similar to allow-list safe tags:\nimport bleach\nclean = bleach.clean(user_input, tags=["b", "i", "em"])`,
  },
  {
    en: { title: 'CSRF Protection', kicker: 'Cross-Site Request Forgery', lede: 'CSRF tricks a logged-in user into submitting a form on another site. Django blocks this with a token.' },
    fa: { title: 'محافظت از CSRF', kicker: 'جعل درخواست از سایت دیگر', lede: 'CSRF یک کاربر وارد شده را فریب می‌دهد تا فرمی را در سایت دیگری ارسال کند. Django این را با token مسدود می‌کند.' },
    concepts: [['attack', 'Another site POSTs to your app using the user\'s session', 'سایت دیگری به اپ شما POST می‌کند با استفاده از session کاربر'], ['token', 'A secret value embedded in every form', 'یک مقدار مخفی در هر فرم جاسازی شده'], ['{% csrf_token %}', 'Add to every Django HTML form', 'به هر فرم HTML در Django اضافه کنید'], ['SPA fetch', 'Send X-CSRFToken header in JavaScript', 'در JavaScript هدر X-CSRFToken بفرستید']],
    code: `{# Django form template #}\n<form method="post" action="/bid/">\n  {% csrf_token %}\n  <input name="amount" type="number">\n  <button type="submit">Place Bid</button>\n</form>\n\n// JavaScript / React fetch to a Django endpoint:\nfetch("/api/bid/", {\n  method: "POST",\n  credentials: "include",\n  headers: {\n    "X-CSRFToken": getCookie("csrftoken"),\n    "Content-Type": "application/json",\n  },\n  body: JSON.stringify({ amount: 50 }),\n})`,
  },
  {
    en: { title: 'HTTPS and TLS', kicker: 'Encrypt traffic in transit', lede: 'HTTPS wraps HTTP in TLS, encrypting everything between the browser and server.' },
    fa: { title: 'HTTPS و TLS', kicker: 'رمزگذاری ترافیک در حین انتقال', lede: 'HTTPS ارتباط HTTP را با TLS می‌پوشاند و همه چیز را بین مرورگر و سرور رمزگذاری می‌کند.' },
    concepts: [['TLS certificate', 'Proves you own the domain; enables encryption', 'ثابت می‌کند شما دامنه را دارید و رمزگذاری را فعال می‌کند'], ['Let\'s Encrypt', 'Free automated certificates', 'گواهی‌های رایگان و خودکار'], ['HSTS', 'Force HTTPS even if user types http://', 'حتی اگر کاربر http:// تایپ کند HTTPS را اجبار کنید'], ['Mixed content', 'HTTP resources on an HTTPS page break security', 'منابع HTTP در صفحهٔ HTTPS امنیت را می‌شکنند']],
    code: `# Django production settings\nSECURE_SSL_REDIRECT = True        # redirect http → https\nSECURE_HSTS_SECONDS = 31536000    # 1 year\nSECURE_HSTS_INCLUDE_SUBDOMAINS = True\nSECURE_HSTS_PRELOAD = True\nSESSION_COOKIE_SECURE = True      # cookies only over HTTPS\nCSRF_COOKIE_SECURE = True\n\n# nginx: obtain a free cert with Certbot\n# sudo certbot --nginx -d yourdomain.com`,
  },
  {
    en: { title: 'Environment Variables and Secrets', kicker: 'Never commit credentials', lede: 'Secret keys, database passwords, and API tokens must stay out of Git, always.' },
    fa: { title: 'متغیرهای محیطی و اسرار', kicker: 'اعتبارنامه‌ها را هرگز commit نکنید', lede: 'کلیدهای مخفی، رمز پایگاه داده و توکن‌های API باید همیشه از Git دور بمانند.' },
    concepts: [['SECRET_KEY', 'Django\'s signing key — never expose it', 'کلید امضای Django — هرگز آشکار نکنید'], ['DATABASE_URL', 'Connection string from environment', 'رشتهٔ اتصال از محیط'], ['.env file', 'Local dev; never committed to Git', 'برای توسعه محلی؛ هرگز commit نشود'], ['GitHub Secrets', 'Encrypted vars available to Actions', 'متغیرهای رمزگذاری‌شده در دسترس Actions']],
    code: `# .env  (add to .gitignore!)\nSECRET_KEY=your-super-secret-key-here\nDATABASE_URL=postgres://user:pass@localhost/db\nDEBUG=False\n\n# settings.py — read from environment\nimport os\nSECRET_KEY = os.environ["SECRET_KEY"]\nDEBUG = os.environ.get("DEBUG", "False") == "True"\n\n# Or use python-decouple / django-environ\nfrom decouple import config\nSECRET_KEY = config("SECRET_KEY")`,
  },
  {
    en: { title: 'Docker and Deployment', kicker: 'Ship it reliably', lede: 'Docker packages your app and its dependencies into an image that runs identically everywhere.' },
    fa: { title: 'Docker و استقرار', kicker: 'قابل اطمینان ارسال کنید', lede: 'Docker اپ شما و وابستگی‌هایش را در یک image بسته‌بندی می‌کند که همه‌جا یکسان اجرا می‌شود.' },
    concepts: [['image', 'Snapshot of the app + OS + dependencies', 'تصویری از اپ + سیستم‌عامل + وابستگی‌ها'], ['container', 'A running instance of an image', 'یک instance در حال اجرا از image'], ['Dockerfile', 'Recipe to build an image', 'دستور پخت برای ساختن image'], ['docker-compose', 'Orchestrate app + database + cache together', 'مدیریت اپ + پایگاه داده + کش با هم']],
    code: `# Dockerfile for a Django app\nFROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\nCOPY . .\nCMD ["gunicorn", "myproject.wsgi:application", "--bind", "0.0.0.0:8000"]\n\n# docker-compose.yml\nservices:\n  web:\n    build: .\n    ports: ["8000:8000"]\n    env_file: .env\n  db:\n    image: postgres:16\n    environment:\n      POSTGRES_PASSWORD: secret`,
  },
  {
    en: { title: 'Activity: Security Checklist', kicker: 'Harden your CS50W final project', lede: 'Go through this checklist before you submit your Network or Final project.' },
    fa: { title: 'فعالیت: چک‌لیست امنیت', kicker: 'پروژهٔ نهایی CS50W را مقاوم کنید', lede: 'قبل از ارائهٔ Network یا پروژهٔ نهایی این چک‌لیست را مرور کنید.' },
    concepts: [['Secrets', '.env in .gitignore; no hardcoded keys', '.env در .gitignore؛ بدون کلید hardcode'], ['CSRF', '{% csrf_token %} in every POST form', '{% csrf_token %} در هر فرم POST'], ['XSS', 'Never use |safe on user content', 'هرگز |safe روی محتوای کاربر استفاده نکنید'], ['Auth', 'Login required on every sensitive view', 'login required روی هر view حساس']],
    code: `# Quick checklist — run before submitting\n\n# 1. Secret key in environment?\npython -c "import os; print('OK' if os.environ.get('SECRET_KEY') else 'MISSING')"\n\n# 2. DEBUG=False in production?\n# settings.py: DEBUG = config("DEBUG", default=False, cast=bool)\n\n# 3. All POST forms have {% csrf_token %}?\ngrep -r "method.*post" templates/ | grep -v csrf_token\n\n# 4. No |safe on untrusted data?\ngrep -r "|safe" templates/\n\n# 5. All sensitive views require login?\ngrep -r "def " network/views.py | grep -v "@login_required"`,
  },
]

function SecLesson({ index }) {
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
              <div key={label} className={active === i ? 'is-active' : ''}>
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
          <CodeBlock lang="python" code={lesson.code} />
        </div>
      </div>
    </div>
  )
}

export const SecSlide1 = () => <SecLesson index={0} />
export const SecSlide2 = () => <SecLesson index={1} />
export const SecSlide3 = () => <SecLesson index={2} />
export const SecSlide4 = () => <SecLesson index={3} />
export const SecSlide5 = () => <SecLesson index={4} />
export const SecSlide6 = () => <SecLesson index={5} />
export const SecSlide7 = () => <SecLesson index={6} />
export const SecSlide8 = () => <SecLesson index={7} />
export const SecSlide9 = () => <SecLesson index={8} />
export const SecSlide10 = () => <SecLesson index={9} />
