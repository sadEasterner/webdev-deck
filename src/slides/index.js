import * as Act1 from './act1'
import * as Act2 from './act2'
import * as Html from './actHtml'
import * as Css from './actCss'
import * as Programming from './actProgramming'
import * as JsFoundations from './act3'
import * as JsAdvanced from './act4'
import * as JsFront from './actJsFrontend'
import * as Sql from './actSql'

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
]
