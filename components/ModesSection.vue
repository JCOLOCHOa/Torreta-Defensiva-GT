<template>
  <section id="modos" class="py-20 md:py-32 bg-azul-marino relative">
    <div class="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-azul-profundo to-transparent"></div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="text-center mb-16 reveal">
        <div class="inline-flex items-center space-x-2 mb-4">
          <div class="h-px w-8 bg-verde-oliva"></div>
          <span class="font-tactical text-sm text-verde-oliva tracking-[0.2em] uppercase">Operación</span>
          <div class="h-px w-8 bg-verde-oliva"></div>
        </div>
        <h2 class="font-tactical text-4xl md:text-5xl lg:text-6xl font-bold text-blanco-suave mb-4">MODO DE OPERACIÓN</h2>
        <p class="text-gris-militar max-w-2xl mx-auto">Control manual del sistema a través de dos canales independientes: Bluetooth y USB Serial.</p>
      </div>

      <div class="max-w-3xl mx-auto">
        <div class="bg-azul-profundo/80 border border-verde-militar/40 rounded-lg p-8 relative overflow-hidden reveal">
          <div class="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>
          <div class="relative z-10">
            <div class="flex items-center space-x-3 mb-6">
              <div class="w-14 h-14 bg-azul-marino/50 rounded-full flex items-center justify-center border-2 border-blue-400">
                <i class="fas fa-gamepad text-blue-400 text-xl"></i>
              </div>
              <div>
                <h3 class="font-tactical text-2xl font-bold text-blanco-suave">MODO MANUAL</h3>
                <span class="text-xs text-blue-400 font-tactical tracking-wider">CONTROL OPERADOR</span>
              </div>
            </div>
            <ul class="space-y-4">
              <li class="flex items-start space-x-3">
                <i class="fas fa-check text-blue-400 mt-1"></i>
                <span class="text-gris-militar text-sm">Control total vía app móvil MIT App Inventor por Bluetooth (HC-05).</span>
              </li>
              <li class="flex items-start space-x-3">
                <i class="fas fa-check text-blue-400 mt-1"></i>
                <span class="text-gris-militar text-sm">Control por terminal USB con script Python en tiempo real (COM3 @ 115200).</span>
              </li>
              <li class="flex items-start space-x-3">
                <i class="fas fa-check text-blue-400 mt-1"></i>
                <span class="text-gris-militar text-sm">Movimiento preciso Pan (180°) y Tilt (±45°) por comando individual.</span>
              </li>
              <li class="flex items-start space-x-3">
                <i class="fas fa-check text-blue-400 mt-1"></i>
                <span class="text-gris-militar text-sm">Disparo selectivo por canal individual (CH1-CH4) con MOSFETs IRF44N.</span>
              </li>
              <li class="flex items-start space-x-3">
                <i class="fas fa-check text-blue-400 mt-1"></i>
                <span class="text-gris-militar text-sm">Láser KY-008 para confirmación visual de apuntado antes de disparo.</span>
              </li>
              <li class="flex items-start space-x-3">
                <i class="fas fa-check text-blue-400 mt-1"></i>
                <span class="text-gris-militar text-sm">Sistema de armado con relay de seguridad — activación deliberada obligatoria.</span>
              </li>
              <li class="flex items-start space-x-3">
                <i class="fas fa-check text-blue-400 mt-1"></i>
                <span class="text-gris-militar text-sm">Indicadores LED (rojo/verde) y buzzer 85dB para estado en tiempo real.</span>
              </li>
            </ul>
            <div class="mt-6 pt-6 border-t border-verde-militar/30">
              <div class="flex items-center justify-between text-sm">
                <span class="text-gris-militar">Canales activos</span>
                <span class="font-tactical text-blue-400">BLUETOOTH + USB</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
