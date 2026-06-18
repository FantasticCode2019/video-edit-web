<template>
  <Teleport to="body">
    <TransitionGroup
      name="toast"
      tag="div"
      class="fixed top-5 right-5 z-[9999] space-y-2"
    >
      <div
        v-for="toast in appStore.toasts"
        :key="toast.id"
        class="px-5 py-3 rounded-xl text-sm font-medium max-w-xs shadow-lg"
        :class="{
          'bg-emerald-900/90 text-emerald-300 border border-emerald-700': toast.type === 'success',
          'bg-secondary/90 text-indigo-300 border border-indigo-700': toast.type === 'info',
          'bg-amber-900/90 text-amber-300 border border-amber-700': toast.type === 'warning',
          'bg-red-900/90 text-red-300 border border-red-700': toast.type === 'error',
        }"
      >
        {{ toast.message }}
      </div>
    </TransitionGroup>
  </Teleport>
</template>

<script setup>
import { useAppStore } from '@/stores/app'
const appStore = useAppStore()
</script>
