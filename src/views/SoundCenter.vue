<template>
  <div class="flex h-full">
    <!-- Left Panel -->
    <div class="w-56 bg-primary border-r border-secondary/50 p-4 shrink-0 overflow-y-auto">
      <!-- Voice Library -->
      <div class="mb-4">
        <button @click="voiceExpanded = !voiceExpanded" class="flex items-center justify-between w-full text-left cursor-pointer">
          <h3 class="font-semibold text-sm text-slate-400">音色库</h3>
          <span class="text-[10px] text-slate-500">{{ voiceExpanded ? '收起' : '展开' }}</span>
        </button>
        <div v-show="voiceExpanded" class="mt-2 space-y-1">
          <div v-for="voice in voices" :key="voice.id"
            class="px-3 py-2 rounded-lg cursor-pointer transition-colors text-sm"
            :class="selectedVoice === voice.id ? 'bg-cta/10 border border-cta/30' : 'hover:bg-secondary/50'"
            @click="selectedVoice = voice.id"
          >{{ voice.label }}</div>
        </div>
      </div>

      <!-- Music Library -->
      <div>
        <button @click="musicExpanded = !musicExpanded" class="flex items-center justify-between w-full text-left cursor-pointer">
          <h3 class="font-semibold text-sm text-slate-400">音乐库</h3>
          <span class="text-[10px] text-slate-500">{{ musicExpanded ? '收起' : '展开' }}</span>
        </button>
        <div v-show="musicExpanded" class="mt-2 space-y-1 text-sm">
          <div v-for="m in musicStyles" :key="m" class="px-3 py-2 rounded-lg cursor-pointer hover:bg-secondary/50">{{ m }}</div>
        </div>
      </div>
    </div>

    <!-- Center Panel -->
    <div class="flex-1 overflow-y-auto p-6">
      <h2 class="text-xl font-bold mb-1">声音中心</h2>
      <p class="text-sm text-slate-400 mb-6">AI 配音、背景音乐、氛围音效和混音</p>

      <div class="space-y-4 max-w-2xl">
        <div v-for="(line, i) in scriptLines" :key="i"
          class="bg-primary border border-secondary/50 rounded-xl p-4 flex items-center gap-4">
          <span class="text-xs text-slate-500 w-10">{{ formatTime(i * 3) }}</span>
          <div class="flex-1">
            <div class="text-sm">{{ line }}</div>
            <div class="text-xs text-slate-500 mt-1">{{ selectedVoiceLabel }} · {{ selectedModelName }}</div>
          </div>
          <button @click="handlePreview(line, i)" class="text-cta text-xs hover:underline cursor-pointer">{{ previewingIndex === i ? '生成中...' : '试听' }}</button>
        </div>
      </div>

      <div class="mt-6 flex gap-3">
        <button @click="handleGenerateVoice" class="bg-cta hover:bg-[#BE123A] text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors cursor-pointer">生成全部配音</button>
        <button @click="handleGenerateMusic" class="bg-secondary hover:bg-[#2D2A5E] text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors cursor-pointer">生成音乐音效</button>
      </div>
    </div>

    <!-- Right Panel -->
    <div class="w-64 bg-primary border-l border-secondary/50 p-4 shrink-0 overflow-y-auto">
      <h3 class="font-semibold text-sm text-slate-400 mb-3">模型与参数</h3>
      <div class="space-y-4 text-sm">
        <!-- Model Selection -->
        <div>
          <label class="text-xs text-slate-500 block mb-1">TTS 模型</label>
          <select v-model="selectedModel" class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cta">
            <option v-for="m in voiceModels" :key="m.id" :value="m.id">{{ m.name }} ({{ m.provider }})</option>
          </select>
        </div>

        <!-- Voice Parameters -->
        <div>
          <label class="text-xs text-slate-500 block mb-1">语速 <span class="text-slate-500">{{ speed }}</span></label>
          <input v-model.number="speed" type="range" class="w-full mt-1 accent-cta" min="0.5" max="2" step="0.1" />
        </div>
        <div>
          <label class="text-xs text-slate-500 block mb-1">音量 <span class="text-slate-500">{{ volume }}</span></label>
          <input v-model.number="volume" type="range" class="w-full mt-1 accent-cta" min="0" max="100" />
        </div>
        <div>
          <label class="text-xs text-slate-500 block mb-1">背景音乐音量</label>
          <input type="range" class="w-full mt-1 accent-cta" value="30" />
        </div>
        <div>
          <label class="text-xs text-slate-500 block mb-1">淡入淡出</label>
          <select class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm">
            <option>0.5s</option><option>1s</option><option>2s</option>
          </select>
        </div>

        <!-- Model Info -->
        <div v-if="selectedModelInfo" class="bg-secondary/20 rounded-lg p-3">
          <div class="text-xs text-slate-400 mb-2">模型信息</div>
          <div class="text-xs space-y-1">
            <div class="flex justify-between"><span class="text-slate-500">提供商</span><span>{{ selectedModelInfo.provider }}</span></div>
            <div class="flex justify-between"><span class="text-slate-500">费用</span><span class="text-cta">{{ selectedModelInfo.costPerChar }} 积分/字</span></div>
            <div class="flex justify-between"><span class="text-slate-500">可配音色</span><span>{{ selectedModelInfo.voices.length }} 种</span></div>
          </div>
        </div>

        <div class="bg-secondary/20 rounded-lg p-3">
          <div class="text-xs text-slate-400 mb-1">混音状态</div>
          <div class="font-bold text-emerald-400 text-xs">自动压低背景乐</div>
          <div class="text-[10px] text-slate-500">人声突出，音乐不抢</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { SoundAPI } from '@/api'
import { useToast } from '@/composables/useToast'

const { addToast } = useToast()
const selectedVoice = ref('xiaomei')
const selectedModel = ref('tts_minimax')
const speed = ref(1.0)
const volume = ref(80)
const voiceExpanded = ref(true)
const musicExpanded = ref(true)
const previewingIndex = ref(-1)

const voiceModels = ref([])

const voices = [
  { id: 'xiaomei', label: '知性女声 - 小美' },
  { id: 'dapeng', label: '磁性男声 - 大鹏' },
  { id: 'xiaoxiao', label: '温柔女声 - 晓晓' },
  { id: 'laozhang', label: '沉稳男声 - 老张' },
  { id: 'tongtong', label: '活泼女声 - 童童' },
]
const musicStyles = ['轻快电子', '温暖钢琴', '激昂交响', '都市节奏']

const selectedVoiceLabel = computed(() => voices.find(v => v.id === selectedVoice.value)?.label || '')
const selectedModelInfo = computed(() => voiceModels.value.find(m => m.id === selectedModel.value))
const selectedModelName = computed(() => selectedModelInfo.value?.name || '')

const scriptLines = [
  '在职场中，你是否有过这样的经历',
  '明明自己工作做得很好，却总是被领导忽视？',
  '今天分享三个让领导主动关注你的方法',
]

function formatTime(s) { const m = Math.floor(s / 60); const sec = s % 60; return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}` }

async function handlePreview(line, index) {
  previewingIndex.value = index
  await SoundAPI.textToSpeech({ lines: [{ text: line }], voice: selectedVoice.value, speed: speed.value, model: selectedModel.value })
  previewingIndex.value = -1
  addToast('success', '试听音频已生成')
}

async function handleGenerateVoice() {
  addToast('info', '正在生成 AI 配音...')
  await SoundAPI.textToSpeech({
    lines: scriptLines.map(text => ({ text })),
    voice: selectedVoice.value,
    speed: speed.value,
    model: selectedModel.value,
  })
  addToast('success', '配音生成完成')
}

async function handleGenerateMusic() {
  addToast('info', '正在生成背景音乐...')
  await SoundAPI.generateMusic({})
  addToast('success', '音乐与音效生成完成')
}

onMounted(async () => {
  const res = await SoundAPI.listVoiceModels()
  if (res.ok) voiceModels.value = res.data.models
})
</script>
