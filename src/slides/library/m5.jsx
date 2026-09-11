import { moduleSlides } from './ui'

const LESSONS = [
  {
    kind: 'cards',
    en: { title: 'Humans Need a Back Office', kicker: 'Module 5 · Django admin', lede: 'You can create books in the shell. Librarians will not. Django ships a full admin site for free — after you understand models.' },
    fa: { title: 'انسان‌ها به پشت‌صحنه نیاز دارند', kicker: 'پردهٔ ۵ · Django admin', lede: 'در shell می‌توانید کتاب بسازید. کتابدار نه. Django بعد از فهم model، یک admin کامل رایگان می‌دهد.' },
    why: {
      en: 'Admin is not the public library website. It is a staff tool so you can enter data while you still build public CRUD.',
      fa: 'Admin وب‌سایت عمومی کتابخانه نیست. ابزار کارکنان است تا تا وقتی CRUD عمومی را می‌سازید داده وارد کنید.',
    },
    cards: [
      { label: 'Staff', en: 'createsuperuser login', fa: 'ورود createsuperuser' },
      { label: 'Register', en: 'Tell admin about Book', fa: 'Book را به admin معرفی کنید' },
      { label: 'Customize', en: 'list_display, search, filters', fa: 'list_display، جستجو، فیلتر' },
    ],
  },
  {
    kind: 'try',
    en: { title: 'createsuperuser', kicker: '🧪 Try it', lede: 'Admin lives at /admin/. It is already in config/urls.py from startproject.' },
    fa: { title: 'createsuperuser', kicker: '🧪 امتحان کنید', lede: 'Admin در /admin/ است. از startproject در config/urls.py هست.' },
    steps: [
      { en: 'python manage.py createsuperuser', fa: 'python manage.py createsuperuser' },
      { en: 'Choose a username, email, and password you will remember.', fa: 'نام کاربری، ایمیل و رمزی که یادتان می‌ماند انتخاب کنید.' },
      { en: 'Visit /admin/ and log in.', fa: 'به /admin/ بروید و وارد شوید.' },
      { en: 'You will see Groups and Users — not Books yet.', fa: 'Groups و Users را می‌بینید — هنوز Books نیست.' },
    ],
    origin: 'django',
    codeLang: 'bash',
    codeLabel: 'Django command',
    code: `python manage.py createsuperuser\n# then open http://127.0.0.1:8000/admin/`,
  },
  {
    kind: 'code',
    en: { title: 'Register Book', kicker: 'admin.py', lede: 'If you skip this file, Django does not know your model belongs on the staff site.' },
    fa: { title: 'ثبت Book', kicker: 'admin.py', lede: 'اگر این فایل را رد کنید، Django نمی‌داند مدل شما مال سایت کارکنان است.' },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'catalog/admin.py — you write this',
    code: `from django.contrib import admin\nfrom .models import Book\n\nadmin.site.register(Book)`,
  },
  {
    kind: 'code',
    en: { title: 'Make the List Usable', kicker: 'list_display · search · filter', lede: 'The default admin list shows only __str__. Librarians need columns, search, and availability filters.' },
    fa: { title: 'فهرست را قابل‌استفاده کنید', kicker: 'list_display · جستجو · فیلتر', lede: 'فهرست پیش‌فرض فقط __str__ را نشان می‌دهد. کتابدار به ستون، جستجو و فیلتر موجودی نیاز دارد.' },
    origin: 'student',
    codeLang: 'python',
    code: `from django.contrib import admin\nfrom .models import Book\n\n@admin.register(Book)\nclass BookAdmin(admin.ModelAdmin):\n    list_display = ("title", "author", "published_year", "available")\n    search_fields = ("title", "author")\n    list_filter = ("available", "published_year")`,
    notes: [
      { line: 'list_display', en: 'Columns on the changelist.', fa: 'ستون‌های فهرست تغییر.' },
      { line: 'search_fields', en: 'The search box at the top.', fa: 'جعبهٔ جستجو در بالا.' },
      { line: 'list_filter', en: 'Right-side filters.', fa: 'فیلترهای سمت راست.' },
    ],
  },
  {
    kind: 'flow',
    en: { title: 'What Admin Is Doing', kicker: 'Internally', lede: 'Admin is just views, forms, and models Django wrote for you. You will build the public version in Module 6.' },
    fa: { title: 'Admin چه کار می‌کند', kicker: 'درون', lede: 'Admin همان view و فرم و مدل است که Django برایتان نوشته. نسخهٔ عمومی را در پردهٔ ۶ می‌سازید.' },
    steps: [
      { label: '/admin/', en: 'Django’s URLs from admin.site.urls', fa: 'URLهای Django از admin.site.urls' },
      { label: 'Auth', en: 'Only staff users get in.', fa: 'فقط کاربران staff وارد می‌شوند.' },
      { label: 'ModelAdmin', en: 'Describes how to list and edit Book.', fa: 'می‌گوید Book چگونه فهرست و ویرایش شود.' },
      { label: 'ORM', en: 'Saves go through Book.objects — same table as your site.', fa: 'ذخیره از Book.objects می‌گذرد — همان جدول سایت شما.' },
    ],
  },
  {
    kind: 'try',
    en: { title: 'Enter Real Books', kicker: '🧪 Try it', lede: 'Add Clean Code and The Pragmatic Programmer through admin, then refresh the public /books/ list.' },
    fa: { title: 'کتاب واقعی وارد کنید', kicker: '🧪 امتحان کنید', lede: 'Clean Code و The Pragmatic Programmer را از admin اضافه کنید، بعد فهرست عمومی /books/ را تازه کنید.' },
    steps: [
      { en: 'Add two books in /admin/catalog/book/add/', fa: 'دو کتاب در /admin/catalog/book/add/ اضافه کنید' },
      { en: 'Use the search box with “Clean”', fa: 'جعبهٔ جستجو را با «Clean» امتحان کنید' },
      { en: 'Filter available = Yes', fa: 'فیلتر available = Yes' },
      { en: 'Confirm /books/ shows the same rows', fa: 'مطمئن شوید /books/ همان سطرها را نشان می‌دهد' },
    ],
  },
  {
    kind: 'debug',
    en: { title: 'I Logged In and See Nothing', kicker: '🐛 Debug this', lede: 'A common mix-up: you created a user in code who is not staff.' },
    fa: { title: 'وارد شدم و چیزی نمی‌بینم', kicker: '🐛 این را دیباگ کنید', lede: 'اشتباه رایج: کاربری در کد ساختید که staff نیست.' },
    debugEn: 'Login succeeds but Book is missing, or you get “You don’t have permission.”',
    debugFa: 'ورود موفق است اما Book نیست، یا «اجازه ندارید» می‌بینید.',
    codeLang: 'python',
    code: `# In shell:\nfrom django.contrib.auth.models import User\nUser.objects.filter(is_superuser=True, is_staff=True)`,
    bugEn: 'createsuperuser sets is_staff and is_superuser. A normal User does not. Also: did you register Book in admin.py?',
    bugFa: 'createsuperuser مقدار is_staff و is_superuser را می‌گذارد. User عادی نه. همچنین: Book را در admin.py ثبت کردید؟',
  },
  {
    kind: 'checkpoint',
    moduleId: 5,
    en: { title: 'Module 5 Checkpoint', kicker: '✅ Staff can enter books', lede: 'Admin is a gift, not the final UI. The public still cannot add books — that is CRUD.' },
    fa: { title: 'ایست بازرسی پردهٔ ۵', kicker: '✅ کارکنان می‌توانند کتاب وارد کنند', lede: 'Admin هدیه است، UI نهایی نیست. هنوز عموم نمی‌توانند کتاب اضافه کنند — آن CRUD است.' },
    recap: [
      { en: 'createsuperuser makes a staff account.', fa: 'createsuperuser یک حساب staff می‌سازد.' },
      { en: 'admin.site.register (or @admin.register) exposes the model.', fa: 'register مدل را در admin نشان می‌دهد.' },
      { en: 'list_display, search_fields, list_filter make data findable.', fa: 'list_display و search و filter داده را پیدا کردنی می‌کنند.' },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'V', 'libAct5Name')
