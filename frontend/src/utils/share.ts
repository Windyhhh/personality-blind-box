/**
 * 统一分享工具（裂变闭环）
 * H5 优先，兼容小程序降级：
 * - buildInviteUrl：生成携带 token 的邀请链接
 * - copyLink：复制链接（clipboard + showModal 降级）
 * - webShare：Web Share API（H5）+ 复制降级
 * - drawPoster：canvas 2d 绘制分享海报，导出 dataURL
 */

/** 生成邀请链接（H5 hash 路由，携带 quizId + token） */
export function buildInviteUrl(quizId: number, token: string): string {
  // #ifdef H5
  const origin = window.location.origin
  const path = window.location.pathname
  return `${origin}${path}#/pages/quiz/index?id=${quizId}&token=${token}`
  // #endif
  // #ifndef H5
  return `/pages/quiz/index?id=${quizId}&token=${token}`
  // #endif
}

/** 复制链接到剪贴板；失败降级为弹窗手动复制 */
export function copyLink(url: string, tip = '链接已复制，发给好友一起测吧') {
  uni.setClipboardData({
    data: url,
    success: () => uni.showToast({ title: tip, icon: 'none' }),
    fail: () => uni.showModal({ title: '复制此链接发给好友', content: url, showCancel: false })
  })
}

/** Web Share（H5 原生分享面板）+ 复制降级 */
export async function webShare(opts: { title: string; text?: string; url: string }): Promise<boolean> {
  // #ifdef H5
  const nav: any = typeof navigator !== 'undefined' ? navigator : null
  if (nav && typeof nav.share === 'function') {
    try {
      await nav.share({ title: opts.title, text: opts.text || opts.title, url: opts.url })
      return true
    } catch (e) {
      // 用户取消或不支持 → 走复制降级
    }
  }
  // #endif
  copyLink(opts.url)
  return false
}

/** 圆角矩形路径 */
function roundRect(ctx: any, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

export interface PosterData {
  typeLabel: string
  subtitle?: string
  catchphrase?: string
  rarity?: string
  nickname?: string
  traits?: string[]
  dims?: { name: string; value: number }[]
  /** 传入则绘制多维雷达（≥3 轴），替代维度条；用于 big5_120 等多维测试 */
  radar?: { name: string; value: number }[]
  /** 类型标签下方小药丸，如「完整版 · 人群百分位」 */
  badge?: string
  /** 雷达/维度条下方一行亮点，如「最突出：焦虑 88% · 最低：想象 12%」 */
  highlight?: string
  /** 趣味成就徽章（≤3），画在底部；仅趣味类传入 */
  badges?: string[]
  avatar?: string
  qrUrl?: string
  cta?: string
}

/** 生成「人格使用说明书」海报（H5 canvas 2d），返回 PNG dataURL；失败返回 '' */
export async function drawPoster(data: PosterData): Promise<string> {
  // #ifdef H5
  try {
    const W = 640
    const H = 1180
    const canvas = document.createElement('canvas')
    canvas.width = W
    canvas.height = H
    const ctx: any = canvas.getContext('2d')
    if (!ctx) return ''
    drawCardBg(ctx, W, H)
    if (data.avatar) await drawAvatar(ctx, W, data.avatar)
    drawCardBody(ctx, W, H, data)
    if (data.qrUrl) await drawQR(ctx, W, H, data.qrUrl)
    return canvas.toDataURL('image/png')
  } catch (e) {
    return ''
  }
  // #endif
  // #ifndef H5
  return ''
  // #endif
}

/** 底部二维码（扫码即测，裂变入口）；失败静默跳过 */
async function drawQR(ctx: any, W: number, H: number, url: string): Promise<void> {
  // #ifdef H5
  try {
    const QRCode = (await import('qrcode')).default
    const qrUrl = await QRCode.toDataURL(url, {
      margin: 1,
      width: 150,
      color: { dark: '#0B0B0F', light: '#F0E9DC' }
    })
    await new Promise<void>((resolve) => {
      const img = new Image()
      let done = false
      const finish = () => {
        if (!done) {
          done = true
          resolve()
        }
      }
      img.onload = () => {
        try {
          const qx = 84
          const qy = H - 196
          ctx.fillStyle = '#F0E9DC'
          roundRect(ctx, qx - 8, qy - 8, 166, 166, 12)
          ctx.fill()
          ctx.drawImage(img, qx, qy, 150, 150)
          ctx.textAlign = 'left'
          ctx.fillStyle = '#F0D9B5'
          ctx.font = "700 30px 'Playfair Display', serif"
          ctx.fillText('扫码测测你是谁', qx + 190, qy + 60)
          ctx.fillStyle = 'rgba(162,162,173,0.9)'
          ctx.font = '22px sans-serif'
          ctx.fillText('心测 · 趣味心理测试', qx + 190, qy + 102)
        } catch (e) {
          /* ignore */
        }
        finish()
      }
      img.onerror = finish
      setTimeout(finish, 1500)
      img.src = qrUrl
    })
  } catch (e) {
    /* 二维码失败：静默跳过 */
  }
  // #endif
}

/** 名片背景：暗底 + 紫金柔光 + 玻璃卡框 */
function drawCardBg(ctx: any, W: number, H: number) {
  ctx.fillStyle = '#0B0B0F'
  ctx.fillRect(0, 0, W, H)
  const g1 = ctx.createRadialGradient(W * 0.2, H * 0.12, 0, W * 0.2, H * 0.12, W * 0.9)
  g1.addColorStop(0, 'rgba(139,123,245,0.38)')
  g1.addColorStop(1, 'rgba(139,123,245,0)')
  ctx.fillStyle = g1
  ctx.fillRect(0, 0, W, H)
  const g2 = ctx.createRadialGradient(W * 0.9, H * 0.95, 0, W * 0.9, H * 0.95, W * 0.9)
  g2.addColorStop(0, 'rgba(217,179,130,0.22)')
  g2.addColorStop(1, 'rgba(217,179,130,0)')
  ctx.fillStyle = g2
  ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = 'rgba(255,255,255,0.05)'
  roundRect(ctx, 36, 40, W - 72, H - 80, 36)
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,255,255,0.10)'
  ctx.lineWidth = 1
  ctx.stroke()
}

/** 在名片顶部绘制圆形头像（H5，异步加载，失败静默） */
function drawAvatar(ctx: any, W: number, src: string): Promise<void> {
  // #ifdef H5
  return new Promise((resolve) => {
    try {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      let done = false
      const finish = () => {
        if (!done) {
          done = true
          resolve()
        }
      }
      img.onload = () => {
        try {
          const r = 66
          const cx = W / 2
          const cy = 152
          ctx.save()
          ctx.beginPath()
          ctx.arc(cx, cy, r, 0, Math.PI * 2)
          ctx.closePath()
          ctx.clip()
          ctx.drawImage(img, cx - r, cy - r, r * 2, r * 2)
          ctx.restore()
          ctx.beginPath()
          ctx.arc(cx, cy, r, 0, Math.PI * 2)
          ctx.strokeStyle = 'rgba(217,179,130,0.6)'
          ctx.lineWidth = 2
          ctx.stroke()
        } catch (e) {
          /* ignore */
        }
        finish()
      }
      img.onerror = finish
      setTimeout(finish, 1500)
      img.src = src
    } catch (e) {
      resolve()
    }
  })
  // #endif
  // #ifndef H5
  return Promise.resolve()
  // #endif
}

/** 名片正文：品牌 + 昵称 + 类型大字 + 稀有度徽章 + 一句话人设 + 特质 + 维度条 */
function drawCardBody(ctx: any, W: number, H: number, data: PosterData) {
  const cx = W / 2
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  // 品牌条（无头像时显示）
  if (!data.avatar) {
    ctx.fillStyle = '#D9B382'
    ctx.font = "600 26px 'Playfair Display', serif"
    ctx.fillText('心 测 · 人格使用说明书', cx, 108)
  }
  // 昵称专属感
  if (data.nickname) {
    ctx.fillStyle = 'rgba(217,179,130,0.9)'
    ctx.font = '24px sans-serif'
    ctx.fillText(`@${data.nickname} 的人格说明书`, cx, 258)
  }
  // 类型大字（金渐变）
  const tg = ctx.createLinearGradient(cx - 160, 0, cx + 160, 0)
  tg.addColorStop(0, '#F0D9B5')
  tg.addColorStop(1, '#D9B382')
  ctx.fillStyle = tg
  ctx.font = "800 84px 'Playfair Display', serif"
  ctx.fillText(data.typeLabel || '我的人格', cx, 338)
  // 稀有度徽章 / 系列标识（rarity 优先，否则 badge）
  const pill = data.rarity ? '✦ ' + data.rarity : data.badge || ''
  if (pill) {
    ctx.font = "700 24px sans-serif"
    const tw = ctx.measureText(pill).width
    const bw = tw + 44
    const bx = cx - bw / 2
    const by = 366
    const bgb = ctx.createLinearGradient(bx, 0, bx + bw, 0)
    bgb.addColorStop(0, 'rgba(217,179,130,0.9)')
    bgb.addColorStop(1, 'rgba(139,123,245,0.9)')
    ctx.fillStyle = bgb
    roundRect(ctx, bx, by, bw, 44, 22)
    ctx.fill()
    ctx.fillStyle = '#1a1420'
    ctx.textAlign = 'center'
    ctx.fillText(pill, cx, by + 30)
  }
  // 一句话人设（主 hook，衬线，居中，自动换行）
  const hook = data.catchphrase || data.subtitle || '我的专属人格画像'
  ctx.fillStyle = 'rgba(244,244,246,0.96)'
  ctx.font = "800 34px 'Playfair Display', serif"
  ctx.textAlign = 'center'
  const lines = wrapText(ctx, hook, W - 160)
  let hy = 468
  for (const ln of lines.slice(0, 2)) {
    ctx.fillText(ln, cx, hy)
    hy += 48
  }
  const radarAxes = (data.radar || []).filter((a) => a && a.name)
  if (radarAxes.length >= 3) {
    // 多维雷达（big5_120 等）：替代特质胶囊 + 维度条
    const cyR = hy + 190
    drawRadar(ctx, cx, cyR, 150, radarAxes.slice(0, 8))
    if (data.highlight) {
      ctx.textAlign = 'center'
      ctx.fillStyle = 'rgba(217,179,130,0.92)'
      ctx.font = '24px sans-serif'
      ctx.fillText(data.highlight, cx, cyR + 224)
    }
    return
  }
  // 特质胶囊
  const traits = (data.traits || []).slice(0, 3)
  let tx = cx - (traits.length * 150) / 2
  const ty = hy + 12
  ctx.font = '22px sans-serif'
  for (const t of traits) {
    ctx.fillStyle = 'rgba(139,123,245,0.20)'
    roundRect(ctx, tx, ty, 138, 46, 23)
    ctx.fill()
    ctx.fillStyle = '#C9BEF9'
    ctx.textAlign = 'center'
    ctx.fillText(t, tx + 69, ty + 30)
    tx += 150
  }
  // 维度条
  let y = ty + 118
  for (const d of (data.dims || []).slice(0, 4)) {
    ctx.textAlign = 'left'
    ctx.fillStyle = 'rgba(255,255,255,0.75)'
    ctx.font = '24px sans-serif'
    ctx.fillText(d.name, 90, y + 4)
    ctx.fillStyle = 'rgba(255,255,255,0.10)'
    roundRect(ctx, 260, y - 16, 290, 18, 9)
    ctx.fill()
    const pct = Math.max(0, Math.min(100, d.value)) / 100
    const bg = ctx.createLinearGradient(260, 0, 550, 0)
    bg.addColorStop(0, '#8B7BF5')
    bg.addColorStop(1, '#D9B382')
    ctx.fillStyle = bg
    roundRect(ctx, 260, y - 16, 290 * pct, 18, 9)
    ctx.fill()
    ctx.textAlign = 'center'
    y += 60
  }
  // 成就徽章（趣味类）：底部一行金色徽章，置于维度区与二维码之间，避免溢出
  const badges = (data.badges || []).filter(Boolean).slice(0, 3)
  if (badges.length) {
    const by = Math.min(Math.max(y + 10, 700), H - 262)
    // 细分隔线
    ctx.strokeStyle = 'rgba(217,179,130,0.28)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(140, by - 34)
    ctx.lineTo(W - 140, by - 34)
    ctx.stroke()
    ctx.textAlign = 'center'
    ctx.fillStyle = 'rgba(217,179,130,0.95)'
    ctx.font = '700 24px sans-serif'
    const line = '🏅 ' + badges.join('  ·  ')
    const bl = wrapText(ctx, line, W - 110)
    let byy = by
    for (const ln of bl.slice(0, 2)) {
      ctx.fillText(ln, cx, byy)
      byy += 36
    }
  }
}

/** 名片内绘制多维雷达（原生 2D）：网格 + 数据多边形 + 轴标签 */
function drawRadar(ctx: any, cx: number, cy: number, R: number, axes: { name: string; value: number }[]) {
  const n = axes.length
  const ang = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / n
  // 网格环
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'
  ctx.lineWidth = 1
  for (let ring = 1; ring <= 3; ring++) {
    const rr = (R * ring) / 3
    ctx.beginPath()
    for (let i = 0; i < n; i++) {
      const x = cx + rr * Math.cos(ang(i))
      const y = cy + rr * Math.sin(ang(i))
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
    }
    ctx.closePath()
    ctx.stroke()
  }
  // 轴辐条
  for (let i = 0; i < n; i++) {
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.lineTo(cx + R * Math.cos(ang(i)), cy + R * Math.sin(ang(i)))
    ctx.stroke()
  }
  // 数据多边形
  ctx.beginPath()
  for (let i = 0; i < n; i++) {
    const v = Math.max(0, Math.min(100, axes[i].value)) / 100
    const x = cx + R * v * Math.cos(ang(i))
    const y = cy + R * v * Math.sin(ang(i))
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
  }
  ctx.closePath()
  ctx.fillStyle = 'rgba(139,123,245,0.28)'
  ctx.fill()
  ctx.strokeStyle = '#8B7BF5'
  ctx.lineWidth = 2
  ctx.stroke()
  // 顶点
  for (let i = 0; i < n; i++) {
    const v = Math.max(0, Math.min(100, axes[i].value)) / 100
    const x = cx + R * v * Math.cos(ang(i))
    const y = cy + R * v * Math.sin(ang(i))
    ctx.beginPath()
    ctx.arc(x, y, 4, 0, Math.PI * 2)
    ctx.fillStyle = '#D9B382'
    ctx.fill()
  }
  // 轴标签
  ctx.fillStyle = 'rgba(244,244,246,0.9)'
  ctx.font = '22px sans-serif'
  for (let i = 0; i < n; i++) {
    const a = ang(i)
    const lx = cx + (R + 30) * Math.cos(a)
    const ly = cy + (R + 30) * Math.sin(a)
    const c = Math.cos(a)
    ctx.textAlign = Math.abs(c) < 0.3 ? 'center' : c > 0 ? 'left' : 'right'
    ctx.fillText(axes[i].name, lx, ly + 7)
  }
  ctx.textAlign = 'center'
}

/** canvas 居中文本按最大宽度断行（中文按字符） */
function wrapText(ctx: any, text: string, maxWidth: number): string[] {
  const lines: string[] = []
  let cur = ''
  for (const ch of String(text)) {
    if (ctx.measureText(cur + ch).width > maxWidth && cur) {
      lines.push(cur)
      cur = ch
    } else {
      cur += ch
    }
  }
  if (cur) lines.push(cur)
  return lines
}

/** 预览/保存海报图片（H5 新标签打开） */
export function openPoster(dataUrl: string) {
  if (!dataUrl) {
    uni.showToast({ title: '海报生成失败，可直接复制链接分享', icon: 'none' })
    return
  }
  // #ifdef H5
  const w = window.open('')
  if (w) {
    w.document.write(
      `<title>长按或右键保存海报</title><body style="margin:0;background:#111;text-align:center"><img src="${dataUrl}" style="max-width:100%"/></body>`
    )
  } else {
    uni.showToast({ title: '请允许弹窗以查看海报', icon: 'none' })
  }
  // #endif
  // #ifndef H5
  uni.previewImage({ urls: [dataUrl] })
  // #endif
}
