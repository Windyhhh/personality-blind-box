/**
 * 轻量本地缓存（uni.getStorageSync / setStorageSync）
 * - envelope 携带版本号 + 时间戳
 * - 结构变更时 bump VERSION，旧缓存自动失效
 * - 读写异常（隐私模式/存储满/结构不符）一律安全兜底
 */

const PREFIX = 'mt_cache_'
const VERSION = 1

interface Envelope<T> {
  v: number
  t: number
  data: T
}

/** 读缓存：命中且版本匹配（且未超 maxAgeMs）时返回数据，否则 null */
export function cacheGet<T>(key: string, maxAgeMs?: number): T | null {
  try {
    const raw = uni.getStorageSync(PREFIX + key)
    if (!raw) return null
    const env: Envelope<T> = typeof raw === 'string' ? JSON.parse(raw) : raw
    if (!env || env.v !== VERSION) return null
    if (maxAgeMs && Date.now() - env.t > maxAgeMs) return null
    return env.data
  } catch (e) {
    return null
  }
}

/** 写缓存：封装版本/时间戳；异常静默 */
export function cacheSet<T>(key: string, data: T): void {
  try {
    uni.setStorageSync(PREFIX + key, JSON.stringify({ v: VERSION, t: Date.now(), data }))
  } catch (e) {
    /* 存储满 / 隐私模式：忽略 */
  }
}
