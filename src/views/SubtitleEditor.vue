<template>
  <div class="flex h-full">
    <div class="flex-1 flex flex-col overflow-hidden">
      <div class="h-48 bg-black flex items-center justify-center shrink-0">
        <div class="text-center">
          <span class="w-12 h-12 text-cta mx-auto mb-2 block" v-html="icons.play"></span>
          <p class="text-sm text-white font-medium">在职场中，你是否有过这样的经历——</p>
          <p class="text-sm text-white/60">明明自己工作做得很好</p>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto p-6">
        <div class="flex items-center gap-3 mb-4">
          <button @click="handleGenerate" class="bg-cta hover:bg-[#BE123A] text-white text-xs font-medium px-4 py-1.5 rounded transition-colors cursor-pointer">自动生成字幕</button>
          <button class="bg-secondary hover:bg-[#2D2A5E] text-white text-xs font-medium px-4 py-1.5 rounded transition-colors cursor-pointer">导入字幕</button>
          <button class="bg-secondary hover:bg-[#2D2A5E] text-white text-xs font-medium px-4 py-1.5 rounded transition-colors cursor-pointer">查找替换</button>
        </div>

        <div class="space-y-2">
          <div v-for="(sub, i) in subtitles" :key="i"
            class="bg-primary border rounded-lg p-3 flex items-start gap-4 cursor-pointer transition-colors"
            :class="selectedSub === i ? 'border-cta' : 'border-secondary/50 hover:border-cta/50'"
            @click="selectedSub = i"
          >
            <span class="text-xs text-slate-500 w-16 shrink-0 pt-1">{{ formatTime(sub.startTime) }}</span>
            <span class="text-xs text-slate-500 w-16 shrink-0 pt-1">{{ formatTime(sub.endTime) }}</span>
            <input type="text" v-model="sub.text" class="flex-1 bg-transparent text-sm focus:outline-none" />
            <span class="text-[10px] px-1.5 py-0.5 rounded" :class="sub.confidence >= 0.95 ? 'bg-emerald-900/40 text-emerald-400' : 'bg-yellow-900/40 text-yellow-400'">{{ Math.round(sub.confidence * 100) }}%</span>
          </div>
        </div>
      </div>
    </div>

    <div class="w-72 bg-primary border-l border-secondary/50 p-4 shrink-0 overflow-y-auto">
      <h3 class="font-semibold text-sm text-slate-400 mb-3">字幕样式</h3>
      <div class="space-y-3 text-sm">
        <div><label class="text-xs text-slate-500">样式模板</label>
          <select class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>口播样式</option><option>知识类样式</option><option>剧情类样式</option><option>营销类样式</option></select>
        </div>
        <div><label class="text-xs text-slate-500">字体</label>
          <select class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>系统默认</option><option>黑体</option><option>宋体</option></select>
        </div>
        <div><label class="text-xs text-slate-500">字号</label><input type="range" class="w-full mt-1" value="60"></div>
        <div><label class="text-xs text-slate-500">描边</label><input type="range" class="w-full mt-1" value="30"></div>
        <div><label class="text-xs text-slate-500">颜色</label>
          <div class="flex gap-2 mt-1">
            <span class="w-6 h-6 rounded bg-white border border-slate-600 cursor-pointer"></span>
            <span class="w-6 h-6 rounded bg-yellow-300 cursor-pointer"></span>
            <span class="w-6 h-6 rounded bg-cta cursor-pointer"></span>
            <span class="w-6 h-6 rounded bg-emerald-400 cursor-pointer"></span>
          </div>
        </div>
        <div><label class="text-xs text-slate-500">位置</label>
          <select class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>底部居中</option><option>顶部居中</option><option>中部</option></select>
        </div>
        <div class="bg-secondary/20 rounded-lg p-3 mt-4">
          <div class="text-xs font-medium mb-2">高级动效</div>
          <label class="flex items-center gap-2 text-xs cursor-pointer"><input type="checkbox" class="accent-cta">逐字高亮</label>
          <label class="flex items-center gap-2 text-xs cursor-pointer mt-1"><input type="checkbox" class="accent-cta">卡拉OK效果</label>
          <label class="flex items-center gap-2 text-xs cursor-pointer mt-1"><input type="checkbox" class="accent-cta">关键词高亮</label>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SubtitleAPI } from '@/api'
import { icons } from '@/icons'
import { useToast } from '@/composables/useToast'

const { addToast } = useToast()
const selectedSub = ref(0)

const subtitles = ref([
  { text: '在职场中，你是否有过这样的经历——', startTime: 0, endTime: 2.5, confidence: 0.99 },
  { text: '明明自己工作做得很好，却总是被领导忽视？', startTime: 2.5, endTime: 5.0, confidence: 0.96 },
  { text: '今天分享三个让领导主动关注你的方法。', startTime: 5.0, endTime: 8.5, confidence: 0.87 },
])

function formatTime(s) { const m = Math.floor(s / 60); const sec = Math.floor(s % 60); const ms = Math.floor((s % 1) * 1000); return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${String(ms).padStart(3, '0')}` }

async function handleGenerate() {
  addToast('info', '正在生成字幕...')
  await SubtitleAPI.generateFromAudio({})
  addToast('success', '字幕生成完成')
}
</script>
