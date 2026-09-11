import { moduleSlides } from './ui'

const LESSONS = [
  {
    kind: 'flow',
    en: { title: 'request.POST Is a Rough Draft', kicker: 'Module 8 · forms and validation', lede: 'Module 6 saved raw POST keys. A missing year crashes. A letter in the year field crashes. Forms exist to validate before the model sees the data.' },
    fa: { title: 'request.POST یک پیش‌نویس خشن است', kicker: 'پردهٔ ۸ · فرم و اعتبارسنجی', lede: 'پردهٔ ۶ کلیدهای خام POST را ذخیره کرد. سال خالی کرش می‌کند. حرف در سال کرش می‌کند. فرم قبل از رسیدن داده به مدل اعتبارسنجی می‌کند.' },
    why: {
      en: 'Validation is a security and UX feature. Never trust the browser; HTML required is a hint, not a lock.',
      fa: 'اعتبارسنجی امنیت و UX است. به مرورگر اعتماد نکنید؛ required در HTML قفل نیست، راهنماست.',
    },
    steps: [
      { label: 'HTML form', en: 'Fields with name= posted to a URL.', fa: 'فیلدهایی با name= به URL پست می‌شوند.' },
      { label: 'POST', en: 'request.POST is a QueryDict of strings.', fa: 'request.POST یک QueryDict از رشته‌هاست.' },
      { label: 'Django Form', en: 'Cleans types and runs validators.', fa: 'نوع را تمیز و validator را اجرا می‌کند.' },
      { label: 'is_valid()', en: 'False → re-render with errors. True → save.', fa: 'False ← دوباره با خطا رندر. True ← ذخیره.' },
      { label: 'Model', en: 'Only clean data hits the database.', fa: 'فقط دادهٔ تمیز به پایگاه‌داده می‌رسد.' },
    ],
  },
  {
    kind: 'cards',
    en: { title: 'GET vs POST, CSRF Again', kicker: 'When to use each', lede: 'Search uses GET so the URL is shareable. Create/update/delete use POST so they are not cached or prefetched.' },
    fa: { title: 'GET در برابر POST، دوباره CSRF', kicker: 'کی از کدام', lede: 'جستجو GET است تا URL قابل اشتراک باشد. ایجاد/ویرایش/حذف POST است تا کش یا prefetch نشود.' },
    cards: [
      { label: 'GET', en: 'Read, filter, search', fa: 'خواندن، فیلتر، جستجو' },
      { label: 'POST', en: 'Change rows', fa: 'تغییر سطرها' },
      { label: 'CSRF', en: 'Secret in the form proves the page came from you', fa: 'رمز در فرم ثابت می‌کند صفحه از شما آمده' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'ModelForm for Book', kicker: 'Don’t repeat the model', lede: 'ModelForm reads the model’s fields. You still choose which ones the public may edit (not available if staff should control it).' },
    fa: { title: 'ModelForm برای Book', kicker: 'مدل را تکرار نکنید', lede: 'ModelForm فیلدهای مدل را می‌خواند. شما هنوز انتخاب می‌کنید عموم کدام را ویرایش کند (مثلاً available را نه).' },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'catalog/forms.py — you write this',
    code: `from django import forms\nfrom .models import Book\n\nclass BookForm(forms.ModelForm):\n    class Meta:\n        model = Book\n        fields = ["title", "author", "published_year"]`,
    notes: [
      { line: 'fields', en: 'Allow-list. Never use __all__ until you know no secret field exists.', fa: 'لیست مجاز. تا وقتی فیلد محرمانه ندارید از __all__ استفاده نکنید.' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'Wire the Form in the View', kicker: 'bound vs unbound', lede: 'No POST → empty form. POST → bound form. Only save when is_valid().' },
    fa: { title: 'فرم را در view وصل کنید', kicker: 'bound در برابر unbound', lede: 'بدون POST ← فرم خالی. POST ← فرم bound. فقط وقتی is_valid() ذخیره کنید.' },
    origin: 'student',
    codeLang: 'python',
    code: `from django.shortcuts import redirect, render\nfrom .forms import BookForm\n\ndef book_add(request):\n    if request.method == "POST":\n        form = BookForm(request.POST)\n        if form.is_valid():\n            form.save()\n            return redirect("book-list")\n    else:\n        form = BookForm()\n    return render(request, "books/form.html", {"form": form})`,
    notes: [
      { line: 'form.save()', en: 'Creates the Book row from cleaned_data.', fa: 'سطر Book را از cleaned_data می‌سازد.' },
      { line: 'else BookForm()', en: 'Unbound: no errors, empty widgets.', fa: 'Unbound: بدون خطا، ویجت خالی.' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'Show Errors in the Template', kicker: '{{ form }}', lede: 'form.as_p is fine while learning. Later you can style field by field. Always include csrf_token.' },
    fa: { title: 'خطا را در template نشان دهید', kicker: '{{ form }}', lede: 'form.as_p برای یادگیری کافی است. بعداً فیلد به فیلد استایل بدهید. همیشه csrf_token.' },
    origin: 'student',
    codeLang: 'html',
    code: `{% extends "base.html" %}\n{% block content %}\n<form method="post" novalidate>\n  {% csrf_token %}\n  {{ form.as_p }}\n  <button type="submit">Save</button>\n</form>\n{% endblock %}`,
    notes: [
      { line: 'novalidate', en: 'Optional: lets you see Django errors instead of only browser popups.', fa: 'اختیاری: خطاهای Django را به‌جای فقط popup مرورگر ببینید.' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'Edit With instance=', kicker: 'Same form class', lede: 'Pass the existing Book so fields are pre-filled and save() updates instead of inserting.' },
    fa: { title: 'ویرایش با instance=', kicker: 'همان کلاس فرم', lede: 'Book موجود را بدهید تا فیلدها پر شوند و save() به‌جای درج، به‌روز کند.' },
    origin: 'student',
    codeLang: 'python',
    code: `def book_edit(request, pk):\n    book = get_object_or_404(Book, pk=pk)\n    if request.method == "POST":\n        form = BookForm(request.POST, instance=book)\n        if form.is_valid():\n            form.save()\n            return redirect("book-detail", pk=book.pk)\n    else:\n        form = BookForm(instance=book)\n    return render(request, "books/form.html", {"form": form, "book": book})`,
  },
  {
    kind: 'debug',
    en: { title: 'Form Saves Nothing', kicker: '🐛 Debug this', lede: 'is_valid() is False but the page looks empty because you forgot to render the form with errors.' },
    fa: { title: 'فرم هیچ چیز ذخیره نمی‌کند', kicker: '🐛 این را دیباگ کنید', lede: 'is_valid() برابر False است اما صفحه خالی به نظر می‌رسد چون فرم را با خطا رندر نکردید.' },
    debugEn: 'Submit a blank title. The list does not change and you see the empty form again.',
    debugFa: 'عنوان خالی می‌فرستید. فهرست عوض نمی‌شود و دوباره فرم خالی می‌بینید.',
    codeLang: 'python',
    code: `if request.method == "POST":\n    form = BookForm(request.POST)\n    if form.is_valid():\n        form.save()\n        return redirect("book-list")\n    # forgot: fall through to render with this bound form\nform = BookForm()  # ← this wipes errors\nreturn render(...)`,
    bugEn: 'Do not rebuild BookForm() after a failed POST. Render the same bound form so {{ form.errors }} can show.',
    bugFa: 'بعد از POST ناموفق BookForm() تازه نسازید. همان فرم bound را رندر کنید تا {{ form.errors }} دیده شود.',
  },
  {
    kind: 'challenge',
    en: { title: 'Challenge: MemberForm', kicker: '🎯 Your turn', lede: 'Copy the BookForm pattern. EmailField will reject “not-an-email” for you.' },
    fa: { title: 'چالش: MemberForm', kicker: '🎯 نوبت شما', lede: 'الگوی BookForm را کپی کنید. EmailField مقدار «ایمیل نیست» را رد می‌کند.' },
    challenge: {
      promptEn: 'Create MemberForm and use it on add-member. Try submitting name without @ in the email and read the error.',
      promptFa: 'MemberForm بسازید و در افزودن عضو استفاده کنید. نام بدون @ در ایمیل بفرستید و خطا را بخوانید.',
      hintEn: 'fields = ["name", "email"]',
      hintFa: 'fields = ["name", "email"]',
      solution: `class MemberForm(forms.ModelForm):\n    class Meta:\n        model = Member\n        fields = ["name", "email"]`,
    },
  },
  {
    kind: 'checkpoint',
    moduleId: 8,
    en: { title: 'Module 8 Checkpoint', kicker: '✅ Invalid data never hits the table', lede: 'You should be able to draw HTML → POST → Form → validate → Model → DB.' },
    fa: { title: 'ایست بازرسی پردهٔ ۸', kicker: '✅ دادهٔ نامعتبر به جدول نمی‌رسد', lede: 'باید بتوانید HTML ← POST ← Form ← اعتبارسنجی ← Model ← DB را بکشید.' },
    recap: [
      { en: 'Forms clean and validate; models store.', fa: 'فرم تمیز و اعتبارسنجی می‌کند؛ مدل ذخیره می‌کند.' },
      { en: 'ModelForm removes duplicated field lists.', fa: 'ModelForm فهرست فیلد تکراری را حذف می‌کند.' },
      { en: 'Always re-render the bound form on failure.', fa: 'در شکست همیشه فرم bound را دوباره رندر کنید.' },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'VIII', 'libAct8Name')
