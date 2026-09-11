import { moduleSlides } from './ui'

const LESSONS = [
  {
    kind: 'cards',
    en: { title: 'Books Are Not Enough', kicker: 'Module 7 · relationships', lede: 'A library also has members. A borrow is not a field on Book — it is a fact that links a book and a person in time.' },
    fa: { title: 'کتاب به‌تنهایی کافی نیست', kicker: 'پردهٔ ۷ · روابط', lede: 'کتابخانه عضو هم دارد. امانت یک فیلد روی Book نیست — واقعیتی است که کتاب و فرد را در زمان وصل می‌کند.' },
    why: {
      en: 'If you store member_name on Book, you cannot borrow history, and one book cannot remember two past borrowers cleanly.',
      fa: 'اگر member_name را روی Book بگذارید، تاریخچه ندارید و یک کتاب نمی‌تواند دو امانت‌گیرندهٔ قبلی را تمیز به یاد بسپارد.',
    },
    cards: [
      { label: 'Member', en: 'A person in the library', fa: 'یک فرد در کتابخانه' },
      { label: 'Borrow', en: 'A link: which book, which member, when', fa: 'پیوند: کدام کتاب، کدام عضو، چه وقت' },
      { label: 'ForeignKey', en: 'Many borrows → one book', fa: 'چند امانت ← یک کتاب' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'Member and Borrow Models', kicker: 'Two new tables', lede: 'on_delete=CASCADE means: if the book row goes, its borrow rows go too. That is a real design choice.' },
    fa: { title: 'مدل Member و Borrow', kicker: 'دو جدول تازه', lede: 'on_delete=CASCADE یعنی اگر سطر کتاب برود، سطرهای امانت هم می‌روند. این یک تصمیم طراحی واقعی است.' },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'catalog/models.py',
    code: `class Member(models.Model):\n    name = models.CharField(max_length=100)\n    email = models.EmailField()\n\n    def __str__(self):\n        return self.name\n\nclass Borrow(models.Model):\n    book = models.ForeignKey(Book, on_delete=models.CASCADE)\n    member = models.ForeignKey(Member, on_delete=models.CASCADE)\n    borrowed_at = models.DateTimeField(auto_now_add=True)\n    returned_at = models.DateTimeField(null=True, blank=True)\n\n    def __str__(self):\n        return f"{self.book} → {self.member}"`,
    notes: [
      { line: 'ForeignKey', en: 'Stores the other row’s primary key. Many Borrow rows can point at one Book.', fa: 'کلید اصلی سطر دیگر را نگه می‌دارد. چند Borrow می‌توانند به یک Book اشاره کنند.' },
      { line: 'null=True', en: 'Open borrows have no return date yet.', fa: 'امانت باز هنوز تاریخ بازگشت ندارد.' },
    ],
  },
  {
    kind: 'flow',
    en: { title: 'One-to-Many, Visually', kicker: 'Book 1 — * Borrow', lede: 'One book, many borrow records over the years. One member, many borrows. That is two ForeignKeys on Borrow.' },
    fa: { title: 'یک-به-چند، تصویری', kicker: 'Book 1 — * Borrow', lede: 'یک کتاب، چند سابقهٔ امانت در سال‌ها. یک عضو، چند امانت. یعنی دو ForeignKey روی Borrow.' },
    steps: [
      { label: 'Book #1', en: 'Clean Code, available=False while out.', fa: 'Clean Code، تا وقتی بیرون است available=False.' },
      { label: 'Borrow #10', en: 'book_id=1, member_id=3, returned_at=NULL.', fa: 'book_id=1، member_id=3، returned_at=NULL.' },
      { label: 'Member #3', en: 'Ada Lovelace. member.borrow_set lists her history.', fa: 'Ada Lovelace. member.borrow_set تاریخچه‌اش را می‌دهد.' },
      { label: 'Return', en: 'Set returned_at and available=True.', fa: 'returned_at و available=True را بگذارید.' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'Following Relations', kicker: 'borrow.book · related_name', lede: 'Django creates a reverse manager. Default name is borrow_set. related_name makes it read like English.' },
    fa: { title: 'دنبال کردن رابطه', kicker: 'borrow.book · related_name', lede: 'Django یک manager برعکس می‌سازد. نام پیش‌فرض borrow_set است. related_name آن را شبیه انگلیسی می‌کند.' },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'shell or view',
    code: `borrow = Borrow.objects.select_related("book", "member").get(id=1)\nborrow.book.title\nborrow.member.email\n\nmember = Member.objects.get(id=3)\nmember.borrow_set.all()          # default reverse name\n# after related_name="borrows":\n# member.borrows.all()`,
    notes: [
      { line: 'select_related', en: 'Joins in SQL so you do not hit the database per borrow in a loop.', fa: 'در SQL جوین می‌کند تا در حلقه برای هر امانت به پایگاه‌داده نزنید.' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'related_name on the ForeignKey', kicker: 'Clearer Python', lede: 'Add it when you migrate the next change. Either style works; pick one name and keep it.' },
    fa: { title: 'related_name روی ForeignKey', kicker: 'Python خواناتر', lede: 'در migration بعدی اضافه کنید. هر دو سبک کار می‌کند؛ یک نام انتخاب کنید و بمانید.' },
    origin: 'student',
    codeLang: 'python',
    code: `book = models.ForeignKey(\n    Book,\n    on_delete=models.CASCADE,\n    related_name="borrows",\n)\nmember = models.ForeignKey(\n    Member,\n    on_delete=models.CASCADE,\n    related_name="borrows",\n)\n# book.borrows.filter(returned_at__isnull=True)`,
  },
  {
    kind: 'try',
    en: { title: 'Migrate, Then Create a Borrow', kicker: '🧪 Try it', lede: 'Register Member and Borrow in admin so you can click instead of fighting the shell at first.' },
    fa: { title: 'migrate، سپس یک امانت بسازید', kicker: '🧪 امتحان کنید', lede: 'Member و Borrow را در admin ثبت کنید تا اول کلیک کنید نه جنگ با shell.' },
    steps: [
      { en: 'makemigrations && migrate', fa: 'makemigrations && migrate' },
      { en: 'Add a Member in admin.', fa: 'یک Member در admin اضافه کنید.' },
      { en: 'Create a Borrow linking that member to Clean Code.', fa: 'یک Borrow که آن عضو را به Clean Code وصل کند بسازید.' },
      { en: 'In shell: print(member.borrow_set.all())', fa: 'در shell: print(member.borrow_set.all())' },
    ],
  },
  {
    kind: 'debug',
    en: { title: 'RelatedObjectDoesNotExist', kicker: '🐛 Debug this', lede: 'Accessing borrow.book is fine. Accessing a OneToOne that was never set is not. For ForeignKey, the usual bug is NULL in the database.' },
    fa: { title: 'RelatedObjectDoesNotExist', kicker: '🐛 این را دیباگ کنید', lede: 'دسترسی به borrow.book درست است. OneToOne که هرگز ست نشده نه. برای ForeignKey باگ معمول NULL در پایگاه‌داده است.' },
    debugEn: 'You created Borrow before Book existed, or book_id is empty.',
    debugFa: 'Borrow را قبل از وجود Book ساختید، یا book_id خالی است.',
    codeLang: 'python',
    code: `b = Borrow.objects.get(id=1)\nprint(b.book)  # if book_id is NULL → error or None depending on null=`,
    bugEn: 'ForeignKey is required unless null=True. Create Book and Member first, then Borrow. In admin, pick both dropdowns.',
    bugFa: 'ForeignKey اجباری است مگر null=True. اول Book و Member، بعد Borrow. در admin هر دو dropdown را انتخاب کنید.',
  },
  {
    kind: 'challenge',
    en: { title: 'Challenge: Category Model', kicker: '🎯 Your turn', lede: 'A category is another one-to-many: many books, one category.' },
    fa: { title: 'چالش: مدل Category', kicker: '🎯 نوبت شما', lede: 'دسته یک یک-به-چند دیگر است: چند کتاب، یک دسته.' },
    challenge: {
      promptEn: 'Add Category(name) and a ForeignKey from Book to Category (null=True, blank=True). Migrate and filter books by category in admin.',
      promptFa: 'Category(name) و ForeignKey از Book به Category (null=True, blank=True) اضافه کنید. migrate کنید و در admin بر اساس دسته فیلتر کنید.',
      hintEn: 'on_delete=models.SET_NULL if you want books to remain when a category is deleted.',
      hintFa: 'اگر با حذف دسته کتاب‌ها بمانند از on_delete=models.SET_NULL استفاده کنید.',
      solution: `class Category(models.Model):\n    name = models.CharField(max_length=80)\n\nclass Book(models.Model):\n    # existing fields...\n    category = models.ForeignKey(\n        Category,\n        null=True,\n        blank=True,\n        on_delete=models.SET_NULL,\n        related_name="books",\n    )`,
    },
  },
  {
    kind: 'checkpoint',
    moduleId: 7,
    en: { title: 'Module 7 Checkpoint', kicker: '✅ Three tables talk', lede: 'Draw Book, Member, Borrow on paper with two arrows into Borrow. If that picture is clear, forms and auth will plug in cleanly.' },
    fa: { title: 'ایست بازرسی پردهٔ ۷', kicker: '✅ سه جدول حرف می‌زنند', lede: 'Book، Member، Borrow را روی کاغذ با دو پیکان به Borrow بکشید. اگر آن تصویر روشن است، فرم و auth تمیز وصل می‌شوند.' },
    recap: [
      { en: 'ForeignKey is many-to-one stored as an id column.', fa: 'ForeignKey چند-به-یک است که به‌صورت ستون id ذخیره می‌شود.' },
      { en: 'borrow.book follows forward; book.borrows (or borrow_set) follows back.', fa: 'borrow.book جلو می‌رود؛ book.borrows یا borrow_set برمی‌گردد.' },
      { en: 'returned_at NULL means the book is still out.', fa: 'returned_at خالی یعنی کتاب هنوز بیرون است.' },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'VII', 'libAct7Name')
