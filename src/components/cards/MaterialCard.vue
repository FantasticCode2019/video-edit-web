<template>
  <div class="bg-primary border border-secondary/50 rounded-xl overflow-hidden hover:border-cta/50 transition-all duration-150">
    <div class="h-36 bg-secondary flex items-center justify-center relative">
      <span v-if="material.status === 'completed'" class="w-8 h-8 text-slate-600 block" v-html="icons.film"></span>
      <div v-else-if="material.status === 'generating'" class="text-center">
        <div class="text-xs text-cta mb-1">生成中</div>
        <div class="w-24 h-1.5 bg-primary rounded-full overflow-hidden">
          <div class="h-full bg-cta rounded-full shimmer" :style="{ width: material.progress + '%' }"></div>
        </div>
      </div>
      <div v-else-if="material.status === 'queued'" class="text-xs text-slate-500">排队等待中</div>
      <div v-else class="text-xs text-red-400">生成失败</div>

      <span class="absolute top-2 left-2 text-[10px] bg-black/60 px-1.5 py-0.5 rounded">镜头 {{ material.shot }}</span>
      <span v-if="material.status === 'completed'" class="absolute top-2 right-2 text-[10px] bg-emerald-900/60 text-emerald-400 px-1.5 py-0.5 rounded">{{ material.versions }} 版本</span>
    </div>
    <div class="p-3">
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs text-slate-400">
          <template v-if="material.status === 'completed'">已采用 {{ material.bestVersion }}</template>
          <template v-else-if="material.status === 'generating'">进度 {{ material.progress }}%</template>
          <template v-else>等待处理</template>
        </span>
      </div>
      <div v-if="material.status === 'completed'" class="flex gap-1">
        <button class="text-[10px] px-1.5 py-0.5 rounded bg-emerald-900/40 text-emerald-400 cursor-pointer">采用</button>
        <button class="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 cursor-pointer">备选</button>
        <button class="text-[10px] px-1.5 py-0.5 rounded bg-red-900/40 text-red-400 cursor-pointer">废弃</button>
      </div>
      <button v-if="material.status === 'failed'" class="text-[10px] px-1.5 py-0.5 rounded bg-cta/20 text-cta cursor-pointer">重试</button>
    </div>
  </div>
</template>

<script setup>
import { icons } from '@/icons'
defineProps({ material: { type: Object, required: true } })
</script>
