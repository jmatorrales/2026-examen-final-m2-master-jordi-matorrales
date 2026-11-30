<script setup>
// Recibe el libro del padre y avisa cuando se quiere volver
defineProps({ libro: Object })
defineEmits(['volver'])
</script>

<template>
  <div class="bg-white rounded-lg shadow p-6">
    <button class="mb-4 underline" @click="$emit('volver')">← Volver</button>
    <h2 class="text-2xl font-bold">{{ libro.title }}</h2>
    <p>Autor: {{ libro.author }}</p>
    <p>Año: {{ libro.year }}</p>
    <p>Género: {{ libro.genre }}</p>
  </div>
</template>