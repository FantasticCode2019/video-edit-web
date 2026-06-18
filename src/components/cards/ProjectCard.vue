<template>
  <div
    class="bg-primary border border-secondary/50 rounded-xl overflow-hidden cursor-pointer hover:border-cta/50 hover:-translate-y-px transition-all duration-150"
    @click="$emit('click')"
  >
    <div class="h-28 bg-secondary flex items-center justify-center relative">
      <span class="w-12 h-12 text-slate-600 block" v-html="icons.film"></span>
      <StatusBadge :status="project.status" class="absolute top-2 right-2" />
    </div>
    <div class="p-3">
      <div class="font-medium text-sm mb-1">{{ project.title }}</div>
      <div class="text-xs text-slate-500 flex items-center gap-2">
        <span>{{ project.aspectRatio }}</span>
        <span>·</span>
        <span>{{ project.duration ? project.duration + 's' : '-' }}</span>
        <span>·</span>
        <span>{{ formatDate(project.createdAt) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import StatusBadge from '@/components/common/StatusBadge.vue'
import { icons } from '@/icons'

defineProps({ project: { type: Object, required: true } })
defineEmits(['click'])

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  const now = new Date()
  const diff = now - d
  if (diff < 86400000) return Math.floor(diff / 3600000) + '小时前'
  if (diff < 604800000) return Math.floor(diff / 86400000) + '天前'
  return d.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
}
</script>
