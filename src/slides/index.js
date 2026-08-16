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

const group = (start, count, act, actNameKey, titlePrefix, titleStart, componentPrefix, componentStart, source) =>
  Array.from({ length: count }, (_, offset) => ({
    id: start + offset,
    act,
    actNameKey,
    titlePath: `${titlePrefix}${titleStart + offset}.title`,
    Component: source[`${componentPrefix}${componentStart + offset}`],
  }))

export const slides = [
  ...group(1, 10, 'I', 'act1Name', 's', 1, 'Slide', 1, Act1),
  ...group(11, 10, 'II', 'act2Name', 's', 11, 'Slide', 11, Act2),
  ...group(21, 10, 'III', 'act3Name', 'h', 1, 'HtmlSlide', 1, Html),
  ...group(31, 10, 'IV', 'act4Name', 'c', 1, 'CssSlide', 1, Css),
  ...group(41, 10, 'V', 'act5Name', 'p', 1, 'ProgrammingSlide', 1, Programming),
  ...group(51, 10, 'VI', 'act6Name', 's', 21, 'Slide', 21, JsFoundations),
  ...group(61, 10, 'VII', 'act7Name', 's', 31, 'Slide', 31, JsAdvanced),
  ...group(71, 10, 'VIII', 'act8Name', 'jf', 1, 'JsFrontSlide', 1, JsFront),
  ...group(81, 10, 'IX', 'act9Name', 'sql', 1, 'SqlSlide', 1, Sql),
  ...group(91, 10, 'X', 'act10Name', 'rx', 1, 'ReactSlide', 1, React1),
  ...group(101, 10, 'XI', 'act11Name', 'rx', 11, 'ReactSlide', 11, React2),
  ...group(111, 10, 'XII', 'act12Name', 'rx', 21, 'ReactSlide', 21, React3),
  ...group(121, 10, 'XIII', 'act13Name', 'rx', 31, 'ReactSlide', 31, React4),
  ...group(131, 10, 'XIV', 'act14Name', 'rx', 41, 'ReactSlide', 41, React5),
  ...group(141, 10, 'XV', 'act15Name', 'dj', 1, 'DjangoSlide', 1, Django1),
  ...group(151, 10, 'XVI', 'act16Name', 'dj', 11, 'DjangoSlide', 11, Django2),
  ...group(161, 10, 'XVII', 'act17Name', 'dj', 21, 'DjangoSlide', 21, Django3),
  ...group(171, 10, 'XVIII', 'act18Name', 'dj', 31, 'DjangoSlide', 31, Django4),
  ...group(181, 10, 'XIX', 'act19Name', 'dj', 41, 'DjangoSlide', 41, Django5),
]
