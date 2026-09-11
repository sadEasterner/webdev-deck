import { moduleSlides } from './ui'

const LESSONS = [
  {
    en: {
      title: 'request.POST Is a Rough Draft',
      kicker: 'Module 8 · 1 of 5 · forms',
      lede: 'Module 6 saved raw POST keys. A missing year crashes. Forms validate before the model sees the data. Watch the Form stage between View and Model.',
    },
    fa: {
      title: 'request.POST هنوز خام و خطرناک است',
      kicker: 'فصل ۸ · ۱ از ۵ · فرم‌ها',
      lede: 'در فصل ۶ کلیدهای خام POST را مستقیم ذخیره کردیم. سال خالی برنامه را می‌خواباند. فرم داده را پیش از مدل چک می‌کند. مرحلهٔ فرم را بین ویو و مدل ببینید.',
    },
    sections: [
      {
        type: 'why',
        en: 'Validation is security and UX. Never trust the browser; HTML required is a hint, not a lock.',
        fa: 'اعتبارسنجی هم امنیت است هم راحتی کاربر. به مرورگر اعتماد نکنید؛ required در HTML قفل نیست، فقط راهنماست.',
      },
      {
        type: 'requestFlow',
        active: ['view', 'form', 'model', 'db'],
        animate: true,
        method: 'POST /books/add/',
        showForm: true,
      },
      {
        type: 'flow',
        steps: [
          { label: 'HTML form', en: 'Fields with name= posted to a URL.', fa: 'فیلدهایی با name= به URL پست می‌شوند.' },
          { label: 'POST', en: 'request.POST is a QueryDict of strings.', fa: 'request.POST یک QueryDict از رشته‌هاست.' },
          { label: 'Django Form', en: 'Cleans types and runs validators.', fa: 'نوع را تمیز و validator را اجرا می‌کند.' },
          { label: 'is_valid()', en: 'False → re-render with errors. True → save.', fa: 'False ← دوباره با خطا رندر. True ← ذخیره.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'ModelForm for Book',
      kicker: 'Module 8 · 2 of 5 · build',
      lede: 'ModelForm reads the model’s fields. You still choose which ones the public may edit.',
    },
    fa: {
      title: 'ModelForm برای Book',
      kicker: 'فصل ۸ · ۲ از ۵ · ساخت',
      lede: 'ModelForm فیلدهای مدل را می‌خواند. شما هنوز انتخاب می‌کنید عموم کدام را ویرایش کند.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'catalog/forms.py',
        code: `from django import forms\nfrom .models import Book\n\nclass BookForm(forms.ModelForm):\n    class Meta:\n        model = Book\n        fields = ["title", "author", "published_year"]`,
        notes: [
          { line: 'fields', en: 'Allow-list. Never use __all__ until you know no secret field exists.', fa: 'لیست مجاز. تا وقتی فیلد محرمانه ندارید از __all__ استفاده نکنید.' },
        ],
      },
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'book_add with BookForm',
        code: `def book_add(request):\n    if request.method == "POST":\n        form = BookForm(request.POST)\n        if form.is_valid():\n            form.save()\n            return redirect("book-list")\n    else:\n        form = BookForm()\n    return render(request, "books/form.html", {"form": form})`,
        notes: [
          { line: 'form.save()', en: 'Creates the Book row from cleaned_data.', fa: 'سطر Book را از cleaned_data می‌سازد.' },
          { line: 'else BookForm()', en: 'Unbound: no errors, empty widgets.', fa: 'Unbound: بدون خطا، ویجت خالی.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Show Errors + Edit with instance=',
      kicker: 'Module 8 · 3 of 5 · build',
      lede: 'Always include csrf_token. Pass the existing Book so fields are pre-filled and save() updates.',
    },
    fa: {
      title: 'نمایش خطا + ویرایش با instance=',
      kicker: 'فصل ۸ · ۳ از ۵ · ساخت',
      lede: 'همیشه csrf_token. Book موجود را بدهید تا فیلدها پر شوند و save() به‌روز کند.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'html',
        codeLabel: 'templates/books/form.html',
        code: `{% extends "base.html" %}\n{% block content %}\n<form method="post" novalidate>\n  {% csrf_token %}\n  {{ form.as_p }}\n  <button type="submit">Save</button>\n</form>\n{% endblock %}`,
      },
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'book_edit',
        code: `def book_edit(request, pk):\n    book = get_object_or_404(Book, pk=pk)\n    if request.method == "POST":\n        form = BookForm(request.POST, instance=book)\n        if form.is_valid():\n            form.save()\n            return redirect("book-detail", pk=book.pk)\n    else:\n        form = BookForm(instance=book)\n    return render(request, "books/form.html", {"form": form, "book": book})`,
      },
    ],
  },
  {
    en: {
      title: 'Form Saves Nothing',
      kicker: 'Module 8 · 4 of 5 · debug',
      lede: 'is_valid() is False but the page looks empty because you forgot to render the bound form with errors.',
    },
    fa: {
      title: 'فرم چیزی ذخیره نمی‌کند',
      kicker: 'فصل ۸ · ۴ از ۵ · عیب‌یابی',
      lede: 'is_valid() برابر False است اما صفحه خالی به نظر می‌رسد چون فرم bound را با خطا رندر نکردید.',
    },
    sections: [
      {
        type: 'try',
        steps: [
          { en: 'Submit a blank title — you should see Django’s error, not a silent empty form.', fa: 'عنوان خالی بفرستید — باید خطای جنگو را ببینید، نه فرم خالی خاموش.' },
          { en: 'Edit an existing book; confirm fields are pre-filled.', fa: 'یک کتاب موجود را ویرایش کنید؛ فیلدها باید پر باشند.' },
        ],
      },
      {
        type: 'debug',
        debugEn: 'Submit a blank title. The list does not change and you see the empty form again.',
        debugFa: 'عنوان خالی می‌فرستید. فهرست عوض نمی‌شود و دوباره فرم خالی می‌بینید.',
        codeLang: 'python',
        code: `if request.method == "POST":\n    form = BookForm(request.POST)\n    if form.is_valid():\n        form.save()\n        return redirect("book-list")\nform = BookForm()  # ← this wipes errors\nreturn render(...)`,
        bugEn: 'Do not rebuild BookForm() after a failed POST. Render the same bound form so {{ form.errors }} can show.',
        bugFa: 'بعد از POST ناموفق BookForm() تازه نسازید. همان فرم bound را رندر کنید تا {{ form.errors }} دیده شود.',
      },
    ],
  },
  {
    en: {
      title: 'Challenge: MemberForm',
      kicker: 'Module 8 · 5 of 5 · practice',
      lede: 'Copy the BookForm pattern. EmailField will reject “not-an-email” for you.',
    },
    fa: {
      title: 'تمرین: MemberForm',
      kicker: 'فصل ۸ · ۵ از ۵ · تمرین',
      lede: 'الگوی BookForm را کپی کنید. EmailField مقدار «ایمیل نیست» را رد می‌کند.',
    },
    sections: [
      {
        type: 'challenge',
        challenge: {
          promptEn: 'Create MemberForm and use it on add-member. Try submitting without @ in the email and read the error.',
          promptFa: 'MemberForm بسازید و در افزودن عضو استفاده کنید. ایمیل بدون @ بفرستید و خطا را بخوانید.',
          hintEn: 'fields = ["name", "email"]',
          hintFa: 'fields = ["name", "email"]',
          solution: `class MemberForm(forms.ModelForm):\n    class Meta:\n        model = Member\n        fields = ["name", "email"]`,
        },
      },
      {
        type: 'checkpoint',
        moduleId: 8,
        recap: [
          { en: 'Forms clean and validate; models store.', fa: 'فرم تمیز و اعتبارسنجی می‌کند؛ مدل ذخیره می‌کند.' },
          { en: 'ModelForm removes duplicated field lists.', fa: 'ModelForm فهرست فیلد تکراری را حذف می‌کند.' },
          { en: 'Always re-render the bound form on failure.', fa: 'در شکست همیشه فرم bound را دوباره رندر کنید.' },
        ],
      },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'VIII', 'libAct8Name')
