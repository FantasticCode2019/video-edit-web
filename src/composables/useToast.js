import { useAppStore } from '@/stores/app'

let toastId = 0

export function useToast() {
  const appStore = useAppStore()

  function addToast(type, message) {
    const id = ++toastId
    appStore.addToast({ id, type, message })
    setTimeout(() => appStore.removeToast(id), 3000)
  }

  return { addToast }
}
