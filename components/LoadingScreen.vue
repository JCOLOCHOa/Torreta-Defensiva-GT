<template>
  <div class="loader-screen fixed inset-0 bg-azul-profundo z-[10000] flex flex-col items-center justify-center">
    <div class="text-center">
      <div class="font-tactical text-3xl md:text-5xl font-bold text-verde-oliva mb-2 tracking-widest">TDGT</div>
      <div class="font-tactical text-sm md:text-base text-gris-militar tracking-[0.3em]">SISTEMA INICIANDO</div>
      <div class="loader-bar w-[200px] h-1 bg-azul-marino mt-6 relative overflow-hidden rounded">
        <div class="loader-progress absolute left-0 top-0 h-full bg-verde-oliva transition-all duration-300" :style="{ width: progress + '%' }"></div>
      </div>
      <div class="font-tactical text-xs text-gris-militar mt-3 tracking-wider">{{ text }}</div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  progress: { type: Number, default: 0 },
  text: { type: String, default: '' }
})
</script>

<style scoped>
.loader-screen {
  font-family: 'Rajdhani', sans-serif;
}
</style>
