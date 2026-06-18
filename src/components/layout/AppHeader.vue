<template>
  <header class="h-14 bg-primary border-b border-secondary/50 flex items-center justify-between px-6 shrink-0">
    <div class="flex items-center gap-4">
      <button v-if="!isWorkflow" @click="appStore.toggleSidebar" class="text-slate-400 hover:text-white transition-colors" title="折叠侧边栏">
        <span class="w-5 h-5 block" v-html="icons.menu"></span>
      </button>
      <div class="text-sm text-slate-400">
        <span class="text-slate-300">{{ route.meta?.title || '首页' }}</span>
      </div>
    </div>

    <div class="flex items-center gap-4">
      <button class="relative text-slate-400 hover:text-white transition-colors" @click="appStore.toggleTaskPanel">
        <span class="w-5 h-5 block" v-html="icons.bell"></span>
        <span
          v-if="appStore.activeTaskCount > 0"
          class="absolute -top-1 -right-1 w-4 h-4 bg-cta rounded-full text-[10px] flex items-center justify-center"
        >{{ appStore.activeTaskCount }}</span>
      </button>
      <router-link
        to="/creation-wizard"
        class="bg-cta hover:bg-[#BE123A] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
      >
        新建项目
      </router-link>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { icons } from '@/icons'

const route = useRoute()
const appStore = useAppStore()

const isWorkflow = computed(() => appStore.isWorkflowPage(route.path))
</script>
