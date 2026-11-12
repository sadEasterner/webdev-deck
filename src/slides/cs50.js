// CS50 Web Programming deck — 8 teaching sessions.
// Every session ends with a submit / practice section for that session only.
import * as Act1 from './act1'
import * as Act2 from './act2'
import * as Html from './actHtml'
import * as Css from './actCss'
import * as Programming from './actProgramming'
import * as JsFoundations from './act3'
import * as JsAdvanced from './act4'
import * as JsFront from './actJsFrontend'
import * as Sql from './actSql'
import * as Django3 from './actDjango3'
import { djangoSlides } from './cs50Django'
import * as Git from './actGit'
import * as Testing from './actTesting'
import * as ScaleSec from './actScaleSec'
import { topic } from './actCs50Topics'
import { ciTopic } from './actTesting'
import { sessionWalks } from './cs50ProjectWalk'
import { slides as capstoneWalk } from './actCs50Final'

const group = (start, count, act, actNameKey, titlePrefix, titleStart, componentPrefix, componentStart, source) =>
  Array.from({ length: count }, (_, offset) => ({
    id: start + offset,
    act,
    actNameKey,
    titlePath: `${titlePrefix}${titleStart + offset}.title`,
    Component: source[`${componentPrefix}${componentStart + offset}`],
  }))

let id = 1
const cs50Slides = []

function push(count, act, actNameKey, titlePrefix, titleStart, componentPrefix, componentStart, source) {
  const group_ = group(id, count, act, actNameKey, titlePrefix, titleStart, componentPrefix, componentStart, source)
  cs50Slides.push(...group_)
  id += count
}

function add(act, actNameKey, items) {
  for (const item of items) {
    cs50Slides.push({ id, act, actNameKey, ...item })
    id += 1
  }
}

const ref = (titlePath, Component) => ({ titlePath, Component })
const test = (n) => ref(`test${n}.title`, Testing[`TestSlide${n}`])
const sec = (n) => ref(`sec${n}.title`, ScaleSec[`SecSlide${n}`])

// ── Session 1 — Intro, HTML, CSS and Git → Submit Search ───────────────────────
push(10, '1', 'cs50S1Name', 's', 1, 'Slide', 1, Act1)
push(10, '1', 'cs50S1Name', 's', 11, 'Slide', 11, Act2)
push(10, '1', 'cs50S1Name', 'h', 1, 'HtmlSlide', 1, Html)
push(10, '1', 'cs50S1Name', 'c', 1, 'CssSlide', 1, Css)
push(10, '1', 'cs50S1Name', 'git', 1, 'GitSlide', 1, Git)
add('1', 'cs50S1Submit', sessionWalks[1])

// ── Session 2 — Python → Practice: notebooks + push ────────────────────────────
add('2', 'cs50S2Setup', [topic('jupyInstall'), topic('jupyClone'), topic('jupyBasics')])
add('2', 'cs50S2Name', [topic('bootcampMap')])
push(10, '2', 'cs50S2Name', 'p', 1, 'ProgrammingSlide', 1, Programming)
add('2', 'cs50S2Submit', sessionWalks[2])

// ── Session 3 — Django (library-course style, encyclopedia example) → Wiki ──
add('3', 'cs50S3Name', djangoSlides)
add('3', 'cs50S3Submit', sessionWalks[3])

// ── Session 4 — SQL → Submit Commerce ──────────────────────────────────────────
push(10, '4', 'cs50S4Name', 'sql', 1, 'SqlSlide', 1, Sql)
push(10, '4', 'cs50S4Name', 'dj', 21, 'DjangoSlide', 21, Django3)
add('4', 'cs50S4Submit', sessionWalks[4])

// ── Session 5 — JavaScript → Submit Mail ───────────────────────────────────────
push(10, '5', 'cs50S5Name', 's', 21, 'Slide', 21, JsFoundations)
push(10, '5', 'cs50S5Name', 's', 31, 'Slide', 31, JsAdvanced)
push(10, '5', 'cs50S5Name', 'jf', 1, 'JsFrontSlide', 1, JsFront)
add('5', 'cs50S5Submit', sessionWalks[5])

// ── Session 6 — User Interfaces → Practice: Mini SPA from this session ─────────
add('6', 'cs50S6Name', [
  topic('spa'),
  topic('historyApi'),
  topic('scrollEvents'),
  topic('infiniteScroll'),
  topic('cssAnim'),
  topic('animateIn'),
  topic('uiPatterns'),
  topic('uiActivity'),
])
add('6', 'cs50S6Submit', sessionWalks[6])

// ── Session 7 — Testing & CI/CD → Submit Network ───────────────────────────────
add('7', 'cs50S7Name', [
  test(1), test(2), test(3), test(4), test(5),
  test(6), test(7), test(8), test(9), test(10),
  ciTopic('pipeline'),
  ciTopic('ghsecrets'),
  ciTopic('branchprot'),
  ciTopic('cd'),
  ciTopic('ciactivity'),
])
add('7', 'cs50S7Submit', sessionWalks[7])

// ── Session 8 — Scalability & Security → Submit Capstone ───────────────────────
add('8', 'cs50S8Name', [
  sec(1), sec(2), sec(3), sec(4), sec(5),
  sec(6), sec(7), sec(8), sec(9), sec(10),
])
add(
  '8',
  'cs50S8Submit',
  capstoneWalk.map(({ titleEn, titleFa, Component }) => ({ titleEn, titleFa, Component })),
)

export const slides = cs50Slides
