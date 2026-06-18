<template>
  <div class="p-6">
    <div class="flex items-center justify-between mb-6">
      <div><h2 class="text-xl font-bold">项目中心</h2><p class="text-sm text-slate-400">管理所有视频项目</p></div>
      <router-link to="/creation-wizard" class="bg-cta hover:bg-[#BE123A] text-white font-medium px-5 py-2 rounded-lg transition-colors">新建项目</router-link>
    </div>

    <!-- Filters -->
    <div class="flex gap-2 mb-6">
      <button
        v-for="f in filters"
        :key="f.key"
        class="text-xs px-3 py-1.5 rounded-full transition-colors cursor-pointer"
        :class="projectStore.filter === f.key ? 'bg-cta text-white' : 'border border-secondary/50 hover:border-cta'"
        @click="projectStore.setFilter(f.key)"
      >{{ f.label }}</button>
      <div class="flex-1"></div>
      <input
        v-model="projectStore.searchKeyword"
        type="text"
        placeholder="搜索项目..."
        class="bg-primary border border-secondary/50 rounded-lg px-3 py-1.5 text-xs w-48 focus:outline-none focus:border-cta"
      />
    </div>

    <!-- Project Grid -->
    <div class="grid grid-cols-4 gap-4">
      <ProjectCard
        v-for="project in projectStore.filteredProjects"
        :key="project.id"
        :project="project"
        @click="$router.push('/creation-wizard')"
      />
    </div>
    <div v-if="projectStore.filteredProjects.length === 0 && !projectStore.loading" class="text-center py-16 text-slate-500">
      <span class="w-16 h-16 text-slate-600 mx-auto mb-4 block" v-html="icons.folder"></span>
      <p>暂无项目</p>
      <router-link to="/creation-wizard" class="text-cta hover:underline text-sm mt-2 inline-block">创建第一个项目</router-link>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useProjectStore } from '@/stores/project'
import ProjectCard from '@/components/cards/ProjectCard.vue'
import { icons } from '@/icons'

const projectStore = useProjectStore()

const filters = [
  { key: 'all', label: '全部' },
  { key: 'draft', label: '草稿' },
  { key: 'generating', label: '生成中' },
  { key: 'exported', label: '已导出' },
]

onMounted(() => projectStore.fetchProjects())
</script>
