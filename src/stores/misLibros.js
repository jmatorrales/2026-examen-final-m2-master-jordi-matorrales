// src/stores/misLibros.js
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMisLibrosStore = defineStore('misLibros', () => {
  // Lista de libros
  const libros = ref([
    { id: 1, title: 'El Quijote', author: 'Miguel de Cervantes', year: 1605, genre: 'Novela' },
    { id: 2, title: 'El Hobbit', author: 'J.R.R. Tolkien', year: 1937, genre: 'Fantasía' },
    { id: 3, title: 'Carl el Mazmorrero', author: 'Matt Dinniman', year: 2020, genre: 'LitRPG' },
    { id: 4, title: 'Un mundo feliz', author: 'Aldous Huxley', year: 1932, genre: 'Distopía' },
    { id: 5, title: 'La metamorfosis', author: 'Franz Kafka', year: 1915, genre: 'Ficción' },
    { id: 6, title: 'La mala costumbre', author: 'Alana S. Portero', year: 2023, genre: 'Novela' },
    { id: 7, title: 'La asistenta del villano', author: 'Hannah Nicole Maehrer', year: 2023, genre: 'Fantasia' },
    { id: 8, title: 'La asistenta', author: 'Freida McFadden', year: 2022, genre: 'Thriller' }
  ])

  // Libro que se está viendo (null = se muestra la lista)
  const libroSeleccionado = ref(null)

  function seleccionar(libro) { libroSeleccionado.value = libro }
  function volver() { libroSeleccionado.value = null }

  // El return va DENTRO de la función, antes del cierre
  return { libros, libroSeleccionado, seleccionar, volver }
}) // <- este cierre va al final de todo