import { slides as m0 } from './m0'
import { slides as m1 } from './m1'
import { slides as m2 } from './m2'
import { slides as m3 } from './m3'
import { slides as m4 } from './m4'
import { slides as m5 } from './m5'
import { slides as m6 } from './m6'
import { slides as m7 } from './m7'
import { slides as m8 } from './m8'
import { slides as m9 } from './m9'
import { slides as m10 } from './m10'
import { slides as m11 } from './m11'
import { slides as m12 } from './m12'

const builders = [m0, m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12]

export const slides = []
let nextId = 1
for (const build of builders) {
  const group = build(nextId)
  slides.push(...group)
  nextId += group.length
}
