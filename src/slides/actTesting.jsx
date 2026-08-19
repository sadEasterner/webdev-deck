import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'

const L = [
  {
    en: { title: 'Why Test?', kicker: 'Week 7 · Testing, CI/CD', lede: 'Tests let you change code confidently. A failing test tells you exactly where the bug is.' },
    fa: { title: 'چرا تست بنویسیم؟', kicker: 'هفتهٔ ۷ · تست و CI/CD', lede: 'تست‌ها به شما اجازه می‌دهند کد را با اطمینان تغییر دهید. یک تست ناموفق دقیقاً جای باگ را نشان می‌دهد.' },
    concepts: [['regression', 'A bug that was fixed but came back', 'باگی که قبلاً رفع شده بود اما برگشت'], ['confidence', 'Merge without fear of breaking things', 'merge بدون ترس از خراب شدن'], ['documentation', 'Tests show how code is supposed to work', 'تست‌ها نشان می‌دهند کد چگونه باید کار کند'], ['CI gate', 'Tests block merges that break the build', 'تست‌ها merge‌های شکست‌آور را مسدود می‌کنند']],
    code: `# A simple assertion\ndef add(a, b):\n    return a + b\n\nassert add(2, 3) == 5           # passes\nassert add(-1, 1) == 0          # passes\nassert add("a", "b") == "ab"   # passes`,
  },
  {
    en: { title: 'assert and unittest', kicker: 'Python built-in testing', lede: "Python's unittest module gives you test classes, setUp, and clean error output." },
    fa: { title: 'assert و unittest', kicker: 'تست داخلی Python', lede: 'ماژول unittest پایتون کلاس‌های تست، setUp و خروجی خطای خوانا فراهم می‌کند.' },
    concepts: [['TestCase', 'A class that groups related tests', 'کلاسی که تست‌های مرتبط را گروه می‌کند'], ['setUp', 'Runs before each test method', 'قبل از هر متد تست اجرا می‌شود'], ['assertEqual', 'Check two values are equal', 'بررسی می‌کند دو مقدار برابرند'], ['assertRaises', 'Expect an exception to be raised', 'انتظار دارد یک exception بالا بیاید']],
    code: `import unittest\n\nclass PlaneTicket:\n    def __init__(self, price):\n        if price < 0:\n            raise ValueError("Price cannot be negative")\n        self.price = price\n\nclass TicketTests(unittest.TestCase):\n    def test_valid_price(self):\n        t = PlaneTicket(100)\n        self.assertEqual(t.price, 100)\n\n    def test_negative_price(self):\n        with self.assertRaises(ValueError):\n            PlaneTicket(-10)\n\nif __name__ == "__main__":\n    unittest.main()`,
  },
  {
    en: { title: 'Django Test Client', kicker: 'Testing views and responses', lede: 'Django ships a test client that simulates HTTP requests without a real server.' },
    fa: { title: 'Django Test Client', kicker: 'تست view و پاسخ', lede: 'Django یک کلاینت تست دارد که بدون سرور واقعی درخواست HTTP شبیه‌سازی می‌کند.' },
    concepts: [['self.client.get', 'Make a GET request in a test', 'درخواست GET در تست'], ['response.status_code', 'Check the HTTP status', 'وضعیت HTTP را بررسی کنید'], ['response.context', 'Inspect template variables', 'متغیرهای template را بررسی کنید'], ['assertRedirects', 'Verify login-required redirects', 'redirect‌های نیازمند login را بررسی کنید']],
    code: `from django.test import TestCase, Client\nfrom django.contrib.auth.models import User\n\nclass WikiTests(TestCase):\n    def setUp(self):\n        self.client = Client()\n        self.user = User.objects.create_user(\n            username="alice", password="pass"\n        )\n\n    def test_index_loads(self):\n        response = self.client.get("/")\n        self.assertEqual(response.status_code, 200)\n\n    def test_private_page_redirects(self):\n        response = self.client.get("/edit/Python")\n        self.assertRedirects(response, "/login?next=/edit/Python")`,
  },
  {
    en: { title: 'Testing Models', kicker: 'Database logic in isolation', lede: 'Model tests run against a temporary in-memory database; no production data touched.' },
    fa: { title: 'تست Model', kicker: 'منطق پایگاه داده به‌تنهایی', lede: 'تست‌های Model روی یک پایگاه داده موقت در حافظه اجرا می‌شوند؛ هیچ داده تولیدی لمس نمی‌شود.' },
    concepts: [['create()', 'Insert a row for testing', 'یک ردیف برای تست وارد کنید'], ['filter()', 'Query the test database', 'پایگاه داده تست را جستجو کنید'], ['TestCase transaction', 'Each test rolls back automatically', 'هر تست خودکار rollback می‌شود'], ['fixtures', 'Load sample data from JSON or YAML', 'داده نمونه از JSON یا YAML بارگذاری کنید']],
    code: `from django.test import TestCase\nfrom auctions.models import Listing, Bid\nfrom django.contrib.auth.models import User\n\nclass BidTests(TestCase):\n    def setUp(self):\n        user = User.objects.create_user("bob", password="x")\n        self.listing = Listing.objects.create(\n            title="Vintage lamp", starting_bid=10, owner=user\n        )\n\n    def test_bid_must_exceed_start(self):\n        low_bid = Bid(amount=5, listing=self.listing)\n        with self.assertRaises(Exception):\n            low_bid.full_clean()`,
  },
  {
    en: { title: 'Selenium: Browser Tests', kicker: 'End-to-end with a real browser', lede: 'Selenium drives an actual browser — useful for testing JavaScript interactions.' },
    fa: { title: 'Selenium: تست مرورگر', kicker: 'End-to-end با مرورگر واقعی', lede: 'Selenium یک مرورگر واقعی را هدایت می‌کند — مفید برای تست تعاملات JavaScript.' },
    concepts: [['webdriver', 'Programmatic browser control', 'کنترل برنامه‌نویسی مرورگر'], ['find_element', 'Select DOM elements', 'عناصر DOM را انتخاب کنید'], ['click / send_keys', 'Simulate user actions', 'اعمال کاربر را شبیه‌سازی کنید'], ['headless', 'Run without opening a window', 'بدون باز کردن پنجره اجرا کنید']],
    code: `import unittest\nfrom selenium import webdriver\nfrom selenium.webdriver.common.by import By\n\nclass NetworkTests(unittest.TestCase):\n    def setUp(self):\n        opts = webdriver.ChromeOptions()\n        opts.add_argument("--headless")\n        self.driver = webdriver.Chrome(options=opts)\n\n    def test_post_appears(self):\n        self.driver.get("http://localhost:8000")\n        box = self.driver.find_element(By.ID, "new-post")\n        box.send_keys("Hello CS50")\n        self.driver.find_element(By.ID, "submit-post").click()\n        posts = self.driver.find_elements(By.CLASS_NAME, "post")\n        self.assertTrue(len(posts) > 0)\n\n    def tearDown(self):\n        self.driver.quit()`,
  },
  {
    en: { title: 'CI/CD Concepts', kicker: 'Automate the safety net', lede: 'Continuous Integration runs your tests automatically on every push so problems surface immediately.' },
    fa: { title: 'مفاهیم CI/CD', kicker: 'شبکهٔ ایمنی خودکار', lede: 'یکپارچه‌سازی مداوم تست‌ها را با هر push به‌طور خودکار اجرا می‌کند تا مشکلات فوراً مشخص شوند.' },
    concepts: [['CI (Continuous Integration)', 'Auto-run tests on every push or PR', 'اجرای خودکار تست با هر push یا PR'], ['CD (Continuous Deployment)', 'Auto-deploy when tests pass', 'استقرار خودکار وقتی تست‌ها موفق هستند'], ['pipeline', 'A list of jobs: lint → test → build → deploy', 'فهرست کارها: lint ← تست ← build ← deploy'], ['artifact', 'Outputs of a build (binary, Docker image)', 'خروجی‌های build (باینری، تصویر Docker)']],
    code: `# CI stops a bad merge before it reaches main\n\n# Without CI: \n# push → "looks good to me" → merge → 💥 prod broken\n\n# With CI:\n# push → tests run automatically →\n# ✅ all pass → merge allowed\n# ❌ test fails → merge blocked, author notified`,
  },
  {
    en: { title: 'GitHub Actions', kicker: 'CI/CD built into GitHub', lede: 'A workflow YAML file in .github/workflows/ runs jobs on GitHub-hosted runners.' },
    fa: { title: 'GitHub Actions', kicker: 'CI/CD داخلی GitHub', lede: 'یک فایل YAML در .github/workflows/ کارها را روی سرورهای GitHub اجرا می‌کند.' },
    concepts: [['workflow', 'A YAML file that defines when and what to run', 'فایل YAML که تعریف می‌کند چه وقت و چه چیزی اجرا شود'], ['trigger (on:)', 'push, pull_request, schedule, etc.', 'push، pull_request، schedule و غیره'], ['job', 'A group of steps on one runner', 'گروهی از مراحل روی یک runner'], ['step', 'A shell command or reusable action', 'یک دستور shell یا action قابل استفادهٔ مجدد']],
    code: `# .github/workflows/django.yml\nname: Django Tests\n\non: [push, pull_request]\n\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-python@v5\n        with:\n          python-version: "3.12"\n      - run: pip install -r requirements.txt\n      - run: python manage.py test`,
  },
  {
    en: { title: 'Test Coverage', kicker: 'How much is tested?', lede: "Coverage measures which lines were executed during tests. 100% isn't always realistic — aim for critical paths." },
    fa: { title: 'پوشش تست', kicker: 'چقدر تست شده؟', lede: 'پوشش اندازه می‌گیرد کدام خطوط در طول تست اجرا شدند. ۱۰۰٪ همیشه ممکن نیست — مسیرهای حیاتی را پوشش دهید.' },
    concepts: [['line coverage', 'Was this line reached?', 'آیا این خط رسیده شد؟'], ['branch coverage', 'Were both if/else paths taken?', 'آیا هر دو مسیر if/else طی شدند؟'], ['critical paths', 'Auth, payments, data mutations', 'احراز هویت، پرداخت، تغییر داده'], ['coverage.py', 'pip install coverage; coverage run manage.py test', 'pip install coverage; coverage run manage.py test']],
    code: `pip install coverage\n\ncoverage run manage.py test\ncoverage report\n\n# Name                      Stmts   Miss  Cover\n# auctions/models.py           48      4    92%\n# auctions/views.py            91     12    87%\n# auctions/tests.py            65      0   100%\n\ncoverage html   # open htmlcov/index.html for detail`,
  },
  {
    en: { title: 'TDD: Red → Green → Refactor', kicker: 'Test-driven development loop', lede: 'Write a failing test first, then write the minimum code to pass it, then clean up.' },
    fa: { title: 'TDD: قرمز ← سبز ← بازنویسی', kicker: 'حلقهٔ توسعهٔ آزمون‌محور', lede: 'ابتدا یک تست ناموفق بنویسید، سپس حداقل کد لازم برای قبولی را بنویسید، سپس تمیز کنید.' },
    concepts: [['Red', 'Write a test for the feature you need', 'یک تست برای ویژگی موردنیاز بنویسید'], ['Green', 'Write the simplest code to pass it', 'ساده‌ترین کد برای قبولی را بنویسید'], ['Refactor', 'Clean up without breaking the test', 'بدون شکستن تست تمیز کنید'], ['repeat', 'One small cycle at a time', 'یک چرخهٔ کوچک در هر بار']],
    code: `# Red: write test first\ndef test_bid_stored(self):\n    bid = place_bid(self.listing, amount=15)\n    self.assertEqual(self.listing.current_bid(), 15)\n\n# Running it: FAIL (function doesn't exist yet)\n\n# Green: implement minimum\ndef place_bid(listing, amount):\n    Bid.objects.create(listing=listing, amount=amount)\n    return Bid.objects.get(listing=listing)\n\n# Refactor: add validation, docstrings, type hints…`,
  },
  {
    en: { title: 'Activity: Write Tests for Your Wiki', kicker: 'Project 1 — Testing', lede: 'Add three tests to your Wiki project using Django TestCase.' },
    fa: { title: 'فعالیت: تست برای Wiki بنویسید', kicker: 'Project 1 — تست', lede: 'سه تست به پروژهٔ Wiki خود اضافه کنید با استفاده از Django TestCase.' },
    concepts: [['Test 1', 'GET /wiki/ returns 200 and lists entries', 'GET /wiki/ کد ۲۰۰ برمی‌گرداند و ورودی‌ها را نشان می‌دهد'], ['Test 2', 'GET /wiki/Python returns the Python entry', 'GET /wiki/Python ورودی Python را برمی‌گرداند'], ['Test 3', 'GET /wiki/Nonexistent returns 404', 'GET /wiki/Nonexistent کد ۴۰۴ برمی‌گرداند'], ['Bonus', 'Add a GitHub Actions workflow to run them', 'یک workflow برای GitHub Actions اضافه کنید']],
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
