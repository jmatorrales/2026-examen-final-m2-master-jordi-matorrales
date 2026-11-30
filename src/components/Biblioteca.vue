<script setup>
import { useMisLibrosStore } from '@/stores/misLibros'
import Libro from './Libro.vue'

// Store con la lista de libros y el libro seleccionado
const store = useMisLibrosStore()
</script>

<template>
  <div class="bg-amber-200 min-h-screen px-10 pt-3">
    <!-- detalle del libro seleccionado -->
    <Libro
      v-if="store.libroSeleccionado"
      :libro="store.libroSeleccionado"
      @volver="store.volver()"
    />

    <!-- Lista de tarjetas -->
    <template v-else>
      <p class="text-3xl mb-6">Biblioteca personal de libros</p>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div
          v-for="libro in store.libros"
          :key="libro.id"
          class="bg-white rounded-lg shadow p-4 cursor-pointer hover:shadow-lg"
          @click="store.seleccionar(libro)"
        >
          <h2 class="font-bold">{{ libro.title }}</h2>
          <p>{{ libro.author }}</p>
        </div>
      </div>
    </template>
  </div>
</template>