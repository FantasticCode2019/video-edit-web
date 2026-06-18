<template>
  <div class="flex h-screen overflow-hidden">
    <AppSidebar v-if="!isGuestPage && !isWorkflow" />
    <main class="flex-1 flex flex-col overflow-hidden">
      <AppHeader v-if="!isGuestPage" />
      <WorkflowCarousel v-if="isWorkflow" />
      <div class="flex-1 overflow-y-auto">
        <router-view />
      </div>
    </main>
    <TaskPanel v-if="!isGuestPage" />
    <ToastContainer />
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import AppSidebar from './AppSidebar.vue'
import AppHeader from './AppHeader.vue'
import WorkflowCarousel from './WorkflowCarousel.vue'
import TaskPanel from './TaskPanel.vue'
import ToastContainer from '@/components/common/ToastContainer.vue'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const appStore = useAppStore()

const isGuestPage = computed(() => route.meta.guest === true)
const isWorkflow = computed(() => appStore.isWorkflowPage(route.path))

function handleKeydown(e) {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault()
    appStore.toggleTaskPanel()
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>
