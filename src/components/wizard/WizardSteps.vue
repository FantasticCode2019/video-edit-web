<template>
  <div class="space-y-1">
    <div
      v-for="(step, index) in steps"
      :key="step.key"
      @click="$emit('select-step', step.key)"
      class="flex items-center gap-2.5 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-150"
      :class="{
        'bg-cta/10 text-text-primary': step.key === currentStep,
        'text-slate-400 hover:bg-secondary/30': step.key !== currentStep && index > currentStepIndex,
        'text-slate-500': index < currentStepIndex,
      }"
    >
      <span
        class="w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0 transition-all"
        :class="{
          'bg-cta border-cta text-white': step.key === currentStep,
          'bg-emerald-600 border-emerald-600 text-white': index < currentStepIndex,
          'border-slate-600 text-slate-500': step.key !== currentStep && index > currentStepIndex,
        }"
      >
        <span v-if="index < currentStepIndex" class="w-3 h-3" v-html="icons.check"></span>
        <span v-else>{{ index + 1 }}</span>
      </span>
      <div>
        <div class="text-sm font-medium">{{ step.label }}</div>
        <div class="text-[10px] text-slate-500">{{ step.desc }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { icons } from '@/icons'

const props = defineProps({
  currentStep: { type: String, required: true },
})

defineEmits(['select-step'])

const steps = [
  { key: 'topic', label: '选题定文案', desc: '确定方向与脚本' },
  { key: 'storyboard', label: '拆分镜头脚本', desc: '画面规划' },
  { key: 'material', label: '生成画面素材', desc: '视频与图片' },
  { key: 'sound', label: 'AI 配音与音效', desc: '声音合成' },
  { key: 'edit', label: '智能剪辑', desc: '拼接成片' },
  { key: 'export', label: '导出分发', desc: '输出成片' },
]

const currentStepIndex = computed(() => steps.findIndex(s => s.key === props.currentStep))
</script>
