<template>
  <section id="extras" class="py-20 md:py-32 bg-azul-profundo grid-bg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16 reveal">
        <div class="inline-flex items-center space-x-2 mb-4">
          <div class="h-px w-8 bg-verde-oliva"></div>
          <span class="font-tactical text-sm text-verde-oliva tracking-[0.2em] uppercase">Valor Agregado</span>
          <div class="h-px w-8 bg-verde-oliva"></div>
        </div>
        <h2 class="font-tactical text-4xl md:text-5xl font-bold text-blanco-suave mb-4">COMPONENTES ADICIONALES</h2>
        <p class="text-gris-militar max-w-2xl mx-auto">Elementos incorporados para aumentar capacidades, seguridad operativa y enriquecer la demostración.</p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div v-for="(extra, index) in extras" :key="index" 
             class="bg-azul-marino/40 border border-verde-militar/20 rounded-lg p-5 hover:border-verde-oliva/50 transition-all duration-300 reveal">
          <div class="flex items-center space-x-3 mb-3">
            <div class="w-10 h-10 rounded bg-verde-militar/20 flex items-center justify-center">
              <i :class="extra.icon" class="text-verde-oliva"></i>
            </div>
            <div>
              <h4 class="font-tactical text-sm font-bold text-blanco-suave">{{ extra.name }}</h4>
              <span class="text-xs text-gris-militar font-mono">{{ extra.spec }}</span>
            </div>
          </div>
          <p class="text-xs text-gris-militar leading-relaxed">{{ extra.value }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const extras = [
  { icon: 'fas fa-bolt', name: 'MOSFET IRF44N', spec: 'N-Channel 55V 49A', value: 'Control de 4 canales de disparo independientes con alta corriente desde señales digitales de 5V.' },
  { icon: 'fas fa-lock', name: 'Relay 5V', spec: 'FE_SRly 1 canal 10A', value: 'Sistema de armado de seguridad. Previene disparos accidentales sin activación deliberada.' },
  { icon: 'fas fa-bullseye', name: 'Láser KY-008', spec: '650nm 5mW 5V', value: 'Indicador óptico de apuntado. Se activa al adquirir objetivo para confirmar dirección visualmente.' },
  { icon: 'fas fa-lightbulb', name: 'LEDs Rojo/Verde', spec: '5mm 2V/2.2V 20mA', value: 'Indicadores visuales de estado: verde = espera, rojo = alerta activa / objetivo detectado.' },
  { icon: 'fas fa-volume-up', name: 'Buzzer 5V', spec: '85dB frecuencia fija', value: 'Sirena de alerta sonora al detectar movimiento en modo automático. Notificación multimodal.' },
  { icon: 'fas fa-battery-full', name: 'Batería LiPo', spec: '7.4V 2200mAh 2S XT60', value: 'Alimentación autónoma para operación en campo sin dependencia de cable USB.' },
]
</script>
