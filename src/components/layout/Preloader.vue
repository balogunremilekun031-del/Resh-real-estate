<script setup>
import { ref, watch, onUnmounted } from 'vue'

const props = defineProps({
  visible: Boolean,
  duration: { type: Number, default: 3000 }
})

const progress = ref(0)
let timerInterval = null

function startLoading() {
  progress.value = 0
  if (timerInterval) clearInterval(timerInterval)

  const targetDuration = Math.max(500, props.duration - 200)
  const startTime = Date.now()

  timerInterval = setInterval(() => {
    const elapsed = Date.now() - startTime
    const pct = Math.min(100, Math.floor((elapsed / targetDuration) * 100))
    progress.value = pct
    if (pct >= 100) {
      clearInterval(timerInterval)
      timerInterval = null
    }
  }, 30)
}

watch(() => props.visible, (isVis) => {
  if (isVis) {
    startLoading()
  } else if (timerInterval) {
    clearInterval(timerInterval)
    timerInterval = null
  }
}, { immediate: true })

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval)
})
</script>

<template>
  <Transition name="preloader">
    <div v-if="visible" class="fixed inset-0 z-[9999] bg-white overflow-hidden flex flex-col justify-between select-none">
      
      <!-- ─── BACKGROUND LAYER: CITY SILHOUETTES & SKY ─── -->
      <div class="absolute inset-0 pointer-events-none overflow-hidden z-0">
        
        <!-- Faint City Skyscrapers in distant background -->
        <svg class="absolute top-[12%] left-0 right-0 w-full h-[55vh] opacity-15" viewBox="0 0 1440 400" fill="none" preserveAspectRatio="xMidYMin slice">
          <!-- Left buildings -->
          <rect x="40" y="120" width="45" height="280" fill="#94a3b8" />
          <rect x="70" y="70" width="35" height="330" fill="#cbd5e1" />
          <rect x="120" y="150" width="60" height="250" fill="#94a3b8" />
          <rect x="190" y="90" width="50" height="310" fill="#cbd5e1" />
          <rect x="250" y="180" width="70" height="220" fill="#e2e8f0" />
          <rect x="300" y="110" width="40" height="290" fill="#94a3b8" />

          <!-- Spire towers left -->
          <path d="M90 70 L90 30 L95 70 Z" fill="#94a3b8" />
          <path d="M215 90 L215 45 L220 90 Z" fill="#cbd5e1" />

          <!-- Right buildings -->
          <rect x="1080" y="130" width="50" height="270" fill="#cbd5e1" />
          <rect x="1140" y="80" width="40" height="320" fill="#94a3b8" />
          <rect x="1190" y="160" width="65" height="240" fill="#e2e8f0" />
          <rect x="1260" y="100" width="55" height="300" fill="#cbd5e1" />
          <rect x="1330" y="140" width="60" height="260" fill="#94a3b8" />

          <!-- Spire towers right -->
          <path d="M1160 80 L1160 35 L1165 80 Z" fill="#94a3b8" />
          <path d="M1287 100 L1287 50 L1292 100 Z" fill="#cbd5e1" />
        </svg>

        <!-- Birds Top Left -->
        <svg class="absolute top-10 left-8 md:left-20 w-28 md:w-36 opacity-30 text-gray-500" viewBox="0 0 160 40" fill="none">
          <path d="M10 25 Q18 12 26 25 Q34 12 42 25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>
          <path d="M50 18 Q56 8 62 18 Q68 8 74 18" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" fill="none"/>
          <path d="M85 15 Q90 6 95 15 Q100 6 105 15" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" fill="none"/>
          <path d="M120 22 Q126 12 132 22 Q138 12 144 22" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" fill="none"/>
        </svg>

        <!-- Birds Top Right -->
        <svg class="absolute top-12 right-8 md:right-24 w-24 md:w-32 opacity-30 text-gray-500" viewBox="0 0 140 35" fill="none">
          <path d="M10 20 Q16 10 22 20 Q28 10 34 20" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" fill="none"/>
          <path d="M48 14 Q53 5 58 14 Q63 5 68 14" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" fill="none"/>
          <path d="M82 18 Q87 9 92 18 Q97 9 102 18" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" fill="none"/>
        </svg>
      </div>

      <!-- ─── BACKGROUND LAYER: HOUSES (LEFT & RIGHT WITH SEAMLESS GRADIENT FADE) ─── -->
      <!-- Left House Image -->
      <div class="absolute bottom-0 left-0 w-[48%] md:w-[42%] max-w-[600px] h-[40vh] md:h-[52vh] pointer-events-none z-0 overflow-hidden fade-mask-right">
        <img 
          src="/preloader-house.jpg" 
          alt="Modern House Left" 
          class="w-full h-full object-cover object-left-bottom scale-x-[-1] mix-blend-multiply opacity-95"
        />
      </div>

      <!-- Right House Image -->
      <div class="absolute bottom-0 right-0 w-[48%] md:w-[42%] max-w-[600px] h-[40vh] md:h-[52vh] pointer-events-none z-0 overflow-hidden fade-mask-left">
        <img 
          src="/preloader-house.jpg" 
          alt="Modern House Right" 
          class="w-full h-full object-cover object-right-bottom mix-blend-multiply opacity-95"
        />
      </div>

      <!-- ─── CONCENTRIC RADAR CIRCLES (CENTER BACKGROUND) ─── -->
      <div class="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <!-- Outer Circle 3 -->
        <div class="w-[520px] h-[520px] md:w-[680px] md:h-[680px] rounded-full border border-emerald-500/10 absolute flex items-center justify-center animate-pulse"></div>
        
        <!-- Orbit Circle 2 with spinning dot -->
        <div class="w-[360px] h-[360px] md:w-[480px] md:h-[480px] rounded-full border border-emerald-500/20 absolute spin-slow flex items-center justify-center">
          <div class="absolute -top-1.5 w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981]"></div>
        </div>

        <!-- Inner Circle 1 -->
        <div class="w-[220px] h-[220px] md:w-[280px] md:h-[280px] rounded-full border border-emerald-400/25 absolute"></div>
      </div>

      <!-- ─── CENTER CONTENT AREA ─── -->
      <div class="relative z-10 flex-1 flex flex-col items-center justify-center px-4 text-center">
        
        <!-- Green House Logo Icon Badge -->
        <div class="relative mb-6 group">
          <!-- Pulse glow ring around logo -->
          <div class="absolute -inset-2 bg-emerald-400/20 rounded-full blur-lg animate-pulse"></div>
          
          <!-- Outer subtle border ring -->
          <div class="w-24 h-24 md:w-28 md:h-28 rounded-full border-2 border-emerald-500/30 flex items-center justify-center bg-white/40 backdrop-blur-sm p-1.5 shadow-xl">
            <!-- Green Circle Icon Container -->
            <div class="w-full h-full bg-[#10b981] rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/40">
              <!-- House Icon -->
              <svg class="w-11 h-11 md:w-13 md:h-13 text-white" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 10.5L12 3l9 7.5V21a1 1 0 01-1 1H4a1 1 0 01-1-1V10.5z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Brand Name: Re$h -->
        <h1 class="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-1 flex items-center justify-center">
          Re<span class="text-[#10b981] inline-block font-extrabold mx-[1px]">$</span>h
        </h1>

        <!-- Subtitle: REAL ESTATE CENTER. -->
        <p class="text-[10px] md:text-xs font-semibold text-slate-500 tracking-[0.3em] uppercase mb-1.5">
          Real Estate Center.
        </p>

        <!-- Green Accent Underline -->
        <div class="w-7 h-[2px] bg-[#10b981] rounded-full mb-8"></div>

        <!-- Loading Label -->
        <p class="text-[11px] md:text-xs font-medium text-slate-400 tracking-[0.2em] uppercase mb-3">
          Loading, please wait
        </p>

        <!-- Progress Bar Row -->
        <div class="flex items-center justify-center w-full max-w-[280px] md:max-w-[340px] mb-4">
          <!-- Bar Track -->
          <div class="flex-1 h-2.5 md:h-3 bg-slate-100 rounded-full overflow-hidden p-[2px] border border-slate-200/80 shadow-inner">
            <!-- Animated Fill -->
            <div 
              class="h-full bg-gradient-to-r from-emerald-500 to-green-400 rounded-full transition-all duration-200 ease-out relative shadow-sm"
              :style="{ width: progress + '%' }"
            >
              <div class="absolute inset-0 bg-white/20 animate-shimmer"></div>
            </div>
          </div>
          <!-- Percentage -->
          <span class="ml-3 text-xs md:text-sm font-bold text-[#10b981] min-w-[36px] text-right">
            {{ progress }}%
          </span>
        </div>

        <!-- Tagline -->
        <p class="text-xs md:text-sm font-semibold tracking-[0.22em] text-slate-500 uppercase mt-1">
          Find Your <span class="text-[#10b981] font-bold">Perfect</span> Place
        </p>

        <!-- 3 Dots Indicator -->
        <div class="flex items-center gap-1.5 mt-6">
          <div class="w-1.5 h-1.5 rounded-full transition-colors duration-300" :class="progress < 40 ? 'bg-[#10b981] scale-125' : 'bg-slate-300'"></div>
          <div class="w-1.5 h-1.5 rounded-full transition-colors duration-300" :class="progress >= 40 && progress < 80 ? 'bg-[#10b981] scale-125' : 'bg-slate-300'"></div>
          <div class="w-1.5 h-1.5 rounded-full transition-colors duration-300" :class="progress >= 80 ? 'bg-[#10b981] scale-125' : 'bg-slate-300'"></div>
        </div>

      </div>

      <!-- ─── BOTTOM REFLECTIVE FLOOR ─── -->
      <div class="relative z-10 w-full h-8 md:h-12 border-t border-slate-200/40 bg-gradient-to-b from-white/60 via-white to-white flex items-center justify-center">
        <!-- Floor Reflection Grid Line -->
        <div class="w-full h-full bg-[linear-gradient(90deg,transparent_0%,rgba(226,232,240,0.4)_50%,transparent_100%)] opacity-30"></div>
      </div>

    </div>
  </Transition>
</template>

<style scoped>
/* Gradient Mask Fades to smoothly blend house images into white background */
.fade-mask-right {
  -webkit-mask-image: linear-gradient(to right, rgba(0, 0, 0, 1) 45%, rgba(0, 0, 0, 0) 100%),
                      linear-gradient(to top, rgba(0, 0, 0, 1) 75%, rgba(0, 0, 0, 0) 100%);
  mask-image: linear-gradient(to right, rgba(0, 0, 0, 1) 45%, rgba(0, 0, 0, 0) 100%),
              linear-gradient(to top, rgba(0, 0, 0, 1) 75%, rgba(0, 0, 0, 0) 100%);
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
}

.fade-mask-left {
  -webkit-mask-image: linear-gradient(to left, rgba(0, 0, 0, 1) 45%, rgba(0, 0, 0, 0) 100%),
                      linear-gradient(to top, rgba(0, 0, 0, 1) 75%, rgba(0, 0, 0, 0) 100%);
  mask-image: linear-gradient(to left, rgba(0, 0, 0, 1) 45%, rgba(0, 0, 0, 0) 100%),
              linear-gradient(to top, rgba(0, 0, 0, 1) 75%, rgba(0, 0, 0, 0) 100%);
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
}

/* Orbiting radar circle animation */
.spin-slow {
  animation: spinSlow 12s linear infinite;
}

@keyframes spinSlow {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

/* Shimmer effect on progress bar fill */
@keyframes shimmer {
  0%   { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.animate-shimmer {
  animation: shimmer 1.5s infinite;
}

/* Exit / Enter transitions */
.preloader-leave-active {
  transition: opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1),
              transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
}

.preloader-leave-to {
  opacity: 0;
  transform: scale(1.03);
}

.preloader-enter-active { transition: opacity 0.3s ease; }
.preloader-enter-from   { opacity: 0; }
</style>


