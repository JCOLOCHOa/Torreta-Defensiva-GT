<template>
  <section id="hardware" class="py-20 md:py-32 bg-azul-profundo grid-bg relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16 reveal">
        <div class="inline-flex items-center space-x-2 mb-4">
          <div class="h-px w-8 bg-verde-oliva"></div>
          <span class="font-tactical text-sm text-verde-oliva tracking-[0.2em] uppercase">Segmento 01</span>
          <div class="h-px w-8 bg-verde-oliva"></div>
        </div>
        <h2 class="font-tactical text-4xl md:text-5xl lg:text-6xl font-bold text-blanco-suave mb-4">ARQUITECTURA DE HARDWARE</h2>
        <p class="text-gris-militar max-w-2xl mx-auto">Validación e integración de todos los componentes obligatorios y adicionales que conforman el sistema robótico.</p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="(item, index) in hardware" :key="index" 
             class="bg-azul-marino/60 backdrop-blur border border-verde-militar/30 rounded-lg p-6 card-lift tactical-border reveal"
             :style="{ transitionDelay: index * 100 + 'ms' }">
          <div class="flex items-start justify-between mb-4">
            <div class="w-12 h-12 bg-verde-militar/20 rounded-lg flex items-center justify-center border border-verde-oliva/30">
              <i :class="item.icon" class="text-verde-oliva text-xl"></i>
            </div>
            <span class="font-tactical text-xs text-gris-militar bg-azul-profundo px-2 py-1 rounded">{{ item.tag }}</span>
          </div>
          <h3 class="font-tactical text-xl font-bold text-blanco-suave mb-2">{{ item.title }}</h3>
          <p class="text-gris-militar text-sm leading-relaxed mb-3">{{ item.desc }}</p>
          <div class="text-xs text-verde-oliva font-mono bg-azul-profundo/50 rounded px-3 py-2 border-l-2 border-verde-oliva">
            {{ item.spec }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const hardware = [
  { icon: 'fas fa-microchip', tag: 'Principal', title: 'Arduino Mega 2560', desc: 'Controlador principal que gestiona sensores, actuadores y dos canales de comunicación simultáneos sin conflictos.', spec: 'ATmega2560 | 54 I/O | 256KB Flash' },
  { icon: 'fas fa-wifi', tag: 'BT', title: 'Módulo Bluetooth HC-05', desc: 'Conectado al Serial1 del Arduino (pines 18/19). Permite control manual desde app móvil MIT App Inventor.', spec: 'Serial Bluetooth | Divisor voltaje RXD' },
  { icon: 'fas fa-eye', tag: 'Sensores', title: 'PIR + Ultrasónico', desc: 'PIR HC-SR501 detecta movimiento térmico 3-7m. HC-SR04 mide distancia para determinar rango de disparo.', spec: 'Pin 7 (PIR) | Pins 8-9 (HCSR04)' },
  { icon: 'fas fa-crosshairs', tag: 'Actuadores', title: 'Servos + MOSFETs', desc: 'MG996R controla giro horizontal 180°. MG90S controla inclinación ±45°. 4 MOSFETs IRF44N controlan disparo por canal.', spec: '2x Servo | 4x IRF44N N-Channel' },
  { icon: 'fas fa-cube', tag: 'Estructura', title: 'Piezas 3D PLA', desc: '4 piezas impresas: base fija, plataforma rotatoria, soporte servo tilt y módulo de misiles.', spec: 'PLA | 135x135mm Base' },
  { icon: 'fas fa-shield-alt', tag: 'Seguridad', title: 'Sistema ARM', desc: 'Relay 5V implementa armado de seguridad. La torreta no dispara sin activación deliberada del operador.', spec: 'FE_SRly 10A | Prevención accidental' },
  { icon: 'fas fa-bolt', tag: 'Alimentación', title: 'Batería + Regulador', desc: 'LiPo 7.4V 2200mAh proporciona autonomía. LM2596 step-down ajustable convierte a 6V para servos.', spec: '2S LiPo XT60 | LM2596 3A' },
  { icon: 'fas fa-bullseye', tag: 'Óptica', title: 'Láser + Indicadores', desc: 'Láser KY-008 confirma apuntado visual. LEDs rojo/verde y buzzer 85dB para notificación multimodal.', spec: '650nm 5mW | LEDs 5mm | 85dB' },
]
</script>
