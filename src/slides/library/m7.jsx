import { moduleSlides } from './ui'

const LESSONS = [
  {
    en: {
      title: 'Books Are Not Enough',
      kicker: 'Module 7 · 1 of 5 · relationships',
      lede: 'A library also has members. A borrow is not a field on Book — it links a book and a person in time. One book → many borrows.',
    },
    fa: {
      title: 'فقط کتاب کافی نیست',
      kicker: 'فصل ۷ · ۱ از ۵ · رابطهٔ جدول‌ها',
      lede: 'کتابخانه عضو هم دارد. امانت یک فیلد روی Book نیست؛ کتاب و آدم را در یک زمان به هم وصل می‌کند. یک کتاب ← چند امانت.',
    },
    sections: [
      {
        type: 'why',
        en: 'If you store member_name on Book, you lose history and cannot cleanly remember past borrowers.',
        fa: 'اگر نام عضو را روی خود Book بگذارید، تاریخچه ندارید و امانت‌های قبلی را تمیز به خاطر نمی‌سپارید.',
      },
      {
        type: 'requestFlow',
        active: ['model', 'db'],
        animate: false,
        method: 'GET /borrows/',
        compact: true,
      },
      {
        type: 'flow',
        steps: [
          { label: 'Book #1', en: 'Clean Code, available=False while out.', fa: 'Clean Code، تا وقتی بیرون است available=False.' },
          { label: 'Borrow #10', en: 'book_id=1, member_id=3, returned_at=NULL.', fa: 'book_id=1، member_id=3، returned_at=NULL.' },
          { label: 'Member #3', en: 'Ada. member.borrow_set lists her history.', fa: 'آدا. member.borrow_set تاریخچه‌اش را می‌دهد.' },
          { label: 'Return', en: 'Set returned_at and available=True.', fa: 'returned_at و available=True را بگذارید.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Member and Borrow Models',
      kicker: 'Module 7 · 2 of 5 · build',
      lede: 'on_delete=CASCADE means: if the book row goes, its borrow rows go too. That is a real design choice.',
    },
    fa: {
      title: 'مدل Member و Borrow',
      kicker: 'فصل ۷ · ۲ از ۵ · ساخت',
      lede: 'on_delete=CASCADE یعنی اگر سطر کتاب برود، سطرهای امانت هم می‌روند. این یک تصمیم طراحی واقعی است.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'catalog/models.py',
        code: `class Member(models.Model):\n    name = models.CharField(max_length=100)\n    email = models.EmailField()\n\n    def __str__(self):\n        return self.name\n\nclass Borrow(models.Model):\n    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name="borrows")\n    member = models.ForeignKey(Member, on_delete=models.CASCADE, related_name="borrows")\n    borrowed_at = models.DateTimeField(auto_now_add=True)\n    returned_at = models.DateTimeField(null=True, blank=True)\n\n    def __str__(self):\n        return f"{self.book} → {self.member}"`,
        notes: [
          { line: 'ForeignKey', en: 'Stores the other row’s primary key. Many Borrow rows can point at one Book.', fa: 'کلید اصلی سطر دیگر را نگه می‌دارد. چند Borrow می‌توانند به یک Book اشاره کنند.' },
          { line: 'related_name', en: 'book.borrows instead of book.borrow_set.', fa: 'به‌جای book.borrow_set می‌شود book.borrows.' },
          { line: 'null=True', en: 'Open borrows have no return date yet.', fa: 'امانت باز هنوز تاریخ بازگشت ندارد.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Following Relations',
      kicker: 'Module 7 · 3 of 5 · queries',
      lede: 'borrow.book goes forward. book.borrows goes back. select_related joins in SQL.',
    },
    fa: {
      title: 'دنبال کردن رابطه در کد',
      kicker: 'فصل ۷ · ۳ از ۵ · پرس‌وجو',
      lede: 'borrow.book جلو می‌رود. book.borrows برمی‌گردد. select_related در SQL جوین می‌کند.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'shell or view',
        code: `borrow = Borrow.objects.select_related("book", "member").get(id=1)\nborrow.book.title\nborrow.member.email\n\nmember = Member.objects.get(id=3)\nmember.borrows.all()\nbook.borrows.filter(returned_at__isnull=True)`,
        notes: [
          { line: 'select_related', en: 'Joins so you do not hit the database per borrow in a loop.', fa: 'جوین می‌کند تا در حلقه برای هر امانت به پایگاه‌داده نزنید.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Migrate — Then Create a Borrow',
      kicker: 'Module 7 · 4 of 5 · debug',
      lede: 'Register Member and Borrow in admin so you can click first, then fight the shell.',
    },
    fa: {
      title: 'migrate — سپس یک امانت بسازید',
      kicker: 'فصل ۷ · ۴ از ۵ · عیب‌یابی',
      lede: 'Member و Borrow را در پنل ثبت کنید تا اول با کلیک کار کنید.',
    },
    sections: [
      {
        type: 'try',
        steps: [
          { en: 'makemigrations && migrate', fa: 'makemigrations && migrate' },
          { en: 'Add a Member in admin; create a Borrow linking them to Clean Code.', fa: 'یک Member در پنل اضافه کنید؛ یک Borrow به Clean Code وصل کنید.' },
          { en: 'In shell: print(member.borrows.all())', fa: 'در shell: print(member.borrows.all())' },
        ],
      },
      {
        type: 'debug',
        debugEn: 'You created Borrow before Book existed, or book_id is empty.',
        debugFa: 'Borrow را قبل از وجود Book ساختید، یا book_id خالی است.',
        codeLang: 'python',
        code: `b = Borrow.objects.get(id=1)\nprint(b.book)  # NULL book_id → error`,
        bugEn: 'ForeignKey is required unless null=True. Create Book and Member first, then Borrow.',
        bugFa: 'ForeignKey اجباری است مگر null=True. اول Book و Member، بعد Borrow.',
      },
    ],
  },
  {
    en: {
      title: 'Challenge: Category Model',
      kicker: 'Module 7 · 5 of 5 · practice',
      lede: 'A category is another one-to-many: many books, one category.',
    },
    fa: {
      title: 'تمرین: مدل Category',
      kicker: 'فصل ۷ · ۵ از ۵ · تمرین',
      lede: 'دسته هم یک رابطهٔ یک‌به‌چند است: چند کتاب، یک دسته.',
    },
    sections: [
      {
        type: 'challenge',
        challenge: {
          promptEn: 'Add Category(name) and a ForeignKey from Book to Category (null=True, blank=True). Migrate and filter books by category in admin.',
          promptFa: 'Category(name) و ForeignKey از Book به Category (null=True, blank=True) اضافه کنید. migrate کنید و در پنل بر اساس دسته فیلتر کنید.',
          hintEn: 'on_delete=models.SET_NULL if books should remain when a category is deleted.',
          hintFa: 'اگر با حذف دسته کتاب‌ها بمانند از on_delete=models.SET_NULL استفاده کنید.',
          solution: `class Category(models.Model):\n    name = models.CharField(max_length=80)\n\nclass Book(models.Model):\n    # existing fields...\n    category = models.ForeignKey(\n        Category, null=True, blank=True,\n        on_delete=models.SET_NULL, related_name="books",\n    )`,
        },
      },
      {
        type: 'checkpoint',
        moduleId: 7,
        recap: [
          { en: 'ForeignKey is many-to-one stored as an id column.', fa: 'ForeignKey چند-به-یک است که به‌صورت ستون id ذخیره می‌شود.' },
          { en: 'borrow.book follows forward; book.borrows follows back.', fa: 'borrow.book جلو می‌رود؛ book.borrows برمی‌گردد.' },
          { en: 'returned_at NULL means the book is still out.', fa: 'returned_at خالی یعنی کتاب هنوز بیرون است.' },
        ],
      },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'VII', 'libAct7Name')
