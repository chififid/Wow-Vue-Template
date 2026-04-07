export const useAppStore = defineStore('app', () => {
  const isModalOpen = ref(false)
  const activeModal = ref<string | null>(null)

  function openModal(name: string) {
    activeModal.value = name
    isModalOpen.value = true
  }

  function closeModal() {
    activeModal.value = null
    isModalOpen.value = false
  }

  return { isModalOpen, activeModal, openModal, closeModal }
})
