<template>
  <nav class="fixed top-0 w-full z-50 bg-azul-marino/95 backdrop-blur-md border-b border-verde-militar/30">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <div class="flex items-center space-x-3">
          <div class="w-8 h-8 bg-verde-militar rounded flex items-center justify-center">
            <i class="fas fa-crosshairs text-blanco-suave text-sm"></i>
          </div>
          <span class="font-tactical text-xl font-bold text-blanco-suave tracking-wider">TDGT</span>
        </div>

        <div class="hidden md:flex items-center space-x-8">
          <a v-for="item in menuItems" :key="item.id" 
             @click.prevent="scrollTo(item.id)"
             class="font-tactical text-sm text-gris-militar hover:text-verde-oliva transition-colors cursor-pointer tracking-wider uppercase">
            {{ item.label }}
          </a>
        </div>

        <button @click="menuOpen = !menuOpen" class="md:hidden text-blanco-suave p-2">
          <i :class="menuOpen ? 'fas fa-times' : 'fas fa-bars'" class="text-xl"></i>
        </button>
      </div>
    </div>

    <div class="mobile-menu fixed top-16 right-0 w-64 h-[calc(100vh-4rem)] bg-azul-marino border-l border-verde-militar/30 md:hidden transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
         :class="menuOpen ? 'translate-x-0' : 'translate-x-full'">
      <div class="p-6 space-y-6">
        <a v-for="item in menuItems" :key="item.id"
           @click.prevent="scrollTo(item.id); menuOpen = false"
           class="block font-tactical text-lg text-gris-militar hover:text-verde-oliva transition-colors cursor-pointer tracking-wider uppercase border-b border-verde-militar/20 pb-3">
          {{ item.label }}
        </a>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const menuOpen = ref(false)

const menuItems = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'hardware', label: 'Hardware' },
  { id: 'modos', label: 'Modos' },
  { id: 'equipo', label: 'Equipo' },
]

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>
