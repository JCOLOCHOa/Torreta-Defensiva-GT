<template>
  <section id="equipo" class="py-20 md:py-32 bg-azul-marino relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16 reveal">
        <div class="inline-flex items-center space-x-2 mb-4">
          <div class="h-px w-8 bg-verde-oliva"></div>
          <span class="font-tactical text-sm text-verde-oliva tracking-[0.2em] uppercase">Desarrollo</span>
          <div class="h-px w-8 bg-verde-oliva"></div>
        </div>
        <h2 class="font-tactical text-4xl md:text-5xl lg:text-6xl font-bold text-blanco-suave mb-4">EQUIPO DE DESARROLLO</h2>
        <p class="text-gris-militar max-w-2xl mx-auto">Ingeniería en Sistemas de Información — Centro Universitario de Chimaltenango</p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="(member, index) in team" :key="index" 
             class="bg-azul-profundo/60 border border-verde-militar/30 rounded-lg p-6 text-center card-lift reveal"
             :style="{ transitionDelay: index * 80 + 'ms' }">
          <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-verde-militar/20 border-2 border-verde-oliva/50 flex items-center justify-center">
            <span class="font-tactical text-2xl font-bold text-verde-oliva">{{ member.initials }}</span>
          </div>
          <h3 class="font-tactical text-lg font-bold text-blanco-suave mb-1">{{ member.name }}</h3>
          <p class="text-gris-militar text-sm mb-3">{{ member.role }}</p>
          <div class="inline-block bg-azul-marino rounded px-3 py-1">
            <span class="font-mono text-xs text-verde-oliva">{{ member.id }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const team = [
  { name: 'Esdras Abdias Teleguario Raquec', role: 'Desarrollo Firmware', id: '1990-22-19952', initials: 'ET' },
  { name: 'Axel Adolfo Quel Suy', role: 'Comunicación Bluetooth', id: '1990-22-17719', initials: 'AQ' },
  { name: 'José Geovanny Colocho Arévalo', role: 'Hardware y Ensamblaje', id: '1990-23-11924', initials: 'JC' },
  { name: 'Karol Sofía Hernández Luis', role: 'Documentación Técnica', id: '1990-23-17587', initials: 'KH' },
  { name: 'Medelyn Odalis Cajbón Quexel', role: 'Diseño 3D y Estructura', id: '1990-23-17758', initials: 'MC' },
  { name: 'Frank Lenin Jordan Sey Suy', role: 'Líder de Proyecto', id: '1990-18-21050', initials: 'FJ' },
]
</script>
