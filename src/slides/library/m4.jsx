import { moduleSlides } from './ui'

const LESSONS = [
  {
    kind: 'cards',
    en: { title: 'Books Disappear on Restart', kicker: 'Module 4 · models and databases', lede: 'BOOKS = [...] lives in RAM. Refresh after runserver restarts and the catalog is gone. Libraries need permanent storage.' },
    fa: { title: 'کتاب‌ها با ری‌استارت ناپدید می‌شوند', kicker: 'پردهٔ ۴ · model و پایگاه‌داده', lede: 'BOOKS = [...] در RAM است. بعد از ری‌استارت runserver فهرست خالی است. کتابخانه به ذخیرهٔ دائمی نیاز دارد.' },
    why: {
      en: 'A database keeps rows on disk. Django’s ORM lets you use Python classes instead of hand-written SQL for everyday work.',
      fa: 'پایگاه‌داده سطرها را روی دیسک نگه می‌دارد. ORM جنگو برای کار روزمره به‌جای SQL دستی از کلاس Python استفاده می‌کند.',
    },
    cards: [
      { label: 'Python model', en: 'class Book(models.Model)', fa: 'class Book(models.Model)' },
      { label: 'Django ORM', en: 'Translates Python to SQL', fa: 'Python را به SQL ترجمه می‌کند' },
      { label: 'Table', en: 'catalog_book with columns', fa: 'جدول catalog_book با ستون‌ها' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'The Book Model', kicker: 'Fields become columns', lede: 'Each field is a typed column. Django adds id as the primary key unless you say otherwise.' },
    fa: { title: 'مدل Book', kicker: 'Field می‌شود ستون', lede: 'هر field یک ستون نوع‌دار است. Django مگر خلافش را بگویید id را کلید اصلی می‌گذارد.' },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'catalog/models.py — you write this',
    code: `from django.db import models\n\nclass Book(models.Model):\n    title = models.CharField(max_length=200)\n    author = models.CharField(max_length=100)\n    published_year = models.IntegerField()\n    available = models.BooleanField(default=True)\n\n    def __str__(self):\n        return self.title`,
    notes: [
      { line: 'CharField', en: 'Short text. Always set max_length.', fa: 'متن کوتاه. همیشه max_length بگذارید.' },
      { line: 'available', en: 'Later, borrowing will flip this flag.', fa: 'بعداً امانت این پرچم را عوض می‌کند.' },
      { line: '__str__', en: 'Human label in admin and debug output.', fa: 'برچسب انسانی در admin و خروجی دیباگ.' },
    ],
  },
  {
    kind: 'try',
    en: { title: 'makemigrations and migrate', kicker: '🧪 Try it', lede: 'A migration is a recipe for changing tables. You create the recipe, then apply it.' },
    fa: { title: 'makemigrations و migrate', kicker: '🧪 امتحان کنید', lede: 'migration دستور پخت تغییر جدول است. اول دستور را می‌سازید، بعد اعمال می‌کنید.' },
    concept: {
      en: 'Never edit the SQLite file by hand. Change the model, then migrate.',
      fa: 'فایل SQLite را دستی ویرایش نکنید. مدل را عوض کنید، بعد migrate.',
    },
    steps: [
      { en: 'python manage.py makemigrations catalog', fa: 'python manage.py makemigrations catalog' },
      { en: 'Open the new file in catalog/migrations/ — Django generated it.', fa: 'فایل تازه در catalog/migrations/ را باز کنید — Django ساخته است.' },
      { en: 'python manage.py migrate', fa: 'python manage.py migrate' },
      { en: 'A db.sqlite3 file appears in the project root.', fa: 'فایل db.sqlite3 در ریشهٔ پروژه ظاهر می‌شود.' },
    ],
    origin: 'django',
    codeLang: 'bash',
    codeLabel: 'Django-generated schema change',
    code: `python manage.py makemigrations catalog\npython manage.py migrate\npython manage.py dbshell\n-- .tables   (SQLite)\n-- you should see catalog_book`,
  },
  {
    kind: 'flow',
    en: { title: 'Model → ORM → Table', kicker: 'What happens internally', lede: 'You think in objects. The database thinks in rows. The ORM is the translator.' },
    fa: { title: 'Model ← ORM ← جدول', kicker: 'داخل چه می‌شود', lede: 'شما با شیء فکر می‌کنید. پایگاه‌داده با سطر. ORM مترجم است.' },
    steps: [
      { label: 'class Book', en: 'Python description of a row.', fa: 'توصیف Python از یک سطر.' },
      { label: 'Migration', en: 'CREATE TABLE catalog_book (...);', fa: 'CREATE TABLE catalog_book (...);' },
      { label: 'ORM query', en: 'Book.objects.all() becomes SELECT.', fa: 'Book.objects.all() می‌شود SELECT.' },
      { label: 'Instances', en: 'Each row comes back as a Book object.', fa: 'هر سطر به‌صورت شیء Book برمی‌گردد.' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'Basic ORM Queries', kicker: 'The manager: objects', lede: 'Practice these in python manage.py shell. This is how views will talk to the catalog.' },
    fa: { title: 'پرس‌وجوهای پایهٔ ORM', kicker: 'مدیر: objects', lede: 'این‌ها را در python manage.py shell تمرین کنید. view با فهرست همین‌طور حرف می‌زند.' },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'manage.py shell',
    code: `from catalog.models import Book\n\nBook.objects.create(\n    title="Clean Code",\n    author="Robert C. Martin",\n    published_year=2008,\n)\n\nBook.objects.all()\nBook.objects.get(id=1)\nBook.objects.filter(available=True)\nBook.objects.filter(author__icontains="martin")`,
    notes: [
      { line: 'create()', en: 'INSERT a row and return the instance.', fa: 'یک سطر INSERT می‌کند و instance برمی‌گرداند.' },
      { line: 'get()', en: 'Exactly one row or it raises DoesNotExist / MultipleObjectsReturned.', fa: 'دقیقاً یک سطر، وگرنه DoesNotExist یا MultipleObjectsReturned.' },
      { line: 'filter()', en: 'Zero or more rows. Lazy queryset until you loop.', fa: 'صفر یا چند سطر. queryset تا حلقه تنبل است.' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'Views Read From the Database', kicker: 'Replace the BOOKS list', lede: 'Same templates. New data source. That is the point of the ORM.' },
    fa: { title: 'View از پایگاه‌داده می‌خواند', kicker: 'لیست BOOKS را عوض کنید', lede: 'همان templateها. منبع دادهٔ تازه. فایدهٔ ORM همین است.' },
    origin: 'student',
    codeLang: 'python',
    code: `from django.shortcuts import render, get_object_or_404\nfrom .models import Book\n\ndef book_list(request):\n    books = Book.objects.all()\n    return render(request, "books/list.html", {"books": books})\n\ndef book_detail(request, pk):\n    book = get_object_or_404(Book, pk=pk)\n    return render(request, "books/detail.html", {"book": book})`,
    notes: [
      { line: 'get_object_or_404', en: 'Turns DoesNotExist into an HTTP 404 instead of a crash.', fa: 'DoesNotExist را به‌جای کرش به HTTP ۴۰۴ تبدیل می‌کند.' },
    ],
  },
  {
    kind: 'debug',
    en: { title: 'no such table: catalog_book', kicker: '🐛 Debug this', lede: 'The model exists in Python, but the table does not exist in SQLite yet.' },
    fa: { title: 'no such table: catalog_book', kicker: '🐛 این را دیباگ کنید', lede: 'مدل در Python هست، اما جدول در SQLite هنوز نیست.' },
    debugEn: 'You saved models.py and opened /books/ too soon.',
    debugFa: 'models.py را ذخیره کردید و خیلی زود /books/ را باز کردید.',
    codeLang: 'text',
    code: `OperationalError: no such table: catalog_book`,
    bugEn: 'Run makemigrations then migrate. If Django says “No changes detected”, confirm INSTALLED_APPS includes catalog and the class inherits models.Model.',
    bugFa: 'makemigrations سپس migrate. اگر «No changes detected» دیدید، INSTALLED_APPS و ارث‌بری از models.Model را چک کنید.',
  },
  {
    kind: 'challenge',
    en: { title: 'Challenge: Search-ready Field', kicker: '🎯 Your turn', lede: 'The catalog will need a category later. Add a simple CharField now so migrate is muscle memory.' },
    fa: { title: 'چالش: فیلد آمادهٔ جستجو', kicker: '🎯 نوبت شما', lede: 'فهرست بعداً به دسته نیاز دارد. الان یک CharField ساده بگذارید تا migrate عادت شود.' },
    challenge: {
      promptEn: 'Add isbn = models.CharField(max_length=20, blank=True) to Book, migrate, and create one book in the shell.',
      promptFa: 'isbn = models.CharField(max_length=20, blank=True) را به Book اضافه کنید، migrate کنید، و یک کتاب در shell بسازید.',
      hintEn: 'blank=True allows empty forms later; null is about the database.',
      hintFa: 'blank=True فرم خالی را بعداً مجاز می‌کند؛ null مربوط به پایگاه‌داده است.',
      solution: `class Book(models.Model):\n    title = models.CharField(max_length=200)\n    author = models.CharField(max_length=100)\n    published_year = models.IntegerField()\n    isbn = models.CharField(max_length=20, blank=True)\n    available = models.BooleanField(default=True)`,
    },
  },
  {
    kind: 'checkpoint',
    moduleId: 4,
    en: { title: 'Module 4 Checkpoint', kicker: '✅ Data survives restart', lede: 'Restart runserver, refresh /books/, and the rows should still be there.' },
    fa: { title: 'ایست بازرسی پردهٔ ۴', kicker: '✅ داده بعد از ری‌استارت می‌ماند', lede: 'runserver را ری‌استارت کنید، /books/ را تازه کنید؛ سطرها باید باشند.' },
    recap: [
      { en: 'A model is a Python class that maps to a table.', fa: 'مدل کلاسی Python است که به جدول نگاشت می‌شود.' },
      { en: 'makemigrations writes a recipe; migrate applies it.', fa: 'makemigrations دستور را می‌نویسد؛ migrate اعمال می‌کند.' },
      { en: 'objects.all / get / filter / create are everyday ORM tools.', fa: 'objects.all و get و filter و create ابزار روزمرهٔ ORM هستند.' },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'IV', 'libAct4Name')
