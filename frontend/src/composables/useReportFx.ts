import { nextTick } from 'vue'

/**
 * 结果页视觉特效（自包含，无页面状态依赖）：
 * - fireConfetti：一次性彩带（纯 H5 DOM，小程序无操作）
 * - setupReveal：滚动进入视口揭示 .js-reveal 元素（仅 H5，IntersectionObserver）
 */
export function useReportFx() {
  // #ifdef H5
  let io: IntersectionObserver | null = null
  // #endif

  function fireConfetti() {
    // #ifdef H5
    try {
      const colors = ['#6C5CE7', '#00B894', '#E17055', '#FDCB6E', '#E84393', '#0984E3']
      const confetti = document.createElement('div')
      confetti.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;overflow:hidden;'
      for (let i = 0; i < 40; i++) {
        const c = document.createElement('div')
        const size = 6 + Math.random() * 8
        c.style.cssText = `position:absolute;top:-20px;left:${Math.random() * 100}%;width:${size}px;height:${size * 0.6}px;background:${colors[Math.floor(Math.random() * colors.length)]};border-radius:2px;transform:rotate(${Math.random() * 360}deg);animation:confettiFall ${2 + Math.random() * 2}s linear ${Math.random() * 0.5}s forwards;`
        confetti.appendChild(c)
      }
      const style = document.createElement('style')
      style.textContent = `@keyframes confettiFall{to{transform:translateY(110vh) rotate(720deg);opacity:0}}`
      document.head.appendChild(style)
      document.body.appendChild(confetti)
      setTimeout(() => confetti.remove(), 5000)
    } catch (e) { /* 降级：忽略 */ }
    // #endif
  }

  function setupReveal() {
    // #ifdef H5
    nextTick(() => {
      if (typeof IntersectionObserver === 'undefined') return
      if (!io) {
        io = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add('in')
                io && io.unobserve(e.target)
              }
            })
          },
          { threshold: 0.15 }
        )
      }
      document.querySelectorAll('.js-reveal:not(.in)').forEach((el) => io!.observe(el))
    })
    // #endif
  }

  return { fireConfetti, setupReveal }
}
