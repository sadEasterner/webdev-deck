import { moduleSlides } from './ui'

const LESSONS = [
  {
    kind: 'code',
    en: { title: 'You Already Understand Function Views', kicker: 'Module 10 · class-based views', lede: 'Do not start with class-based views. You needed to see the request object. Now Django can collapse the CRUD boilerplate you keep copying.' },
    fa: { title: 'الان view تابعی را می‌فهمید', kicker: 'پردهٔ ۱۰ · view مبتنی بر کلاس', lede: 'با CBV شروع نکنید. باید شیء request را دیده باشید. حالا Django می‌تواند boilerplate تکراری CRUD را جمع کند.' },
    why: {
      en: 'ListView is not magic from another planet. It is a class that still receives a request, still queries a model, still renders a template.',
      fa: 'ListView جادوی سیارهٔ دیگر نیست. کلاسی است که هنوز request می‌گیرد، هنوز از مدل می‌پرسد، هنوز template رندر می‌کند.',
    },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'The function you know',
    code: `def book_list(request):\n    books = Book.objects.all()\n    return render(\n        request,\n        "books/list.html",\n        {"books": books},\n    )`,
  },
  {
    kind: 'code',
    en: { title: 'The Same Page as ListView', kicker: 'What Django fills in', lede: 'You name the model and template. Django writes the queryset, the context variable object_list, and the GET handler.' },
    fa: { title: 'همان صفحه با ListView', kicker: 'Django چه را پر می‌کند', lede: 'مدل و template را نام می‌برید. Django کوئری، متغیر زمینه object_list و هندلر GET را می‌نویسد.' },
    origin: 'student',
    codeLang: 'python',
    code: `from django.views.generic import ListView\nfrom .models import Book\n\nclass BookListView(ListView):\n    model = Book\n    template_name = "books/list.html"\n    context_object_name = "books"  # otherwise object_list`,
    notes: [
      { line: 'model', en: 'Implies queryset = Book.objects.all() unless you set queryset=.', fa: 'یعنی queryset = Book.objects.all() مگر خودتان بگذارید.' },
      { line: 'as_view()', en: 'urls.py uses BookListView.as_view() because Django needs a function.', fa: 'در urls.py از as_view() استفاده می‌شود چون Django تابع می‌خواهد.' },
    ],
  },
  {
    kind: 'cards',
    en: { title: 'The Generic CRUD Family', kicker: 'List Detail Create Update Delete', lede: 'Each class is one job you already wrote by hand. Memorizing every mixin is optional; knowing which class maps to which HTTP flow is not.' },
    fa: { title: 'خانوادهٔ CRUD جنریک', kicker: 'List Detail Create Update Delete', lede: 'هر کلاس یک کاری است که قبلاً دستی نوشتید. حفظ همهٔ mixin اختیاری است؛ دانستن اینکه کدام کلاس کدام جریان HTTP است نه.' },
    cards: [
      { label: 'ListView', en: 'GET collection', fa: 'GET مجموعه' },
      { label: 'DetailView', en: 'GET one row by pk', fa: 'GET یک سطر با pk' },
      { label: 'CreateView', en: 'GET form + POST save', fa: 'GET فرم + POST ذخیره' },
      { label: 'UpdateView', en: 'GET form with instance + POST', fa: 'GET فرم با instance + POST' },
      { label: 'DeleteView', en: 'GET confirm + POST delete', fa: 'GET تأیید + POST حذف' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'CreateView and DeleteView', kicker: 'Forms and success_url', lede: 'CreateView uses a ModelForm for you. success_url or get_success_url is the redirect you used to write.' },
    fa: { title: 'CreateView و DeleteView', kicker: 'فرم و success_url', lede: 'CreateView خودش ModelForm می‌سازد. success_url همان redirectی است که می‌نوشتید.' },
    origin: 'student',
    codeLang: 'python',
    code: `from django.urls import reverse_lazy\nfrom django.views.generic import CreateView, DeleteView, UpdateView\nfrom .forms import BookForm\nfrom .models import Book\n\nclass BookCreateView(CreateView):\n    model = Book\n    form_class = BookForm\n    template_name = "books/form.html"\n    success_url = reverse_lazy("book-list")\n\nclass BookUpdateView(UpdateView):\n    model = Book\n    form_class = BookForm\n    template_name = "books/form.html"\n    success_url = reverse_lazy("book-list")\n\nclass BookDeleteView(DeleteView):\n    model = Book\n    template_name = "books/confirm_delete.html"\n    success_url = reverse_lazy("book-list")`,
  },
  {
    kind: 'code',
    en: { title: 'URLs Call as_view()', kicker: 'The bridge to functions', lede: 'Django’s URL resolver still wants a callable. as_view() builds one that dispatches GET/POST to class methods.' },
    fa: { title: 'URLها as_view() را صدا می‌زنند', kicker: 'پل به تابع', lede: 'resolver هنوز callable می‌خواهد. as_view() تابعی می‌سازد که GET/POST را به متد کلاس می‌فرستد.' },
    origin: 'student',
    codeLang: 'python',
    code: `urlpatterns = [\n    path("books/", BookListView.as_view(), name="book-list"),\n    path("books/add/", BookCreateView.as_view(), name="book-add"),\n    path("books/<int:pk>/", BookDetailView.as_view(), name="book-detail"),\n    path("books/<int:pk>/edit/", BookUpdateView.as_view(), name="book-edit"),\n    path("books/<int:pk>/delete/", BookDeleteView.as_view(), name="book-delete"),\n]`,
  },
  {
    kind: 'code',
    en: { title: 'Mix In Login', kicker: 'LoginRequiredMixin', lede: 'Decorators wrap functions. Mixins wrap classes. Put LoginRequiredMixin first in the base list.' },
    fa: { title: 'Login را مخلوط کنید', kicker: 'LoginRequiredMixin', lede: 'دکوراتور دور تابع می‌پیچد. Mixin دور کلاس. LoginRequiredMixin را اول فهرست پایه بگذارید.' },
    origin: 'student',
    codeLang: 'python',
    code: `from django.contrib.auth.mixins import LoginRequiredMixin, UserPassesTestMixin\n\nclass BookCreateView(LoginRequiredMixin, UserPassesTestMixin, CreateView):\n    model = Book\n    form_class = BookForm\n    success_url = reverse_lazy("book-list")\n\n    def test_func(self):\n        return self.request.user.is_staff`,
  },
  {
    kind: 'debug',
    en: { title: 'ImproperlyConfigured: No URL to Redirect To', kicker: '🐛 Debug this', lede: 'CreateView saved the object and does not know where to go next.' },
    fa: { title: 'ImproperlyConfigured: No URL to Redirect To', kicker: '🐛 این را دیباگ کنید', lede: 'CreateView شیء را ذخیره کرد و نمی‌داند بعد کجا برود.' },
    debugEn: 'POST /books/add/ succeeds in the database but the response is a yellow error page.',
    debugFa: 'POST /books/add/ در پایگاه‌داده موفق است اما پاسخ صفحهٔ زرد خطا است.',
    codeLang: 'python',
    code: `class BookCreateView(CreateView):\n    model = Book\n    fields = ["title", "author", "published_year"]\n    # missing success_url and no get_absolute_url on Book`,
    bugEn: 'Set success_url = reverse_lazy("book-list") or define Book.get_absolute_url() returning the detail path.',
    bugFa: 'success_url = reverse_lazy("book-list") بگذارید یا Book.get_absolute_url() را برای مسیر جزئیات تعریف کنید.',
  },
  {
    kind: 'challenge',
    en: { title: 'Challenge: Member ListView', kicker: '🎯 Your turn', lede: 'Convert only the member list. Leave borrow as functions if that still feels clearer — mixing is allowed.' },
    fa: { title: 'چالش: ListView اعضا', kicker: '🎯 نوبت شما', lede: 'فقط فهرست اعضا را تبدیل کنید. اگر امانت با تابع روشن‌تر است بماند — مخلوط مجاز است.' },
    challenge: {
      promptEn: 'Replace member_list with MemberListView and keep the same template variable members.',
      promptFa: 'member_list را با MemberListView عوض کنید و همان متغیر template به نام members را نگه دارید.',
      hintEn: 'context_object_name = "members"',
      hintFa: 'context_object_name = "members"',
      solution: `class MemberListView(ListView):\n    model = Member\n    template_name = "members/list.html"\n    context_object_name = "members"`,
    },
  },
  {
    kind: 'checkpoint',
    moduleId: 10,
    en: { title: 'Module 10 Checkpoint', kicker: '✅ Classes are shortcuts', lede: 'If a CBV confuses you, rewrite it as a function. Understanding beats brevity.' },
    fa: { title: 'ایست بازرسی پردهٔ ۱۰', kicker: '✅ کلاس میان‌بر است', lede: 'اگر CBV گیج‌تان کرد، به‌صورت تابع بازنویسی کنید. فهم از کوتاهی مهم‌تر است.' },
    recap: [
      { en: 'Generic views still run the same request cycle.', fa: 'view جنریک همان چرخهٔ درخواست را اجرا می‌کند.' },
      { en: 'as_view() is the function URLconf needs.', fa: 'as_view() تابعی است که URLconf می‌خواهد.' },
      { en: 'Mixins replace decorators on classes.', fa: 'Mixin جای دکوراتور را روی کلاس می‌گیرد.' },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'X', 'libAct10Name')
