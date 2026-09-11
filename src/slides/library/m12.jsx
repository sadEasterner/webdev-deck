import { moduleSlides } from './ui'

const LESSONS = [
  {
    kind: 'progress',
    en: { title: 'Finish the Library', kicker: 'Module 12 · final project', lede: 'Authentication sits at the door. Books and members are the two pillars. Borrow is the beam that connects them. History is the paper trail.' },
    fa: { title: 'کتابخانه را تمام کنید', kicker: 'پردهٔ ۱۲ · پروژهٔ نهایی', lede: 'احراز هویت دم در است. کتاب و عضو دو ستون‌اند. امانت تیر اتصال است. تاریخچه رد کاغذی است.' },
    concept: {
      en: 'Auth → Books ──── Members → Borrow → History. Plus a small JSON API for books.',
      fa: 'Auth ← Books ──── Members ← Borrow ← History. به‌علاوهٔ یک API کوچک JSON برای کتاب‌ها.',
    },
  },
  {
    kind: 'cards',
    en: { title: 'Books — Required Features', kicker: 'Catalog', lede: 'If any row is missing, the library is a demo, not a system.' },
    fa: { title: 'کتاب‌ها — ویژگی‌های لازم', kicker: 'فهرست', lede: 'اگر یک ردیف جا بماند، کتابخانه دمو است نه سامانه.' },
    cards: [
      { label: 'List', en: 'All books', fa: 'همهٔ کتاب‌ها' },
      { label: 'Search', en: 'Title / author q=', fa: 'عنوان / نویسنده q=' },
      { label: 'Filter', en: 'Available only', fa: 'فقط موجود' },
      { label: 'CRUD', en: 'Add, edit, delete, detail', fa: 'افزودن، ویرایش، حذف، جزئیات' },
    ],
  },
  {
    kind: 'cards',
    en: { title: 'Members, Borrowing, Auth, API', kicker: 'The rest of the map', lede: 'Borrow must refuse unavailable books. That rule is the difference between a tutorial and software.' },
    fa: { title: 'اعضا، امانت، auth، API', kicker: 'بقیهٔ نقشه', lede: 'امانت باید کتاب ناموجود را رد کند. آن قانون فرق آموزش و نرم‌افزار است.' },
    cards: [
      { label: 'Members', en: 'List, add, detail', fa: 'فهرست، افزودن، جزئیات' },
      { label: 'Borrow', en: 'Borrow, return, history', fa: 'امانت، بازگشت، تاریخچه' },
      { label: 'Auth', en: 'Register, login, logout, protected pages', fa: 'ثبت‌نام، ورود، خروج، صفحات محافظت‌شده' },
      { label: 'API', en: 'GET/POST/PUT/DELETE /api/books/', fa: 'GET/POST/PUT/DELETE /api/books/' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'Prevent Double-Borrow', kicker: 'A real rule', lede: 'available is not decoration. Check it in the view (and optionally on the model) before creating Borrow.' },
    fa: { title: 'جلوگیری از امانت دوباره', kicker: 'یک قانون واقعی', lede: 'available تزئین نیست. قبل از ساخت Borrow در view (و شاید روی مدل) چک کنید.' },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'borrow view — student code',
    code: `@login_required\ndef borrow_book(request, pk):\n    book = get_object_or_404(Book, pk=pk)\n    if not book.available:\n        return render(request, "books/detail.html", {\n            "book": book,\n            "error": "This book is already out.",\n        })\n    Borrow.objects.create(book=book, member=request.user.member)  # or selected member\n    book.available = False\n    book.save()\n    return redirect("borrow-history")`,
    notes: [
      { line: 'available', en: 'Flip False on borrow, True on return. Also set returned_at.', fa: 'روی امانت False، روی بازگشت True. returned_at را هم بگذارید.' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'Return and History', kicker: 'Close the loop', lede: 'History is just Borrow.objects.filter(...) ordered by borrowed_at. No new concept — a query you already know.' },
    fa: { title: 'بازگشت و تاریخچه', kicker: 'حلقه را ببندید', lede: 'تاریخچه همان Borrow.objects.filter(...) مرتب‌شده با borrowed_at است. مفهوم تازه نیست — کوئری‌ای که بلد هستید.' },
    origin: 'student',
    codeLang: 'python',
    code: `from django.utils import timezone\n\ndef return_book(request, pk):\n    borrow = get_object_or_404(Borrow, pk=pk, returned_at__isnull=True)\n    borrow.returned_at = timezone.now()\n    borrow.save()\n    borrow.book.available = True\n    borrow.book.save()\n    return redirect("borrow-history")\n\ndef borrow_history(request):\n    rows = Borrow.objects.select_related("book", "member").order_by("-borrowed_at")\n    return render(request, "borrows/history.html", {"borrows": rows})`,
  },
  {
    kind: 'try',
    en: { title: 'Acceptance Walkthrough', kicker: '🧪 Try it', lede: 'Play librarian and member. If a step fails, that is your remaining homework — not a skip.' },
    fa: { title: 'گذر پذیرش', kicker: '🧪 امتحان کنید', lede: 'نقش کتابدار و عضو را بازی کنید. اگر قدمی شکست، همان تکلیف مانده است — نه چیزی برای رد کردن.' },
    steps: [
      { en: 'Register, log out, log in.', fa: 'ثبت‌نام، خروج، ورود.' },
      { en: 'Staff adds a book; member cannot open /books/add/.', fa: 'staff کتاب می‌افزاید؛ عضو /books/add/ را باز نمی‌کند.' },
      { en: 'Member borrows an available book; it disappears from “available” filter.', fa: 'عضو کتاب موجود را امانت می‌گیرد؛ از فیلتر موجود محو می‌شود.' },
      { en: 'Second borrow of the same book is blocked.', fa: 'امانت دوم همان کتاب مسدود است.' },
      { en: 'Return restores availability; history shows both events.', fa: 'بازگشت موجودی را برمی‌گرداند؛ تاریخچه هر دو رویداد را نشان می‌دهد.' },
      { en: 'GET /api/books/ returns JSON.', fa: 'GET /api/books/ جیسون برمی‌گرداند.' },
    ],
  },
  {
    kind: 'debug',
    en: { title: 'Available Flag Drifts', kicker: '🐛 Debug this', lede: 'You returned the book in history but the list still says borrowed — or the opposite.' },
    fa: { title: 'پرچم موجودی منحرف می‌شود', kicker: '🐛 این را دیباگ کنید', lede: 'کتاب را در تاریخچه برگرداندید اما فهرست هنوز امانت است — یا برعکس.' },
    debugEn: 'Two sources of truth fought: Borrow.returned_at and Book.available.',
    debugFa: 'دو منبع حقیقت جنگیدند: Borrow.returned_at و Book.available.',
    codeLang: 'python',
    code: `# Fix: one function updates both, or derive availability:\nBook.objects.annotate(\n    open_borrows=Count("borrows", filter=Q(borrows__returned_at__isnull=True))\n)`,
    bugEn: 'Always update available in the same view that sets returned_at. Optionally treat open borrows as the real source of truth.',
    bugFa: 'available را در همان view که returned_at را می‌گذارد به‌روز کنید. اختیاری: امانت باز را منبع حقیقت بگیرید.',
  },
  {
    kind: 'challenge',
    en: { title: 'Final Challenge: Dashboard', kicker: '🎯 Capstone', lede: 'Attempt this before the solution. Counts are aggregation — Book.objects.count() is enough to start.' },
    fa: { title: 'چالش نهایی: داشبورد', kicker: '🎯 پروژهٔ پایانی', lede: 'قبل از راه‌حل امتحان کنید. شمارش aggregation است — Book.objects.count() برای شروع کافی است.' },
    challenge: {
      promptEn: 'Add /dashboard/ for staff showing Total Books, Available Books, Borrowed Books, Total Members.',
      promptFa: 'برای staff مسیر /dashboard/ بسازید با مجموع کتاب‌ها، موجود، امانت‌رفته، مجموع اعضا.',
      hintEn: 'available=True count vs Borrow.objects.filter(returned_at__isnull=True).count()',
      hintFa: 'count با available=True در برابر Borrow با returned_at تهی',
      solution: `from django.contrib.auth.decorators import user_passes_test\nfrom django.shortcuts import render\nfrom .models import Book, Borrow, Member\n\n@user_passes_test(lambda u: u.is_staff)\ndef dashboard(request):\n    context = {\n        "total_books": Book.objects.count(),\n        "available_books": Book.objects.filter(available=True).count(),\n        "borrowed_books": Borrow.objects.filter(returned_at__isnull=True).count(),\n        "total_members": Member.objects.count(),\n    }\n    return render(request, "dashboard.html", context)`,
    },
  },
  {
    kind: 'checkpoint',
    moduleId: 12,
    en: { title: 'You Can Build a Django App', kicker: '✅ Course complete', lede: 'You did not memorize an API catalog. You followed a request through URLs, views, models, templates, forms, auth, and an API door. That is Django.' },
    fa: { title: 'می‌توانید یک اپ Django بسازید', kicker: '✅ دوره کامل شد', lede: 'کاتالوگ API را حفظ نکردید. یک درخواست را از URL، view، model، template، فرم، auth و درِ API دنبال کردید. Django همین است.' },
    recap: [
      { en: 'Request → URL → view → (form) → model → DB → template/JSON → response.', fa: 'درخواست ← URL ← view ← (فرم) ← مدل ← DB ← template/JSON ← پاسخ.' },
      { en: 'Introduce each feature when the library needs it.', fa: 'هر ویژگی وقتی معرفی شد که کتابخانه به آن نیاز داشت.' },
      { en: 'When stuck: break it, read the error, check the last layer you changed.', fa: 'وقتی گیر کردید: بشکنید، خطا را بخوانید، آخرین لایه‌ای که عوض کردید را چک کنید.' },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'XII', 'libAct12Name')
