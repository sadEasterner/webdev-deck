import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'

const LESSONS = {
  // ── Authentication & Authorization ──
  authnz: {
    lang: 'python',
    en: { title: 'Authentication vs Authorization', kicker: 'Auth · Concepts', lede: 'Authentication asks “who are you?”. Authorization asks “what are you allowed to do?”. Always in that order.' },
    fa: { title: 'احراز هویت در برابر مجوز', kicker: 'احراز هویت · مفاهیم', lede: 'احراز هویت می‌پرسد «کی هستی؟». مجوز می‌پرسد «اجازهٔ چه کاری داری؟». همیشه به همین ترتیب.' },
    concepts: [
      ['Authentication', 'Prove identity: password, token, or a provider like Google', 'اثبات هویت: رمز، توکن یا سرویسی مثل Google'],
      ['Authorization', 'Decide access: permissions, roles, ownership', 'تصمیم دربارهٔ دسترسی: permission، نقش، مالکیت'],
      ['401 Unauthorized', 'Not authenticated — log in first', 'احراز هویت نشده — اول وارد شوید'],
      ['403 Forbidden', 'Authenticated, but not allowed', 'وارد شده، اما اجازه ندارد'],
    ],
    code: `# 1) Authentication: who is this?\nuser = request.user\nif not user.is_authenticated:\n    return HttpResponse(status=401)\n\n# 2) Authorization: may they do this?\nif not user.has_perm("auctions.delete_listing"):\n    return HttpResponse(status=403)\n\nlisting.delete()`,
  },
  hashing: {
    lang: 'python',
    en: { title: 'How Passwords Are Stored', kicker: 'Auth · Concepts', lede: 'Never store a password. Store a slow, salted hash and compare hashes on login. Django does this for you.' },
    fa: { title: 'رمز عبور چطور ذخیره می‌شود', kicker: 'احراز هویت · مفاهیم', lede: 'هرگز خود رمز را ذخیره نکنید. یک هش کند و نمک‌دار ذخیره کنید و هنگام ورود هش‌ها را مقایسه کنید. جنگو این کار را برایتان انجام می‌دهد.' },
    concepts: [
      ['hash', 'One-way function: easy to compute, impossible to reverse', 'تابع یک‌طرفه: محاسبه آسان، برگرداندن ناممکن'],
      ['salt', 'Random value per user so equal passwords get different hashes', 'مقدار تصادفی برای هر کاربر تا رمزهای یکسان هش متفاوت بگیرند'],
      ['slow on purpose', 'PBKDF2 / Argon2 make brute force expensive', 'PBKDF2 / Argon2 حملهٔ brute force را پرهزینه می‌کنند'],
      ['set_password', 'Always use it; never assign user.password directly', 'همیشه از آن استفاده کنید؛ هرگز مستقیم user.password را مقدار ندهید'],
    ],
    code: `from django.contrib.auth.models import User\n\nuser = User(username="alice")\nuser.set_password("correct horse battery")\nuser.save()\n\nprint(user.password)\n# pbkdf2_sha256$870000$Xy3...$k9Q...   ← algorithm$iterations$salt$hash\n\nuser.check_password("correct horse battery")  # True\nuser.check_password("guess")                  # False`,
  },
  jwt: {
    lang: 'python',
    en: { title: 'JWT: Signed Tokens', kicker: 'Auth · Methods', lede: 'A JWT carries claims (user id, expiry) and a signature. The server verifies the signature instead of looking up a session.' },
    fa: { title: 'JWT: توکن امضاشده', kicker: 'احراز هویت · روش‌ها', lede: 'JWT ادعاها (شناسهٔ کاربر، زمان انقضا) و یک امضا را حمل می‌کند. سرور به‌جای جست‌وجوی نشست، امضا را بررسی می‌کند.' },
    concepts: [
      ['header.payload.signature', 'Three base64 parts joined by dots', 'سه بخش base64 که با نقطه جدا شده‌اند'],
      ['access token', 'Short-lived (minutes), sent on every request', 'عمر کوتاه (چند دقیقه)، با هر درخواست فرستاده می‌شود'],
      ['refresh token', 'Longer-lived, only used to get a new access token', 'عمر بیشتر، فقط برای گرفتن access token تازه'],
      ['not encrypted', 'Anyone can read the payload — never put secrets in it', 'هرکسی payload را می‌خواند — هیچ راز در آن نگذارید'],
    ],
    code: `# pip install djangorestframework-simplejwt\n# settings.py\nREST_FRAMEWORK = {\n    "DEFAULT_AUTHENTICATION_CLASSES": [\n        "rest_framework_simplejwt.authentication.JWTAuthentication",\n    ],\n}\n\n# urls.py\nfrom rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView\nurlpatterns += [\n    path("api/token/", TokenObtainPairView.as_view()),\n    path("api/token/refresh/", TokenRefreshView.as_view()),\n]\n\n# Client: Authorization: Bearer <access>`,
  },
  oauth: {
    lang: 'python',
    en: { title: 'OAuth: “Log in with Google”', kicker: 'Auth · Methods', lede: 'OAuth lets another provider authenticate the user. Your app never sees their password, only a verified identity.' },
    fa: { title: 'OAuth: «ورود با Google»', kicker: 'احراز هویت · روش‌ها', lede: 'OAuth اجازه می‌دهد سرویس دیگری کاربر را احراز هویت کند. برنامهٔ شما هرگز رمز او را نمی‌بیند، فقط هویت تأییدشده را.' },
    concepts: [
      ['provider', 'Google, GitHub… holds the account', 'Google، GitHub… حساب کاربر را نگه می‌دارد'],
      ['redirect', 'User is sent to the provider and back with a code', 'کاربر به سرویس فرستاده می‌شود و با یک کد برمی‌گردد'],
      ['code → token', 'Your server swaps the code for a token, privately', 'سرور شما کد را به‌طور خصوصی با توکن عوض می‌کند'],
      ['client secret', 'Lives only on the server, never in React', 'فقط روی سرور است، هرگز در React'],
    ],
    code: `# pip install django-allauth\nINSTALLED_APPS += [\n    "allauth",\n    "allauth.account",\n    "allauth.socialaccount",\n    "allauth.socialaccount.providers.github",\n]\n\n# urls.py\npath("accounts/", include("allauth.urls")),\n\n# Flow:\n# browser → /accounts/github/login/ → github.com (user approves)\n# github → /accounts/github/login/callback/?code=...\n# server swaps code for token → creates/logs in Django user`,
  },
  groups: {
    lang: 'python',
    en: { title: 'Groups and Roles', kicker: 'Auth · Authorization', lede: 'Give permissions to a group (“Librarians”), then add users to the group. Change a role in one place.' },
    fa: { title: 'گروه‌ها و نقش‌ها', kicker: 'احراز هویت · مجوز', lede: 'permission را به یک گروه («کتابداران») بدهید و کاربران را عضو آن کنید. نقش را در یک جا عوض می‌کنید.' },
    concepts: [
      ['Group', 'A named set of permissions', 'مجموعهٔ نام‌دار از permissionها'],
      ['user.groups', 'A user can belong to many groups', 'هر کاربر می‌تواند در چند گروه باشد'],
      ['has_perm', 'Checks user + group permissions together', 'permission کاربر و گروه را با هم بررسی می‌کند'],
      ['@permission_required', 'Guard a view by permission name', 'محافظت از ویو با نام permission'],
    ],
    code: `from django.contrib.auth.models import Group, Permission\nfrom django.contrib.auth.decorators import permission_required\n\nlibrarians, _ = Group.objects.get_or_create(name="Librarians")\nlibrarians.permissions.add(\n    Permission.objects.get(codename="add_book"),\n    Permission.objects.get(codename="change_book"),\n)\nalice.groups.add(librarians)\n\n@permission_required("catalog.add_book", raise_exception=True)\ndef book_add(request):\n    ...`,
  },
  objperm: {
    lang: 'python',
    en: { title: 'Object-level Permissions', kicker: 'Auth · Authorization', lede: '“Can edit posts” is not enough. Usually the rule is “can edit their own post”. Check ownership per object.' },
    fa: { title: 'مجوز در سطح شیء', kicker: 'احراز هویت · مجوز', lede: '«می‌تواند پست ویرایش کند» کافی نیست. معمولاً قانون این است: «می‌تواند پست خودش را ویرایش کند». مالکیت را برای هر شیء بررسی کنید.' },
    concepts: [
      ['owner field', 'ForeignKey to User on the object', 'ForeignKey به User روی خود شیء'],
      ['has_object_permission', 'DRF hook that receives the object', 'قلاب DRF که خود شیء را دریافت می‌کند'],
      ['SAFE_METHODS', 'GET/HEAD/OPTIONS: reading is allowed', 'GET/HEAD/OPTIONS: خواندن مجاز است'],
      ['filter the queryset', 'Do not even return other users’ private rows', 'سطرهای خصوصی دیگران را اصلاً برنگردانید'],
    ],
    code: `from rest_framework import permissions\n\nclass IsOwnerOrReadOnly(permissions.BasePermission):\n    def has_object_permission(self, request, view, obj):\n        if request.method in permissions.SAFE_METHODS:\n            return True\n        return obj.owner == request.user\n\nclass PostViewSet(viewsets.ModelViewSet):\n    serializer_class = PostSerializer\n    permission_classes = [permissions.IsAuthenticated, IsOwnerOrReadOnly]\n\n    def get_queryset(self):\n        return Post.objects.filter(owner=self.request.user)`,
  },

  // ── Testing ──
  apitest: {
    lang: 'python',
    en: { title: 'Testing an API', kicker: 'Testing · Writing tests', lede: 'APIClient sends JSON and can authenticate as a user. Test the status code, the JSON shape, and the permission rules.' },
    fa: { title: 'تست یک API', kicker: 'تست · نوشتن تست', lede: 'APIClient می‌تواند JSON بفرستد و به‌جای یک کاربر وارد شود. کد وضعیت، شکل JSON و قوانین مجوز را تست کنید.' },
    concepts: [
      ['APIClient', 'DRF’s test client that speaks JSON', 'کلاینت تست DRF که JSON بلد است'],
      ['force_authenticate', 'Skip login and act as a user', 'بدون login، جای یک کاربر عمل کنید'],
      ['response.json()', 'Assert on the returned data', 'روی دادهٔ برگشتی assert کنید'],
      ['negative tests', 'Anonymous → 401, other user → 403', 'ناشناس ← ۴۰۱، کاربر دیگر ← ۴۰۳'],
    ],
    code: `from rest_framework.test import APITestCase\n\nclass StudentApiTests(APITestCase):\n    def setUp(self):\n        self.user = User.objects.create_user("alice", password="x")\n\n    def test_anonymous_is_rejected(self):\n        resp = self.client.post("/api/students/", {"name": "Bo"})\n        self.assertEqual(resp.status_code, 401)\n\n    def test_create_student(self):\n        self.client.force_authenticate(self.user)\n        resp = self.client.post("/api/students/", {"name": "Bo"}, format="json")\n        self.assertEqual(resp.status_code, 201)\n        self.assertEqual(resp.json()["name"], "Bo")`,
  },

  // ── CI/CD ──
  pipeline: {
    lang: 'bash',
    en: { title: 'Pipeline Stages and Tools', kicker: 'CI/CD · Concepts', lede: 'A pipeline is a row of gates. Fast checks first, slow ones last. Each stage uses a familiar tool.' },
    fa: { title: 'مراحل Pipeline و ابزارها', kicker: 'CI/CD · مفاهیم', lede: 'pipeline یک ردیف دروازه است. بررسی سریع اول، کند آخر. هر مرحله ابزار آشنایی دارد.' },
    concepts: [
      ['1 · Lint', 'ruff / flake8 / eslint — seconds', 'ruff / flake8 / eslint — چند ثانیه'],
      ['2 · Test', 'pytest / manage.py test — minutes', 'pytest / manage.py test — چند دقیقه'],
      ['3 · Build', 'docker build / npm run build', 'docker build / npm run build'],
      ['4 · Deploy', 'ssh / Render / Fly / gh release', 'ssh / Render / Fly / gh release'],
    ],
    code: `# Pipeline on every push (left → right):\n#\n#  lint  →  test  →  build  →  deploy\n#   │         │         │         │\n#  ruff    manage.py   docker    only on main\n#  eslint    test      npm       if all green\n#\n# Example commands:\nruff check .                      # 1 lint\npython manage.py test             # 2 test\ndocker build -t app:$SHA .        # 3 build\n# 4 deploy — SSH / hosting hook — only if 1–3 passed\n\n# Orchestrators (run the pipeline):\n# GitHub Actions · GitLab CI · Jenkins · CircleCI`,
  },
  ghsecrets: {
    lang: 'yaml',
    en: { title: 'Actions: Services, Cache, Secrets', kicker: 'CI/CD · GitHub Actions', lede: 'Real projects need a database in CI, faster installs, and credentials that never appear in the repo.' },
    fa: { title: 'Actions: سرویس، کش، اسرار', kicker: 'CI/CD · GitHub Actions', lede: 'پروژهٔ واقعی در CI پایگاه‌داده می‌خواهد، نصب سریع‌تر و اطلاعات محرمانه‌ای که هرگز در مخزن دیده نشود.' },
    concepts: [
      ['services', 'Start Postgres next to the job', 'Postgres را کنار job راه بیندازید'],
      ['cache', 'Reuse pip downloads between runs', 'دانلودهای pip را بین اجراها دوباره استفاده کنید'],
      ['secrets.*', 'Encrypted repo settings, masked in logs', 'تنظیمات رمزشدهٔ مخزن، در لاگ‌ها پنهان'],
      ['matrix', 'Run the same job on several Python versions', 'یک job را روی چند نسخهٔ Python اجرا کنید'],
    ],
    code: `jobs:\n  test:\n    runs-on: ubuntu-latest\n    strategy:\n      matrix:\n        python: ["3.11", "3.12"]\n    services:\n      postgres:\n        image: postgres:16\n        env: { POSTGRES_PASSWORD: postgres }\n        ports: ["5432:5432"]\n    env:\n      DATABASE_URL: postgres://postgres:postgres@localhost:5432/postgres\n      SECRET_KEY: \${{ secrets.DJANGO_SECRET_KEY }}\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-python@v5\n        with: { python-version: "\${{ matrix.python }}", cache: pip }\n      - run: pip install -r requirements.txt\n      - run: python manage.py test`,
  },
  branchprot: {
    lang: 'bash',
    en: { title: 'Required Checks and Branch Protection', kicker: 'CI/CD · GitHub Actions', lede: 'CI only protects you if a red check actually blocks the merge. Turn on branch protection for main.' },
    fa: { title: 'بررسی اجباری و محافظت از شاخه', kicker: 'CI/CD · GitHub Actions', lede: 'CI فقط وقتی از شما محافظت می‌کند که بررسی قرمز واقعاً جلوی merge را بگیرد. محافظت از شاخهٔ main را روشن کنید.' },
    concepts: [
      ['protected branch', 'No direct pushes to main', 'push مستقیم به main ممنوع'],
      ['required status checks', 'The test job must be green to merge', 'job تست باید سبز باشد تا merge شود'],
      ['pull request review', 'At least one approval', 'دست‌کم یک تأیید'],
      ['up to date', 'Branch must include latest main before merge', 'شاخه باید پیش از merge آخرین main را داشته باشد'],
    ],
    code: `# GitHub → Settings → Branches → Add rule for "main"\n#   ☑ Require a pull request before merging\n#   ☑ Require status checks to pass\n#       → select "test" (the job name from your workflow)\n#   ☑ Require branches to be up to date\n\n# Result:\n# feature-branch → PR → CI runs → ❌ red → "Merge" button disabled\n#                              → ✅ green + review → merge allowed`,
  },
  cd: {
    lang: 'yaml',
    en: { title: 'Continuous Deployment', kicker: 'CI/CD · Deployment', lede: 'When main is green, deploy automatically. Humans approve the pull request; the pipeline does the release.' },
    fa: { title: 'استقرار مداوم', kicker: 'CI/CD · استقرار', lede: 'وقتی main سبز است، خودکار مستقر کنید. انسان PR را تأیید می‌کند؛ pipeline انتشار را انجام می‌دهد.' },
    concepts: [
      ['needs:', 'Deploy job waits for the test job', 'job استقرار منتظر job تست می‌ماند'],
      ['if: main', 'Only deploy from the main branch', 'فقط از شاخهٔ main مستقر کنید'],
      ['environment', 'staging first, production after approval', 'اول staging، بعد از تأیید production'],
      ['rollback', 'Redeploy the previous image if something breaks', 'اگر چیزی خراب شد تصویر قبلی را دوباره مستقر کنید'],
    ],
    code: `  deploy:\n    needs: test\n    if: github.ref == 'refs/heads/main'\n    runs-on: ubuntu-latest\n    environment: production\n    steps:\n      - uses: actions/checkout@v4\n      - name: Trigger deploy\n        run: curl -fsS -X POST "\${{ secrets.RENDER_DEPLOY_HOOK }}"`,
  },
  ciactivity: {
    lang: 'yaml',
    en: { title: 'Activity: Add CI to Your Project', kicker: 'CI/CD · Practice', lede: 'Make one push trigger lint and tests, then break a test on purpose and watch the merge get blocked.' },
    fa: { title: 'فعالیت: CI به پروژه‌تان اضافه کنید', kicker: 'CI/CD · تمرین', lede: 'کاری کنید که یک push، lint و تست را اجرا کند؛ بعد عمداً یک تست را بشکنید و ببینید merge مسدود می‌شود.' },
    concepts: [
      ['Step 1', 'Create .github/workflows/ci.yml', 'فایل .github/workflows/ci.yml را بسازید'],
      ['Step 2', 'Add lint + test jobs; push and see green', 'jobهای lint و تست را اضافه کنید؛ push کنید و سبز ببینید'],
      ['Step 3', 'Protect main and require the test check', 'main را محافظت کنید و بررسی تست را اجباری کنید'],
      ['Step 4', 'Open a PR with a failing test — merge is blocked', 'یک PR با تست ناموفق باز کنید — merge مسدود است'],
    ],
    code: `# .github/workflows/ci.yml\nname: CI\non: [push, pull_request]\n\njobs:\n  lint:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-python@v5\n        with: { python-version: "3.12" }\n      - run: pip install ruff && ruff check .\n\n  test:\n    needs: lint\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-python@v5\n        with: { python-version: "3.12", cache: pip }\n      - run: pip install -r requirements.txt\n      - run: python manage.py test`,
  },

  // ── Deployment ──
  prodsettings: {
    lang: 'python',
    en: { title: 'Production Settings', kicker: 'Deployment · Configuration', lede: 'Development settings are unsafe in production. Turn DEBUG off, list your hosts, and collect static files.' },
    fa: { title: 'تنظیمات production', kicker: 'استقرار · پیکربندی', lede: 'تنظیمات توسعه در production ناامن است. DEBUG را خاموش کنید، دامنه‌ها را مشخص کنید و فایل‌های static را جمع کنید.' },
    concepts: [
      ['DEBUG = False', 'Otherwise errors leak code and settings', 'وگرنه خطاها کد و تنظیمات را لو می‌دهند'],
      ['ALLOWED_HOSTS', 'Only answer requests for your domain', 'فقط به درخواست‌های دامنهٔ خودتان پاسخ دهید'],
      ['collectstatic', 'Copy CSS/JS into one folder for the web server', 'CSS/JS را در یک پوشه برای وب‌سرور کپی کنید'],
      ['check --deploy', 'Django lists what is still unsafe', 'جنگو فهرست موارد ناامن باقی‌مانده را می‌دهد'],
    ],
    code: `# settings.py\nimport os\n\nDEBUG = os.environ.get("DEBUG") == "1"\nSECRET_KEY = os.environ["SECRET_KEY"]\nALLOWED_HOSTS = os.environ.get("ALLOWED_HOSTS", "").split(",")\n\nSTATIC_ROOT = BASE_DIR / "staticfiles"\nSECURE_SSL_REDIRECT = not DEBUG\nSESSION_COOKIE_SECURE = not DEBUG\nCSRF_COOKIE_SECURE = not DEBUG\n\n# terminal\n# python manage.py collectstatic --noinput\n# python manage.py check --deploy`,
  },
  compose: {
    lang: 'yaml',
    en: { title: 'docker compose: Web + Database', kicker: 'Deployment · Containers', lede: 'One Dockerfile packages Django. Compose runs it next to Postgres with one command, the same on every machine.' },
    fa: { title: 'docker compose: وب + پایگاه‌داده', kicker: 'استقرار · کانتینر', lede: 'یک Dockerfile جنگو را بسته‌بندی می‌کند. Compose آن را کنار Postgres با یک دستور اجرا می‌کند، روی هر ماشینی یکسان.' },
    concepts: [
      ['service', 'One container: web, db, redis…', 'یک کانتینر: web، db، redis…'],
      ['volume', 'Database files survive container restarts', 'فایل‌های پایگاه‌داده با ری‌استارت کانتینر از بین نمی‌روند'],
      ['env_file', 'Load secrets from .env, not the YAML', 'اسرار را از .env بخوانید، نه از YAML'],
      ['depends_on', 'Start db before web', 'db را پیش از web راه بیندازید'],
    ],
    code: `# docker-compose.yml\nservices:\n  db:\n    image: postgres:16\n    volumes: [pgdata:/var/lib/postgresql/data]\n    env_file: .env\n\n  web:\n    build: .\n    command: gunicorn library.wsgi --bind 0.0.0.0:8000\n    ports: ["8000:8000"]\n    env_file: .env\n    depends_on: [db]\n\nvolumes:\n  pgdata:\n\n# docker compose up --build`,
  },
  gunicorn: {
    lang: 'bash',
    en: { title: 'Gunicorn + Nginx', kicker: 'Deployment · Serving', lede: 'runserver is for development only. In production Gunicorn runs Django, and Nginx sits in front for HTTPS and static files.' },
    fa: { title: 'Gunicorn + Nginx', kicker: 'استقرار · سرو کردن', lede: 'runserver فقط برای توسعه است. در production، Gunicorn جنگو را اجرا می‌کند و Nginx جلوی آن برای HTTPS و فایل‌های static می‌نشیند.' },
    concepts: [
      ['WSGI', 'The standard interface between server and Django', 'رابط استاندارد بین سرور و جنگو'],
      ['Gunicorn workers', 'Several processes handle requests in parallel', 'چند پردازه درخواست‌ها را هم‌زمان پاسخ می‌دهند'],
      ['reverse proxy', 'Nginx forwards dynamic requests to Gunicorn', 'Nginx درخواست‌های پویا را به Gunicorn می‌فرستد'],
      ['static files', 'Nginx serves /static/ directly — fast', 'Nginx مسیر /static/ را مستقیم و سریع سرو می‌کند'],
    ],
    code: `# Browser ──HTTPS──▶ Nginx ──HTTP──▶ Gunicorn ──▶ Django\n#                     └── /static/ served from disk\n\npip install gunicorn\ngunicorn library.wsgi:application --workers 3 --bind 127.0.0.1:8000\n\n# /etc/nginx/sites-enabled/library\n# server {\n#   server_name library.example.com;\n#   location /static/ { alias /srv/library/staticfiles/; }\n#   location / { proxy_pass http://127.0.0.1:8000; }\n# }`,
  },
  host: {
    lang: 'bash',
    en: { title: 'Deploy to a Host', kicker: 'Deployment · Hosting', lede: 'A platform like Render or Railway builds your repo, runs migrations, and gives you a URL. You supply the start command and env vars.' },
    fa: { title: 'استقرار روی سرویس میزبانی', kicker: 'استقرار · میزبانی', lede: 'سرویسی مثل Render یا Railway مخزن را build می‌کند، migrationها را اجرا می‌کند و یک آدرس می‌دهد. شما دستور شروع و متغیرهای محیطی را تعیین می‌کنید.' },
    concepts: [
      ['build command', 'Install deps and collectstatic', 'نصب وابستگی‌ها و collectstatic'],
      ['start command', 'gunicorn project.wsgi', 'gunicorn project.wsgi'],
      ['env vars', 'SECRET_KEY, DATABASE_URL, ALLOWED_HOSTS', 'SECRET_KEY، DATABASE_URL، ALLOWED_HOSTS'],
      ['managed database', 'The host runs Postgres and backups for you', 'میزبان Postgres و پشتیبان‌گیری را برایتان انجام می‌دهد'],
    ],
    code: `# Build command\npip install -r requirements.txt && python manage.py collectstatic --noinput\n\n# Pre-deploy command\npython manage.py migrate\n\n# Start command\ngunicorn library.wsgi:application\n\n# Environment\nSECRET_KEY=********\nDATABASE_URL=postgres://...\nALLOWED_HOSTS=library.onrender.com\nDEBUG=0`,
  },

  // ── Tools ──
  vscode: {
    lang: 'json',
    en: { title: 'Editor Setup: VS Code / Cursor', kicker: 'Tools · Editor & terminal', lede: 'A few extensions and settings remove whole classes of mistakes: wrong interpreter, unformatted code, missed errors.' },
    fa: { title: 'تنظیم ویرایشگر: VS Code / Cursor', kicker: 'ابزارها · ویرایشگر و ترمینال', lede: 'چند افزونه و تنظیم، یک دسته اشتباه را حذف می‌کند: مفسر اشتباه، کد قالب‌بندی‌نشده، خطاهای ندیده.' },
    concepts: [
      ['Python interpreter', 'Point the editor at your venv', 'ویرایشگر را به venv خودتان وصل کنید'],
      ['format on save', 'Never argue about spaces again', 'دیگر سر فاصله بحث نکنید'],
      ['integrated terminal', 'Run manage.py without leaving the editor', 'بدون ترک ویرایشگر manage.py را اجرا کنید'],
      ['debugger', 'Breakpoints in views instead of print()', 'breakpoint در ویو به‌جای print()'],
    ],
    code: `// .vscode/settings.json\n{\n  "python.defaultInterpreterPath": ".venv/bin/python",\n  "editor.formatOnSave": true,\n  "[python]": {\n    "editor.defaultFormatter": "charliermarsh.ruff"\n  },\n  "[javascript]": {\n    "editor.defaultFormatter": "esbenp.prettier-vscode"\n  }\n}`,
  },
  devtools: {
    lang: 'javascript',
    en: { title: 'Browser DevTools', kicker: 'Tools · Editor & terminal', lede: 'The Network tab shows every request, its status, headers, and JSON. Most “the API is broken” bugs are visible here in seconds.' },
    fa: { title: 'DevTools مرورگر', kicker: 'ابزارها · ویرایشگر و ترمینال', lede: 'تب Network هر درخواست، وضعیت، هدرها و JSON آن را نشان می‌دهد. بیشتر باگ‌های «API خراب است» اینجا در چند ثانیه دیده می‌شوند.' },
    concepts: [
      ['Network', 'Status, headers, payload, response', 'وضعیت، هدرها، بدنه، پاسخ'],
      ['Console', 'JS errors and quick experiments', 'خطاهای JS و آزمایش سریع'],
      ['Elements', 'Inspect and live-edit HTML/CSS', 'بررسی و ویرایش زندهٔ HTML/CSS'],
      ['Application', 'Cookies, localStorage, session id', 'کوکی‌ها، localStorage، شناسهٔ نشست'],
    ],
    code: `// Console: replay a failing request by hand\nconst res = await fetch("/api/students/", {\n  headers: { Authorization: "Bearer " + localStorage.token },\n})\nconsole.log(res.status)        // 401? token missing or expired\nconsole.table(await res.json())\n\n// Network tab checklist:\n// 1. Did the request go to the right URL?\n// 2. Status code?  3. Authorization header present?\n// 4. Response body — Django error message?`,
  },
  linters: {
    lang: 'bash',
    en: { title: 'Linters and Formatters', kicker: 'Tools · Code quality', lede: 'A formatter decides layout so you do not have to. A linter catches unused imports, undefined names, and risky patterns.' },
    fa: { title: 'linter و formatter', kicker: 'ابزارها · کیفیت کد', lede: 'formatter چیدمان کد را تعیین می‌کند تا شما مجبور نباشید. linter importهای بی‌استفاده، نام‌های تعریف‌نشده و الگوهای پرخطر را پیدا می‌کند.' },
    concepts: [
      ['ruff', 'Very fast Python linter + formatter', 'linter و formatter بسیار سریع پایتون'],
      ['black', 'Opinionated Python formatter', 'formatter سخت‌گیر پایتون'],
      ['ESLint', 'Linter for JavaScript/React', 'linter برای JavaScript/React'],
      ['Prettier', 'Formatter for JS, CSS, JSON, Markdown', 'formatter برای JS، CSS، JSON، Markdown'],
    ],
    code: `pip install ruff\nruff check .          # report problems\nruff check . --fix    # auto-fix the safe ones\nruff format .         # format like black\n\nnpm i -D eslint prettier\nnpx eslint src/\nnpx prettier --write src/`,
  },
  precommit: {
    lang: 'yaml',
    en: { title: 'pre-commit Hooks', kicker: 'Tools · Code quality', lede: 'Run the linter and formatter automatically before each commit, so bad code never reaches CI in the first place.' },
    fa: { title: 'قلاب‌های pre-commit', kicker: 'ابزارها · کیفیت کد', lede: 'linter و formatter را پیش از هر commit خودکار اجرا کنید تا کد بد اصلاً به CI نرسد.' },
    concepts: [
      ['git hook', 'A script Git runs at a moment like commit', 'اسکریپتی که Git در لحظه‌ای مثل commit اجرا می‌کند'],
      ['.pre-commit-config.yaml', 'List of tools to run', 'فهرست ابزارهایی که اجرا می‌شوند'],
      ['pre-commit install', 'Activate once per clone', 'یک‌بار برای هر clone فعال کنید'],
      ['same as CI', 'Local and CI run the same checks', 'محلی و CI همان بررسی‌ها را اجرا می‌کنند'],
    ],
    code: `# .pre-commit-config.yaml\nrepos:\n  - repo: https://github.com/astral-sh/ruff-pre-commit\n    rev: v0.6.9\n    hooks:\n      - id: ruff\n        args: [--fix]\n      - id: ruff-format\n\n# terminal\n# pip install pre-commit\n# pre-commit install\n# git commit -m "..."   → ruff runs first; commit stops on errors`,
  },
  apiclients: {
    lang: 'bash',
    en: { title: 'API Clients: curl, HTTPie, Postman', kicker: 'Tools · API tools', lede: 'Test an endpoint without writing frontend code. If it fails here, the bug is in Django, not in React.' },
    fa: { title: 'کلاینت API: curl، HTTPie، Postman', kicker: 'ابزارها · ابزار API', lede: 'یک endpoint را بدون نوشتن کد فرانت‌اند تست کنید. اگر اینجا شکست خورد، باگ در جنگو است نه در React.' },
    concepts: [
      ['curl', 'Available everywhere, scriptable', 'همه‌جا هست، قابل اسکریپت'],
      ['HTTPie', 'Friendlier syntax and colored JSON', 'نحو ساده‌تر و JSON رنگی'],
      ['Postman / Bruno', 'GUI with saved collections and environments', 'رابط گرافیکی با مجموعه و محیط ذخیره‌شده'],
      ['Browsable API', 'DRF’s built-in HTML client', 'کلاینت HTML داخلی DRF'],
    ],
    code: `# Get a token\ncurl -X POST http://localhost:8000/api/token/ \\\n  -H "Content-Type: application/json" \\\n  -d '{"username":"alice","password":"x"}'\n\n# Use it\ncurl http://localhost:8000/api/students/ \\\n  -H "Authorization: Bearer <access>"\n\n# Same with HTTPie\nhttp :8000/api/students/ "Authorization:Bearer <access>"`,
  },
  debugtoolbar: {
    lang: 'python',
    en: { title: 'Debug Toolbar and Logging', kicker: 'Tools · Debugging', lede: 'See every SQL query a page runs, and write logs instead of print() so production errors leave a trail.' },
    fa: { title: 'Debug Toolbar و لاگ', kicker: 'ابزارها · عیب‌یابی', lede: 'هر کوئری SQL که یک صفحه اجرا می‌کند را ببینید و به‌جای print() لاگ بنویسید تا خطاهای production ردپا بگذارند.' },
    concepts: [
      ['SQL panel', 'Spot N+1 queries in loops', 'کوئری‌های N+1 در حلقه را پیدا کنید'],
      ['templates panel', 'Which template and context were used', 'کدام قالب و context استفاده شد'],
      ['logging.getLogger', 'Named loggers per module', 'logger نام‌دار برای هر ماژول'],
      ['levels', 'DEBUG < INFO < WARNING < ERROR', 'DEBUG < INFO < WARNING < ERROR'],
    ],
    code: `# pip install django-debug-toolbar  (development only)\nINSTALLED_APPS += ["debug_toolbar"]\nMIDDLEWARE.insert(0, "debug_toolbar.middleware.DebugToolbarMiddleware")\nINTERNAL_IPS = ["127.0.0.1"]\n\n# views.py\nimport logging\nlogger = logging.getLogger(__name__)\n\ndef borrow_book(request, pk):\n    logger.info("borrow attempt book=%s user=%s", pk, request.user.id)\n    ...`,
  },
  deps: {
    lang: 'bash',
    en: { title: 'Dependencies: venv, pip, npm', kicker: 'Tools · Dependencies', lede: 'Pin what you install so CI, teammates, and the server get exactly the same versions you tested.' },
    fa: { title: 'وابستگی‌ها: venv، pip، npm', kicker: 'ابزارها · وابستگی‌ها', lede: 'نسخهٔ چیزهایی را که نصب می‌کنید ثابت کنید تا CI، هم‌تیمی‌ها و سرور دقیقاً همان نسخه‌ای را بگیرند که تست کرده‌اید.' },
    concepts: [
      ['venv', 'Isolated Python packages per project', 'بسته‌های پایتون جدا برای هر پروژه'],
      ['requirements.txt', 'Pinned Python dependencies', 'وابستگی‌های پایتون با نسخهٔ ثابت'],
      ['package-lock.json', 'Exact npm tree — commit it', 'درخت دقیق npm — commit کنید'],
      ['npm ci', 'Clean install from the lock file in CI', 'نصب تمیز از lock file در CI'],
    ],
    code: `python -m venv .venv\n. .venv/bin/activate          # Windows: .venv\\Scripts\\activate\npip install django djangorestframework\npip freeze > requirements.txt\n\n# on another machine / in CI\npip install -r requirements.txt\n\n# frontend\nnpm install axios      # updates package-lock.json\nnpm ci                 # CI: exact versions from the lock file`,
  },
}

function TopicLesson({ lesson }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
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
          <CodeBlock lang={lesson.lang} code={lesson.code} />
        </div>
      </div>
    </div>
  )
}

export function topic(key) {
  const lesson = LESSONS[key]
  return {
    titleEn: lesson.en.title,
    titleFa: lesson.fa.title,
    Component: function TopicSlide() {
      return <TopicLesson lesson={lesson} />
    },
  }
}
