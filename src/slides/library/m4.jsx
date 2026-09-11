import { moduleSlides } from './ui'

const LESSONS = [
  {
    en: {
      title: 'Books Disappear on Restart',
      kicker: 'Module 4 · 1 of 5 · models',
      lede: 'BOOKS = [...] lives in RAM. After runserver restarts, the catalog is gone. Libraries need permanent storage. The request now talks to Model and Database.',
    },
    fa: {
      title: 'با راه‌اندازی دوباره، کتاب‌ها ناپدید می‌شوند',
      kicker: 'فصل ۴ · ۱ از ۵ · مدل‌ها',
      lede: 'BOOKS = [...] در حافظه است. بعد از راه‌اندازی دوبارهٔ runserver فهرست خالی می‌شود. کتابخانه به ذخیرهٔ دائمی نیاز دارد. حالا درخواست با مدل و پایگاه‌داده حرف می‌زند.',
    },
    sections: [
      {
        type: 'why',
        en: 'A database keeps rows on disk. Django’s ORM lets you use Python classes instead of hand-written SQL for everyday work.',
        fa: 'پایگاه‌داده سطرها را روی دیسک نگه می‌دارد. ORM جنگو برای کار روزمره به‌جای SQL دستی از کلاس پایتون استفاده می‌کند.',
      },
      {
        type: 'requestFlow',
        active: ['view', 'model', 'db'],
        animate: true,
        method: 'GET /books/',
      },
      {
        type: 'cards',
        cards: [
          { label: 'Python model', en: 'class Book(models.Model)', fa: 'class Book(models.Model)' },
          { label: 'Django ORM', en: 'Translates Python to SQL', fa: 'پایتون را به SQL ترجمه می‌کند' },
          { label: 'Table', en: 'catalog_book with columns', fa: 'جدول catalog_book با ستون‌ها' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'The Book Model + Migrate',
      kicker: 'Module 4 · 2 of 5 · build',
      lede: 'Each field is a typed column. Django adds id as the primary key. A migration is a recipe for changing tables.',
    },
    fa: {
      title: 'مدل Book + migrate',
      kicker: 'فصل ۴ · ۲ از ۵ · ساخت',
      lede: 'هر فیلد یک ستون نوع‌دار است. جنگو مگر خلافش را بگویید id را کلید اصلی می‌گذارد. migration دستور پخت تغییر جدول است.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'catalog/models.py — you write this',
        code: `from django.db import models\n\nclass Book(models.Model):\n    title = models.CharField(max_length=200)\n    author = models.CharField(max_length=100)\n    published_year = models.IntegerField()\n    available = models.BooleanField(default=True)\n\n    def __str__(self):\n        return self.title`,
        notes: [
          { line: 'CharField', en: 'Short text. Always set max_length.', fa: 'متن کوتاه. همیشه max_length بگذارید.' },
          { line: 'available', en: 'Later, borrowing will flip this flag.', fa: 'بعداً امانت این پرچم را عوض می‌کند.' },
          { line: '__str__', en: 'Human label in admin and debug output.', fa: 'برچسب انسانی در پنل و خروجی دیباگ.' },
        ],
      },
      {
        type: 'code',
        origin: 'django',
        codeLang: 'bash',
        codeLabel: 'Django-generated schema change',
        code: `python manage.py makemigrations catalog\npython manage.py migrate\n# db.sqlite3 appears — table catalog_book`,
      },
    ],
  },
  {
    en: {
      title: 'ORM Queries + Views Read the DB',
      kicker: 'Module 4 · 3 of 5 · queries',
      lede: 'Practice in python manage.py shell. Same templates — new data source.',
    },
    fa: {
      title: 'پرس‌وجوی ORM + ویو از پایگاه‌داده',
      kicker: 'فصل ۴ · ۳ از ۵ · پرس‌وجو',
      lede: 'در python manage.py shell تمرین کنید. قالب‌ها همان‌اند؛ فقط منبع داده عوض شده.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'shell + views',
        code: `from catalog.models import Book\n\nBook.objects.create(title="Clean Code", author="Robert C. Martin", published_year=2008)\nBook.objects.all()\nBook.objects.get(id=1)\nBook.objects.filter(available=True)\n\n# views.py\ndef book_list(request):\n    books = Book.objects.all()\n    return render(request, "books/list.html", {"books": books})\n\ndef book_detail(request, pk):\n    book = get_object_or_404(Book, pk=pk)\n    return render(request, "books/detail.html", {"book": book})`,
        notes: [
          { line: 'create()', en: 'INSERT a row and return the instance.', fa: 'یک سطر INSERT می‌کند و instance برمی‌گرداند.' },
          { line: 'get()', en: 'Exactly one row or DoesNotExist / MultipleObjectsReturned.', fa: 'دقیقاً یک سطر، وگرنه DoesNotExist یا MultipleObjectsReturned.' },
          { line: 'get_object_or_404', en: 'Turns DoesNotExist into HTTP 404.', fa: 'DoesNotExist را به HTTP ۴۰۴ تبدیل می‌کند.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'no such table — Fix It',
      kicker: 'Module 4 · 4 of 5 · debug',
      lede: 'The model exists in Python, but the table does not exist in SQLite yet.',
    },
    fa: {
      title: 'no such table — درستش کنید',
      kicker: 'فصل ۴ · ۴ از ۵ · عیب‌یابی',
      lede: 'مدل در پایتون هست، اما جدول در SQLite هنوز نیست.',
    },
    sections: [
      {
        type: 'try',
        steps: [
          { en: 'makemigrations catalog && migrate', fa: 'makemigrations catalog && migrate' },
          { en: 'Create two books in the shell.', fa: 'در shell دو کتاب بسازید.' },
          { en: 'Open /books/ — then restart runserver and refresh. Rows must remain.', fa: '/books/ را باز کنید — بعد runserver را دوباره راه بیندازید و تازه کنید. سطرها باید بمانند.' },
        ],
      },
      {
        type: 'debug',
        debugEn: 'You saved models.py and opened /books/ too soon.',
        debugFa: 'models.py را ذخیره کردید و خیلی زود /books/ را باز کردید.',
        codeLang: 'text',
        code: `OperationalError: no such table: catalog_book`,
        bugEn: 'Run makemigrations then migrate. If “No changes detected”, confirm INSTALLED_APPS includes catalog and the class inherits models.Model.',
        bugFa: 'makemigrations سپس migrate. اگر «No changes detected» دیدید، INSTALLED_APPS و ارث‌بری از models.Model را چک کنید.',
      },
    ],
  },
  {
    en: {
      title: 'Challenge: Add isbn',
      kicker: 'Module 4 · 5 of 5 · practice',
      lede: 'Add a field and migrate until it is muscle memory.',
    },
    fa: {
      title: 'تمرین: فیلد isbn',
      kicker: 'فصل ۴ · ۵ از ۵ · تمرین',
      lede: 'یک فیلد اضافه کنید و migrate کنید تا عادت شود.',
    },
    sections: [
      {
        type: 'challenge',
        challenge: {
          promptEn: 'Add isbn = models.CharField(max_length=20, blank=True) to Book, migrate, and create one book in the shell.',
          promptFa: 'isbn = models.CharField(max_length=20, blank=True) را به Book اضافه کنید، migrate کنید، و یک کتاب در shell بسازید.',
          hintEn: 'blank=True allows empty forms later; null is about the database.',
          hintFa: 'blank=True فرم خالی را بعداً مجاز می‌کند؛ null مربوط به پایگاه‌داده است.',
          solution: `class Book(models.Model):\n    title = models.CharField(max_length=200)\n    author = models.CharField(max_length=100)\n    published_year = models.IntegerField()\n    isbn = models.CharField(max_length=20, blank=True)\n    available = models.BooleanField(default=True)`,
        },
      },
      {
        type: 'checkpoint',
        moduleId: 4,
        recap: [
          { en: 'A model is a Python class that maps to a table.', fa: 'مدل یک کلاس پایتون است که به یک جدول وصل می‌شود.' },
          { en: 'makemigrations writes a recipe; migrate applies it.', fa: 'makemigrations دستور را می‌نویسد؛ migrate اعمال می‌کند.' },
          { en: 'objects.all / get / filter / create are everyday ORM tools.', fa: 'objects.all و get و filter و create ابزار روزمرهٔ ORM هستند.' },
        ],
      },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'IV', 'libAct4Name')
