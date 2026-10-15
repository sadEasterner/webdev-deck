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

function LoadBalancerVisual({ mode, fa }) {
  // 0 round-robin · 1 least-connections · 2 health-checks · 3 sticky
  const modeClass =
    mode === 0 ? 'is-rr' : mode === 1 ? 'is-least' : mode === 2 ? 'is-health' : 'is-sticky'
  const strategy = [
    fa ? 'نوبتی بین سرورها' : 'Rotate A → B → C',
    fa ? 'کم‌بارترین سرور' : 'Pick the quietest server',
    fa ? 'رد کردن سرور خراب' : 'Skip the unhealthy server',
    fa ? 'همان کلاینت → همان سرور' : 'Same client → same server',
  ][mode]
  const conns = [1, 5, 3]

  return (
    <div className={`lb-viz ${modeClass}`} aria-hidden="true">
      <div className="lb-viz__caption">
        <span className="lb-viz__badge">LB</span>
        <strong>{strategy}</strong>
      </div>

      <svg className="lb-viz__svg" viewBox="0 0 520 220" preserveAspectRatio="xMidYMid meet" role="img">
        <defs>
          <linearGradient id="lbGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--cool)" stopOpacity="0.15" />
          </linearGradient>
          <filter id="lbSoft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* guide paths */}
        <path className="lb-wire lb-wire--in" d="M 95 110 C 140 110, 160 110, 210 110" />
        <path className="lb-wire lb-wire--a" d="M 300 110 C 340 110, 360 48, 410 48" />
        <path className="lb-wire lb-wire--b" d="M 300 110 C 345 110, 360 110, 410 110" />
        <path className="lb-wire lb-wire--c" d="M 300 110 C 340 110, 360 172, 410 172" />

        {/* animated packets */}
        <g className="lb-traffic">
          <circle className="lb-dot lb-dot--in1" r="4.5" filter="url(#lbSoft)">
            <animateMotion dur="2.2s" repeatCount="indefinite" path="M 95 110 C 140 110, 160 110, 210 110" />
          </circle>
          <circle className="lb-dot lb-dot--in2" r="4.5" filter="url(#lbSoft)">
            <animateMotion dur="2.2s" begin="0.7s" repeatCount="indefinite" path="M 95 110 C 140 110, 160 110, 210 110" />
          </circle>

          <circle className="lb-dot lb-dot--a" r="5" filter="url(#lbSoft)">
            <animateMotion dur="2.4s" repeatCount="indefinite" path="M 300 110 C 340 110, 360 48, 410 48" />
          </circle>
          <circle className="lb-dot lb-dot--b" r="5" filter="url(#lbSoft)">
            <animateMotion dur="2.4s" begin="0.8s" repeatCount="indefinite" path="M 300 110 C 345 110, 360 110, 410 110" />
          </circle>
          <circle className="lb-dot lb-dot--c" r="5" filter="url(#lbSoft)">
            <animateMotion dur="2.4s" begin="1.6s" repeatCount="indefinite" path="M 300 110 C 340 110, 360 172, 410 172" />
          </circle>
        </g>

        {/* clients */}
        <g className="lb-box lb-box--client" transform="translate(18, 78)">
          <rect width="78" height="64" rx="10" />
          <text x="39" y="28" textAnchor="middle">{fa ? 'کاربران' : 'Clients'}</text>
          <text x="39" y="46" textAnchor="middle" className="lb-sub">
            {fa ? 'درخواست‌ها' : 'requests'}
          </text>
        </g>

        {/* load balancer */}
        <g className="lb-box lb-box--balancer" transform="translate(210, 72)">
          <rect width="90" height="76" rx="12" fill="url(#lbGlow)" />
          <rect width="90" height="76" rx="12" className="lb-box__stroke" />
          <text x="45" y="32" textAnchor="middle">Balancer</text>
          <text x="45" y="50" textAnchor="middle" className="lb-sub">
            {mode === 0 ? 'A · B · C' : mode === 1 ? 'min(conn)' : mode === 2 ? 'health' : 'sticky'}
          </text>
          <circle className="lb-heartbeat" cx="45" cy="62" r="3" />
        </g>

        {/* servers */}
        {[
          { y: 20, label: 'A', i: 0 },
          { y: 82, label: 'B', i: 1 },
          { y: 144, label: 'C', i: 2 },
        ].map((s) => {
          const down = mode === 2 && s.i === 1
          const hot =
            mode === 3
              ? s.i === 0
              : mode === 1
                ? s.i === 0
                : mode === 2
                  ? s.i !== 1
                  : true
          return (
            <g
              key={s.label}
              className={`lb-box lb-box--server ${down ? 'is-down' : ''} ${hot ? 'is-hot' : ''}`}
              transform={`translate(410, ${s.y})`}
            >
              <rect width="92" height="52" rx="10" />
              <text x="46" y="22" textAnchor="middle">
                {fa ? 'سرور' : 'Server'} {s.label}
              </text>
              {mode === 1 && !down && (
                <g className="lb-meter">
                  <rect className="lb-meter__track" x="14" y="32" width="64" height="6" rx="3" />
                  <rect
                    className="lb-meter__fill"
                    x="14"
                    y="32"
                    width={Math.min(64, conns[s.i] * 12)}
                    height="6"
                    rx="3"
                  />
                </g>
              )}
              {mode !== 1 && (
                <text x="46" y="40" textAnchor="middle" className="lb-sub">
                  {down ? (fa ? 'خراب' : 'down') : fa ? 'آماده' : 'ready'}
                </text>
              )}
              {down && <line className="lb-x" x1="18" y1="12" x2="30" y2="24" />}
              {down && <line className="lb-x" x1="30" y1="12" x2="18" y2="24" />}
            </g>
          )
        })}
      </svg>

      <div className="lb-viz__legend">
        <span><i className="lb-leg lb-leg--req" />{fa ? 'درخواست' : 'request'}</span>
        <span><i className="lb-leg lb-leg--ok" />{fa ? 'هدف' : 'chosen'}</span>
        {mode === 2 && <span><i className="lb-leg lb-leg--bad" />{fa ? 'خراب' : 'unhealthy'}</span>}
      </div>
    </div>
  )
}

function CacheVisual({ mode, fa }) {
  // 0 browser · 1 CDN · 2 Redis · 3 invalidation
  const modeClass =
    mode === 0 ? 'is-browser' : mode === 1 ? 'is-cdn' : mode === 2 ? 'is-redis' : 'is-invalidate'
  const caption = [
    fa ? 'پاسخ از کش مرورگر' : 'Serve from the browser store',
    fa ? 'لبه نزدیک کاربر پاسخ می‌دهد' : 'Edge near the user answers',
    fa ? 'Redis قبل از پایگاه داده' : 'Redis before the database',
    fa ? 'با تغییر داده، کش را پاک کن' : 'Delete the key when data changes',
  ][mode]
  const status = [
    fa ? 'HIT · محلی' : 'HIT · local',
    fa ? 'HIT · لبه' : 'HIT · edge',
    fa ? 'HIT · حافظه' : 'HIT · memory',
    fa ? 'DELETE · تازه' : 'DELETE · fresh',
  ][mode]

  return (
    <div className={`lb-viz cache-viz ${modeClass}`} aria-hidden="true">
      <div className="lb-viz__caption">
        <span className="lb-viz__badge">CACHE</span>
        <strong>{caption}</strong>
      </div>

      <svg className="lb-viz__svg" viewBox="0 0 520 220" preserveAspectRatio="xMidYMid meet" role="img">
        <defs>
          <linearGradient id="cacheGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--cool)" stopOpacity="0.12" />
          </linearGradient>
          <filter id="cacheSoft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* wires */}
        <path className="lb-wire cache-wire cache-wire--browser" d="M 100 110 C 150 110, 180 110, 210 110" />
        <path className="lb-wire cache-wire cache-wire--cdn" d="M 100 110 C 150 110, 190 70, 230 71" />
        <path className="lb-wire cache-wire cache-wire--cdn-back" d="M 328 71 C 370 71, 400 110, 410 110" />
        <path className="lb-wire cache-wire cache-wire--to-app" d="M 100 110 C 130 110, 145 110, 168 110" />
        <path className="lb-wire cache-wire cache-wire--redis" d="M 256 100 C 275 85, 285 67, 300 67" />
        <path className="lb-wire cache-wire cache-wire--db" d="M 256 120 C 280 135, 300 152, 318 152" />
        <path className="lb-wire cache-wire cache-wire--write" d="M 100 130 C 160 140, 230 100, 300 67" />

        {/* packets */}
        <g className="lb-traffic">
          <circle className="lb-dot cache-dot cache-dot--hit" r="5" filter="url(#cacheSoft)">
            <animateMotion dur="1.6s" repeatCount="indefinite" path="M 100 110 C 150 110, 180 110, 210 110" />
          </circle>
          <circle className="lb-dot cache-dot cache-dot--hit-back" r="4.5" filter="url(#cacheSoft)">
            <animateMotion dur="1.6s" begin="0.55s" repeatCount="indefinite" path="M 210 110 C 180 110, 150 110, 100 110" />
          </circle>

          <circle className="lb-dot cache-dot cache-dot--cdn" r="5" filter="url(#cacheSoft)">
            <animateMotion dur="2s" repeatCount="indefinite" path="M 100 110 C 150 110, 190 70, 230 71" />
          </circle>
          <circle className="lb-dot cache-dot cache-dot--cdn-back" r="4.5" filter="url(#cacheSoft)">
            <animateMotion dur="2s" begin="0.6s" repeatCount="indefinite" path="M 230 71 C 190 70, 150 110, 100 110" />
          </circle>
          <circle className="lb-dot cache-dot cache-dot--cdn-miss" r="4" filter="url(#cacheSoft)">
            <animateMotion dur="2.8s" begin="1s" repeatCount="indefinite" path="M 328 71 C 370 71, 400 110, 410 110" />
          </circle>

          <circle className="lb-dot cache-dot cache-dot--to-app" r="4.5" filter="url(#cacheSoft)">
            <animateMotion dur="1.5s" repeatCount="indefinite" path="M 100 110 C 130 110, 145 110, 168 110" />
          </circle>
          <circle className="lb-dot cache-dot cache-dot--redis" r="5" filter="url(#cacheSoft)">
            <animateMotion dur="1.8s" begin="0.35s" repeatCount="indefinite" path="M 256 100 C 275 85, 285 67, 300 67" />
          </circle>
          <circle className="lb-dot cache-dot cache-dot--redis-back" r="4.5" filter="url(#cacheSoft)">
            <animateMotion dur="1.8s" begin="0.85s" repeatCount="indefinite" path="M 300 67 C 285 67, 275 85, 256 100" />
          </circle>
          <circle className="lb-dot cache-dot cache-dot--db" r="4" filter="url(#cacheSoft)">
            <animateMotion dur="2.6s" begin="1.1s" repeatCount="indefinite" path="M 256 120 C 280 135, 300 152, 318 152" />
          </circle>

          <circle className="lb-dot cache-dot cache-dot--write" r="5" filter="url(#cacheSoft)">
            <animateMotion dur="2.2s" repeatCount="indefinite" path="M 100 130 C 160 140, 230 100, 300 67" />
          </circle>
        </g>

        {/* client */}
        <g className="lb-box lb-box--client" transform="translate(18, 78)">
          <rect width="82" height="64" rx="10" />
          <text x="41" y="28" textAnchor="middle">{fa ? 'کاربر' : 'Client'}</text>
          <text x="41" y="46" textAnchor="middle" className="lb-sub">
            {mode === 3 ? (fa ? 'نوشتن' : 'write') : fa ? 'خواندن' : 'read'}
          </text>
        </g>

        {/* browser cache tray */}
        <g className={`lb-box cache-node cache-node--browser ${mode === 0 ? 'is-hot' : ''}`} transform="translate(210, 78)">
          <rect width="96" height="64" rx="12" fill={mode === 0 ? 'url(#cacheGlow)' : undefined} />
          <rect width="96" height="64" rx="12" className="lb-box__stroke" />
          <text x="48" y="26" textAnchor="middle">{fa ? 'مرورگر' : 'Browser'}</text>
          <text x="48" y="44" textAnchor="middle" className="lb-sub">Cache-Control</text>
          <circle className="lb-heartbeat cache-pulse" cx="48" cy="54" r="3" />
        </g>

        {/* CDN edge */}
        <g className={`lb-box cache-node cache-node--cdn ${mode === 1 ? 'is-hot' : ''}`} transform="translate(230, 42)">
          <rect width="98" height="58" rx="12" fill={mode === 1 ? 'url(#cacheGlow)' : undefined} />
          <rect width="98" height="58" rx="12" className="lb-box__stroke" />
          <text x="49" y="24" textAnchor="middle">CDN</text>
          <text x="49" y="42" textAnchor="middle" className="lb-sub">{fa ? 'لبه' : 'edge'}</text>
          <circle className="lb-heartbeat cache-pulse" cx="49" cy="50" r="3" />
        </g>

        {/* app (Redis / invalidate modes) */}
        <g className={`lb-box cache-node cache-node--app ${mode === 2 || mode === 3 ? 'is-hot' : ''}`} transform="translate(168, 78)">
          <rect width="88" height="64" rx="12" />
          <text x="44" y="28" textAnchor="middle">{fa ? 'اپ' : 'App'}</text>
          <text x="44" y="46" textAnchor="middle" className="lb-sub">Django</text>
        </g>

        {/* Redis */}
        <g className={`lb-box cache-node cache-node--redis ${mode === 2 || mode === 3 ? 'is-hot' : ''} ${mode === 3 ? 'is-flush' : ''}`} transform="translate(300, 38)">
          <rect width="92" height="58" rx="12" fill={mode === 2 || mode === 3 ? 'url(#cacheGlow)' : undefined} />
          <rect width="92" height="58" rx="12" className="lb-box__stroke" />
          <text x="46" y="24" textAnchor="middle">Redis</text>
          <text x="46" y="42" textAnchor="middle" className="lb-sub">
            {mode === 3 ? (fa ? 'حذف کلید' : 'delete key') : 'get / set'}
          </text>
          <circle className="lb-heartbeat cache-pulse" cx="46" cy="50" r="3" />
        </g>

        {/* Origin (CDN miss path) */}
        <g className={`lb-box cache-node cache-node--origin ${mode === 1 ? 'is-dim' : ''}`} transform="translate(410, 78)">
          <rect width="92" height="64" rx="10" />
          <text x="46" y="28" textAnchor="middle">{fa ? 'مبدأ' : 'Origin'}</text>
          <text x="46" y="46" textAnchor="middle" className="lb-sub">slow path</text>
        </g>

        {/* DB (Redis miss path) */}
        <g className={`lb-box cache-node cache-node--db ${mode === 2 ? 'is-dim' : ''}`} transform="translate(318, 126)">
          <rect width="92" height="52" rx="10" />
          <text x="46" y="22" textAnchor="middle">Postgres</text>
          <text x="46" y="40" textAnchor="middle" className="lb-sub">{fa ? 'گران' : 'expensive'}</text>
        </g>

        {/* status chip */}
        <g className="cache-status" transform="translate(18, 18)">
          <rect width="132" height="28" rx="8" />
          <text x="66" y="18" textAnchor="middle">{status}</text>
        </g>
      </svg>

      <div className="lb-viz__legend">
        <span><i className="lb-leg lb-leg--req" />{fa ? 'درخواست' : 'request'}</span>
        <span><i className="lb-leg lb-leg--ok" />{fa ? 'کش HIT' : 'cache HIT'}</span>
        {(mode === 1 || mode === 2) && (
          <span><i className="lb-leg lb-leg--miss" />{fa ? 'MISS' : 'MISS'}</span>
        )}
        {mode === 3 && <span><i className="lb-leg lb-leg--bad" />{fa ? 'باطل‌سازی' : 'invalidate'}</span>}
      </div>
    </div>
  )
}

function SqlInjectionVisual({ mode, fa }) {
  // 0 vector · 1 effect · 2 prevention · 3 ORM
  const modeClass = ['is-vector', 'is-effect', 'is-prevent', 'is-orm'][mode]
  const caption = [
    fa ? 'ورودی خطرناک داخل SQL' : 'Hostile input spliced into SQL',
    fa ? 'همهٔ ردیف‌ها لو می‌روند' : 'All rows leak out',
    fa ? 'جای‌نگهدار جدا از داده' : 'Placeholder keeps data separate',
    fa ? 'ORM به‌طور پیش‌فرض امن است' : 'ORM is safe by default',
  ][mode]
  const status = [
    fa ? 'UNSAFE · f-string' : 'UNSAFE · f-string',
    fa ? 'BREACH · همهٔ کاربران' : 'BREACH · all users',
    fa ? 'SAFE · %s' : 'SAFE · %s',
    fa ? 'SAFE · ORM' : 'SAFE · ORM',
  ][mode]

  return (
    <div className={`lb-viz sec-viz sec-viz--sqli ${modeClass}`} aria-hidden="true">
      <div className="lb-viz__caption">
        <span className="lb-viz__badge">SQLI</span>
        <strong>{caption}</strong>
      </div>
      <svg className="lb-viz__svg" viewBox="0 0 520 220" preserveAspectRatio="xMidYMid meet" role="img">
        <defs>
          <linearGradient id="secGlowBad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--alert)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="secGlowOk" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--ok, #8fbc8f)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--cool)" stopOpacity="0.1" />
          </linearGradient>
          <filter id="secSoft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path className="lb-wire sec-wire sec-wire--in" d="M 100 110 C 140 110, 160 110, 190 110" />
        <path className="lb-wire sec-wire sec-wire--query" d="M 290 110 C 330 110, 360 110, 400 110" />
        <path className="lb-wire sec-wire sec-wire--leak" d="M 400 90 C 360 50, 280 40, 200 40" />

        <g className="lb-traffic">
          <circle className="lb-dot sec-dot sec-dot--payload" r="5" filter="url(#secSoft)">
            <animateMotion dur="1.8s" repeatCount="indefinite" path="M 100 110 C 140 110, 160 110, 190 110" />
          </circle>
          <circle className="lb-dot sec-dot sec-dot--query" r="4.5" filter="url(#secSoft)">
            <animateMotion dur="1.8s" begin="0.45s" repeatCount="indefinite" path="M 290 110 C 330 110, 360 110, 400 110" />
          </circle>
          <circle className="lb-dot sec-dot sec-dot--leak" r="4" filter="url(#secSoft)">
            <animateMotion dur="2.2s" begin="0.8s" repeatCount="indefinite" path="M 400 90 C 360 50, 280 40, 200 40" />
          </circle>
        </g>

        <g className="lb-box sec-node sec-node--attacker" transform="translate(18, 78)">
          <rect width="82" height="64" rx="10" />
          <text x="41" y="28" textAnchor="middle">{fa ? 'مهاجم' : 'Attacker'}</text>
          <text x="41" y="46" textAnchor="middle" className="lb-sub">{`' OR '1'='1`}</text>
        </g>

        <g className={`lb-box sec-node sec-node--app ${mode >= 2 ? 'is-safe' : 'is-hot'}`} transform="translate(190, 72)">
          <rect width="100" height="76" rx="12" fill={mode >= 2 ? 'url(#secGlowOk)' : 'url(#secGlowBad)'} />
          <rect width="100" height="76" rx="12" className="lb-box__stroke" />
          <text x="50" y="28" textAnchor="middle">{mode >= 3 ? 'ORM' : 'App'}</text>
          <text x="50" y="46" textAnchor="middle" className="lb-sub">
            {mode >= 2 ? (fa ? 'جداسازی' : 'bound params') : (fa ? 'رشتهٔ خام' : 'raw string')}
          </text>
          <circle className="lb-heartbeat sec-pulse" cx="50" cy="60" r="3" />
        </g>

        <g className={`lb-box sec-node sec-node--db ${mode === 1 ? 'is-breach' : ''}`} transform="translate(400, 78)">
          <rect width="100" height="64" rx="10" />
          <text x="50" y="28" textAnchor="middle">DB</text>
          <text x="50" y="46" textAnchor="middle" className="lb-sub">
            {mode === 1 ? (fa ? 'همهٔ ردیف‌ها' : 'ALL rows') : mode >= 2 ? (fa ? '۱ ردیف' : '1 row') : 'users'}
          </text>
        </g>

        <g className="sec-chip" transform="translate(18, 18)">
          <rect width="150" height="28" rx="8" />
          <text x="75" y="18" textAnchor="middle">{status}</text>
        </g>
      </svg>
      <div className="lb-viz__legend">
        <span><i className="lb-leg lb-leg--req" />{fa ? 'ورودی' : 'input'}</span>
        {mode < 2 && <span><i className="lb-leg lb-leg--bad" />{fa ? 'حمله' : 'attack'}</span>}
        {mode >= 2 && <span><i className="lb-leg lb-leg--ok" />{fa ? 'امن' : 'safe'}</span>}
      </div>
    </div>
  )
}

function XssVisual({ mode, fa }) {
  // 0 stored · 1 reflected · 2 escaping · 3 CSP
  const modeClass = ['is-stored', 'is-reflected', 'is-escape', 'is-csp'][mode]
  const caption = [
    fa ? 'اسکریپت در پایگاه داده ذخیره می‌شود' : 'Script saved in the database',
    fa ? 'اسکریپت در پاسخ برمی‌گردد' : 'Script echoed in the response',
    fa ? 'Django متن را escape می‌کند' : 'Django escapes the markup',
    fa ? 'CSP اجرای اسکریپت را رد می‌کند' : 'CSP blocks the script',
  ][mode]
  const status = [
    fa ? 'STORED · اجرا' : 'STORED · executes',
    fa ? 'REFLECTED · اجرا' : 'REFLECTED · executes',
    fa ? 'ESCAPED · متن' : 'ESCAPED · text',
    fa ? 'CSP · مسدود' : 'CSP · blocked',
  ][mode]

  return (
    <div className={`lb-viz sec-viz sec-viz--xss ${modeClass}`} aria-hidden="true">
      <div className="lb-viz__caption">
        <span className="lb-viz__badge">XSS</span>
        <strong>{caption}</strong>
      </div>
      <svg className="lb-viz__svg" viewBox="0 0 520 220" preserveAspectRatio="xMidYMid meet" role="img">
        <defs>
          <linearGradient id="xssGlowBad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--alert)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="xssGlowOk" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--ok, #8fbc8f)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--cool)" stopOpacity="0.1" />
          </linearGradient>
          <filter id="xssSoft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path className="lb-wire sec-wire sec-wire--store" d="M 100 70 C 160 70, 210 110, 260 110" />
        <path className="lb-wire sec-wire sec-wire--serve" d="M 360 110 C 400 110, 430 150, 470 150" />
        <path className="lb-wire sec-wire sec-wire--reflect" d="M 100 150 C 180 150, 240 110, 300 110" />
        <path className="lb-wire sec-wire sec-wire--victim" d="M 300 110 C 360 110, 410 150, 470 150" />

        <g className="lb-traffic">
          <circle className="lb-dot sec-dot sec-dot--store" r="5" filter="url(#xssSoft)">
            <animateMotion dur="2s" repeatCount="indefinite" path="M 100 70 C 160 70, 210 110, 260 110" />
          </circle>
          <circle className="lb-dot sec-dot sec-dot--serve" r="4.5" filter="url(#xssSoft)">
            <animateMotion dur="2s" begin="0.6s" repeatCount="indefinite" path="M 360 110 C 400 110, 430 150, 470 150" />
          </circle>
          <circle className="lb-dot sec-dot sec-dot--reflect" r="5" filter="url(#xssSoft)">
            <animateMotion dur="1.8s" repeatCount="indefinite" path="M 100 150 C 180 150, 240 110, 300 110" />
          </circle>
          <circle className="lb-dot sec-dot sec-dot--victim" r="4.5" filter="url(#xssSoft)">
            <animateMotion dur="1.8s" begin="0.5s" repeatCount="indefinite" path="M 300 110 C 360 110, 410 150, 470 150" />
          </circle>
        </g>

        <g className="lb-box sec-node sec-node--attacker" transform="translate(18, 42)">
          <rect width="82" height="56" rx="10" />
          <text x="41" y="24" textAnchor="middle">{fa ? 'مهاجم' : 'Attacker'}</text>
          <text x="41" y="42" textAnchor="middle" className="lb-sub">{'<script>'}</text>
        </g>

        <g className={`lb-box sec-node sec-node--db ${mode === 0 ? 'is-hot' : ''}`} transform="translate(250, 78)">
          <rect width="100" height="64" rx="10" fill={mode === 0 ? 'url(#xssGlowBad)' : undefined} />
          <text x="50" y="28" textAnchor="middle">DB / App</text>
          <text x="50" y="46" textAnchor="middle" className="lb-sub">
            {mode === 2 ? '&lt;script&gt;' : mode === 3 ? 'CSP check' : 'bio field'}
          </text>
        </g>

        <g className={`lb-box sec-node sec-node--victim ${mode >= 2 ? 'is-safe' : 'is-breach'}`} transform="translate(420, 118)">
          <rect width="90" height="64" rx="10" fill={mode >= 2 ? 'url(#xssGlowOk)' : 'url(#xssGlowBad)'} />
          <rect width="90" height="64" rx="10" className="lb-box__stroke" />
          <text x="45" y="28" textAnchor="middle">{fa ? 'قربانی' : 'Victim'}</text>
          <text x="45" y="46" textAnchor="middle" className="lb-sub">
            {mode >= 2 ? (fa ? 'امن' : 'safe') : (fa ? 'اجرا شد' : 'runs JS')}
          </text>
          <circle className="lb-heartbeat sec-pulse" cx="45" cy="56" r="3" />
        </g>

        <g className="sec-chip" transform="translate(18, 18)">
          <rect width="150" height="28" rx="8" />
          <text x="75" y="18" textAnchor="middle">{status}</text>
        </g>
      </svg>
      <div className="lb-viz__legend">
        <span><i className="lb-leg lb-leg--req" />{fa ? 'اسکریپت' : 'script'}</span>
        {mode < 2 && <span><i className="lb-leg lb-leg--bad" />{fa ? 'اجرا' : 'executes'}</span>}
        {mode >= 2 && <span><i className="lb-leg lb-leg--ok" />{fa ? 'مسدود / متن' : 'blocked / text'}</span>}
      </div>
    </div>
  )
}

function CsrfVisual({ mode, fa }) {
  // 0 attack · 1 token · 2 django form · 3 SPA
  const modeClass = ['is-attack', 'is-token', 'is-form', 'is-spa'][mode]
  const caption = [
    fa ? 'سایت بد با session شما POST می‌کند' : 'Evil site POSTs with your session',
    fa ? 'توکن مخفی در فرم' : 'Secret token inside the form',
    fa ? 'Django توکن را بررسی می‌کند' : 'Django checks the token',
    fa ? 'هدر X-CSRFToken در fetch' : 'X-CSRFToken header on fetch',
  ][mode]
  const status = [
    fa ? 'FORGED · قبول؟' : 'FORGED · accepted?',
    fa ? 'TOKEN · لازم' : 'TOKEN · required',
    fa ? 'BLOCKED · بدون توکن' : 'BLOCKED · no token',
    fa ? 'OK · هدر' : 'OK · header',
  ][mode]

  return (
    <div className={`lb-viz sec-viz sec-viz--csrf ${modeClass}`} aria-hidden="true">
      <div className="lb-viz__caption">
        <span className="lb-viz__badge">CSRF</span>
        <strong>{caption}</strong>
      </div>
      <svg className="lb-viz__svg" viewBox="0 0 520 220" preserveAspectRatio="xMidYMid meet" role="img">
        <defs>
          <linearGradient id="csrfGlowBad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--alert)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="csrfGlowOk" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--ok, #8fbc8f)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--cool)" stopOpacity="0.1" />
          </linearGradient>
          <filter id="csrfSoft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path className="lb-wire sec-wire sec-wire--evil" d="M 110 60 C 180 60, 240 100, 300 100" />
        <path className="lb-wire sec-wire sec-wire--user" d="M 110 160 C 180 160, 240 120, 300 120" />
        <path className="lb-wire sec-wire sec-wire--post" d="M 400 110 C 430 110, 450 110, 470 110" />

        <g className="lb-traffic">
          <circle className="lb-dot sec-dot sec-dot--evil" r="5" filter="url(#csrfSoft)">
            <animateMotion dur="2s" repeatCount="indefinite" path="M 110 60 C 180 60, 240 100, 300 100" />
          </circle>
          <circle className="lb-dot sec-dot sec-dot--user" r="4.5" filter="url(#csrfSoft)">
            <animateMotion dur="2s" begin="0.5s" repeatCount="indefinite" path="M 110 160 C 180 160, 240 120, 300 120" />
          </circle>
          <circle className="lb-dot sec-dot sec-dot--post" r="4" filter="url(#csrfSoft)">
            <animateMotion dur="1.6s" begin="0.9s" repeatCount="indefinite" path="M 400 110 C 430 110, 450 110, 470 110" />
          </circle>
        </g>

        <g className="lb-box sec-node sec-node--evil" transform="translate(18, 32)">
          <rect width="92" height="56" rx="10" fill={mode === 0 ? 'url(#csrfGlowBad)' : undefined} />
          <text x="46" y="24" textAnchor="middle">{fa ? 'سایت بد' : 'Evil site'}</text>
          <text x="46" y="42" textAnchor="middle" className="lb-sub">POST /bid</text>
        </g>

        <g className="lb-box sec-node sec-node--user" transform="translate(18, 132)">
          <rect width="92" height="56" rx="10" />
          <text x="46" y="24" textAnchor="middle">{fa ? 'کاربر' : 'User'}</text>
          <text x="46" y="42" textAnchor="middle" className="lb-sub">session</text>
        </g>

        <g className={`lb-box sec-node sec-node--browser ${mode >= 1 ? 'is-hot' : ''}`} transform="translate(290, 78)">
          <rect width="110" height="64" rx="12" fill={mode >= 1 ? 'url(#csrfGlowOk)' : undefined} />
          <rect width="110" height="64" rx="12" className="lb-box__stroke" />
          <text x="55" y="26" textAnchor="middle">{fa ? 'مرورگر' : 'Browser'}</text>
          <text x="55" y="44" textAnchor="middle" className="lb-sub">
            {mode === 0 ? 'cookie only' : mode === 3 ? 'X-CSRFToken' : 'csrf_token'}
          </text>
          <circle className="lb-heartbeat sec-pulse" cx="55" cy="54" r="3" />
        </g>

        <g className={`lb-box sec-node sec-node--app ${mode >= 2 ? 'is-safe' : mode === 0 ? 'is-breach' : ''}`} transform="translate(430, 78)">
          <rect width="72" height="64" rx="10" fill={mode >= 2 ? 'url(#csrfGlowOk)' : mode === 0 ? 'url(#csrfGlowBad)' : undefined} />
          <text x="36" y="28" textAnchor="middle">Django</text>
          <text x="36" y="46" textAnchor="middle" className="lb-sub">
            {mode === 0 ? (fa ? 'فریب' : 'fooled') : mode >= 2 ? (fa ? 'بررسی' : 'verify') : 'API'}
          </text>
        </g>

        <g className="sec-chip" transform="translate(130, 18)">
          <rect width="160" height="28" rx="8" />
          <text x="80" y="18" textAnchor="middle">{status}</text>
        </g>
      </svg>
      <div className="lb-viz__legend">
        <span><i className="lb-leg lb-leg--bad" />{fa ? 'درخواست جعلی' : 'forged POST'}</span>
        <span><i className="lb-leg lb-leg--ok" />{fa ? 'توکن' : 'token'}</span>
      </div>
    </div>
  )
}

function HttpsVisual({ mode, fa }) {
  // 0 TLS · 1 Let's Encrypt · 2 HSTS · 3 mixed
  const modeClass = ['is-tls', 'is-le', 'is-hsts', 'is-mixed'][mode]
  const caption = [
    fa ? 'تونل رمزگذاری‌شده TLS' : 'Encrypted TLS tunnel',
    fa ? 'گواهی رایگان خودکار' : 'Free automated certificate',
    fa ? 'اجبار به HTTPS' : 'Force HTTPS forever',
    fa ? 'منبع HTTP صفحه را می‌شکند' : 'HTTP asset breaks the page',
  ][mode]
  const status = [
    fa ? 'TLS · قفل' : 'TLS · locked',
    fa ? 'CERT · Let\'s Encrypt' : 'CERT · Let\'s Encrypt',
    fa ? 'HSTS · اجبار' : 'HSTS · enforced',
    fa ? 'MIXED · هشدار' : 'MIXED · warning',
  ][mode]

  return (
    <div className={`lb-viz sec-viz sec-viz--https ${modeClass}`} aria-hidden="true">
      <div className="lb-viz__caption">
        <span className="lb-viz__badge">TLS</span>
        <strong>{caption}</strong>
      </div>
      <svg className="lb-viz__svg" viewBox="0 0 520 220" preserveAspectRatio="xMidYMid meet" role="img">
        <defs>
          <linearGradient id="tlsGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--ok, #8fbc8f)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--cool)" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="tlsGlowBad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--alert)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.08" />
          </linearGradient>
          <filter id="tlsSoft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path className="lb-wire sec-wire sec-wire--secure" d="M 110 110 C 180 110, 260 110, 400 110" />
        <path className="lb-wire sec-wire sec-wire--secure-out" d="M 320 110 C 350 110, 375 110, 400 110" />
        <path className="lb-wire sec-wire sec-wire--http" d="M 110 150 C 200 170, 300 170, 400 150" />
        <path className="lb-wire sec-wire sec-wire--redirect" d="M 110 70 C 180 35, 280 35, 400 90" />

        <g className="lb-traffic">
          <circle className="lb-dot sec-dot sec-dot--secure" r="5" filter="url(#tlsSoft)">
            <animateMotion dur="2.2s" repeatCount="indefinite" path="M 110 110 C 180 110, 260 110, 400 110" />
          </circle>
          <circle className="lb-dot sec-dot sec-dot--secure-out" r="4.5" filter="url(#tlsSoft)">
            <animateMotion dur="2.2s" begin="0.7s" repeatCount="indefinite" path="M 110 110 C 180 110, 260 110, 400 110" />
          </circle>
          <circle className="lb-dot sec-dot sec-dot--http" r="4" filter="url(#tlsSoft)">
            <animateMotion dur="2.4s" begin="0.4s" repeatCount="indefinite" path="M 110 150 C 200 170, 300 170, 400 150" />
          </circle>
          <circle className="lb-dot sec-dot sec-dot--redirect" r="4.5" filter="url(#tlsSoft)">
            <animateMotion dur="2.2s" repeatCount="indefinite" path="M 110 70 C 180 35, 280 35, 400 90" />
          </circle>
        </g>

        <g className="lb-box sec-node sec-node--browser" transform="translate(18, 78)">
          <rect width="92" height="64" rx="10" />
          <text x="46" y="28" textAnchor="middle">{fa ? 'مرورگر' : 'Browser'}</text>
          <text x="46" y="46" textAnchor="middle" className="lb-sub">
            {mode === 2 ? 'http://…' : mode === 3 ? 'https page' : 'client'}
          </text>
        </g>

        <g className={`lb-box sec-node sec-node--tunnel ${mode !== 3 ? 'is-safe' : 'is-breach'}`} transform="translate(200, 72)">
          <rect width="120" height="76" rx="14" fill={mode === 3 ? 'url(#tlsGlowBad)' : 'url(#tlsGlow)'} />
          <rect width="120" height="76" rx="14" className="lb-box__stroke" />
          <text x="60" y="30" textAnchor="middle">
            {mode === 1 ? 'Let\'s Encrypt' : mode === 2 ? 'HSTS' : mode === 3 ? 'Mixed' : 'TLS'}
          </text>
          <text x="60" y="48" textAnchor="middle" className="lb-sub">
            {mode === 1 ? (fa ? 'گواهی' : 'certificate') : mode === 2 ? 'upgrade' : mode === 3 ? 'http image' : (fa ? 'رمزنگاری' : 'encrypted')}
          </text>
          <circle className="lb-heartbeat sec-pulse" cx="60" cy="60" r="3" />
        </g>

        <g className="lb-box sec-node sec-node--server" transform="translate(400, 78)">
          <rect width="100" height="64" rx="10" />
          <text x="50" y="28" textAnchor="middle">{fa ? 'سرور' : 'Server'}</text>
          <text x="50" y="46" textAnchor="middle" className="lb-sub">
            {mode === 1 ? 'Certbot' : 'nginx + Django'}
          </text>
        </g>

        <g className="sec-chip" transform="translate(18, 18)">
          <rect width="170" height="28" rx="8" />
          <text x="85" y="18" textAnchor="middle">{status}</text>
        </g>
      </svg>
      <div className="lb-viz__legend">
        <span><i className="lb-leg lb-leg--ok" />{fa ? 'HTTPS' : 'HTTPS'}</span>
        {(mode === 2 || mode === 3) && <span><i className="lb-leg lb-leg--bad" />{fa ? 'HTTP' : 'HTTP'}</span>}
      </div>
    </div>
  )
}

function SecLesson({ index }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const lesson = L[index]
  const content = fa ? lesson.fa : lesson.en
  const [active, setActive] = useState(0)
  const concept = lesson.concepts[active]
  const isLoadBalancer = index === 1
  const isCaching = index === 2
  const isSqli = index === 3
  const isXss = index === 4
  const isCsrf = index === 5
  const isHttps = index === 6
  const useViz = isLoadBalancer || isCaching || isSqli || isXss || isCsrf || isHttps

  return (
    <div className={`slide git-act${useViz ? ' lb-slide' : ''}`}>
      <p className="kicker">{content.kicker}</p>
      <h1 className="slide-title">{content.title}</h1>
      <p className="lede">{content.lede}</p>
      <div className="fund-grid interactive">
        <div>
          {isLoadBalancer ? (
            <LoadBalancerVisual mode={active} fa={fa} />
          ) : isCaching ? (
            <CacheVisual mode={active} fa={fa} />
          ) : isSqli ? (
            <SqlInjectionVisual mode={active} fa={fa} />
          ) : isXss ? (
            <XssVisual mode={active} fa={fa} />
          ) : isCsrf ? (
            <CsrfVisual mode={active} fa={fa} />
          ) : isHttps ? (
            <HttpsVisual mode={active} fa={fa} />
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
