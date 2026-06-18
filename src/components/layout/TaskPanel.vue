<template>
  <aside
    v-show="appStore.taskPanelOpen"
    class="w-80 bg-primary border-l border-secondary/50 flex flex-col shrink-0 overflow-hidden"
  >
    <div class="p-4 border-b border-secondary/50 flex items-center justify-between">
      <h3 class="font-semibold text-text-primary">任务队列</h3>
      <button @click="appStore.toggleTaskPanel" class="text-slate-400 hover:text-white">
        <span class="w-4 h-4 block" v-html="icons.x"></span>
      </button>
    </div>
    <div class="flex-1 overflow-y-auto p-4 space-y-3">
      <div
        v-for="task in appStore.tasks"
        :key="task.id"
        class="bg-secondary/20 border border-secondary/50 rounded-lg p-3"
      >
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-medium">{{ task.type }}</span>
          <span
            class="text-[10px]"
            :class="{
              'text-cta': task.status === 'running',
              'text-emerald-400': task.status === 'completed',
              'text-slate-500': task.status === 'queued'
            }"
          >
            {{ task.status === 'running' ? '处理中' : task.status === 'completed' ? '已完成' : '排队中' }}
          </span>
        </div>
        <div class="text-[10px] text-slate-500 mb-2">{{ task.message }}</div>
        <div
          v-if="task.status !== 'completed'"
          class="w-full h-1 bg-primary rounded-full overflow-hidden"
        >
          <div
            class="h-full rounded-full"
            :class="[task.status === 'running' ? 'bg-cta shimmer' : 'bg-slate-600']"
            :style="{ width: task.progress + '%' }"
          ></div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { useAppStore } from '@/stores/app'
import { icons } from '@/icons'

const appStore = useAppStore()
</script>
