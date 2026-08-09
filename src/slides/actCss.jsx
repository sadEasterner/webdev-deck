import { useMemo, useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'

const lessons = [
  { title: ['Selectors Target the Right Elements', 'Selectorها عنصر درست را هدف می‌گیرند'], kicker: ['CSS foundations · selectors & cascade', 'پایهٔ CSS · selector و cascade'], lede: ['Choose a selector and watch specificity decide which declaration wins.', 'یک selector انتخاب کنید و ببینید specificity چگونه قانون برنده را تعیین می‌کند.'], controls: [['selector', ['element', '.card', '#featured']]], defaults: ['.card'], props: ['selector', 'specificity', 'color'], type: 'selector' },
  { title: ['Every Element Is a Box', 'هر عنصر یک جعبه است'], kicker: ['The box model', 'مدل جعبه'], lede: ['Adjust content, padding, border, and margin to see the space each layer owns.', 'content، padding، border و margin را تغییر دهید تا فضای هر لایه را ببینید.'], controls: [['padding', ['8px', '20px', '36px']], ['border', ['1px', '6px', '12px']], ['margin', ['0px', '16px', '32px']]], defaults: ['20px', '6px', '16px'], props: ['box-sizing', 'padding', 'border', 'margin'], type: 'box' },
  { title: ['Display Changes Participation in Layout', 'display نقش عنصر در چیدمان را عوض می‌کند'], kicker: ['Flow & visibility', 'جریان و نمایش'], lede: ['Compare block, inline, inline-block, and none using the same elements.', 'block، inline، inline-block و none را با عنصرهای یکسان مقایسه کنید.'], controls: [['display', ['block', 'inline', 'inline-block', 'none']]], defaults: ['block'], props: ['display', 'width', 'height'], type: 'display' },
  { title: ['Flexbox Aligns Items on One Axis', 'Flexbox آیتم‌ها را روی یک محور می‌چیند'], kicker: ['Flexible layout', 'چیدمان انعطاف‌پذیر'], lede: ['Change direction, distribution, and alignment in a live flex container.', 'جهت، توزیع و ترازبندی را در یک flex container زنده تغییر دهید.'], controls: [['flex-direction', ['row', 'column']], ['justify-content', ['flex-start', 'center', 'space-between']], ['align-items', ['stretch', 'center', 'flex-end']]], defaults: ['row', 'space-between', 'center'], props: ['display', 'flex-direction', 'justify-content', 'align-items', 'gap'], type: 'flex' },
  { title: ['Grid Controls Rows and Columns', 'Grid سطر و ستون را کنترل می‌کند'], kicker: ['Two-dimensional layout', 'چیدمان دوبعدی'], lede: ['Create responsive tracks, change the gap, and let items flow into the grid.', 'ستون‌های واکنش‌گرا بسازید، gap را عوض کنید و جریان آیتم‌ها را ببینید.'], controls: [['columns', ['2', '3', '4']], ['gap', ['4px', '12px', '24px']]], defaults: ['3', '12px'], props: ['display', 'grid-template-columns', 'gap'], type: 'grid' },
  { title: ['Typography Creates Readable Rhythm', 'تایپوگرافی ریتم خوانا می‌سازد'], kicker: ['Type & text', 'متن و تایپ'], lede: ['Tune size, line height, weight, and alignment as one readable system.', 'اندازه، ارتفاع خط، وزن و تراز را به‌عنوان یک سیستم خوانا تنظیم کنید.'], controls: [['font-size', ['14px', '18px', '24px']], ['line-height', ['1.2', '1.6', '2']], ['text-align', ['left', 'center', 'right']]], defaults: ['18px', '1.6', 'left'], props: ['font-family', 'font-size', 'font-weight', 'line-height', 'text-align'], type: 'type' },
  { title: ['Color and Surfaces Create Hierarchy', 'رنگ و سطح، سلسله‌مراتب می‌سازند'], kicker: ['Visual design properties', 'ویژگی‌های طراحی بصری'], lede: ['Combine color, background, radius, border, and shadow without changing the HTML.', 'color، background، radius، border و shadow را بدون تغییر HTML ترکیب کنید.'], controls: [['background-color', ['#ede9fe', '#cffafe', '#ffedd5']], ['color', ['#172554', '#0f766e', '#9a3412']], ['border-radius', ['0px', '12px', '28px']], ['box-shadow', ['none', 'soft', 'strong']]], defaults: ['#ede9fe', '#172554', '12px', 'soft'], props: ['color', 'background-color', 'border', 'border-radius', 'box-shadow'], type: 'surface' },
  { title: ['Positioning Changes the Reference Point', 'position نقطهٔ مرجع را تغییر می‌دهد'], kicker: ['Position & stacking', 'موقعیت و لایه‌بندی'], lede: ['Move a badge with normal flow, relative offsets, absolute positioning, and z-index.', 'یک badge را با جریان عادی، offset نسبی، موقعیت absolute و z-index جابه‌جا کنید.'], controls: [['position', ['static', 'relative', 'absolute']], ['z-index', ['0', '1', '10']]], defaults: ['absolute', '10'], props: ['position', 'inset', 'z-index', 'overflow'], type: 'position' },
  { title: ['Responsive CSS Adapts to Available Space', 'CSS واکنش‌گرا با فضای موجود سازگار می‌شود'], kicker: ['Sizing & media queries', 'اندازه و media query'], lede: ['Resize the simulated viewport and watch fluid sizing meet a breakpoint.', 'viewport شبیه‌سازی‌شده را تغییر دهید و برخورد اندازهٔ سیال با breakpoint را ببینید.'], controls: [['viewport', ['360px', '560px', '760px']], ['card width', ['100%', '80%', '60%']]], defaults: ['560px', '80%'], props: ['width', 'max-width', 'min()', '@media'], type: 'responsive' },
  { title: ['Final Task: Style the HTML Portfolio', 'تکلیف نهایی: پورتفولیوی HTML را استایل دهید'], kicker: ['CSS capstone · interactive system', 'پروژهٔ نهایی CSS · سیستم تعاملی'], lede: ['Turn the pure-HTML project into a responsive design using a small, reusable property system.', 'پروژهٔ HTML خالص را با یک سیستم کوچک و قابل‌استفادهٔ مجدد به طراحی واکنش‌گرا تبدیل کنید.'], controls: [['layout', ['stack', 'split', 'grid']], ['density', ['compact', 'comfortable']], ['background-color', ['#ede9fe', '#cffafe', '#ffedd5']], ['color', ['#4c1d95', '#155e75', '#9a3412']]], defaults: ['grid', 'comfortable', '#cffafe', '#155e75'], props: ['background-color', 'color', 'box-sizing', 'flex/grid', 'clamp()', '@media', ':focus-visible'], type: 'capstone', task: true },
]

const accentForBackground = { '#ede9fe': '#8b5cf6', '#cffafe': '#0891b2', '#ffedd5': '#ea580c' }

function Preview({ type, values }) {
  if (type === 'selector') return <div className="css-selector-demo"><p>p</p><p className={values[0] !== 'element' ? 'is-selected' : ''}>.card</p><p id="featured" className={values[0] === '#featured' ? 'is-selected' : ''}>#featured</p><strong>{values[0]} wins</strong></div>
  if (type === 'box') return <div className="css-box-margin" style={{ padding: values[2] }}><span>margin</span><div className="css-box-border" style={{ borderWidth: values[1] }}><span>border</span><div className="css-box-padding" style={{ padding: values[0] }}><span>padding</span><strong>content</strong></div></div></div>
  if (type === 'display') return <div className="css-display-visual">
    <div className="css-display-visual__label"><code>display: {values[0]}</code><span>parent box</span></div>
    <div className={`css-flow-demo is-${values[0]}`}>
      <span className="css-flow-box">before</span>
      {values[0] === 'none'
        ? <span className="css-flow-box css-flow-box--removed">target removed from layout</span>
        : <b className="css-flow-box css-flow-box--target">target</b>}
      <span className="css-flow-box">after</span>
    </div>
    <div className="css-display-legend"><i /><span>Every outline represents an element box</span></div>
  </div>
  if (type === 'flex') return <div className="css-flex-demo" style={{ flexDirection: values[0], justifyContent: values[1], alignItems: values[2] }}>{[1, 2, 3].map(n => <i key={n}>{n}</i>)}</div>
  if (type === 'grid') return <div className="css-grid-demo" style={{ gridTemplateColumns: `repeat(${values[0]}, 1fr)`, gap: values[1] }}>{[1, 2, 3, 4, 5, 6].map(n => <i key={n}>{n}</i>)}</div>
  if (type === 'type') return <div className="css-type-demo" style={{ fontSize: values[0], lineHeight: values[1], textAlign: values[2] }}><h3>Readable CSS</h3><p>Typography turns separate lines into a comfortable reading experience.</p></div>
  if (type === 'surface') { const accent = accentForBackground[values[0]]; const shadow = values[3] === 'none' ? 'none' : values[3] === 'soft' ? `0 12px 30px ${accent}33` : `0 20px 45px ${accent}66`; return <div className="css-surface-demo" style={{ '--demo-accent': accent, backgroundColor: values[0], color: values[1], borderRadius: values[2], boxShadow: shadow }}><small>Featured</small><h3>Project Atlas</h3><p>A polished surface from a few focused properties.</p><button type="button">View project</button></div> }
  if (type === 'position') return <div className="css-position-demo"><div className="css-position-card">Project card<span style={{ position: values[0], zIndex: values[1] }}>NEW</span></div><i>reference container</i></div>
  if (type === 'responsive') { const pixels = parseInt(values[0]); const narrow = pixels < 600; const scale = pixels >= 760 ? 0.56 : pixels >= 560 ? 0.72 : 0.92; return <div className="css-viewport" style={{ width: values[0], '--viewport-scale': scale }}><span>{values[0]} · {Math.round(scale * 100)}% zoom</span><div className={narrow ? 'is-narrow' : ''} style={{ width: values[1] }}><i>HS</i><section><strong>Responsive card</strong><small>{narrow ? 'stacked below 600px' : 'row above 600px'}</small></section></div></div> }
  const accent = accentForBackground[values[2]]; return <div className={`css-capstone-demo is-${values[0]} is-${values[1]}`} style={{ '--demo-accent': accent, backgroundColor: values[2], color: values[3] }}><header>Portfolio</header><main><section>About</section><section>Projects</section><section>Contact</section></main><footer>Built with HTML + CSS</footer></div>
}

function CssLesson({ index }) {
  const lesson = lessons[index]
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [values, setValues] = useState(lesson.defaults)
  const declarations = useMemo(() => lesson.controls.map(([name], i) => `  ${name}: ${values[i]};`).join('\n'), [lesson, values])
  const code = `.demo {\n${declarations}\n}`
  return <div className={`slide css-act ${lesson.task ? 'css-act--task' : ''}`}>
    <p className="kicker">{lesson.kicker[fa ? 1 : 0]}</p><h1 className="slide-title">{lesson.title[fa ? 1 : 0]}</h1><p className="lede">{lesson.lede[fa ? 1 : 0]}</p>
    <div className="css-lab interactive">
      <div className={`css-lab__stage css-lab__stage--${lesson.type}`}><Preview type={lesson.type} values={values} /></div>
      <div className="css-lab__panel">
        <div className="css-controls">{lesson.controls.map(([name, options], controlIndex) => <fieldset key={name}><legend>{name}</legend><div>{options.map(option => <button type="button" className={values[controlIndex] === option ? 'is-active' : ''} onClick={() => setValues(current => current.map((value, i) => i === controlIndex ? option : value))} key={option}>{option}</button>)}</div></fieldset>)}</div>
        <CodeBlock lang="css" code={code} />
      </div>
    </div>
    <div className="css-property-strip">{lesson.props.map(prop => <code key={prop}>{prop}</code>)}</div>
    {lesson.task && <div className="css-task-rule"><strong>{fa ? 'معیار تحویل:' : 'Definition of done:'}</strong> {fa ? 'واکنش‌گرا، خوانا، قابل استفاده با کیبورد و بدون تغییر HTML معنایی.' : 'responsive, readable, keyboard-friendly, and keeps the semantic HTML unchanged.'}</div>}
  </div>
}

export const CssSlide1 = () => <CssLesson index={0} />
export const CssSlide2 = () => <CssLesson index={1} />
export const CssSlide3 = () => <CssLesson index={2} />
export const CssSlide4 = () => <CssLesson index={3} />
export const CssSlide5 = () => <CssLesson index={4} />
export const CssSlide6 = () => <CssLesson index={5} />
export const CssSlide7 = () => <CssLesson index={6} />
export const CssSlide8 = () => <CssLesson index={7} />
export const CssSlide9 = () => <CssLesson index={8} />
export const CssSlide10 = () => <CssLesson index={9} />
