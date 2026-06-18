import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  const sidebarCollapsed = ref(false)
  const taskPanelOpen = ref(false)

  const workflowRoutes = [
    '/script-center', '/storyboard', '/material',
    '/sound-center', '/smart-editing', '/subtitle-editor',
    '/effects-packaging', '/export-distribution',
  ]

  const completedSteps = ref(JSON.parse(localStorage.getItem('completedSteps') || '[]'))

  function isWorkflowPage(path) {
    return workflowRoutes.includes(path)
  }

  function markStepCompleted(path) {
    if (!completedSteps.value.includes(path)) {
      completedSteps.value.push(path)
      localStorage.setItem('completedSteps', JSON.stringify(completedSteps.value))
    }
  }
  const toasts = ref([])
  const tasks = ref([
    { id: 'task_1', type: '视频生成', status: 'running', progress: 65, message: '镜头 4 - 正在生成...' },
    { id: 'task_2', type: '视频生成', status: 'queued', progress: 0, message: '镜头 5 - 排队等待中' },
    { id: 'task_3', type: '配音合成', status: 'running', progress: 40, message: '正在合成旁白音频...' },
    { id: 'task_4', type: '导出', status: 'completed', progress: 100, message: '职场沟通技巧_抖音版.mp4' },
  ])

  const activeTaskCount = computed(() => tasks.value.filter(t => t.status === 'running' || t.status === 'queued').length)

  function toggleSidebar() { sidebarCollapsed.value = !sidebarCollapsed.value }
  function toggleTaskPanel() { taskPanelOpen.value = !taskPanelOpen.value }

  function addToast(toast) { toasts.value.push(toast) }
  function removeToast(id) { toasts.value = toasts.value.filter(t => t.id !== id) }

  function fetchTasks() {
    // Would call TaskAPI.list() in production
  }

  return {
    sidebarCollapsed, taskPanelOpen, toasts, tasks, activeTaskCount,
    toggleSidebar, toggleTaskPanel, addToast, removeToast, fetchTasks,
    workflowRoutes, completedSteps, isWorkflowPage, markStepCompleted,
  }
})
