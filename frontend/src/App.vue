<script setup lang="ts">
import { onLaunch } from '@dcloudio/uni-app'
import { useUserStore } from '@/store/user'

onLaunch(() => {
  console.log('[mindtest] App Launch')
  // 静默登录（H5 端先走访客模式，小程序端走 wx.login）
  const userStore = useUserStore()
  userStore.trySilentLogin()

  // 全局网络状态监听：断开/恢复各提示一次，避免抖动重复弹
  let offline = false
  uni.onNetworkStatusChange((res) => {
    if (!res.isConnected && !offline) {
      offline = true
      uni.showToast({ title: '网络已断开', icon: 'none' })
    } else if (res.isConnected && offline) {
      offline = false
      uni.showToast({ title: '网络已恢复', icon: 'none' })
    }
  })
})
</script>

<style lang="scss">
/* 全局样式 · 暗夜奢感 */
page {
  /* CSS 变量供各页 scoped 样式复用 */
  --bg: #{$bg};
  --surface: #{$surface};
  --surface-2: #{$surface-2};
  --line: #{$line};
  --text: #{$text};
  --text-2: #{$text-2};
  --text-3: #{$text-3};
  --violet: #{$violet};
  --gold: #{$gold};

  background: radial-gradient(1200rpx 800rpx at 20% -10%, rgba(139, 123, 245, 0.14), transparent 60%),
    radial-gradient(1000rpx 700rpx at 100% 0%, rgba(217, 179, 130, 0.08), transparent 55%), #{$bg};
  background-attachment: fixed;
  font-family: $font-sans;
  font-size: 28rpx;
  color: $text;
  -webkit-font-smoothing: antialiased;
  font-feature-settings: 'cv01', 'ss03';
}

/* ===== 通用工具类 ===== */
.flex { display: flex; }
.flex-center { display: flex; align-items: center; justify-content: center; }
.flex-col { display: flex; flex-direction: column; }
.flex-between { display: flex; align-items: center; justify-content: space-between; }

.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.text-ellipsis-2 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

/* 主色 */
.text-primary { color: $violet; }
.text-gold { color: $gold; }
.bg-primary { background: $violet; }

/* 卡片通用（玻璃拟态） */
.card {
  @include glass(0.05);
  border-radius: $radius-sm;
  padding: 30rpx;
  box-shadow: 0 16rpx 48rpx rgba(0, 0, 0, 0.45);
}

/* 点击反馈 */
.pressable {
  transition: transform 0.15s, opacity 0.15s;
}
.pressable:active {
  transform: scale(0.97);
  opacity: 0.85;
}

/* 通用按钮 */
.btn-primary {
  background: linear-gradient(90deg, $violet, $violet-2);
  color: #fff;
  border-radius: 999rpx;
  font-size: 30rpx;
  font-weight: 600;
  border: none;
  @include glow($violet, 0.4);
  transition: transform 0.2s, opacity 0.2s;
}
.btn-primary::after { border: none; }
.btn-primary:active { transform: scale(0.97); opacity: 0.9; }
.btn-primary[disabled] { opacity: 0.5; box-shadow: none; }

/* 文字渐变（香槟金） */
.text-gradient {
  background: linear-gradient(90deg, $gold, #f0d9b5);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* 页面进入动画 */
.page-enter {
  animation: pageIn 0.3s ease;
}
@keyframes pageIn {
  from { opacity: 0; transform: translateY(20rpx); }
  to { opacity: 1; transform: translateY(0); }
}

/* 安全区适配 */
.safe-bottom {
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
}

/* ===== 暗夜奢感 · 通用组件 ===== */
.glass-card {
  @include glass(0.05);
  border-radius: $radius;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.5);
}
.headline {
  font-family: $font-serif;
  letter-spacing: -0.02em;
  font-weight: 700;
  color: $text;
}
.chip {
  @include glass(0.06);
  color: $text-2;
  border-radius: 999rpx;
  padding: 12rpx 28rpx;
  font-size: 24rpx;
  transition: all 0.2s;
}
.chip.active {
  color: #fff;
  background: linear-gradient(90deg, rgba(139, 123, 245, 0.9), rgba(108, 92, 231, 0.9));
  border-color: transparent;
  @include glow($violet, 0.45);
}
.btn-lux {
  background: linear-gradient(100deg, $violet, $violet-2);
  color: #fff;
  border-radius: 999rpx;
  font-weight: 600;
  border: none;
  @include glow($violet, 0.45);
  transition: transform 0.2s, box-shadow 0.2s;
}
.btn-lux::after { border: none; }
.btn-lux:active { transform: scale(0.97); }
.btn-ghost {
  background: transparent;
  color: $gold;
  border: 1rpx solid rgba(217, 179, 130, 0.5);
  border-radius: 999rpx;
  font-weight: 600;
}
.btn-ghost::after { border: none; }
.btn-ghost:active { background: rgba(217, 179, 130, 0.08); }
.divider-gold {
  height: 1rpx;
  background: linear-gradient(90deg, transparent, rgba(217, 179, 130, 0.5), transparent);
}
.fade-up { animation: fadeUp 0.6s $ease-sig both; }
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(24rpx); filter: blur(6rpx); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
}

/* 统一封面：品牌紫金玻璃渐变（替代旧亮色块） */
.cover-brand {
  background: linear-gradient(135deg, rgba(139, 123, 245, 0.32), rgba(217, 179, 130, 0.18));
  border: 1rpx solid rgba(255, 255, 255, 0.10);
}

/* ===== 精装组件（skills 提炼） ===== */
/* 双层锐化卡：外壳 + 内芯（inset 高光） */
.bezel {
  padding: 8rpx;
  border-radius: 44rpx;
  background: rgba(255, 255, 255, 0.05);
  border: 1rpx solid rgba(255, 255, 255, 0.10);
  box-shadow: 0 24rpx 70rpx rgba(0, 0, 0, 0.5);
}
.bezel-inner {
  border-radius: 36rpx;
  background: rgba(20, 20, 28, 0.55);
  box-shadow: inset 0 1rpx 1rpx rgba(255, 255, 255, 0.14);
  overflow: hidden;
}
/* Eyebrow 微标签 */
.eyebrow {
  display: inline-block;
  font-size: 20rpx;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: $gold;
  background: rgba(217, 179, 130, 0.12);
  padding: 6rpx 18rpx;
  border-radius: 999rpx;
}
/* 浮动光球 / 缓慢旋转（永续微动） */
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(40rpx);
  pointer-events: none;
  z-index: 0;
}
.float { animation: floaty 6s ease-in-out infinite; }
.float-2 { animation: floaty 8s ease-in-out infinite; }
@keyframes floaty {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20rpx); }
}

/* ===== Linear 精装组件 ===== */
.mono-cap {
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 20rpx;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: $text-3;
}
.display-tight { letter-spacing: -0.03em; }
.btn-indigo {
  background: $violet-2;
  color: #fff;
  border-radius: 12rpx;
  font-weight: 500;
  border: none;
  transition: background 0.4s $ease-sig, transform 0.4s $ease-sig;
}
.btn-indigo::after { border: none; }
.btn-indigo:active { transform: scale(0.98); }
.btn-ghost-linear {
  background: rgba(255, 255, 255, 0.02);
  color: $text-2;
  border: 1rpx solid rgba(255, 255, 255, 0.10);
  border-radius: 12rpx;
  font-weight: 500;
}
.btn-ghost-linear::after { border: none; }
.pill-linear {
  background: transparent;
  color: $text-2;
  border: 1rpx solid rgba(255, 255, 255, 0.12);
  border-radius: 999rpx;
  transition: all 0.3s $ease-sig;
}
.pill-linear.active {
  color: $text;
  border-color: rgba(113, 112, 255, 0.7);
  background: rgba(113, 112, 255, 0.12);
}
.card-linear {
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: 16rpx;
  transition: background 0.3s $ease-sig, border-color 0.3s $ease-sig;
}
.card-linear:active { background: rgba(255, 255, 255, 0.05); }

/* ===== 动效精装（motion-polish · animate skill） ===== */
/* 入场缩放（不从 0 起，保留质量感） */
.scale-in { animation: scaleIn 0.42s $ease-out-quint both; }
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.96) translateY(12rpx); }
  to { opacity: 1; transform: none; }
}

/* 骨架微光（感知性能） */
.skeleton {
  position: relative;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16rpx;
}
.skeleton::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.08), transparent);
  transform: translateX(-100%);
  animation: shimmer 1.3s infinite;
}
@keyframes shimmer { to { transform: translateX(100%); } }

/* ===== 统一工具类（设计系统）：卡片 / 头部 / 标题 / 胶囊 / 加载 ===== */
.u-card {
  background: rgba(22, 22, 30, 0.86);
  border: 1rpx solid rgba(255, 255, 255, 0.06);
  border-radius: $r-lg;
  padding: 32rpx;
}
.u-hero {
  padding: 44rpx 40rpx;
  text-align: center;
  border-radius: 28rpx;
  background: linear-gradient(160deg, rgba(113, 112, 255, 0.16), rgba(20, 20, 28, 0.9));
}
.u-title { font-size: 32rpx; font-weight: 700; color: $text-1; }
.u-chip {
  display: inline-flex; align-items: center;
  padding: 12rpx 26rpx; border-radius: 999rpx; font-size: 25rpx;
  color: $violet; border: 1rpx solid rgba(113, 112, 255, 0.4);
}
.u-spinner {
  width: 60rpx; height: 60rpx; border-radius: 50%;
  border: 6rpx solid rgba(255, 255, 255, 0.12); border-top-color: $violet;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ===== 加载失败占位（全局复用：page-level error + retry） ===== */
.load-error {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 22rpx;
  padding: 120rpx 40rpx;
  text-align: center;
}
.load-error .le-text { font-size: 27rpx; color: $text-3; }
.load-error .le-retry {
  margin-top: 8rpx;
  height: 76rpx;
  line-height: 76rpx;
  padding: 0 56rpx;
  font-size: 27rpx;
}

/* ===== 报告块通用壳（供 report-blocks/rb-* 组件复用；全局非 scoped） ===== */
.block-card {
  position: relative;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.025));
  border: 1rpx solid $ring-hair;
  border-radius: 24rpx;
  padding: 32rpx;
  box-shadow: $inset-hi, $shadow-card;
}
/* 内嵌发丝线：模拟 double-bezel「内芯」同心边框，无需内层 DOM */
.block-card::before {
  content: '';
  position: absolute;
  inset: 3rpx;
  border-radius: 21rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.04);
  pointer-events: none;
}
.block-title { font-size: 30rpx; font-weight: 700; color: $text; margin-bottom: 24rpx; display: flex; align-items: center; position: relative; }
.title-dot {
  width: 12rpx; height: 28rpx;
  background: linear-gradient(180deg, $gold, $violet);
  border-radius: 6rpx; margin-right: 16rpx; display: inline-block;
  box-shadow: 0 0 12rpx rgba(217, 179, 130, 0.5);
}
.block-text { font-size: 28rpx; line-height: 1.8; color: $text-2; white-space: pre-line; position: relative; }
/* 眉标（可复用）：大标题前的超小号字距胶囊 */
.eyebrow {
  display: inline-block;
  font-size: 20rpx;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: $text-3;
  padding: 4rpx 16rpx;
  border-radius: 999rpx;
  border: 1rpx solid $ring-hair;
  background: rgba(255, 255, 255, 0.03);
}
.sec-no {
  font-family: 'JetBrains Mono', ui-monospace, Menlo, monospace;
  font-size: 22rpx;
  color: $gold;
  margin-right: 16rpx;
  letter-spacing: 0.05em;
  position: relative;
}
.fig-cap { margin-top: 12rpx; font-size: 22rpx; color: $text-3; text-align: center; letter-spacing: 0.02em; position: relative; }

/* 滚动揭示：默认可见（小程序/无观察器兜底）；H5 加 js-reveal 后置初态、进入视口加 .in */
.reveal { opacity: 1; transform: none; }
/* #ifdef H5 */
.reveal.js-reveal {
  opacity: 0;
  transform: translateY(26rpx);
  transition: opacity 0.6s $ease-out-quart, transform 0.6s $ease-out-quart;
}
.reveal.js-reveal.in { opacity: 1; transform: none; }
/* #endif */

/* H5 指针设备 hover 抬升 */
@media (hover: hover) {
  .card-linear:hover { background: rgba(255, 255, 255, 0.05); transform: translateY(-2rpx); }
  .pressable:hover { transform: translateY(-2rpx); }
}

/* 尊重系统「减弱动效」 */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  .orb, .float, .float-2 { animation: none !important; }
  .reveal.js-reveal { opacity: 1 !important; transform: none !important; }
}

/* #ifdef H5 */
/* 平板（501–1023px）：居中 500px 手机画布 */
@media screen and (min-width: 501px) and (max-width: 1023px) {
  html, body, #app {
    min-height: 100vh;
    background: radial-gradient(1200px 620px at 50% -12%, rgba(113, 112, 255, 0.12), transparent 60%), #07070b;
  }
  uni-page-head .uni-page-head {
    max-width: 500px; left: 50% !important; right: auto !important; transform: translateX(-50%);
  }
  uni-page-body {
    display: block; max-width: 500px; min-height: 100vh; margin: 0 auto !important;
    background: #0B0B0F; box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.05), 0 30rpx 90rpx rgba(0, 0, 0, 0.6);
  }
  uni-tabbar .uni-tabbar, .uni-tabbar__bar, uni-tabbar-bottom {
    max-width: 500px !important; left: 50% !important; right: auto !important; transform: translateX(-50%) !important;
  }
}

/* 桌面 Web 版（≥1024px）：左侧栏 + 右侧宽内容 */
@media screen and (min-width: 1024px) {
  html, body, #app {
    min-height: 100vh;
    background: radial-gradient(1400px 700px at 30% -10%, rgba(113, 112, 255, 0.10), transparent 60%), #07070b;
  }
  /* 底部 tabBar → 左侧竖向侧栏 */
  .uni-tabbar__bar, uni-tabbar .uni-tabbar {
    top: 0 !important; bottom: 0 !important; left: 0 !important; right: auto !important;
    width: 232px !important; height: 100vh !important;
    flex-direction: column !important; justify-content: flex-start !important;
    padding-top: 108px !important;
    background: rgba(12, 12, 16, 0.96) !important;
    border-right: 1px solid rgba(255, 255, 255, 0.08) !important;
    transform: none !important; box-shadow: none !important;
  }
  /* 侧栏品牌区 */
  .uni-tabbar__bar::before, uni-tabbar .uni-tabbar::before {
    content: '心测'; position: absolute; top: 0; left: 0;
    width: 232px; height: 108px; display: flex; align-items: center; padding-left: 32px;
    font-family: 'Noto Serif SC', serif; font-size: 34px; font-weight: 800; letter-spacing: 2px;
    color: #F4F4F6; box-sizing: border-box;
  }
  .uni-tabbar__item {
    flex: none !important; width: 100% !important; height: 68px !important;
    flex-direction: row !important; justify-content: flex-start !important; gap: 14px;
    padding: 0 32px !important; box-sizing: border-box;
    position: relative; transition: background 0.2s ease;
  }
  .uni-tabbar__item:hover { background: rgba(255, 255, 255, 0.05) !important; }
  .uni-tabbar__item.uni-active::before,
  .uni-tabbar__item[aria-selected='true']::before {
    content: ''; position: absolute; left: 0; top: 18px; bottom: 18px; width: 4px;
    background: linear-gradient(180deg, #D9B382, #7170FF); border-radius: 0 4px 4px 0;
  }
  .uni-tabbar__icon { margin: 0 !important; }
  /* 内容区：右移让出侧栏 + 居中限宽 */
  uni-page-body {
    box-sizing: border-box; min-height: 100vh; padding: 0 40px 0 272px; background: transparent;
  }
  uni-page-body > * { max-width: 820px; margin-left: auto; margin-right: auto; }
  .home-page { max-width: 1160px; }
  /* 顶部标题栏对齐内容区（保留返回按钮） */
  uni-page-head .uni-page-head {
    left: 232px !important; right: 0 !important; width: auto !important;
    max-width: none !important; transform: none !important;
  }
}
/* 超宽屏（≥1440px）：首页更宽，容纳三列 */
@media screen and (min-width: 1440px) {
  .home-page { max-width: 1320px; }
}
/* #endif */

</style>