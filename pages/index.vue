<template>
  <div>
    <HeroSection />
    <StatsBar />
    <HardwareSection />
    <Pieces3DSection />
    <ModesSection />
    <ExtrasSection />
    <TeamSection />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAnimations } from '~/composables/useAnimations'

const { initScrollReveal } = useAnimations()

onMounted(() => {
  setTimeout(() => {
    initScrollReveal()
  }, 800)
})
</script>
