import { moduleSlides } from './ui'

const LESSONS = [
  {
    en: {
      title: 'The Library Has People, Not Just Rows',
      kicker: 'Module 9 · 1 of 5 · authentication',
      lede: 'Until now anyone who finds /books/add/ can write the catalog. Real libraries distinguish staff from members. Watch the Auth gate before the view.',
    },
    fa: {
      title: 'کتابخانه آدم دارد، نه فقط سطر جدول',
      kicker: 'فصل ۹ · ۱ از ۵ · ورود و هویت',
      lede: 'تا اینجا هرکس /books/add/ را پیدا کند می‌تواند فهرست را عوض کند. کتابخانهٔ واقعی کارکنان را از اعضا جدا می‌کند. دروازهٔ ورود را پیش از ویو ببینید.',
    },
    sections: [
      {
        type: 'why',
        en: 'Authentication answers “who are you?” Authorization answers “what may you do?” Sessions remember the who between requests.',
        fa: 'ورود می‌پرسد «کی هستی؟» مجوز می‌پرسد «چه کار می‌توانی بکنی؟» نشست همان هویت را بین درخواست‌ها به یاد می‌سپارد.',
      },
      {
        type: 'requestFlow',
        active: ['auth', 'view'],
        animate: true,
        method: 'GET /books/add/',
        showAuth: true,
      },
      {
        type: 'cards',
        cards: [
          { label: 'Register', en: 'Create a User', fa: 'ساخت حساب کاربری' },
          { label: 'Login', en: 'Prove the password, start a session', fa: 'اثبات رمز و شروع نشست' },
          { label: 'Logout', en: 'End the session', fa: 'پایان نشست' },
          { label: 'Roles', en: 'Staff vs normal user', fa: 'کارکنان در برابر کاربر عادی' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Register, Login, Logout',
      kicker: 'Module 9 · 2 of 5 · build',
      lede: 'Use AuthenticationForm and UserCreationForm so you do not hash passwords yourself. A session cookie stores a signed id, not the password.',
    },
    fa: {
      title: 'ثبت‌نام، ورود، خروج',
      kicker: 'فصل ۹ · ۲ از ۵ · ساخت',
      lede: 'از AuthenticationForm و UserCreationForm استفاده کنید تا خودتان رمز را هش نکنید. کوکی نشست یک شناسهٔ امضاشده است، نه خود رمز.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'catalog/views_auth.py',
        code: `from django.contrib.auth import login, logout\nfrom django.contrib.auth.forms import AuthenticationForm, UserCreationForm\n\ndef register(request):\n    form = UserCreationForm(request.POST or None)\n    if request.method == "POST" and form.is_valid():\n        user = form.save()\n        login(request, user)\n        return redirect("book-list")\n    return render(request, "auth/register.html", {"form": form})\n\ndef login_view(request):\n    form = AuthenticationForm(request, data=request.POST or None)\n    if request.method == "POST" and form.is_valid():\n        login(request, form.get_user())\n        return redirect("book-list")\n    return render(request, "auth/login.html", {"form": form})\n\ndef logout_view(request):\n    logout(request)\n    return redirect("book-list")`,
      },
    ],
  },
  {
    en: {
      title: 'login_required + Staff-only Writes',
      kicker: 'Module 9 · 3 of 5 · authorization',
      lede: 'Being logged in is not the same as being a librarian. Hide buttons for UX; enforce rules in views.',
    },
    fa: {
      title: 'login_required + نوشتن فقط کارکنان',
      kicker: 'فصل ۹ · ۳ از ۵ · مجوز',
      lede: 'وارد شدن به سایت با کتابدار بودن یکی نیست. دکمه را برای راحتی پنهان کنید؛ قانون را در ویو اجرا کنید.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'decorators',
        code: `from django.contrib.auth.decorators import login_required, user_passes_test\n\n@login_required\ndef borrow_book(request, pk):\n    ...\n\nstaff_required = user_passes_test(lambda u: u.is_staff)\n\n@staff_required\ndef book_delete(request, pk):\n    ...\n\n# settings.py\nLOGIN_URL = "/login/"`,
        notes: [
          { line: 'login_required', en: 'Redirects anonymous users to login with ?next=.', fa: 'کاربر واردنشده را با ?next= به صفحهٔ ورود می‌فرستد.' },
          { line: 'is_staff', en: 'Authorization: who may mutate the catalog.', fa: 'مجوز: چه کسی حق دارد فهرست را عوض کند.' },
        ],
      },
      {
        type: 'cards',
        cards: [
          { label: 'Admin / staff', en: 'Add, edit, delete books', fa: 'افزودن، ویرایش، حذف کتاب' },
          { label: 'Normal user', en: 'View, borrow, return', fa: 'مشاهده، امانت، بازگشت' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Redirect Loops — Fix Login',
      kicker: 'Module 9 · 4 of 5 · debug',
      lede: 'login_required sends you to login, and login is also protected — or LOGIN_URL is wrong.',
    },
    fa: {
      title: 'حلقهٔ redirect — ورود را درست کنید',
      kicker: 'فصل ۹ · ۴ از ۵ · عیب‌یابی',
      lede: 'login_required شما را به login می‌فرستد و خود login هم محافظت شده — یا LOGIN_URL غلط است.',
    },
    sections: [
      {
        type: 'try',
        steps: [
          { en: 'Register, log out, log in.', fa: 'ثبت‌نام، خروج، ورود.' },
          { en: 'As a normal user, try /books/add/ — you should be redirected or forbidden.', fa: 'به‌عنوان کاربر عادی /books/add/ را باز کنید — باید redirect یا ممنوع شوید.' },
          { en: 'As staff, add a book successfully.', fa: 'به‌عنوان کارکنان، یک کتاب با موفقیت اضافه کنید.' },
        ],
      },
      {
        type: 'debug',
        debugEn: 'Opening /books/add/ never shows a form; the URL bar flickers.',
        debugFa: 'باز کردن /books/add/ هیچ فرمی نشان نمی‌دهد؛ نوار آدرس چشمک می‌زند.',
        codeLang: 'python',
        code: `# settings.py\nLOGIN_URL = "/login/"\n# urls.py — login_view must NOT have @login_required`,
        bugEn: 'Remove login_required from register/login. Confirm LOGIN_URL matches the path you wired.',
        bugFa: 'login_required را از register/login بردارید. LOGIN_URL باید با path واقعی یکی باشد.',
      },
    ],
  },
  {
    en: {
      title: 'Challenge: Hide Staff Buttons',
      kicker: 'Module 9 · 5 of 5 · practice',
      lede: 'Templates can read user when the auth context processor is enabled (default). Keep view protections in place.',
    },
    fa: {
      title: 'تمرین: پنهان کردن دکمهٔ کارکنان',
      kicker: 'فصل ۹ · ۵ از ۵ · تمرین',
      lede: 'اگر پردازشگر زمینهٔ احراز هویت روشن باشد (پیش‌فرض)، قالب به user دسترسی دارد. محافظت ویو را سر جایش بگذارید.',
    },
    sections: [
      {
        type: 'challenge',
        challenge: {
          promptEn: 'Show Add / Edit / Delete only when user.is_staff. Keep the view protections.',
          promptFa: 'افزودن / ویرایش / حذف را فقط وقتی user.is_staff نشان دهید. محافظت ویو را نگه دارید.',
          hintEn: '{% if user.is_staff %} ... {% endif %}',
          hintFa: '{% if user.is_staff %} ... {% endif %}',
          lang: 'html',
          solution: `{% if user.is_staff %}\n  <a href="{% url 'book-add' %}">Add book</a>\n{% endif %}\n{% if user.is_authenticated %}\n  <a href="{% url 'logout' %}">Log out</a>\n{% else %}\n  <a href="{% url 'login' %}">Log in</a>\n{% endif %}`,
        },
      },
      {
        type: 'checkpoint',
        moduleId: 9,
        recap: [
          { en: 'login() writes the session; logout() clears it.', fa: 'login() نشست می‌نویسد؛ logout() پاک می‌کند.' },
          { en: 'login_required is authentication; is_staff is authorization.', fa: 'login_required احراز هویت است؛ is_staff مجوز است.' },
          { en: 'Hide buttons for UX; enforce rules in views.', fa: 'دکمه را برای راحتی پنهان کنید؛ قانون را در ویو اجرا کنید.' },
        ],
      },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'IX', 'libAct9Name')
