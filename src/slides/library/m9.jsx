import { moduleSlides } from './ui'

const LESSONS = [
  {
    kind: 'cards',
    en: { title: 'The Library Has People, Not Just Rows', kicker: 'Module 9 · authentication', lede: 'Until now anyone who finds /books/add/ can write the catalog. Real libraries distinguish staff from members.' },
    fa: { title: 'کتابخانه آدم دارد نه فقط سطر', kicker: 'پردهٔ ۹ · احراز هویت', lede: 'تا الان هرکس /books/add/ را پیدا کند می‌تواند فهرست را بنویسد. کتابخانهٔ واقعی کارکنان را از اعضا جدا می‌کند.' },
    why: {
      en: 'Authentication answers “who are you?” Authorization answers “what may you do?” Sessions remember the who between requests.',
      fa: 'احراز هویت می‌پرسد «کی هستی؟» مجوز می‌پرسد «چه کار می‌توانی؟» Session آن «کی» را بین درخواست‌ها به یاد می‌سپارد.',
    },
    cards: [
      { label: 'Register', en: 'Create a User', fa: 'ساخت User' },
      { label: 'Login', en: 'Prove the password, start a session', fa: 'اثبات رمز، شروع session' },
      { label: 'Logout', en: 'End the session', fa: 'پایان session' },
      { label: 'Roles', en: 'Staff vs normal user', fa: 'کارکنان در برابر کاربر عادی' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'Built-in User and Sessions', kicker: 'Django already has this', lede: 'django.contrib.auth is in INSTALLED_APPS by default. A session cookie stores a signed id, not the password.' },
    fa: { title: 'User و Session داخلی', kicker: 'Django از قبل دارد', lede: 'django.contrib.auth به‌طور پیش‌فرض در INSTALLED_APPS است. کوکی session یک id امضاشده است، نه رمز.' },
    origin: 'django',
    codeLang: 'python',
    codeLabel: 'Mental model — Django provides User',
    code: `# request.user is AnonymousUser or a User row\nrequest.user.is_authenticated\nrequest.user.is_staff`,
  },
  {
    kind: 'code',
    en: { title: 'Register, Login, Logout Views', kicker: 'You write thin wrappers', lede: 'Use AuthenticationForm and UserCreationForm so you do not hash passwords yourself.' },
    fa: { title: 'View ثبت‌نام، ورود، خروج', kicker: 'پوشش نازک بنویسید', lede: 'از AuthenticationForm و UserCreationForm استفاده کنید تا خودتان رمز را hash نکنید.' },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'catalog/views_auth.py',
    code: `from django.contrib.auth import login, logout\nfrom django.contrib.auth.forms import AuthenticationForm, UserCreationForm\nfrom django.shortcuts import redirect, render\n\ndef register(request):\n    form = UserCreationForm(request.POST or None)\n    if request.method == "POST" and form.is_valid():\n        user = form.save()\n        login(request, user)\n        return redirect("book-list")\n    return render(request, "auth/register.html", {"form": form})\n\ndef login_view(request):\n    form = AuthenticationForm(request, data=request.POST or None)\n    if request.method == "POST" and form.is_valid():\n        login(request, form.get_user())\n        return redirect("book-list")\n    return render(request, "auth/login.html", {"form": form})\n\ndef logout_view(request):\n    logout(request)\n    return redirect("book-list")`,
  },
  {
    kind: 'code',
    en: { title: 'login_required', kicker: 'Protect a view', lede: 'Anonymous users should not add books. The decorator redirects them to login with ?next=.' },
    fa: { title: 'login_required', kicker: 'محافظت از view', lede: 'کاربر ناشناس نباید کتاب اضافه کند. دکوراتور با ?next= به login می‌فرستد.' },
    origin: 'student',
    codeLang: 'python',
    code: `from django.contrib.auth.decorators import login_required\n\n@login_required\ndef book_add(request):\n    ...`,
    notes: [
      { line: 'LOGIN_URL', en: 'In settings, point to your login path, e.g. "/login/".', fa: 'در settings مسیر login را بگذارید، مثلاً "/login/".' },
    ],
  },
  {
    kind: 'cards',
    en: { title: 'Authorization: Staff vs Member', kicker: 'Who may mutate the catalog', lede: 'Being logged in is not the same as being a librarian.' },
    fa: { title: 'مجوز: کارکنان در برابر عضو', kicker: 'چه کسی فهرست را عوض کند', lede: 'وارد شدن با کتابدار بودن یکی نیست.' },
    cards: [
      { label: 'Admin / staff', en: 'Add, edit, delete books', fa: 'افزودن، ویرایش، حذف کتاب' },
      { label: 'Normal user', en: 'View, borrow, return', fa: 'مشاهده، امانت، بازگشت' },
    ],
    concept: {
      en: 'user_passes_test(lambda u: u.is_staff) or a custom decorator. Members still need login_required on borrow.',
      fa: 'user_passes_test(lambda u: u.is_staff) یا دکوراتور سفارشی. اعضا برای امانت هنوز login_required می‌خواهند.',
    },
  },
  {
    kind: 'code',
    en: { title: 'Staff-only Writes', kicker: 'Example', lede: 'Keep the check in the view so templates can hide buttons, but never trust hidden buttons alone.' },
    fa: { title: 'نوشتن فقط برای کارکنان', kicker: 'مثال', lede: 'چک را در view بگذارید تا template دکمه را پنهان کند؛ اما به دکمهٔ پنهان اعتماد نکنید.' },
    origin: 'student',
    codeLang: 'python',
    code: `from django.contrib.auth.decorators import login_required, user_passes_test\nfrom django.http import HttpResponseForbidden\n\nstaff_required = user_passes_test(lambda u: u.is_staff)\n\n@staff_required\ndef book_delete(request, pk):\n    ...\n\n@login_required\ndef borrow_book(request, pk):\n    if not request.user.is_authenticated:\n        return HttpResponseForbidden()\n    ...`,
  },
  {
    kind: 'debug',
    en: { title: 'Redirect Loop on Login', kicker: '🐛 Debug this', lede: 'login_required sends you to login, and login is also protected — or LOGIN_URL is wrong.' },
    fa: { title: 'حلقهٔ redirect در ورود', kicker: '🐛 این را دیباگ کنید', lede: 'login_required شما را به login می‌فرستد و خود login هم محافظت شده — یا LOGIN_URL غلط است.' },
    debugEn: 'Opening /books/add/ never shows a form; the URL bar flickers.',
    debugFa: 'باز کردن /books/add/ هیچ فرمی نشان نمی‌دهد؛ نوار آدرس چشمک می‌زند.',
    codeLang: 'python',
    code: `# settings.py\nLOGIN_URL = "/login/"\n\n# urls.py — login_view must NOT have @login_required`,
    bugEn: 'Remove login_required from register/login. Confirm LOGIN_URL matches the path name you actually wired.',
    bugFa: 'login_required را از register/login بردارید. LOGIN_URL باید با path واقعی یکی باشد.',
  },
  {
    kind: 'challenge',
    en: { title: 'Challenge: Hide Staff Buttons', kicker: '🎯 Your turn', lede: 'Templates can read request.user when django.template.context_processors.auth is enabled (default).' },
    fa: { title: 'چالش: پنهان کردن دکمهٔ کارکنان', kicker: '🎯 نوبت شما', lede: 'اگر context processor احراز هویت روشن باشد (پیش‌فرض)، template به request.user دسترسی دارد.' },
    challenge: {
      promptEn: 'Show Add / Edit / Delete only when user.is_staff. Keep the view protections in place.',
      promptFa: 'افزودن / ویرایش / حذف را فقط وقتی user.is_staff نشان دهید. محافظت view را سر جایش بگذارید.',
      hintEn: '{% if user.is_staff %} ... {% endif %}',
      hintFa: '{% if user.is_staff %} ... {% endif %}',
      lang: 'html',
      solution: `{% if user.is_staff %}\n  <a href="{% url 'book-add' %}">Add book</a>\n{% endif %}\n{% if user.is_authenticated %}\n  <a href="{% url 'logout' %}">Log out</a>\n{% else %}\n  <a href="{% url 'login' %}">Log in</a>\n{% endif %}`,
    },
  },
  {
    kind: 'checkpoint',
    moduleId: 9,
    en: { title: 'Module 9 Checkpoint', kicker: '✅ Who, then what', lede: 'Log in as staff and as a normal user. Confirm add-book is forbidden for the member even if they guess the URL.' },
    fa: { title: 'ایست بازرسی پردهٔ ۹', kicker: '✅ اول کی، بعد چه', lede: 'به‌عنوان staff و کاربر عادی وارد شوید. مطمئن شوید عضو حتی با حدس URL نمی‌تواند کتاب اضافه کند.' },
    recap: [
      { en: 'login() writes the session; logout() clears it.', fa: 'login() سشن می‌نویسد؛ logout() پاک می‌کند.' },
      { en: 'login_required is authentication; is_staff is authorization.', fa: 'login_required احراز هویت است؛ is_staff مجوز است.' },
      { en: 'Hide buttons for UX; enforce rules in views.', fa: 'دکمه را برای UX پنهان کنید؛ قانون را در view اجرا کنید.' },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'IX', 'libAct9Name')
