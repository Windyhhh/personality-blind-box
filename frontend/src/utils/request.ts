/**
 * 通用请求封装（uni.request）
 * - 统一 BASE_URL（H5 走代理 /api，小程序走完整域名）
 * - 统一 token 注入
 * - 统一错误处理
 * - 超时控制
 * - 可选的 loading 指示器
 */

const BASE_URL = import.meta.env.VITE_API_BASE || '/api'
const TIMEOUT = 15000 // 15 秒超时

interface RequestOptions {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: any
  loading?: boolean // 是否显示加载中
  loadingText?: string
  auth?: boolean // 是否需要 token
  retry?: number // 重试次数（默认0）
}

/** 请求队列计数（防止多个请求同时显示 loading 闪烁） */
let loadingCount = 0

function showLoading(text?: string) {
  loadingCount++
  if (loadingCount === 1) {
    uni.showLoading({ title: text || '加载中…', mask: true })
  }
}

function hideLoading() {
  loadingCount = Math.max(0, loadingCount - 1)
  if (loadingCount === 0) {
    uni.hideLoading()
  }
}

export function request<T = any>(options: RequestOptions): Promise<T> {
  const { url, method = 'GET', data, loading = false, loadingText, auth = true, retry = 0 } = options

  if (loading) showLoading(loadingText)

  return new Promise<T>((resolve, reject) => {
    const token = uni.getStorageSync('token')

    const doRequest = (attempt: number) => {
      uni.request({
        url: `${BASE_URL}${url}`,
        method,
        data,
        timeout: TIMEOUT,
        header: {
          'Content-Type': 'application/json',
          ...(auth && token ? { Authorization: `Bearer ${token}` } : {})
        },
        success: (res) => {
          const body = res.data as any
          if (res.statusCode >= 200 && res.statusCode < 300) {
            // 兼容 NestJS：GET 返回 200、POST 返回 201，均视为成功
            if (body && typeof body === 'object' && 'code' in body) {
              if (body.code === 0) {
                resolve(body.data)
                return
              }
              // 业务错误（code != 0）
              if (attempt < retry) {
                doRequest(attempt + 1)
                return
              }
              uni.showToast({ title: body.msg || '请求失败', icon: 'none' })
              reject(new Error(body.msg || '请求失败'))
              return
            }
            resolve(body)
          } else if (res.statusCode === 401) {
            // 未登录/登录过期
            uni.removeStorageSync('token')
            uni.navigateTo({ url: '/pages/login/index' })
            reject(new Error('未登录'))
          } else if (res.statusCode >= 500) {
            // 服务端错误：重试（最多 retry 次）
            if (attempt < retry) {
              doRequest(attempt + 1)
              return
            }
            uni.showToast({ title: '服务器开小差了，请稍后再试', icon: 'none' })
            reject(new Error('服务器错误'))
          } else {
            uni.showToast({ title: body?.msg || '请求失败', icon: 'none' })
            reject(new Error(body?.msg || '请求失败'))
          }
        },
        fail: (err) => {
          // 网络异常：重试
          if (attempt < retry) {
            doRequest(attempt + 1)
            return
          }
          uni.showToast({ title: '网络异常，请检查网络', icon: 'none' })
          reject(err)
        },
        complete: () => {
          if (loading) hideLoading()
        }
      })
    }

    doRequest(0)
  })
}

export const get = <T = any>(url: string, params?: any, opts?: Partial<RequestOptions>) =>
  request<T>({ url, method: 'GET', data: params, ...opts })

export const post = <T = any>(url: string, data?: any, opts?: Partial<RequestOptions>) =>
  request<T>({ url, method: 'POST', data, ...opts })

export const put = <T = any>(url: string, data?: any, opts?: Partial<RequestOptions>) =>
  request<T>({ url, method: 'PUT', data, ...opts })

export const del = <T = any>(url: string, opts?: Partial<RequestOptions>) =>
  request<T>({ url, method: 'DELETE', ...opts })