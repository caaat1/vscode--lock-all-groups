import { readFile, writeFile } from 'node:fs/promises'

import { Resvg } from '@resvg/resvg-js'

const svg = await readFile('icon/extension.svg', 'utf8')
const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: 256 } })
await writeFile('icon/extension.png', resvg.render().asPng())
