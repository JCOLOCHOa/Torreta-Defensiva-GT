<template>
  <section class="bg-azul-marino border-y border-verde-militar/30 py-8 md:py-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
        <div v-for="(stat, index) in stats" :key="index" class="text-center reveal" ref="statCards">
          <div class="font-tactical text-3xl md:text-4xl font-bold text-verde-oliva stat-number" :data-target="stat.value">0</div>
          <div class="font-tactical text-xs md:text-sm text-gris-militar uppercase tracking-wider mt-1">{{ stat.label }}</div>
          <div class="text-xs text-gris-militar/60 mt-1">{{ stat.sublabel }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAnimations } from '~/composables/useAnimations'

const statCards = ref([])
const { initStatCounters } = useAnimations()

const stats = [
  { value: 28, label: 'Eventos', sublabel: 'Registrados' },
  { value: 7, label: 'Disparos', sublabel: 'Ejecutados' },
  { value: 3, label: 'Detecciones', sublabel: 'PIR Activas' },
  { value: 5, label: 'Modos', sublabel: 'Cambios registrados' },
]

onMounted(() => {
  setTimeout(() => initStatCounters(statCards.value), 500)
})
</script>
