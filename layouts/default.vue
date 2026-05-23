<template>
  <div class="scanlines">
    <LoadingScreen v-if="loading" :progress="loadProgress" :text="loadText" />
    <TheNavbar />
    <slot />
    <TheFooter />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'

const loading = ref(true)
const loadProgress = ref(0)
const loadText = ref('CARGANDO MÓDULOS...')

onMounted(() => {
  const interval = setInterval(() => {
    loadProgress.value += Math.random() * 15
    if (loadProgress.value > 30) loadText.value = 'INICIALIZANDO SENSORES...'
    if (loadProgress.value > 60) loadText.value = 'CALIBRANDO SERVOS...'
    if (loadProgress.value > 85) loadText.value = 'SISTEMA LISTO'
    if (loadProgress.value >= 100) {
      loadProgress.value = 100
      clearInterval(interval)
      setTimeout(() => {
        gsap.to('.loader-screen', {
          opacity: 0,
          duration: 0.8,
          ease: 'power2.inOut',
          onComplete: () => { loading.value = false }
        })
      }, 500)
    }
  }, 200)
})
</script>
