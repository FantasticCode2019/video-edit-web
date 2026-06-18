import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { ProjectAPI } from '@/api'

export const useProjectStore = defineStore('project', () => {
  const projects = ref([])
  const filter = ref('all')
  const searchKeyword = ref('')
  const loading = ref(false)

  const filteredProjects = computed(() => {
    let list = projects.value
    if (filter.value !== 'all') list = list.filter(p => p.status === filter.value)
    if (searchKeyword.value) list = list.filter(p => p.title.includes(searchKeyword.value))
    return list
  })

  const stats = computed(() => ({
    total: projects.value.length,
    generating: projects.value.filter(p => p.status === 'generating').length,
    completed: projects.value.filter(p => p.status === 'completed').length,
    exported: projects.value.filter(p => p.status === 'exported').length,
  }))

  async function fetchProjects() {
    loading.value = true
    try {
      const res = await ProjectAPI.list()
      if (res.ok) projects.value = res.data.items
    } finally {
      loading.value = false
    }
  }

  function setFilter(f) { filter.value = f }
  function setSearchKeyword(k) { searchKeyword.value = k }

  return {
    projects, filter, searchKeyword, loading, filteredProjects, stats,
    fetchProjects, setFilter, setSearchKeyword,
  }
})
