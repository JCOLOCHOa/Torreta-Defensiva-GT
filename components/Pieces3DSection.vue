<template>
  <section id="piezas3d" class="py-20 md:py-32 bg-azul-marino relative overflow-hidden">
    <div class="absolute top-0 right-0 w-96 h-96 bg-verde-militar/5 rounded-full blur-3xl"></div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="text-center mb-16 reveal">
        <div class="inline-flex items-center space-x-2 mb-4">
          <div class="h-px w-8 bg-verde-oliva"></div>
          <span class="font-tactical text-sm text-verde-oliva tracking-[0.2em] uppercase">Fabricación</span>
          <div class="h-px w-8 bg-verde-oliva"></div>
        </div>
        <h2 class="font-tactical text-4xl md:text-5xl lg:text-6xl font-bold text-blanco-suave mb-4">PIEZAS IMPRESAS EN 3D</h2>
        <p class="text-gris-militar max-w-2xl mx-auto">Estructura completa modelada e impresa en PLA. Cada pieza cumple una función mecánica real dentro del sistema.</p>
      </div>

      <div class="space-y-6">
        <div v-for="(piece, index) in pieces3d" :key="index" 
             class="bg-azul-profundo/60 border border-verde-militar/30 rounded-lg p-6 md:p-8 reveal"
             :class="index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'">
          <div class="flex flex-col md:flex-row md:items-center gap-6">
            <div class="flex-shrink-0 w-16 h-16 bg-verde-militar/20 rounded-lg flex items-center justify-center border border-verde-oliva/30">
              <span class="font-tactical text-2xl font-bold text-verde-oliva">0{{ index + 1 }}</span>
            </div>
            <div class="flex-grow">
              <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                <h3 class="font-tactical text-xl md:text-2xl font-bold text-blanco-suave">{{ piece.name }}</h3>
                <span class="font-mono text-sm text-verde-oliva mt-1 md:mt-0">{{ piece.dims }}</span>
              </div>
              <p class="text-gris-militar">{{ piece.function }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const pieces3d = [
  { name: 'Base', dims: '135.86 × 135.86 × 3.97 mm', function: 'Plataforma fija que sostiene el mecanismo completo. Sirve de anclaje para el servo pan y punto de referencia 0° del sistema.' },
  { name: 'Base Superior', dims: '125 × 125 × 30 mm', function: 'Plataforma circular que gira sobre la base. Aloja la parte móvil con el servo de giro horizontal.' },
  { name: 'Parte Móvil', dims: '50.33 × 52.99 × 34.28 mm', function: 'Componente rotatorio accionado por el servo MG996R. Transmite el movimiento de giro horizontal al sistema de apuntado.' },
  { name: 'Soporte Servo', dims: '94.6 × 33.41 × 27.02 mm', function: 'Aloja y fija el servo MG90S que controla la inclinación vertical del cañón.' },
  { name: 'Módulo Misiles', dims: '30.54 × 66.94 × 45 mm', function: 'Estructura que aloja los proyectiles y mecanismo de disparo. Diseñada para alinearse con el eje de apuntado.' },
]
</script>
