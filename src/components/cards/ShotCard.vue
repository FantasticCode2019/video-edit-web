<template>
  <div class="bg-primary border border-secondary/50 rounded-xl p-4 hover:border-cta/50 transition-all duration-150 cursor-pointer">
    <div class="flex items-start gap-4">
      <div class="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-xs font-bold text-slate-400 shrink-0">#{{ shot.shotNumber }}</div>
      <div class="flex-1 min-w-0">
        <div class="text-sm mb-2" :class="{ 'font-medium truncate': variant === 'wizard', 'font-medium': variant === 'full' }">{{ shot.scriptLine }}</div>
        <div v-if="variant === 'wizard'" class="flex gap-3 text-[10px] text-slate-500">
          <span>{{ shot.duration }}s</span><span>·</span><span>{{ shot.scene }}</span><span>·</span><span>{{ shot.character }}</span><span>·</span><span>{{ shotTypeLabel }}</span><span>·</span><span>{{ cameraLabel }}</span>
        </div>
        <div v-else class="grid grid-cols-4 gap-2 text-xs">
          <div><span class="text-slate-600">时长</span> <span class="text-slate-300 ml-1">{{ shot.duration }}s</span></div>
          <div><span class="text-slate-600">场景</span> <span class="text-slate-300 ml-1">{{ shot.scene }}</span></div>
          <div><span class="text-slate-600">人物</span> <span class="text-slate-300 ml-1">{{ shot.character }}</span></div>
          <div><span class="text-slate-600">景别</span> <span class="text-slate-300 ml-1">{{ shotTypeLabel }}</span></div>
          <div><span class="text-slate-600">运动</span> <span class="text-slate-300 ml-1">{{ cameraLabel }}</span></div>
          <div><span class="text-slate-600">转场</span> <span class="text-slate-300 ml-1">{{ shot.transition }}</span></div>
          <div class="col-span-2"><span class="text-slate-600">状态</span> <span class="text-yellow-400 ml-1">{{ shot.status === 'pending' ? '待生成' : shot.status }}</span></div>
        </div>
      </div>
      <div v-if="variant === 'full'" class="flex flex-col gap-1">
        <button class="text-[10px] px-2 py-1 rounded border border-secondary/50 hover:border-white transition-colors">↑</button>
        <button class="text-[10px] px-2 py-1 rounded border border-secondary/50 hover:border-white transition-colors">↓</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  shot: { type: Object, required: true },
  variant: { type: String, default: 'wizard' }, // 'wizard' | 'full'
})

const shotTypeLabels = { extreme_long: '远景', long: '全景', medium_long: '中全景', medium: '中景', medium_close: '近景', close_up: '近景', extreme_close: '特写' }
const cameraLabels = { static: '静态', push: '推', pull: '拉', pan: '摇', tilt: '移', track: '跟拍', zoom: '变焦', handheld: '手持' }

const shotTypeLabel = computed(() => shotTypeLabels[props.shot.shotType] || props.shot.shotType)
const cameraLabel = computed(() => cameraLabels[props.shot.cameraMovement] || props.shot.cameraMovement)
</script>
