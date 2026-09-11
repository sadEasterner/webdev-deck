import { moduleSlides } from './ui'

const LESSONS = [
  {
    en: {
      title: 'Finish the Library',
      kicker: 'Module 10 · 1 of 5 · final project',
      lede: 'Auth at the door. Books and members as pillars. Borrow connects them. History is the paper trail. If any piece is missing, it is still a demo — not a system.',
    },
    fa: {
      title: 'سامانهٔ کتابخانه را تمام کنید',
      kicker: 'فصل ۱۰ · ۱ از ۵ · پروژهٔ پایانی',
      lede: 'ورود دم در است. کتاب و عضو دو ستون‌اند. امانت آن‌ها را به هم وصل می‌کند. تاریخچه ردپا است. اگر یکی جا بماند، هنوز دمو است نه سامانه.',
    },
    sections: [
      {
        type: 'requestFlow',
        active: ['browser', 'auth', 'urls', 'view', 'form', 'model', 'db', 'template', 'response'],
        animate: true,
        method: 'POST /books/1/borrow/',
        showAuth: true,
        showForm: true,
      },
      {
        type: 'cards',
        cards: [
          { label: 'Books', en: 'List, search, filter available, CRUD, detail', fa: 'فهرست، جستجو، فیلتر موجود، CRUD، جزئیات' },
          { label: 'Members', en: 'List, add, detail', fa: 'فهرست، افزودن، جزئیات' },
          { label: 'Borrow', en: 'Borrow, return, history, block unavailable', fa: 'امانت، بازگشت، تاریخچه، رد کتاب ناموجود' },
          { label: 'Auth', en: 'Register, login, logout, protected pages', fa: 'ثبت‌نام، ورود، خروج، صفحات محافظت‌شده' },
        ],
      },
      { type: 'progress' },
    ],
  },
  {
    en: {
      title: 'Prevent Double-Borrow + Return',
      kicker: 'Module 10 · 2 of 5 · core rules',
      lede: 'available is not decoration. Check it before creating Borrow. Always update available in the same view that sets returned_at.',
    },
    fa: {
      title: 'جلوگیری از امانت دوباره + بازگشت',
      kicker: 'فصل ۱۰ · ۲ از ۵ · قوانین اصلی',
      lede: 'available تزئین نیست. پیش از ساخت Borrow چک کنید. available را در همان ویویی که returned_at را می‌گذارد به‌روز کنید.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'borrow + return',
        code: `@login_required\ndef borrow_book(request, pk):\n    book = get_object_or_404(Book, pk=pk)\n    if not book.available:\n        return render(request, "books/detail.html", {\n            "book": book,\n            "error": "This book is already out.",\n        })\n    Borrow.objects.create(book=book, member=request.user.member)\n    book.available = False\n    book.save()\n    return redirect("borrow-history")\n\ndef return_book(request, pk):\n    borrow = get_object_or_404(Borrow, pk=pk, returned_at__isnull=True)\n    borrow.returned_at = timezone.now()\n    borrow.save()\n    borrow.book.available = True\n    borrow.book.save()\n    return redirect("borrow-history")`,
        notes: [
          { line: 'available', en: 'Flip False on borrow, True on return.', fa: 'روی امانت False، روی بازگشت True.' },
          { line: 'returned_at__isnull', en: 'Only close open borrows.', fa: 'فقط امانت‌های باز را ببندید.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Borrow History',
      kicker: 'Module 10 · 3 of 5 · queries you know',
      lede: 'History is just Borrow.objects.filter(...).order_by(...). No new concept — a query you already know.',
    },
    fa: {
      title: 'تاریخچهٔ امانت',
      kicker: 'فصل ۱۰ · ۳ از ۵ · پرس‌وجوی آشنا',
      lede: 'تاریخچه همان Borrow.objects.filter(...).order_by(...) است. مفهوم تازه نیست — کوئری‌ای که بلد هستید.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'borrow_history',
        code: `def borrow_history(request):\n    rows = (\n        Borrow.objects.select_related("book", "member")\n        .order_by("-borrowed_at")\n    )\n    return render(request, "borrows/history.html", {"borrows": rows})`,
      },
      {
        type: 'debug',
        debugEn: 'You returned the book in history but the list still says borrowed — or the opposite.',
        debugFa: 'کتاب را در تاریخچه برگردانده‌اید اما فهرست هنوز می‌گوید امانت است — یا برعکس.',
        codeLang: 'python',
        code: `# Two sources of truth fought:\n# Borrow.returned_at  vs  Book.available`,
        bugEn: 'Always update available in the same view that sets returned_at. Optionally treat open borrows as the real source of truth.',
        bugFa: 'available را در همان ویو که returned_at را می‌گذارد به‌روز کنید. اختیاری: امانت باز را منبع حقیقت بگیرید.',
      },
    ],
  },
  {
    en: {
      title: 'Acceptance Walkthrough',
      kicker: 'Module 10 · 4 of 5 · try it',
      lede: 'Play librarian and member. If a step fails, that is remaining homework — not a skip.',
    },
    fa: {
      title: 'آزمون پذیرش',
      kicker: 'فصل ۱۰ · ۴ از ۵ · خودتان انجام دهید',
      lede: 'یک‌بار نقش کتابدار را بازی کنید، یک‌بار نقش عضو را. اگر قدمی شکست، همان تکلیف مانده است.',
    },
    sections: [
      {
        type: 'try',
        steps: [
          { en: 'Register, log out, log in.', fa: 'ثبت‌نام، خروج، ورود.' },
          { en: 'Staff adds a book; member cannot open /books/add/.', fa: 'کارکنان کتاب می‌افزاید؛ عضو /books/add/ را باز نمی‌کند.' },
          { en: 'Member borrows an available book; it leaves the “available” filter.', fa: 'عضو کتاب موجود را امانت می‌گیرد؛ از فیلتر موجود محو می‌شود.' },
          { en: 'Second borrow of the same book is blocked.', fa: 'امانت دوم همان کتاب مسدود است.' },
          { en: 'Return restores availability; history shows both events.', fa: 'بازگشت موجودی را برمی‌گرداند؛ تاریخچه هر دو رویداد را نشان می‌دهد.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Final Challenge: Dashboard',
      kicker: 'Module 10 · 5 of 5 · capstone',
      lede: 'Attempt this before the solution. You followed a request through URLs, views, models, templates, forms, and auth. That is Django.',
    },
    fa: {
      title: 'تمرین پایانی: داشبورد',
      kicker: 'فصل ۱۰ · ۵ از ۵ · پروژهٔ پایانی',
      lede: 'اول خودتان امتحان کنید. یک درخواست را از آدرس، ویو، مدل، قالب، فرم و ورود دنبال کردید. جنگو همین است.',
    },
    sections: [
      {
        type: 'challenge',
        challenge: {
          promptEn: 'Add /dashboard/ for staff showing Total Books, Available Books, Borrowed Books, Total Members.',
          promptFa: 'برای کارکنان مسیر /dashboard/ بسازید با مجموع کتاب‌ها، موجود، امانت‌رفته، مجموع اعضا.',
          hintEn: 'available=True count vs Borrow.objects.filter(returned_at__isnull=True).count()',
          hintFa: 'count با available=True در برابر Borrow با returned_at تهی',
          solution: `@user_passes_test(lambda u: u.is_staff)\ndef dashboard(request):\n    context = {\n        "total_books": Book.objects.count(),\n        "available_books": Book.objects.filter(available=True).count(),\n        "borrowed_books": Borrow.objects.filter(returned_at__isnull=True).count(),\n        "total_members": Member.objects.count(),\n    }\n    return render(request, "dashboard.html", context)`,
        },
      },
      {
        type: 'checkpoint',
        moduleId: 10,
        recap: [
          { en: 'Request → URL → view → (form) → model → DB → template → response.', fa: 'درخواست ← آدرس ← ویو ← (فرم) ← مدل ← DB ← قالب ← پاسخ.' },
          { en: 'Introduce each feature when the library needs it.', fa: 'هر قابلیت وقتی آمد که کتابخانه به آن نیاز داشت.' },
          { en: 'When stuck: read the error, check the last layer you changed.', fa: 'وقتی گیر کردید: خطا را بخوانید و آخرین لایه‌ای را که عوض کردید بررسی کنید.' },
        ],
      },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'X', 'libAct10Name')
