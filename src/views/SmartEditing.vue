<template>
  <div class="flex flex-col h-full">
    <!-- Top Toolbar -->
    <div class="h-10 bg-primary border-b border-secondary/50 flex items-center gap-2 px-4 shrink-0">
      <button class="text-xs px-2 py-1 rounded hover:bg-secondary/50 transition-colors" title="撤销"><span class="w-4 h-4 block" v-html="icons.undo"></span></button>
      <button class="text-xs px-2 py-1 rounded hover:bg-secondary/50 transition-colors" title="重做"><span class="w-4 h-4 block" v-html="icons.redo"></span></button>
      <div class="w-px h-4 bg-secondary mx-1"></div>
      <button class="text-xs px-2 py-1 rounded hover:bg-secondary/50 transition-colors cursor-pointer">剪切</button>
      <button class="text-xs px-2 py-1 rounded hover:bg-secondary/50 transition-colors cursor-pointer">分割</button>
      <button class="text-xs px-2 py-1 rounded hover:bg-secondary/50 transition-colors cursor-pointer">删除</button>
      <div class="w-px h-4 bg-secondary mx-1"></div>
      <span class="text-xs text-slate-400">00:00:12 / 00:00:45</span>
      <div class="flex-1"></div>
      <router-link to="/subtitle-editor" class="text-xs px-3 py-1 rounded border border-secondary/50 hover:border-cta transition-colors">字幕编辑</router-link>
      <router-link to="/effects-packaging" class="text-xs px-3 py-1 rounded border border-secondary/50 hover:border-cta transition-colors">特效包装</router-link>
      <router-link to="/export-distribution" class="text-xs px-3 py-1 rounded bg-cta hover:bg-[#BE123A] text-white transition-colors">导出</router-link>
    </div>

    <div class="flex flex-1 overflow-hidden">
      <!-- Left: Media Library -->
      <div class="w-48 bg-primary border-r border-secondary/50 p-3 shrink-0 overflow-y-auto">
        <h3 class="text-xs font-semibold text-slate-400 mb-1">素材库</h3>
        <div class="space-y-0.5 text-xs">
          <div v-for="i in 3" :key="'shot'+i" class="px-2 py-1 rounded hover:bg-secondary/50 cursor-pointer">镜头 {{ i }}</div>
        </div>
        <h3 class="text-xs font-semibold text-slate-400 mt-3 mb-1">音频</h3>
        <div class="space-y-0.5 text-xs">
          <div class="px-2 py-1 rounded hover:bg-secondary/50 cursor-pointer">旁白.mp3</div>
          <div class="px-2 py-1 rounded hover:bg-secondary/50 cursor-pointer">背景音乐.wav</div>
          <div class="px-2 py-1 rounded hover:bg-secondary/50 cursor-pointer">环境音.mp3</div>
        </div>
        <h3 class="text-xs font-semibold text-slate-400 mt-3 mb-1">字幕</h3>
        <div class="text-xs px-2 py-1 rounded hover:bg-secondary/50 cursor-pointer">中文字幕</div>
        <h3 class="text-xs font-semibold text-slate-400 mt-3 mb-1">贴纸模板</h3>
        <div class="space-y-0.5 text-xs">
          <div class="px-2 py-1 rounded hover:bg-secondary/50 cursor-pointer">知识科普模板</div>
          <div class="px-2 py-1 rounded hover:bg-secondary/50 cursor-pointer">口播模板</div>
        </div>
      </div>

      <!-- Center: Player + Timeline -->
      <div class="flex-1 flex flex-col overflow-hidden">
        <div class="flex-1 bg-black flex items-center justify-center relative">
          <div class="text-center">
            <span class="w-20 h-20 text-cta mx-auto mb-4 block" v-html="icons.play"></span>
            <p class="text-slate-500 text-sm">预览窗口</p>
            <div class="flex gap-2 mt-3 justify-center">
              <span class="text-[10px] bg-primary px-2 py-0.5 rounded border border-secondary/50 cursor-pointer">9:16</span>
              <span class="text-[10px] bg-primary px-2 py-0.5 rounded border border-secondary/50 cursor-pointer">1:1</span>
              <span class="text-[10px] bg-primary px-2 py-0.5 rounded border border-secondary/50 cursor-pointer">16:9</span>
            </div>
          </div>
        </div>

        <!-- Timeline -->
        <div class="h-40 bg-primary border-t border-secondary/50 overflow-x-auto">
          <div class="min-w-[1200px] p-2">
            <div class="flex text-[10px] text-slate-600 mb-2 ml-20">
              <span v-for="t in 10" :key="t" class="w-20">{{ String((t-1)*5).padStart(2, '0') }}:00</span>
            </div>
            <div v-for="track in tracks" :key="track.name" class="flex items-center mb-2 last:mb-0">
              <span class="text-[10px] text-slate-500 w-16 shrink-0">{{ track.label }}</span>
              <div class="flex-1 rounded border border-dashed flex items-center px-2 text-[10px]" :class="[track.bg, track.borderColor, track.textColor]" :style="{ height: track.name === 'video' ? '40px' : '32px' }">
                {{ track.content }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right: AI Assistant -->
      <div class="w-72 bg-primary border-l border-secondary/50 p-4 shrink-0 overflow-y-auto">
        <h3 class="font-semibold text-sm text-slate-400 mb-3">AI 剪辑助手</h3>
        <div class="bg-secondary/20 border border-secondary/50 rounded-lg p-3 mb-3">
          <textarea v-model="aiInstruction" placeholder="输入自然语言指令，例如: 把这条视频剪到 45 秒, 让节奏更快, 去掉所有停顿..." rows="4" class="w-full bg-transparent text-sm resize-none focus:outline-none placeholder-slate-600"></textarea>
          <button @click="handleNlpEdit" class="w-full mt-2 bg-cta hover:bg-[#BE123A] text-white text-xs font-medium px-3 py-1.5 rounded transition-colors cursor-pointer">执行</button>
        </div>
        <div class="space-y-2">
          <div v-for="suggestion in suggestions" :key="suggestion.title"
            class="bg-secondary/20 rounded-lg p-3 cursor-pointer hover:border hover:border-cta transition-colors"
            @click="aiInstruction = suggestion.prompt"
          >
            <div class="text-xs font-medium">{{ suggestion.title }}</div>
            <div class="text-[10px] text-slate-500 mt-1">{{ suggestion.desc }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { EditingAPI } from '@/api'
import { icons } from '@/icons'
import { useToast } from '@/composables/useToast'

const { addToast } = useToast()
const aiInstruction = ref('')

const tracks = [
  { name: 'video', label: '视频', bg: 'bg-secondary', borderColor: 'border-secondary', textColor: '', content: '镜头1 | 镜头2 | 镜头3' },
  { name: 'subtitle', label: '字幕', bg: 'bg-secondary/40', borderColor: 'border-secondary/50', textColor: 'text-slate-400', content: '中文字幕' },
  { name: 'voice', label: '人声', bg: 'bg-emerald-900/30', borderColor: 'border-emerald-900/50', textColor: 'text-emerald-400', content: '旁白.mp3' },
  { name: 'music', label: '音乐', bg: 'bg-blue-900/30', borderColor: 'border-blue-900/50', textColor: 'text-blue-400', content: '背景音乐.wav' },
  { name: 'sfx', label: '音效', bg: 'bg-purple-900/30', borderColor: 'border-purple-900/50', textColor: 'text-purple-400', content: '环境音.mp3' },
  { name: 'effects', label: '包装', bg: 'bg-amber-900/30', borderColor: 'border-amber-900/50', textColor: 'text-amber-400', content: '片头 | 滤镜 | 转场 | 片尾' },
]

const suggestions = [
  { title: '自动卡点', desc: '按音乐节奏自动调整镜头切换', prompt: '按音乐节奏卡点' },
  { title: '智能调速', desc: '根据台词密度调整画面速度', prompt: '根据台词节奏调整速度' },
  { title: '去停顿', desc: '自动检测并删除静音段落', prompt: '去掉所有停顿' },
  { title: '生成预告短片', desc: '自动提取精彩片段生成 15s 预告', prompt: '生成15秒预告短片' },
]

async function handleNlpEdit() {
  if (!aiInstruction.value.trim()) return
  addToast('info', `执行中: ${aiInstruction.value}`)
  await EditingAPI.nlpEdit({ instruction: aiInstruction.value })
  aiInstruction.value = ''
  addToast('success', '编辑指令执行完成')
}
</script>
