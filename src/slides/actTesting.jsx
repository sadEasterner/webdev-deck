import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'

const L = [
  {
    // TestSlide1 — Types of tests
    en: { title: 'Types of Tests', kicker: 'Testing · Concepts', lede: 'Three common layers. Start with many small unit tests; add fewer integration and end-to-end checks.' },
    fa: { title: 'انواع تست', kicker: 'تست · مفاهیم', lede: 'سه لایهٔ رایج. تست‌های واحد زیاد و کوچک؛ تست یکپارچه و end-to-end کمتر.' },
    concepts: [
      ['Unit', 'One function or model method in isolation', 'یک تابع یا متد مدل به‌تنهایی'],
      ['Integration', 'Several parts together — view + DB + URL', 'چند بخش با هم — view + DB + URL'],
      ['End-to-end (E2E)', 'Real browser clicks through the whole app', 'کلیک واقعی مرورگر در کل اپ'],
      ['Smoke', 'Does the app start and / return 200?', 'آیا اپ بالا می‌آید و / کد ۲۰۰ می‌دهد؟'],
    ],
    code: `# Unit — pure logic\ndef test_bid_too_low():\n    assert is_valid_bid(current=10, offer=5) is False\n\n# Integration — Django view + database\ndef test_wiki_index(client):\n    response = client.get("/wiki/")\n    assert response.status_code == 200\n\n# E2E — Selenium drives Chrome\ndef test_user_can_post(driver):\n    driver.get("http://localhost:8000")\n    driver.find_element(By.ID, "new-post").send_keys("Hi")\n    driver.find_element(By.ID, "submit").click()`,
  },
  {
    // TestSlide2 — Tools: unittest
    en: { title: 'Tool: unittest (built into Python)', kicker: 'Testing · Tools', lede: 'No extra install. Group tests in a class, use assertEqual / assertRaises, run with python -m unittest.' },
    fa: { title: 'ابزار: unittest (داخلی پایتون)', kicker: 'تست · ابزارها', lede: 'نصب اضافه لازم نیست. تست‌ها را در کلاس گروه کنید، assertEqual / assertRaises، اجرا با python -m unittest.' },
    concepts: [
      ['TestCase', 'A class that groups related tests', 'کلاسی که تست‌های مرتبط را گروه می‌کند'],
      ['setUp', 'Runs before each test method', 'قبل از هر متد تست اجرا می‌شود'],
      ['assertEqual', 'Check two values are equal', 'بررسی می‌کند دو مقدار برابرند'],
      ['assertRaises', 'Expect an exception', 'انتظار یک exception'],
    ],
    code: `import unittest\n\nclass TicketTests(unittest.TestCase):\n    def test_valid_price(self):\n        t = PlaneTicket(100)\n        self.assertEqual(t.price, 100)\n\n    def test_negative_price(self):\n        with self.assertRaises(ValueError):\n            PlaneTicket(-10)\n\nif __name__ == "__main__":\n    unittest.main()\n\n# Also popular: pytest  (pip install pytest)\n# Same idea, less boilerplate:  assert price == 100`,
  },
  {
    // TestSlide3 — Django Test Client
    en: { title: 'Tool: Django Test Client', kicker: 'Testing · Tools', lede: 'Simulates HTTP without starting a real server. Great for views, redirects, and template context.' },
    fa: { title: 'ابزار: Django Test Client', kicker: 'تست · ابزارها', lede: 'بدون سرور واقعی HTTP شبیه‌سازی می‌کند. مناسب view، redirect و context قالب.' },
    concepts: [
      ['self.client.get', 'Fake a GET request', 'یک GET جعلی'],
      ['status_code', '200 / 302 / 404 / …', '۲۰۰ / ۳۰۲ / ۴۰۴ / …'],
      ['assertContains', 'HTML body includes text', 'بدنهٔ HTML شامل متن است'],
      ['assertRedirects', 'Follow login redirects', 'دنبال کردن redirect ورود'],
    ],
    code: `from django.test import TestCase\n\nclass WikiTests(TestCase):\n    def test_index_loads(self):\n        response = self.client.get("/wiki/")\n        self.assertEqual(response.status_code, 200)\n        self.assertContains(response, "Encyclopedia")\n\n    def test_missing_entry(self):\n        response = self.client.get("/wiki/DoesNotExist")\n        self.assertEqual(response.status_code, 404)\n\n# Run:  python manage.py test`,
  },
  {
    // TestSlide4 — Model tests
    en: { title: 'Tool: Django TestCase + Models', kicker: 'Testing · Tools', lede: 'Each test gets a temporary database. Create rows, call model methods, assert — then Django rolls back.' },
    fa: { title: 'ابزار: Django TestCase + Model', kicker: 'تست · ابزارها', lede: 'هر تست پایگاه موقت می‌گیرد. ردیف بسازید، متد مدل را صدا بزنید، assert — بعد Django rollback می‌کند.' },
    concepts: [
      ['create()', 'Insert a row for the test', 'یک ردیف برای تست'],
      ['full_clean()', 'Run model validation', 'اعتبارسنجی مدل'],
      ['auto rollback', 'No leftover data between tests', 'بین تست‌ها داده نمی‌ماند'],
      ['factories', 'Optional helpers to build sample objects', 'اختیاری: ساخت سریع اشیای نمونه'],
    ],
    code: `from django.test import TestCase\nfrom auctions.models import Listing, Bid\nfrom django.contrib.auth.models import User\n\nclass BidTests(TestCase):\n    def setUp(self):\n        owner = User.objects.create_user("bob", password="x")\n        self.listing = Listing.objects.create(\n            title="Lamp", starting_bid=10, owner=owner\n        )\n\n    def test_bid_must_exceed_start(self):\n        bid = Bid(amount=5, listing=self.listing)\n        with self.assertRaises(Exception):\n            bid.full_clean()`,
  },
  {
    // TestSlide5 — Selenium
    en: { title: 'Tool: Selenium (browser E2E)', kicker: 'Testing · Browser', lede: 'Drives a real browser. Use it for JavaScript-heavy flows — slower, so keep a few critical paths only.' },
    fa: { title: 'ابزار: Selenium (E2E مرورگر)', kicker: 'تست · مرورگر', lede: 'یک مرورگر واقعی را هدایت می‌کند. برای جریان‌های پر از JavaScript — کندتر است؛ فقط مسیرهای حیاتی را نگه دارید.' },
    concepts: [
      ['webdriver', 'Controls Chrome / Firefox', 'کنترل Chrome / Firefox'],
      ['find_element', 'Select a DOM node', 'انتخاب یک گره DOM'],
      ['click / send_keys', 'Act like a user', 'مثل کاربر عمل کنید'],
      ['headless', 'Run without a visible window (CI)', 'بدون پنجرهٔ دیدنی (مناسب CI)'],
    ],
    code: `from selenium import webdriver\nfrom selenium.webdriver.common.by import By\n\nopts = webdriver.ChromeOptions()\nopts.add_argument("--headless")\ndriver = webdriver.Chrome(options=opts)\n\ndriver.get("http://localhost:8000")\ndriver.find_element(By.ID, "new-post").send_keys("Hello")\ndriver.find_element(By.ID, "submit-post").click()\nposts = driver.find_elements(By.CLASS_NAME, "post")\nassert len(posts) > 0\ndriver.quit()`,
  },
  {
    // TestSlide6 — CI/CD intro (lighter, tools-focused)
    en: { title: 'CI/CD in One Picture', kicker: 'CI/CD · Concepts', lede: 'CI runs checks on every push. CD ships the app when those checks are green. Humans review the PR; the pipeline does the rest.' },
    fa: { title: 'CI/CD در یک تصویر', kicker: 'CI/CD · مفاهیم', lede: 'CI روی هر push بررسی‌ها را اجرا می‌کند. CD وقتی سبز شد اپ را می‌فرستد. انسان PR را بررسی می‌کند؛ pipeline بقیه را انجام می‌دهد.' },
    concepts: [
      ['CI', 'Continuous Integration — auto test on push/PR', 'یکپارچه‌سازی مداوم — تست خودکار روی push/PR'],
      ['CD', 'Continuous Delivery/Deploy — ship when green', 'تحویل/استقرار مداوم — وقتی سبز شد منتشر کن'],
      ['Pipeline', 'Ordered stages: lint → test → build → deploy', 'مراحل مرتب: lint ← تست ← build ← deploy'],
      ['Tools', 'GitHub Actions, GitLab CI, Jenkins, CircleCI…', 'GitHub Actions، GitLab CI، Jenkins، CircleCI…'],
    ],
    code: `# Without CI:\n# push → "looks fine" → merge → 💥 production breaks\n\n# With CI + CD:\n# push → pipeline runs →\n#   ✅ green → merge allowed → (optional) auto-deploy\n#   ❌ red  → merge blocked, author notified\n\n# Popular tools (pick one):\n# · GitHub Actions   ← built into GitHub (this course)\n# · GitLab CI        ← .gitlab-ci.yml\n# · Jenkins          ← self-hosted, very flexible\n# · CircleCI / Travis`,
  },
  {
    // TestSlide7 — GitHub Actions as the tool + pipeline anatomy
    en: { title: 'Tool: GitHub Actions Pipeline', kicker: 'CI/CD · Tools', lede: 'A workflow YAML has triggers, jobs, and steps. Read it top to bottom: when → where → what commands.' },
    fa: { title: 'ابزار: Pipeline در GitHub Actions', kicker: 'CI/CD · ابزارها', lede: 'فایل YAML ورک‌فلو شامل trigger، job و step است. از بالا به پایین بخوانید: کی ← کجا ← چه دستورهایی.' },
    concepts: [
      ['on:', 'When — push, pull_request, schedule', 'کی — push، pull_request، schedule'],
      ['jobs:', 'Where — a VM (ubuntu-latest)', 'کجا — یک ماشین مجازی'],
      ['steps:', 'What — checkout, setup, run commands', 'چه — checkout، setup، دستورها'],
      ['uses: / run:', 'Reuse an Action, or run a shell command', 'استفاده از Action آماده، یا دستور shell'],
    ],
    code: `# .github/workflows/ci.yml\nname: CI\n\non: [push, pull_request]          # WHEN\n\njobs:\n  test:                            # JOB name\n    runs-on: ubuntu-latest         # WHERE\n    steps:                         # WHAT\n      - uses: actions/checkout@v4\n      - uses: actions/setup-python@v5\n        with:\n          python-version: "3.12"\n      - run: pip install -r requirements.txt\n      - run: python manage.py test\n\n# Pipeline sections in plain words:\n# 1 checkout code → 2 install tools → 3 install deps → 4 run tests`,
  },
  {
    // TestSlide8 — Coverage (tool)
    en: { title: 'Tool: coverage.py', kicker: 'Testing · Coverage', lede: 'Shows which lines ran during tests. Aim for critical paths (auth, money, writes) — not necessarily 100%.' },
    fa: { title: 'ابزار: coverage.py', kicker: 'تست · پوشش', lede: 'نشان می‌دهد کدام خطوط هنگام تست اجرا شدند. مسیرهای حیاتی (auth، پول، نوشتن) را هدف بگیرید — لزوماً ۱۰۰٪ نه.' },
    concepts: [
      ['line coverage', 'Was this line reached?', 'آیا این خط رسیده شد؟'],
      ['report', 'Table of % per file', 'جدول درصد برای هر فایل'],
      ['html', 'Clickable report in the browser', 'گزارش قابل کلیک در مرورگر'],
      ['critical paths', 'Auth, payments, data changes first', 'اول auth، پرداخت، تغییر داده'],
    ],
    code: `pip install coverage\n\ncoverage run manage.py test\ncoverage report\n\n# Name                   Stmts  Miss Cover\n# auctions/models.py        48     4   92%\n# auctions/views.py         91    12   87%\n\ncoverage html   # open htmlcov/index.html`,
  },
  {
    // TestSlide9 — Testing tools map (was deep TDD; now tools overview)
    en: { title: 'Testing Tools Map', kicker: 'Testing · Concepts', lede: 'Pick tools by layer. You do not need all of them on day one — start with Django TestCase, add the rest when it hurts.' },
    fa: { title: 'نقشهٔ ابزارهای تست', kicker: 'تست · مفاهیم', lede: 'ابزار را بر اساس لایه انتخاب کنید. روز اول به همه نیاز ندارید — با Django TestCase شروع کنید، بقیه را وقتی لازم شد اضافه کنید.' },
    concepts: [
      ['unittest / pytest', 'Unit tests in Python', 'تست واحد در پایتون'],
      ['Django TestCase', 'Views + models + DB', 'View + مدل + پایگاه'],
      ['APIClient (DRF)', 'JSON API requests in tests', 'درخواست JSON API در تست'],
      ['Selenium / Playwright', 'Real browser E2E', 'E2E با مرورگر واقعی'],
    ],
    code: `# Suggested starter kit for a CS50W / Django project:\n\n# 1) Unit + integration\npython manage.py test\n\n# 2) API (if you use DRF)\n# rest_framework.test.APITestCase + APIClient\n\n# 3) Coverage (optional but useful)\ncoverage run manage.py test && coverage report\n\n# 4) E2E later (only a few flows)\n# Selenium or Playwright\n\n# Optional: pytest + pytest-django  if you prefer that style`,
  },
  {
    // TestSlide10 — Activity
    en: { title: 'Activity: Add Three Tests', kicker: 'Testing · Practice', lede: 'Write three Django tests for a wiki-style app. Run them. Then optionally wire GitHub Actions.' },
    fa: { title: 'فعالیت: سه تست بنویسید', kicker: 'تست · تمرین', lede: 'سه تست Django برای اپ شبیه Wiki بنویسید. اجرا کنید. اختیاری: به GitHub Actions وصل کنید.' },
    concepts: [
      ['Test 1', 'GET /wiki/ → 200', 'GET /wiki/ ← ۲۰۰'],
      ['Test 2', 'GET /wiki/Python → contains Python', 'GET /wiki/Python شامل Python'],
      ['Test 3', 'GET /wiki/Missing → 404', 'GET /wiki/Missing ← ۴۰۴'],
      ['Bonus', 'Add .github/workflows/ci.yml', 'فایل .github/workflows/ci.yml'],
    ],
    code: `# encyclopedia/tests.py\nfrom django.test import TestCase\n\nclass WikiViewTests(TestCase):\n    def test_index(self):\n        resp = self.client.get("/wiki/")\n        self.assertEqual(resp.status_code, 200)\n\n    def test_existing_entry(self):\n        resp = self.client.get("/wiki/Python")\n        self.assertEqual(resp.status_code, 200)\n        self.assertContains(resp, "Python")\n\n    def test_missing_entry(self):\n        resp = self.client.get("/wiki/DoesNotExist")\n        self.assertEqual(resp.status_code, 404)\n\n# Run: python manage.py test`,
  },
]

function TestLesson({ index }) {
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

export const TestSlide1 = () => <TestLesson index={0} />
export const TestSlide2 = () => <TestLesson index={1} />
export const TestSlide3 = () => <TestLesson index={2} />
export const TestSlide4 = () => <TestLesson index={3} />
export const TestSlide5 = () => <TestLesson index={4} />
export const TestSlide6 = () => <TestLesson index={5} />
export const TestSlide7 = () => <TestLesson index={6} />
export const TestSlide8 = () => <TestLesson index={7} />
export const TestSlide9 = () => <TestLesson index={8} />
export const TestSlide10 = () => <TestLesson index={9} />
