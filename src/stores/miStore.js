import { defineStore } from 'pinia'

export const useMiStore = defineStore('mi', {
  state: () => ({
    contador: 0
  }),
  actions: {
    incrementar() {
      this.contador++
    }
  }
})
/** Para usarlo en un componente:
    import { useMiStore } from '@/stores/miStore'

    export default {
      setup() {
        const store = useMiStore()
        return { store }
      }
    }
*/