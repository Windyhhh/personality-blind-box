#!/usr/bin/env node
/**
 * 常模搬运校验（一次性/本地工具，依赖 .reference 参考仓库）
 *
 * 把 src/modules/answer/norm/ipip-neo.norm.data.ts 里的 8 张 NS 表
 * 与参考实现 .reference/five-factor-e/ipipneo/norm.py 的原文逐位比对。
 *
 * 用法：node ops/verify-norms.mjs
 * 退出码：0 全部一致；1 有差异或文件缺失
 */
import { readFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const PY = resolve(HERE, '../../.reference/five-factor-e/ipipneo/norm.py')
const TS = resolve(HERE, '../src/modules/answer/norm/ipip-neo.norm.data.ts')

function die(msg) {
  console.error(`❌ ${msg}`)
  process.exit(1)
}

if (!existsSync(PY)) die(`参考实现不存在：${PY}\n   需先克隆 NeuroQuestAi/five-factor-e 到 .reference/`)
if (!existsSync(TS)) die(`常模数据文件不存在：${TS}`)

/** 从文本中按 `id` → 数字数组 的形式抽取 ns 块 */
function extractTables(text, idPattern, nsPattern) {
  const tables = new Map()
  const idRe = new RegExp(idPattern, 'g')
  let m
  while ((m = idRe.exec(text)) !== null) {
    const id = Number(m[1])
    const rest = text.slice(m.index)
    const nsMatch = new RegExp(nsPattern).exec(rest)
    if (!nsMatch) continue
    const nums = nsMatch[1]
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
      .map(Number)
    if (nums.some((n) => Number.isNaN(n))) die(`id=${id} 的 ns 中存在无法解析的数值`)
    tables.set(id, nums)
  }
  return tables
}

// norm.py：只取 120 题分支（300 题分支不在本期范围）
const pySrc = readFileSync(PY, 'utf8')
const py120 = pySrc.slice(pySrc.indexOf('if nquestion == 120:'), pySrc.indexOf('elif nquestion == 300:'))
if (!py120) die('无法在 norm.py 中定位 120 题分支')
const pyTables = extractTables(py120, '"id":\\s*(\\d+),', '"ns":\\s*\\[([^\\]]*)\\]')

// 我们的 TS 数据文件
const tsSrc = readFileSync(TS, 'utf8')
const tsTables = extractTables(tsSrc, 'id:\\s*(\\d+),', 'ns:\\s*\\[([^\\]]*)\\]')

let total = 0
let bad = 0
const expectIds = [1, 2, 3, 4, 5, 6, 7, 8]

if (pyTables.size !== 8) die(`norm.py 120 题分支解析到 ${pyTables.size} 张表，期望 8 张`)
if (tsTables.size !== 8) die(`TS 数据文件解析到 ${tsTables.size} 张表，期望 8 张`)

for (const id of expectIds) {
  const a = pyTables.get(id)
  const b = tsTables.get(id)
  if (!a) die(`norm.py 缺少 id=${id}`)
  if (!b) die(`TS 数据文件缺少 id=${id}`)
  if (a.length !== 71) die(`norm.py id=${id} 长度为 ${a.length}，期望 71`)
  if (b.length !== 71) die(`TS id=${id} 长度为 ${b.length}，期望 71`)
  for (let i = 0; i < 71; i++) {
    total++
    if (a[i] !== b[i]) {
      bad++
      console.error(`  ✗ id=${id} ns[${i}]  norm.py=${a[i]}  ts=${b[i]}`)
    }
  }
}

if (bad > 0) die(`${bad}/${total} 个数值不一致`)
console.log(`✅ 8 张常模表 ${total} 个数值全部一致（norm.py ↔ ipip-neo.norm.data.ts）`)
