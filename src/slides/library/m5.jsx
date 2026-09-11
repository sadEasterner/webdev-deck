import { moduleSlides } from './ui'

const LESSONS = [
  {
    en: {
      title: 'Humans Need a Back Office',
      kicker: 'Module 5 · 1 of 5 · admin',
      lede: 'You can create books in the shell. Librarians will not. Django ships a full admin site — after you understand models. Admin is not the public library website.',
    },
    fa: {
      title: 'کتابدار به پشت‌صحنه نیاز دارد',
      kicker: 'فصل ۵ · ۱ از ۵ · پنل مدیریت',
      lede: 'در shell می‌توانید کتاب بسازید؛ کتابدار نه. وقتی مدل را فهمیدید، جنگو یک پنل مدیریت آماده می‌دهد. پنل، سایت عمومی کتابخانه نیست.',
    },
    sections: [
      {
        type: 'why',
        en: 'Admin is a staff tool so you can enter data while you still build public CRUD (Module 6).',
        fa: 'پنل ابزار کارکنان است تا تا وقتی صفحهٔ عمومی را می‌سازید (فصل ۶)، داده وارد کنید.',
      },
      {
        type: 'requestFlow',
        active: ['urls', 'view', 'model', 'db'],
        animate: false,
        method: 'GET /admin/',
        compact: true,
      },
      {
        type: 'cards',
        cards: [
          { label: 'Staff', en: 'createsuperuser login', fa: 'ورود createsuperuser' },
          { label: 'Register', en: 'Tell admin about Book', fa: 'Book را به پنل معرفی کنید' },
          { label: 'Customize', en: 'list_display, search, filters', fa: 'list_display، جستجو، فیلتر' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'createsuperuser + Register Book',
      kicker: 'Module 5 · 2 of 5 · build',
      lede: 'Admin lives at /admin/. It is already in config/urls.py from startproject.',
    },
    fa: {
      title: 'createsuperuser + ثبت Book',
      kicker: 'فصل ۵ · ۲ از ۵ · ساخت',
      lede: 'پنل در /admin/ است. از startproject در config/urls.py هست.',
    },
    sections: [
      {
        type: 'code',
        origin: 'django',
        codeLang: 'bash',
        codeLabel: 'Django command',
        code: `python manage.py createsuperuser\n# then open http://127.0.0.1:8000/admin/`,
      },
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'catalog/admin.py — you write this',
        code: `from django.contrib import admin\nfrom .models import Book\n\nadmin.site.register(Book)`,
        notes: [
          { line: 'register', en: 'Without this, Django does not know Book belongs on the staff site.', fa: 'بدون این، جنگو نمی‌فهمد Book باید در پنل کارکنان دیده شود.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Make the List Usable',
      kicker: 'Module 5 · 3 of 5 · customize',
      lede: 'The default admin list shows only __str__. Librarians need columns, search, and availability filters.',
    },
    fa: {
      title: 'فهرست را قابل‌استفاده کنید',
      kicker: 'فصل ۵ · ۳ از ۵ · سفارشی‌سازی',
      lede: 'فهرست پیش‌فرض فقط نام کتاب را نشان می‌دهد. کتابدار به ستون، جستجو و فیلتر موجودی نیاز دارد.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'catalog/admin.py',
        code: `from django.contrib import admin\nfrom .models import Book\n\n@admin.register(Book)\nclass BookAdmin(admin.ModelAdmin):\n    list_display = ("title", "author", "published_year", "available")\n    search_fields = ("title", "author")\n    list_filter = ("available", "published_year")`,
        notes: [
          { line: 'list_display', en: 'Columns on the changelist.', fa: 'ستون‌های صفحهٔ فهرست.' },
          { line: 'search_fields', en: 'The search box at the top.', fa: 'جعبهٔ جستجو در بالا.' },
          { line: 'list_filter', en: 'Side filters.', fa: 'فیلتر کنار صفحه.' },
        ],
      },
      {
        type: 'concept',
        en: 'Admin is just views, forms, and models Django wrote for you. Saves go through Book.objects — the same table as your public site.',
        fa: 'پنل همان ویو و فرم و مدل است که جنگو برایتان نوشته. ذخیره از Book.objects می‌گذرد — همان جدول سایت عمومی.',
      },
    ],
  },
  {
    en: {
      title: 'Enter Real Books — Login Bugs',
      kicker: 'Module 5 · 4 of 5 · debug',
      lede: 'Add Clean Code and The Pragmatic Programmer through admin, then refresh public /books/.',
    },
    fa: {
      title: 'کتاب واقعی وارد کنید — باگ ورود',
      kicker: 'فصل ۵ · ۴ از ۵ · عیب‌یابی',
      lede: 'دو کتاب Clean Code و The Pragmatic Programmer را از پنل اضافه کنید، بعد فهرست عمومی /books/ را نو کنید.',
    },
    sections: [
      {
        type: 'try',
        steps: [
          { en: 'Add two books in /admin/catalog/book/add/', fa: 'دو کتاب در /admin/catalog/book/add/ اضافه کنید' },
          { en: 'Search “Clean”; filter available = Yes', fa: '«Clean» را جستجو کنید؛ فیلتر available = Yes' },
          { en: 'Confirm /books/ shows the same rows', fa: 'مطمئن شوید /books/ همان سطرها را نشان می‌دهد' },
        ],
      },
      {
        type: 'debug',
        debugEn: 'Login succeeds but Book is missing, or you get “You don’t have permission.”',
        debugFa: 'ورود موفق است اما Book نیست، یا «اجازه ندارید» می‌بینید.',
        codeLang: 'python',
        code: `from django.contrib.auth.models import User\nUser.objects.filter(is_superuser=True, is_staff=True)`,
        bugEn: 'createsuperuser sets is_staff and is_superuser. A normal User does not. Also: did you register Book in admin.py?',
        bugFa: 'createsuperuser مقدار is_staff و is_superuser را می‌گذارد. User عادی نه. همچنین: Book را در admin.py ثبت کردید؟',
      },
    ],
  },
  {
    en: {
      title: 'Module 5 Checkpoint',
      kicker: 'Module 5 · 5 of 5 · practice',
      lede: 'Admin is a gift, not the final UI. The public still cannot add books — that is CRUD.',
    },
    fa: {
      title: 'جمع‌بندی فصل ۵',
      kicker: 'فصل ۵ · ۵ از ۵ · تمرین',
      lede: 'پنل مدیریت هدیه است، نه ظاهر نهایی سایت. هنوز بازدیدکننده نمی‌تواند کتاب اضافه کند؛ آن کار فصل بعد است.',
    },
    sections: [
      {
        type: 'challenge',
        challenge: {
          promptEn: 'Add list_editable = ("available",) so staff can toggle availability from the changelist. Reload admin and flip one book.',
          promptFa: 'list_editable = ("available",) را اضافه کنید تا کارکنان موجودی را از فهرست عوض کنند. پنل را نو کنید و یک کتاب را عوض کنید.',
          hintEn: 'list_editable fields must also be in list_display.',
          hintFa: 'فیلدهای list_editable باید در list_display هم باشند.',
          solution: `@admin.register(Book)\nclass BookAdmin(admin.ModelAdmin):\n    list_display = ("title", "author", "published_year", "available")\n    list_editable = ("available",)\n    search_fields = ("title", "author")\n    list_filter = ("available",)`,
        },
      },
      {
        type: 'checkpoint',
        moduleId: 5,
        recap: [
          { en: 'createsuperuser makes a staff account.', fa: 'createsuperuser یک حساب کارکنان می‌سازد.' },
          { en: 'register (or @admin.register) exposes the model.', fa: 'register مدل را در پنل نشان می‌دهد.' },
          { en: 'list_display, search_fields, list_filter make data findable.', fa: 'list_display و search و filter داده را پیدا کردنی می‌کنند.' },
        ],
      },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'V', 'libAct5Name')
