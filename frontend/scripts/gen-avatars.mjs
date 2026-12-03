// 构建期生成类型形象（DiceBear，MIT）。运行：node scripts/gen-avatars.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { createAvatar } from '@dicebear/core'
import { shapes } from '@dicebear/collection'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outDir = join(__dirname, '../src/static/avatars')
mkdirSync(outDir, { recursive: true })

const MBTI16 = [
  'INTJ', 'INTP', 'ENTJ', 'ENTP', 'INFJ', 'INFP', 'ENFJ', 'ENFP',
  'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ', 'ISTP', 'ISFP', 'ESTP', 'ESFP'
]
const generic = Array.from({ length: 8 }, (_, i) => `g${i}`)
const names = [...MBTI16, ...generic]

let n = 0
for (const name of names) {
  const svg = createAvatar(shapes, {
    seed: name,
    size: 240,
    radius: 30,
    backgroundColor: ['16161d', '1e1e28', '241f33']
  }).toString()
  writeFileSync(join(outDir, `${name}.svg`), svg, 'utf8')
  n++
}
console.log('generated avatars:', n, '->', outDir)
