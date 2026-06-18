<template>
  <div
    class="bg-primary border rounded-xl p-4 cursor-pointer transition-all duration-150"
    :class="selected ? 'border-cta bg-cta/5' : 'border-secondary/50 hover:border-cta'"
    @click="$emit('select')"
  >
    <div class="flex items-start justify-between mb-2">
      <div class="font-medium text-sm flex-1">{{ topic.title }}</div>
      <span class="text-[10px] bg-cta/20 text-cta px-1.5 py-0.5 rounded shrink-0 ml-2">钩子强度 {{ topic.hookStrength }}</span>
    </div>
    <div class="text-xs text-slate-500 mb-2">{{ topic.outline }}</div>
    <div class="flex gap-3 text-[10px] text-slate-600">
      <span>{{ topic.style }}</span><span>·</span><span>约{{ topic.estimatedDuration }}秒</span><span>·</span><span>文案分 {{ topic.copyScore }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  topic: { type: Object, required: true },
  selected: { type: Boolean, default: false },
})
defineEmits(['select'])
</script>
