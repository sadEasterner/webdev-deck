import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'

const lessons = [
  { title: ['HTML Gives Content Meaning', 'HTML به محتوا معنا می‌دهد'], kicker: ['Act III · HTML in depth', 'پردهٔ III · HTML عمیق'], lede: ['The browser turns nested tags into a meaningful document tree.', 'مرورگر تگ‌های تودرتو را به یک درخت معنایی تبدیل می‌کند.'], tags: ['html', 'head', 'body', 'main'], notes: [['document root', 'metadata', 'visible page', 'unique content'], ['ریشهٔ سند', 'فراداده', 'صفحهٔ دیدنی', 'محتوای یکتا']], code: `<!doctype html>\n<html lang="en">\n  <head>...</head>\n  <body>\n    <main>...</main>\n  </body>\n</html>` },
  { title: ['The Head Explains the Page', 'head صفحه را توضیح می‌دهد'], kicker: ['Metadata & discovery', 'فراداده و پیدا شدن'], lede: ['Metadata controls encoding, mobile layout, browser labels, and search summaries.', 'فراداده رمزگذاری، نمایش موبایل، عنوان مرورگر و خلاصهٔ جست‌وجو را کنترل می‌کند.'], tags: ['meta', 'title', 'link', 'base'], notes: [['encoding & viewport', 'unique page name', 'external relationship', 'URL reference base'], ['رمزگذاری و viewport', 'نام یکتای صفحه', 'رابطهٔ خارجی', 'پایهٔ آدرس']], code: `<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Hosein — Portfolio</title>\n  <meta name="description" content="Selected web projects">\n  <link rel="icon" href="/favicon.svg">\n</head>` },
  { title: ['Build a Logical Text Outline', 'یک ساختار منطقی برای متن بسازید'], kicker: ['Text semantics', 'معنای متن'], lede: ['Headings create hierarchy; text elements describe purpose, not appearance.', 'عنوان‌ها سلسله‌مراتب می‌سازند؛ عنصرهای متن هدف را بیان می‌کنند، نه ظاهر را.'], tags: ['h1', 'h2', 'p', 'strong'], notes: [['page topic', 'major section', 'paragraph', 'importance'], ['موضوع صفحه', 'بخش اصلی', 'پاراگراف', 'اهمیت']], code: `<article>\n  <h1>Learning semantic HTML</h1>\n  <p>Meaning comes before appearance.</p>\n  <section>\n    <h2>Why semantics matter</h2>\n    <p>They help <strong>people and machines</strong>.</p>\n  </section>\n</article>` },
  { title: ['Links and Media Need Context', 'لینک و رسانه به زمینه نیاز دارند'], kicker: ['Navigation & media', 'پیمایش و رسانه'], lede: ['Useful link text, image alternatives, and captions make content understandable everywhere.', 'متن لینک مفید، جایگزین تصویر و توضیح، محتوا را همه‌جا قابل فهم می‌کند.'], tags: ['a', 'img', 'figure', 'video'], notes: [['real destination', 'purposeful alt text', 'media + caption', 'native controls'], ['مقصد واقعی', 'متن جایگزین هدفمند', 'رسانه و توضیح', 'کنترل بومی']], code: `<a href="/projects.html">Explore my projects</a>\n<figure>\n  <img src="workshop.webp"\n       alt="Students reviewing HTML together"\n       width="720" height="480">\n  <figcaption>An HTML workshop in Tehran.</figcaption>\n</figure>` },
  { title: ['Structure Collections and Data', 'مجموعه‌ها و داده را ساختاربندی کنید'], kicker: ['Lists & tables', 'فهرست و جدول'], lede: ['Lists group items; tables connect data cells to explicit row and column headers.', 'فهرست‌ها آیتم‌ها را گروه می‌کنند؛ جدول سلول‌ها را به عنوان سطر و ستون وصل می‌کند.'], tags: ['ul', 'ol', 'dl', 'table'], notes: [['unordered set', 'ordered steps', 'term + definition', 'row/column data'], ['مجموعهٔ بی‌ترتیب', 'مراحل مرتب', 'واژه و تعریف', 'دادهٔ سطر و ستون']], code: `<table>\n  <caption>Course plan</caption>\n  <thead><tr><th scope="col">Topic</th><th scope="col">Time</th></tr></thead>\n  <tbody>\n    <tr><th scope="row">Semantics</th><td>45 min</td></tr>\n    <tr><th scope="row">Forms</th><td>60 min</td></tr>\n  </tbody>\n</table>` },
  { title: ['Forms Have Native Superpowers', 'فرم‌ها قدرت‌های بومی دارند'], kicker: ['Data collection', 'جمع‌آوری داده'], lede: ['Labels, input types, names, and constraints create an accessible form before JavaScript.', 'label، نوع input، نام و محدودیت‌ها پیش از JavaScript یک فرم دسترس‌پذیر می‌سازند.'], tags: ['form', 'label', 'input', 'button'], notes: [['submission boundary', 'control name', 'typed value', 'explicit action'], ['محدودهٔ ارسال', 'نام کنترل', 'مقدار نوع‌دار', 'عمل مشخص']], code: `<form action="/contact" method="post">\n  <label for="email">Email</label>\n  <input id="email" name="email" type="email" autocomplete="email" required>\n  <label for="message">Message</label>\n  <textarea id="message" name="message" minlength="20" required></textarea>\n  <button type="submit">Send</button>\n</form>` },
  { title: ['Landmarks Create Page Architecture', 'Landmarkها معماری صفحه را می‌سازند'], kicker: ['Semantic layout', 'چیدمان معنایی'], lede: ['Major regions make navigation faster for readers, search engines, and assistive technology.', 'بخش‌های اصلی پیمایش را برای خواننده، موتور جست‌وجو و فناوری کمکی سریع می‌کنند.'], tags: ['header', 'nav', 'main', 'footer'], notes: [['introduction', 'major links', 'unique content', 'closing info'], ['مقدمه', 'لینک‌های اصلی', 'محتوای یکتا', 'اطلاعات پایانی']], code: `<body>\n  <header><nav aria-label="Primary">...</nav></header>\n  <main id="main-content">\n    <article>\n      <h1>Project Atlas</h1>\n      <section aria-labelledby="features">...</section>\n    </article>\n    <aside aria-label="Related projects">...</aside>\n  </main>\n  <footer>...</footer>\n</body>` },
  { title: ['Native HTML Is Accessible by Default', 'HTML بومی به‌طور پیش‌فرض دسترس‌پذیر است'], kicker: ['Accessibility', 'دسترسی‌پذیری'], lede: ['Use the element whose built-in role and keyboard behavior match the job.', 'عنصری را به‌کار ببرید که نقش و رفتار صفحه‌کلید آن با کار موردنظر هماهنگ است.'], tags: ['button', 'a', 'label', 'details'], notes: [['runs an action', 'goes somewhere', 'names a field', 'disclosure widget'], ['اجرای عمل', 'رفتن به مقصد', 'نام فیلد', 'باز و بسته‌شونده']], code: `<a href="#main-content">Skip to content</a>\n<button type="button">Open menu</button>\n<button type="button" aria-label="Close dialog">×</button>\n<details>\n  <summary>Project requirements</summary>\n  <p>Valid, semantic HTML.</p>\n</details>` },
  { title: ['Debug the HTML the Browser Builds', 'HTML ساخته‌شده توسط مرورگر را دیباگ کنید'], kicker: ['Validation & quality', 'اعتبارسنجی و کیفیت'], lede: ['Validate syntax, inspect the DOM, review the outline, then test with keyboard and zoom.', 'سینتکس را اعتبارسنجی، DOM را بررسی، outline را مرور و با کیبورد و زوم آزمایش کنید.'], tags: ['validate', 'inspect', 'outline', 'test'], notes: [['syntax & nesting', 'computed DOM', 'headings & regions', 'keyboard & zoom'], ['سینتکس و تودرتویی', 'DOM نهایی', 'عنوان و بخش‌ها', 'کیبورد و زوم']], code: `<!-- Avoid invalid or inaccessible markup -->\n<p><div>Invalid nesting</div></p>\n<img src="team.jpg">\n<div onclick="openMenu()">Menu</div>\n\n<!-- Prefer -->\n<div><p>Valid nesting</p></div>\n<img src="team.jpg" alt="The product team" width="960" height="540">\n<button type="button">Menu</button>` },
  { title: ['Final Task: Portfolio, Pure HTML', 'تکلیف نهایی: پورتفولیو، فقط HTML'], kicker: ['HTML capstone', 'پروژهٔ نهایی HTML'], lede: ['Build a complete multi-section page. No CSS and no JavaScript—prove the structure works on its own.', 'یک صفحهٔ چندبخشی کامل بسازید؛ بدون CSS و JavaScript، ساختار باید به‌تنهایی کار کند.'], tags: ['document', 'landmarks', 'content', 'form'], notes: [['doctype + metadata', 'header/nav/main/footer', 'image/list/table', 'labels + validation'], ['doctype و metadata', 'بخش‌های اصلی', 'تصویر، لیست و جدول', 'label و validation']], task: true, code: `<!-- Deliverable: index.html -->\n<header><nav aria-label="Primary">...</nav></header>\n<main id="main-content">\n  <section id="about">...</section>\n  <section id="projects">...</section>\n  <section id="skills">...</section>\n  <section id="contact">\n    <form action="/contact" method="post">...</form>\n  </section>\n</main>\n<footer>...</footer>\n<!-- HTML only: no style, no script -->` },
]

function TagOutput({ tag, description, fa }) {
  const examples = {
    h1: <h3>Page title</h3>, h2: <h4>Section title</h4>, p: <p>A paragraph of readable content.</p>, strong: <p>This is <strong>important</strong>.</p>,
    a: <a href="#tag-output">Explore projects</a>, img: <div className="tag-output__image">image + alt</div>, figure: <figure><div className="tag-output__image">image</div><figcaption>Helpful caption</figcaption></figure>, video: <div className="tag-output__video">▶ video controls</div>,
    ul: <ul><li>HTML</li><li>CSS</li></ul>, ol: <ol><li>Plan</li><li>Build</li></ol>, dl: <dl><dt>HTML</dt><dd>Page meaning</dd></dl>, table: <table><tbody><tr><th>Topic</th><th>Time</th></tr><tr><td>HTML</td><td>45m</td></tr></tbody></table>,
    label: <label>Email <input placeholder="name@example.com" /></label>, input: <input placeholder="Type here…" />, button: <button type="button">Send</button>, form: <div className="tag-output__form"><label>Name</label><input /><button type="button">Submit</button></div>,
    header: <div className="tag-output__region">HEADER</div>, nav: <nav className="tag-output__region">Home · Work · Contact</nav>, main: <main className="tag-output__region">MAIN CONTENT</main>, footer: <div className="tag-output__region">FOOTER</div>, article: <article className="tag-output__region">Independent article</article>, section: <section className="tag-output__region">Themed section</section>, aside: <aside className="tag-output__region">Related content</aside>,
    details: <details open><summary>Requirements</summary><small>Valid HTML</small></details>,
  }
  const metadata = ['html', 'head', 'body', 'meta', 'title', 'link', 'base', 'document', 'landmarks', 'content', 'validate', 'inspect', 'outline', 'test']
  const output = examples[tag] || (metadata.includes(tag) ? <div className="tag-output__browser">
    <div className="tag-output__toolbar"><span><i /><i /><i /></span><small>document.html</small></div>
    <div className="tag-output__browser-body"><code>&lt;{tag}&gt;</code><strong>{tag}</strong><small>{description}</small></div>
  </div> : <div className="tag-output__region">&lt;{tag}&gt;</div>)
  return <div className="tag-output" id="tag-output" key={tag}>
    <small>{fa ? 'کاربرد' : 'USE CASE'}</small>
    <code>&lt;{tag}&gt;</code>
    <div className="tag-output__explanation">
      <strong>{fa ? 'چه زمانی استفاده می‌شود؟' : 'When should you use it?'}</strong>
      <p>{fa ? `وقتی به «${description}» در ساختار صفحه نیاز دارید، از تگ ${tag} استفاده کنید.` : `Use the ${tag} tag when the page needs ${description}. It gives this content a clear purpose in the document.`}</p>
    </div>
    <div className="tag-output__preview"><span>{fa ? 'خروجی' : 'OUTPUT'}</span>{output}</div>
  </div>
}

function tagSnippet(tag) {
  const snippets = {
    html: `<html lang="en">\n  <head>...</head>\n  <body>...</body>\n</html>`,
    head: `<head>\n  <title>My portfolio</title>\n  <meta name="description" content="Selected projects">\n</head>`,
    body: `<body>\n  <main>Visible page content</main>\n</body>`,
    main: `<main>\n  <h1>Page title</h1>\n  <p>The unique page content.</p>\n</main>`,
    meta: `<meta name="description" content="Selected web projects">`,
    title: `<title>Hosein — Portfolio</title>`,
    link: `<link rel="icon" href="/favicon.svg">`,
    base: `<base href="https://example.com/">`,
    h1: `<h1>Page title</h1>`,
    h2: `<h2>Section title</h2>`,
    p: `<p>A paragraph of readable content.</p>`,
    strong: `<p>This is <strong>important</strong>.</p>`,
    a: `<a href="/projects.html">Explore projects</a>`,
    img: `<img src="workshop.webp" alt="Students reviewing HTML together" width="720" height="480">`,
    figure: `<figure>\n  <img src="workshop.webp" alt="Students reviewing HTML together">\n  <figcaption>An HTML workshop.</figcaption>\n</figure>`,
    video: `<video src="lesson.mp4" controls>\n  Your browser does not support video.\n</video>`,
    ul: `<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>`,
    ol: `<ol>\n  <li>Plan</li>\n  <li>Build</li>\n</ol>`,
    dl: `<dl>\n  <dt>HTML</dt>\n  <dd>Page meaning</dd>\n</dl>`,
    table: `<table>\n  <tr><th>Topic</th><th>Time</th></tr>\n  <tr><td>HTML</td><td>45m</td></tr>\n</table>`,
    form: `<form action="/contact" method="post">\n  <label for="name">Name</label>\n  <input id="name" name="name">\n  <button type="submit">Submit</button>\n</form>`,
    label: `<label for="email">Email</label>\n<input id="email" type="email" placeholder="name@example.com">`,
    input: `<input name="message" placeholder="Type here…">`,
    button: `<button type="button">Send</button>`,
    header: `<header>\n  <h1>Portfolio</h1>\n</header>`,
    nav: `<nav aria-label="Primary">\n  <a href="/">Home</a>\n  <a href="/work">Work</a>\n</nav>`,
    footer: `<footer>Built with semantic HTML</footer>`,
    article: `<article>\n  <h2>Independent article</h2>\n</article>`,
    section: `<section>\n  <h2>Themed section</h2>\n</section>`,
    aside: `<aside aria-label="Related">Related content</aside>`,
    details: `<details open>\n  <summary>Requirements</summary>\n  <p>Valid HTML</p>\n</details>`,
    document: `<!doctype html>\n<html lang="en">\n  <head>...</head>\n  <body>...</body>\n</html>`,
    landmarks: `<header>...</header>\n<nav>...</nav>\n<main>...</main>\n<footer>...</footer>`,
    content: `<main>\n  <section>About</section>\n  <section>Projects</section>\n</main>`,
    validate: `<!-- Valid nesting -->\n<div><p>Valid content</p></div>`,
    inspect: `<div class="card">\n  <img src="team.jpg" alt="The product team">\n</div>`,
    outline: `<h1>Page topic</h1>\n<h2>First section</h2>\n<h2>Second section</h2>`,
    test: `<button type="button">Keyboard-accessible action</button>`,
  }
  return snippets[tag] || `<${tag}>Example content</${tag}>`
}

function contextualSnippet(tag) {
  const selected = tagSnippet(tag).replace(/^\n|\n$/g, '')
  const selectedLines = selected.split('\n')
  const indent = selectedLines.map(line => `  ${line}`).join('\n')
  const headTags = ['meta', 'title', 'link', 'base']

  if (headTags.includes(tag)) {
    const before = `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">`
    const after = `  <meta name="viewport" content="width=device-width">\n</head>\n<body>Page content</body>\n</html>`
    return { code: `${before}\n${indent}\n${after}`, lines: selectedLines.map((_, i) => 5 + i) }
  }
  if (tag === 'html' || tag === 'document') {
    return { code: `<!-- Browser reads the document from top to bottom -->\n${selected}\n<!-- Nothing sits outside the html root -->`, lines: selectedLines.map((_, i) => 2 + i) }
  }
  if (tag === 'head' || tag === 'body') {
    const other = tag === 'head' ? `  <body>Visible page content</body>` : `  <head><title>Portfolio</title></head>`
    const code = `<html lang="en">\n${tag === 'head' ? indent : other}\n${tag === 'body' ? indent : other}\n</html>`
    return { code, lines: selectedLines.map((_, i) => (tag === 'head' ? 2 : 3) + i) }
  }
  if (tag === 'main' || tag === 'landmarks') {
    const code = `<body>\n  <header>Site header</header>\n${indent}\n  <footer>Site footer</footer>\n</body>`
    return { code, lines: selectedLines.map((_, i) => 3 + i) }
  }
  const code = `<main>\n  <p>Content before the selected element.</p>\n${indent}\n  <p>Content after the selected element.</p>\n</main>`
  return { code, lines: selectedLines.map((_, i) => 3 + i) }
}

function HtmlLesson({ index }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const lesson = lessons[index]
  const [selected, setSelected] = useState(0)
  const selectedTag = lesson.tags[selected]
  const { code: syncedCode, lines: highlightedLines } = contextualSnippet(selectedTag)
  return <div className={`slide html-act ${lesson.task ? 'html-act--task' : ''}`}>
    <p className="kicker">{lesson.kicker[fa ? 1 : 0]}</p>
    <h1 className="slide-title">{lesson.title[fa ? 1 : 0]}</h1>
    <p className="lede">{lesson.lede[fa ? 1 : 0]}</p>
    <div className="html-act__grid">
      <div className="tag-visual" aria-label={fa ? 'نمایش متحرک ساختار تگ‌ها' : 'Animated tag structure'}>
        <div className="tag-visual__root">&lt;{lesson.tags[0]}&gt;</div>
        <div className="tag-visual__line" />
        <div className="tag-visual__content">
          <div className="tag-visual__nodes">
            {lesson.tags.map((tag, i) => <button type="button" className={`tag-node ${selected === i ? 'tag-node--active' : ''}`} style={{ '--i': i }} onClick={() => setSelected(i)} key={tag}>
              <code>&lt;{tag}&gt;</code><span>{lesson.notes[fa ? 1 : 0][i]}</span>
            </button>)}
          </div>
          <TagOutput tag={selectedTag} description={lesson.notes[fa ? 1 : 0][selected]} fa={fa} />
        </div>
      </div>
      <CodeBlock lang="html" label={`${lesson.task ? 'index.html · final task' : 'HTML'} · <${selectedTag}>`} code={syncedCode} highlightLines={highlightedLines} />
    </div>
    {lesson.task && <div className="html-task"><strong>{fa ? 'معیار تحویل:' : 'Definition of done:'}</strong> {fa ? 'HTML معتبر، outline منطقی، قابل استفاده با کیبورد، بدون style و script.' : 'valid HTML, logical outline, keyboard usable, with no style or script.'}</div>}
  </div>
}

export const HtmlSlide1 = () => <HtmlLesson index={0} />
export const HtmlSlide2 = () => <HtmlLesson index={1} />
export const HtmlSlide3 = () => <HtmlLesson index={2} />
export const HtmlSlide4 = () => <HtmlLesson index={3} />
export const HtmlSlide5 = () => <HtmlLesson index={4} />
export const HtmlSlide6 = () => <HtmlLesson index={5} />
export const HtmlSlide7 = () => <HtmlLesson index={6} />
export const HtmlSlide8 = () => <HtmlLesson index={7} />
export const HtmlSlide9 = () => <HtmlLesson index={8} />
export const HtmlSlide10 = () => <HtmlLesson index={9} />
