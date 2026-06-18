<template>
  <div class="shrink-0 bg-primary border-b border-secondary/50 py-4 px-6 select-none" @keydown="handleKeydown" tabindex="0">
    <!-- Step indicators -->
    <div class="flex items-center justify-center gap-2 mb-4">
      <div
        v-for="(step, i) in steps"
        :key="step.to"
        class="w-2 h-2 rounded-full transition-all duration-300 cursor-pointer"
        :class="i === currentIndex ? 'bg-cta w-6' : isCompleted(step.to) ? 'bg-emerald-500' : 'bg-slate-600 hover:bg-slate-500'"
        @click="goTo(i)"
      />
    </div>

    <!-- Carousel cards -->
    <div class="flex items-center justify-center gap-4">
      <!-- Prev arrow -->
      <button
        @click="prev"
        class="w-9 h-9 rounded-full bg-secondary/50 hover:bg-secondary text-slate-400 hover:text-white flex items-center justify-center transition-all shrink-0"
        :class="{ 'opacity-30 pointer-events-none': currentIndex === 0 }"
      >
        <span class="w-4 h-4" v-html="icons['chevron-left']"></span>
      </button>

      <!-- Cards container -->
      <div class="flex items-center gap-3 overflow-hidden max-w-3xl">
        <div
          v-for="(step, i) in visibleCards"
          :key="step.to"
          @click="goTo(step.index)"
          class="flex flex-col items-center justify-center rounded-xl cursor-pointer transition-all duration-300 shrink-0"
          :class="cardClass(step.index)"
          :style="cardStyle(step.index)"
        >
          <!-- Completed check or icon -->
          <div class="relative mb-2">
            <span
              class="block transition-all duration-300"
              :class="step.index === currentIndex ? 'w-8 h-8 text-cta' : 'w-6 h-6 text-slate-500'"
              v-html="isCompleted(step.to) ? icons.check : icons[step.icon]"
            />
            <span
              v-if="isCompleted(step.to)"
              class="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center"
            >
              <span class="w-2.5 h-2.5 text-white" v-html="icons.check"></span>
            </span>
          </div>

          <!-- Label -->
          <span
            class="font-medium whitespace-nowrap transition-all duration-300"
            :class="step.index === currentIndex ? 'text-sm text-white' : 'text-xs text-slate-400'"
          >{{ step.label }}</span>

          <!-- Description (active only) -->
          <span
            v-if="step.index === currentIndex"
            class="text-xs text-slate-500 mt-1 whitespace-nowrap"
          >{{ step.desc }}</span>

          <!-- Required badge -->
          <span
            v-if="step.required"
            class="mt-1.5 text-[10px] px-1.5 py-0.5 rounded-full"
            :class="step.index === currentIndex ? 'bg-cta/20 text-cta' : 'bg-secondary text-slate-500'"
          >必选</span>
        </div>
      </div>

      <!-- Next arrow -->
      <button
        @click="next"
        class="w-9 h-9 rounded-full bg-secondary/50 hover:bg-secondary text-slate-400 hover:text-white flex items-center justify-center transition-all shrink-0"
        :class="{ 'opacity-30 pointer-events-none': currentIndex === steps.length - 1 }"
      >
        <span class="w-4 h-4" v-html="icons['chevron-right']"></span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { icons } from '@/icons'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()

const steps = [
  { to: '/script-center', label: '脚本中心', icon: 'file-text', desc: '撰写与优化脚本', required: true },
  { to: '/storyboard', label: '分镜工作台', icon: 'grid', desc: '拆分镜头脚本', required: true },
  { to: '/material', label: '素材生成', icon: 'image', desc: '生成视频画面素材', required: true },
  { to: '/sound-center', label: '声音中心', icon: 'volume', desc: 'AI配音与音效', required: false },
  { to: '/smart-editing', label: '智能剪辑', icon: 'scissors', desc: '智能拼接成片', required: false },
  { to: '/subtitle-editor', label: '字幕编辑', icon: 'type', desc: '字幕生成与样式', required: false },
  { to: '/effects-packaging', label: '特效包装', icon: 'sparkles', desc: '滤镜与特效包装', required: false },
  { to: '/export-distribution', label: '导出分发', icon: 'download', desc: '导出与多平台分发', required: false },
]

const currentIndex = computed(() => {
  const idx = steps.findIndex(s => s.to === route.path)
  return idx >= 0 ? idx : 0
})

const visibleCards = computed(() => {
  const result = []
  const total = steps.length
  for (let offset = -2; offset <= 2; offset++) {
    const idx = currentIndex.value + offset
    if (idx >= 0 && idx < total) {
      result.push({ ...steps[idx], index: idx })
    }
  }
  return result
})

function isCompleted(path) {
  return appStore.completedSteps.includes(path)
}

function cardClass(index) {
  if (index === currentIndex.value) {
    return 'bg-secondary border border-cta/40 shadow-lg shadow-cta/10 px-6 py-4'
  }
  if (Math.abs(index - currentIndex.value) === 1) {
    return 'bg-secondary/40 border border-secondary/50 hover:border-slate-600 px-4 py-3'
  }
  return 'bg-secondary/20 border border-transparent hover:border-secondary/50 px-3 py-2.5'
}

function cardStyle(index) {
  const dist = Math.abs(index - currentIndex.value)
  if (dist === 0) return { minWidth: '140px' }
  if (dist === 1) return { minWidth: '110px', opacity: 0.8 }
  return { minWidth: '90px', opacity: 0.5 }
}

function goTo(index) {
  router.push(steps[index].to)
}

function prev() {
  if (currentIndex.value > 0) goTo(currentIndex.value - 1)
}

function next() {
  if (currentIndex.value < steps.length - 1) goTo(currentIndex.value + 1)
}

function handleKeydown(e) {
  if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
  if (e.key === 'ArrowRight') { e.preventDefault(); next() }
}
</script>
