<template>
  <section id="inicio" class="relative min-h-screen flex items-center justify-center overflow-hidden bg-azul-profundo pt-16">
    <canvas id="hero-canvas" class="absolute top-0 left-0 w-full h-full z-0 opacity-40"></canvas>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full">
      <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <!-- Text Content -->
        <div class="order-2 lg:order-1 text-center lg:text-left">
          <div class="inline-flex items-center space-x-2 bg-verde-militar/20 border border-verde-oliva/40 rounded px-3 py-1 mb-6">
            <span class="w-2 h-2 bg-verde-oliva rounded-full animate-pulse"></span>
            <span class="font-tactical text-xs text-verde-oliva tracking-widest uppercase">Proyecto Académico UMG 2026</span>
          </div>

          <h1 class="font-tactical text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-blanco-suave mb-4 leading-none">
            <span class="block glitch" data-text="TORRETA">TORRETA</span>
            <span class="block text-verde-oliva">DEFENSIVA</span>
            <span class="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-2 text-gris-militar">GT</span>
          </h1>

          <p class="text-gris-militar text-base md:text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
            Sistema robótico con control manual multi-canal desarrollado para la asignatura de 
            <span class="text-blanco-suave font-semibold">Arquitectura de Computadoras I</span>.
            Control preciso por Bluetooth y USB con sensores activos.
          </p>

          <div class="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
            <div class="bg-azul-marino border border-verde-militar/50 rounded px-4 py-2">
              <div class="font-tactical text-xs text-gris-militar uppercase tracking-wider">Control</div>
              <div class="font-tactical text-sm text-verde-oliva font-semibold">BT + USB</div>
            </div>
            <div class="bg-azul-marino border border-verde-militar/50 rounded px-4 py-2">
              <div class="font-tactical text-xs text-gris-militar uppercase tracking-wider">Plataforma</div>
              <div class="font-tactical text-sm text-verde-oliva font-semibold">ARDUINO MEGA</div>
            </div>
            <div class="bg-azul-marino border border-verde-militar/50 rounded px-4 py-2">
              <div class="font-tactical text-xs text-gris-militar uppercase tracking-wider">Sensores</div>
              <div class="font-tactical text-sm text-verde-oliva font-semibold">PIR + HC-SR04</div>
            </div>
          </div>

          <button @click="scrollTo('hardware')" 
                  class="group relative bg-verde-militar hover:bg-verde-oliva text-blanco-suave font-tactical font-semibold px-8 py-4 rounded transition-all duration-300 tracking-widest uppercase text-sm overflow-hidden">
            <span class="relative z-10">Explorar Sistema</span>
            <div class="absolute inset-0 bg-verde-oliva transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
          </button>
        </div>

        <!-- Image -->
        <div class="order-1 lg:order-2 flex justify-center items-center relative">
          <div class="relative w-full max-w-md lg:max-w-lg">
            <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div class="radar-ring w-64 h-64 md:w-80 md:h-80" style="animation-delay: 0s;"></div>
              <div class="radar-ring w-64 h-64 md:w-80 md:h-80" style="animation-delay: 0.7s;"></div>
              <div class="radar-ring w-64 h-64 md:w-80 md:h-80" style="animation-delay: 1.4s;"></div>
            </div>
            <div class="absolute inset-0 bg-verde-oliva/10 rounded-full blur-3xl transform scale-75"></div>
            <div class="scan-effect relative z-10" ref="heroImage">
              <img src="/images/torreta.png" 
                   alt="Torreta Defensiva GT" 
                   class="w-full h-auto drop-shadow-[0_20px_50px_rgba(107,142,35,0.3)] relative z-10"
                   style="filter: drop-shadow(0 0 30px rgba(107,142,35,0.2));">
            </div>
            <div class="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-azul-marino/90 backdrop-blur border border-verde-oliva/50 rounded-lg px-4 py-2 flex items-center space-x-3 z-20">
              <div class="flex items-center space-x-1">
                <i class="fas fa-satellite-dish text-verde-oliva text-xs"></i>
                <span class="font-tactical text-xs text-blanco-suave">PIR ACTIVO</span>
              </div>
              <div class="w-px h-4 bg-gris-militar"></div>
              <div class="flex items-center space-x-1">
                <i class="fas fa-wave-square text-verde-oliva text-xs"></i>
                <span class="font-tactical text-xs text-blanco-suave">HC-SR04</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span class="font-tactical text-xs text-gris-militar tracking-widest mb-2">SCROLL</span>
        <i class="fas fa-chevron-down text-verde-oliva"></i>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAnimations } from '~/composables/useAnimations'

const heroImage = ref(null)
const { initHeroAnimations } = useAnimations()

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

const initCanvas = () => {
  const canvas = document.getElementById('hero-canvas')
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  let w, h
  const resize = () => {
    w = canvas.width = canvas.offsetWidth
    h = canvas.height = canvas.offsetHeight
  }
  resize()
  window.addEventListener('resize', resize)
  const gridSize = 40
  let offset = 0
  const draw = () => {
    ctx.clearRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(58, 77, 57, 0.15)'
    ctx.lineWidth = 1
    offset = (offset + 0.3) % gridSize
    for (let x = 0; x <= w; x += gridSize) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }
    for (let y = offset; y <= h; y += gridSize) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
    const sweepY = (Date.now() / 20) % (h + 200) - 100
    const gradient = ctx.createLinearGradient(0, sweepY - 50, 0, sweepY + 50)
    gradient.addColorStop(0, 'transparent')
    gradient.addColorStop(0.5, 'rgba(107, 142, 35, 0.15)')
    gradient.addColorStop(1, 'transparent')
    ctx.fillStyle = gradient
    ctx.fillRect(0, sweepY - 50, w, 100)
    requestAnimationFrame(draw)
  }
  draw()
}

onMounted(() => {
  setTimeout(() => {
    initCanvas()
    initHeroAnimations(heroImage)
  }, 100)
})
</script>

<style scoped>
.radar-ring {
  position: absolute;
  border: 2px solid #6B8E23;
  border-radius: 50%;
  animation: radar-pulse 2s infinite;
}
@keyframes radar-pulse {
  0% { transform: scale(1); opacity: 0.6; }
  100% { transform: scale(2.5); opacity: 0; }
}
</style>
