<template>
  <span
    class="text-[10px] px-1.5 py-0.5 rounded font-medium"
    :class="badgeClass"
  >{{ label }}</span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: { type: String, required: true },
})

const statusMap = {
  draft: { class: 'bg-slate-500/20 text-slate-400', label: '草稿' },
  generating: { class: 'bg-cta/15 text-cta', label: '生成中' },
  completed: { class: 'bg-emerald-500/15 text-emerald-400', label: '已完成' },
  exported: { class: 'bg-blue-500/15 text-blue-400', label: '已导出' },
  running: { class: 'bg-cta/15 text-cta', label: '处理中' },
  queued: { class: 'bg-slate-500/20 text-slate-400', label: '排队中' },
}

const badgeClass = computed(() => statusMap[props.status]?.class || statusMap.draft.class)
const label = computed(() => statusMap[props.status]?.label || props.status)
</script>
