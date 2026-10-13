// CS50 Web Programming deck — reuses existing act components in CS50W lecture order,
// then adds new acts for Git, Testing/CI/CD, Scalability/Security, and project homeworks.
import * as Act1 from './act1'
import * as Act2 from './act2'
import * as Html from './actHtml'
import * as Css from './actCss'
import * as Programming from './actProgramming'
import * as JsFoundations from './act3'
import * as JsAdvanced from './act4'
import * as JsFront from './actJsFrontend'
import * as Sql from './actSql'
import * as React1 from './actReact1'
import * as React2 from './actReact2'
import * as React3 from './actReact3'
import * as React4 from './actReact4'
import * as React5 from './actReact5'
import * as Django1 from './actDjango1'
import * as Django2 from './actDjango2'
import * as Django3 from './actDjango3'
import * as Django4 from './actDjango4'
import * as Django5 from './actDjango5'
import * as Git from './actGit'
import * as Testing from './actTesting'
import * as ScaleSec from './actScaleSec'
import * as Projects from './actCs50Projects'
import { topic } from './actCs50Topics'

const group = (start, count, act, actNameKey, titlePrefix, titleStart, componentPrefix, componentStart, source) =>
  Array.from({ length: count }, (_, offset) => ({
    id: start + offset,
    act,
    actNameKey,
    titlePath: `${titlePrefix}${titleStart + offset}.title`,
    Component: source[`${componentPrefix}${componentStart + offset}`],
  }))

// CS50W week ordering:
// Intro → HTML,CSS → Git → Python → Django → SQL → JavaScript → UI/React → Testing → Scalability/Security
// + Project homework pairs after relevant weeks

let id = 1
const cs50Slides = []

function push(count, act, actNameKey, titlePrefix, titleStart, componentPrefix, componentStart, source) {
  const group_ = group(id, count, act, actNameKey, titlePrefix, titleStart, componentPrefix, componentStart, source)
  cs50Slides.push(...group_)
  id += count
}

// W0 Intro — Act I: From Computer to Website
push(10, 'I', 'cs50act1Name', 's', 1, 'Slide', 1, Act1)

// W1 HTML & CSS — Acts II, III, IV
push(10, 'II', 'cs50act2Name', 's', 11, 'Slide', 11, Act2)
push(10, 'III', 'cs50act3Name', 'h', 1, 'HtmlSlide', 1, Html)
push(10, 'IV', 'cs50act4Name', 'c', 1, 'CssSlide', 1, Css)

// Project 0 homework — Search
push(2, 'V', 'cs50proj0Name', 'proj0', 1, 'Proj0Slide', 1, Projects)

// W2 Git — New act
push(10, 'VI', 'cs50act6Name', 'git', 1, 'GitSlide', 1, Git)

// W3 Python — Act V: Programming Language Fundamentals
push(10, 'VII', 'cs50act7Name', 'p', 1, 'ProgrammingSlide', 1, Programming)

// W4 Django — Acts XV–XIX
push(10, 'VIII', 'cs50act8Name', 'dj', 1, 'DjangoSlide', 1, Django1)
push(10, 'IX', 'cs50act9Name', 'dj', 11, 'DjangoSlide', 11, Django2)

// Project 1 homework — Wiki
push(2, 'X', 'cs50proj1Name', 'proj1', 1, 'Proj1Slide', 1, Projects)

// W5 SQL, Models, Migrations — Act IX + Django2 models section
push(10, 'XI', 'cs50act11Name', 'sql', 1, 'SqlSlide', 1, Sql)
push(10, 'XII', 'cs50act12Name', 'dj', 21, 'DjangoSlide', 21, Django3)

// Project 2 homework — Commerce
push(2, 'XIII', 'cs50proj2Name', 'proj2', 1, 'Proj2Slide', 1, Projects)

// W6 JavaScript — Acts VI, VII, VIII
push(10, 'XIV', 'cs50act14Name', 's', 21, 'Slide', 21, JsFoundations)
push(10, 'XV', 'cs50act15Name', 's', 31, 'Slide', 31, JsAdvanced)
push(10, 'XVI', 'cs50act16Name', 'jf', 1, 'JsFrontSlide', 1, JsFront)

// Project 3 homework — Mail
push(2, 'XVII', 'cs50proj3Name', 'proj3', 1, 'Proj3Slide', 1, Projects)

// W7 User Interfaces — Acts X–XIV (React)
push(10, 'XVIII', 'cs50act18Name', 'rx', 1, 'ReactSlide', 1, React1)
push(10, 'XIX', 'cs50act19Name', 'rx', 11, 'ReactSlide', 11, React2)
push(10, 'XX', 'cs50act20Name', 'rx', 21, 'ReactSlide', 21, React3)
push(10, 'XXI', 'cs50act21Name', 'rx', 31, 'ReactSlide', 31, React4)
push(10, 'XXII', 'cs50act22Name', 'rx', 41, 'ReactSlide', 41, React5)

// Project 4 homework — Network
push(2, 'XXIII', 'cs50proj4Name', 'proj4', 1, 'Proj4Slide', 1, Projects)

// From here on the deck is organised by topic category → sub-category.
// Each sub-category has its own actNameKey so the footer shows "Category — Sub-category".
function add(act, actNameKey, items) {
  for (const item of items) {
    cs50Slides.push({ id, act, actNameKey, ...item })
    id += 1
  }
}

const ref = (titlePath, Component) => ({ titlePath, Component })
const dj = (n) => ref(`dj${n}.title`, n <= 40 ? Django4[`DjangoSlide${n}`] : Django5[`DjangoSlide${n}`])
const test = (n) => ref(`test${n}.title`, Testing[`TestSlide${n}`])
const sec = (n) => ref(`sec${n}.title`, ScaleSec[`SecSlide${n}`])

// Category: API with DRF
add('XXIV', 'cs50ApiSerializers', [dj(31), dj(32), dj(33)])
add('XXIV', 'cs50ApiEndpoints', [dj(34), dj(35), dj(36), dj(37), dj(46)])
add('XXIV', 'cs50ApiFrontend', [dj(38), dj(48)])
add('XXIV', 'cs50ApiPractice', [dj(40)])

// Category: Authentication & Authorization
add('XXV', 'cs50AuthConcepts', [topic('authnz'), topic('hashing')])
add('XXV', 'cs50AuthMethods', [dj(41), dj(43), topic('jwt'), topic('oauth'), dj(42), dj(47)])
add('XXV', 'cs50AuthAuthorization', [dj(39), dj(44), topic('groups'), topic('objperm')])
add('XXV', 'cs50AuthSecurity', [dj(45), sec(4), sec(5), sec(6), sec(10)])
add('XXV', 'cs50AuthPractice', [dj(49), dj(50)])

// Category: Testing
add('XXVI', 'cs50TestConcepts', [test(1), test(9)])
add('XXVI', 'cs50TestWriting', [test(2), test(3), test(4), topic('apitest')])
add('XXVI', 'cs50TestBrowser', [test(5)])
add('XXVI', 'cs50TestCoverage', [test(8)])
add('XXVI', 'cs50TestPractice', [test(10)])

// Category: CI/CD
add('XXVII', 'cs50CiConcepts', [test(6), topic('pipeline')])
add('XXVII', 'cs50CiActions', [test(7), topic('ghsecrets'), topic('branchprot')])
add('XXVII', 'cs50CiDeploy', [topic('cd')])
add('XXVII', 'cs50CiPractice', [topic('ciactivity')])

// Category: Deployment
add('XXVIII', 'cs50DeployConfig', [sec(8), topic('prodsettings')])
add('XXVIII', 'cs50DeployContainers', [sec(9), topic('compose')])
add('XXVIII', 'cs50DeployServing', [topic('gunicorn'), sec(7)])
add('XXVIII', 'cs50DeployHosting', [topic('host')])
add('XXVIII', 'cs50DeployScaling', [sec(1), sec(2), sec(3)])

// Category: Tools
add('XXIX', 'cs50ToolsEditor', [topic('vscode'), topic('devtools')])
add('XXIX', 'cs50ToolsQuality', [topic('linters'), topic('precommit')])
add('XXIX', 'cs50ToolsApi', [topic('apiclients')])
add('XXIX', 'cs50ToolsDebug', [topic('debugtoolbar')])
add('XXIX', 'cs50ToolsDeps', [topic('deps')])

// Final Project homework — Capstone
add('XXX', 'cs50finalName', [
  ref('final501.title', Projects.FinalSlide1),
  ref('final502.title', Projects.FinalSlide2),
])

export const slides = cs50Slides
