import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const tool = ref('pen')
  const penSize = ref(50)
  const eraserSize = ref(50)
  const avatarImage = ref(new URL('src/assets/images/default-avatar.png', import.meta.url).href)
  const avatarSize = ref(124)
  const avatarPosition = ref({ x: 495, y: 688 })
  const avatarShadowSize = ref(30)
  const name = ref('RANDOM BEAN')

  return {
    tool,
    penSize,
    eraserSize,
    avatarImage,
    avatarSize,
    avatarShadowSize,
    avatarPosition,
    name,
  }
})
