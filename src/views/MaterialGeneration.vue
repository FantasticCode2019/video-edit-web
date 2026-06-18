<template>
  <div class="flex h-full">
    <div class="w-56 bg-primary border-r border-secondary/50 p-4 shrink-0 overflow-y-auto">
      <h3 class="font-semibold text-sm text-slate-400 mb-3">项目素材</h3>
      <div class="space-y-1 text-sm">
        <div v-for="item in materialTree" :key="item.label"
          class="px-2 py-1.5 rounded hover:bg-secondary/50 flex items-center gap-2 cursor-pointer"
          :class="{ 'ml-3': item.level === 1 }"
        >
          <span class="w-3 h-3 block" :class="{ 'invisible': item.level === 1 }" v-html="item.level === 0 ? icons.folder : icons.image"></span>
          {{ item.label }}
        </div>
      </div>
      <h3 class="font-semibold text-sm text-slate-400 mt-6 mb-3">资产库</h3>
      <div class="space-y-1 text-sm">
        <div class="px-2 py-1.5 rounded hover:bg-secondary/50 cursor-pointer">角色库</div>
        <div class="px-2 py-1.5 rounded hover:bg-secondary/50 cursor-pointer">场景库</div>
        <div class="px-2 py-1.5 rounded hover:bg-secondary/50 cursor-pointer">品牌素材</div>
        <div class="px-2 py-1.5 rounded hover:bg-secondary/50 cursor-pointer">音色库</div>
      </div>
    </div>

    <div class="flex-1 overflow-y-auto p-6">
      <div class="flex items-center justify-between mb-6">
        <div><h2 class="text-xl font-bold">素材生成</h2><p class="text-sm text-slate-400">将分镜转化为可剪辑素材</p></div>
        <button @click="handleBatchGenerate" class="bg-cta hover:bg-[#BE123A] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer">批量生成</button>
      </div>
      <div class="grid grid-cols-3 gap-4">
        <MaterialCard v-for="m in materials" :key="m.shot" :material="m" />
      </div>
    </div>

    <div class="w-64 bg-primary border-l border-secondary/50 p-4 shrink-0 overflow-y-auto">
      <h3 class="font-semibold text-sm text-slate-400 mb-3">生成参数</h3>
      <div class="space-y-3 text-sm">
        <div><label class="text-xs text-slate-500">模型</label>
          <select class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1">
            <option>VideoGen-XL (默认)</option><option>VideoGen-Pro</option><option>ImageGen-Studio</option>
          </select>
        </div>
        <div><label class="text-xs text-slate-500">比例</label>
          <select class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>9:16</option><option>16:9</option><option>1:1</option></select>
        </div>
        <div><label class="text-xs text-slate-500">时长（秒）</label><input type="number" value="5" class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"></div>
        <div><label class="text-xs text-slate-500">风格</label>
          <select class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>现代商务</option><option>温暖自然</option><option>科技感</option><option>电影质感</option></select>
        </div>
        <div><label class="text-xs text-slate-500">清晰度</label>
          <select class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>1080p</option><option>4K</option></select>
        </div>
        <div><label class="text-xs text-slate-500">随机种子</label><input type="number" value="42" class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"></div>
        <div class="bg-secondary/20 rounded-lg p-3 mt-4">
          <div class="text-xs text-slate-400 mb-1">预估消耗</div>
          <div class="font-bold text-cta">120 积分</div>
          <div class="text-[10px] text-slate-500">约 7 个镜头 × 5秒/条</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { MaterialAPI } from '@/api'
import MaterialCard from '@/components/cards/MaterialCard.vue'
import { icons } from '@/icons'
import { useToast } from '@/composables/useToast'

const { addToast } = useToast()

const materials = ref([
  { shot: 1, status: 'completed', versions: 3, bestVersion: 'v2' },
  { shot: 2, status: 'completed', versions: 2, bestVersion: 'v1' },
  { shot: 3, status: 'generating', progress: 70 },
  { shot: 4, status: 'queued', progress: 0 },
  { shot: 5, status: 'completed', versions: 4, bestVersion: 'v3' },
  { shot: 6, status: 'completed', versions: 1, bestVersion: 'v1' },
  { shot: 7, status: 'failed', progress: 0 },
])

const materialTree = [
  { level: 0, label: '镜头 1' }, { level: 1, label: '视频 v1' }, { level: 1, label: '视频 v2' },
  { level: 0, label: '镜头 2' }, { level: 0, label: '镜头 3' }, { level: 0, label: '未使用素材' },
]

async function handleBatchGenerate() {
  addToast('info', '批量生成任务已提交')
  await MaterialAPI.batchGenerate({ shotIds: ['shot_1', 'shot_2', 'shot_3'] })
  addToast('success', '素材生成完成')
}
</script>
