<template>
  <div class="flex h-full">
    <!-- Left: Script List -->
    <div class="w-64 bg-primary border-r border-secondary/50 shrink-0 overflow-y-auto flex flex-col">
      <div class="p-4 border-b border-secondary/50">
        <div class="flex items-center justify-between mb-3">
          <h3 class="font-semibold text-sm text-slate-400">脚本列表</h3>
          <button @click="createNew" class="text-cta hover:text-[#BE123A] transition-colors cursor-pointer" title="新建脚本">
            <span class="w-5 h-5 block" v-html="icons.plus"></span>
          </button>
        </div>
        <div class="relative mb-2">
          <span class="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" v-html="icons.search"></span>
          <input v-model="searchKeyword" placeholder="搜索脚本..." class="w-full bg-surface border border-secondary/50 rounded-lg pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-cta transition-colors" />
        </div>
        <div class="flex gap-1 flex-wrap">
          <button v-for="f in filters" :key="f.key" @click="statusFilter = f.key"
            class="text-[10px] px-2 py-0.5 rounded transition-colors cursor-pointer"
            :class="statusFilter === f.key ? 'bg-cta/15 text-cta' : 'text-slate-500 hover:bg-secondary/30'"
          >{{ f.label }}</button>
        </div>
      </div>
      <div class="flex-1 overflow-y-auto p-2 space-y-1">
        <div v-if="filteredScripts.length === 0" class="text-center text-xs text-slate-500 py-8">暂无脚本</div>
        <div
          v-for="s in filteredScripts" :key="s.id"
          @click="selectScript(s)"
          class="p-3 rounded-lg cursor-pointer transition-colors"
          :class="selectedScript?.id === s.id ? 'bg-cta/10 border border-cta/20' : 'hover:bg-secondary/30 border border-transparent'"
        >
          <div class="flex items-center justify-between mb-1">
            <span class="text-sm font-medium truncate flex-1">{{ s.title }}</span>
            <button @click.stop="deleteScript(s)" class="text-slate-500 hover:text-red-400 cursor-pointer shrink-0 ml-1" title="删除">
              <span class="w-3.5 h-3.5 block" v-html="icons.trash"></span>
            </button>
          </div>
          <div class="flex items-center gap-2 text-[10px] text-slate-500">
            <span>{{ s.template }}</span>
            <span class="w-1 h-1 rounded-full" :class="s.status === 'completed' ? 'bg-emerald-400' : 'bg-yellow-400'"></span>
            <span>{{ s.status === 'completed' ? '已完成' : '草稿' }}</span>
            <span class="ml-auto">{{ s.wordCount }}字</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Editor -->
    <div class="flex-1 overflow-y-auto p-6">
      <div v-if="!selectedScript" class="text-center py-24 text-slate-500">
        <p class="text-lg mb-2">选择一个脚本开始编辑</p>
        <p class="text-sm">或点击 + 创建新脚本</p>
      </div>

      <template v-else>
        <div class="flex items-center gap-3 mb-4">
          <input v-model="editingScript.title" class="bg-transparent text-xl font-bold focus:outline-none border-b border-transparent focus:border-cta transition-colors flex-1" />
          <span class="text-xs px-2 py-0.5 rounded" :class="editingScript.status === 'completed' ? 'bg-emerald-400/10 text-emerald-400' : 'bg-yellow-400/10 text-yellow-400'">
            {{ editingScript.status === 'completed' ? '已完成' : '草稿' }}
          </span>
        </div>

        <div class="flex items-center gap-3 mb-4">
          <select v-model="editingScript.template" class="bg-surface border border-secondary/50 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-cta">
            <option v-for="tpl in scriptTemplates" :key="tpl" :value="tpl">{{ tpl }}</option>
          </select>
          <div class="flex items-center gap-1.5 ml-auto">
            <button
              v-for="v in viewModes"
              :key="v.key"
              class="px-3 py-1 rounded-full text-xs transition-colors cursor-pointer"
              :class="viewMode === v.key ? 'bg-cta text-white' : 'border border-secondary/50 hover:border-cta'"
              @click="viewMode = v.key"
            >{{ v.label }}</button>
          </div>
        </div>

        <div class="bg-primary border border-secondary/50 rounded-xl p-6">
          <textarea
            v-model="editingScript.content"
            class="w-full bg-transparent text-sm leading-relaxed resize-none focus:outline-none min-h-[280px]"
            placeholder="在此编辑你的口播文案..."
          ></textarea>
        </div>

        <div class="mt-6 flex items-center gap-3">
          <button @click="handleSave" class="bg-cta hover:bg-[#BE123A] text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors cursor-pointer">保存</button>
          <button @click="handleGenerate" class="bg-secondary hover:bg-[#2D2A5E] text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors cursor-pointer">AI 生成文案</button>
          <button @click="handleRewrite" class="border border-secondary/50 hover:border-cta text-sm font-medium px-5 py-2 rounded-lg transition-colors cursor-pointer">改写优化</button>
        </div>
      </template>
    </div>

    <!-- Right: Analysis -->
    <div class="w-64 bg-primary border-l border-secondary/50 p-4 shrink-0 overflow-y-auto">
      <template v-if="selectedScript">
        <h3 class="font-semibold text-sm text-slate-400 mb-3">结构分析</h3>
        <div class="space-y-3">
          <div v-for="item in computedAnalysis" :key="item.label" class="bg-secondary/30 rounded-lg p-3">
            <div class="text-xs text-slate-400">{{ item.label }}</div>
            <div class="text-sm font-medium mt-1" :class="item.color">{{ item.value }}</div>
          </div>
        </div>
      </template>
      <div v-else class="text-center text-xs text-slate-500 py-8">
        选择脚本查看分析
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { ScriptAPI } from '@/api'
import { useToast } from '@/composables/useToast'
import { icons } from '@/icons'

const { addToast } = useToast()

const viewMode = ref('copy')
const searchKeyword = ref('')
const statusFilter = ref('all')
const selectedScript = ref(null)
const editingScript = reactive({ id: '', title: '', content: '', template: '知识科普', status: 'draft', wordCount: 0, estimatedDuration: 0 })
const scripts = ref([])
const loading = ref(false)

const scriptTemplates = ['知识科普', '产品种草', '剧情反转', '口播测评', '企业宣传', '课程讲解']
const filters = [
  { key: 'all', label: '全部' },
  { key: 'completed', label: '已完成' },
  { key: 'draft', label: '草稿' },
]

const viewModes = [
  { key: 'copy', label: '文案视图' },
  { key: 'subtitle', label: '字幕视图' },
  { key: 'storyboard-prep', label: '分镜预备视图' },
]

const filteredScripts = computed(() => {
  let items = scripts.value
  if (searchKeyword.value) {
    const kw = searchKeyword.value.toLowerCase()
    items = items.filter(s => s.title.toLowerCase().includes(kw) || s.content.toLowerCase().includes(kw))
  }
  if (statusFilter.value !== 'all') {
    items = items.filter(s => s.status === statusFilter.value)
  }
  return items
})

const computedAnalysis = computed(() => {
  const content = editingScript.content || ''
  const hasHook = content.includes('？') || content.includes('有没有')
  const hasPain = content.includes('问题') || content.includes('忽视') || content.includes('扎心')
  const hasSolution = content.includes('方法') || content.includes('分享') || content.includes('教')
  const hasCTA = content.includes('记住') || content.includes('试试') || content.includes('开始')
  const wordCount = content.replace(/\s/g, '').length
  const duration = Math.ceil(wordCount / 5)
  let riskLevel = '低'
  let riskColor = 'text-emerald-400'
  if (wordCount > 200) { riskLevel = '中等 - 建议精简'; riskColor = 'text-yellow-400' }
  if (wordCount > 350) { riskLevel = '高 - 建议拆分'; riskColor = 'text-red-400' }

  return [
    { label: '开头钩子', value: hasHook ? '已检测 ✓' : '未检测到', color: hasHook ? 'text-emerald-400' : 'text-yellow-400' },
    { label: '痛点描述', value: hasPain ? '已检测 ✓' : '未检测到', color: hasPain ? 'text-emerald-400' : 'text-yellow-400' },
    { label: '解决方案', value: hasSolution ? '已检测 ✓' : '未检测到', color: hasSolution ? 'text-emerald-400' : 'text-yellow-400' },
    { label: '行动号召', value: hasCTA ? '已检测 ✓' : '未检测到', color: hasCTA ? 'text-emerald-400' : 'text-yellow-400' },
    { label: '字数', value: `${wordCount} 字`, color: '' },
    { label: '预计时长', value: `约 ${duration} 秒`, color: '' },
    { label: '完播风险评估', value: riskLevel, color: riskColor },
  ]
})

async function fetchScripts() {
  loading.value = true
  const res = await ScriptAPI.listScripts({ status: statusFilter.value !== 'all' ? statusFilter.value : undefined, keyword: searchKeyword.value || undefined })
  if (res.ok) scripts.value = res.data.items
  loading.value = false
}

function selectScript(s) {
  selectedScript.value = s
  Object.assign(editingScript, {
    id: s.id, title: s.title, content: s.content, template: s.template,
    status: s.status, wordCount: s.wordCount, estimatedDuration: s.estimatedDuration,
  })
}

async function createNew() {
  const res = await ScriptAPI.createScript({ title: '新建脚本', content: '', template: '知识科普' })
  if (res.ok) {
    scripts.value.unshift(res.data)
    selectScript(res.data)
    addToast('success', '已创建新脚本')
  }
}

async function handleSave() {
  if (!editingScript.id) return
  const res = await ScriptAPI.updateScript(editingScript.id, {
    title: editingScript.title,
    content: editingScript.content,
    template: editingScript.template,
  })
  if (res.ok) {
    const idx = scripts.value.findIndex(s => s.id === editingScript.id)
    if (idx !== -1) scripts.value[idx] = { ...scripts.value[idx], ...res.data }
    addToast('success', '脚本已保存')
  }
}

async function deleteScript(s) {
  const res = await ScriptAPI.deleteScript(s.id)
  if (res.ok) {
    scripts.value = scripts.value.filter(item => item.id !== s.id)
    if (selectedScript.value?.id === s.id) {
      selectedScript.value = null
      editingScript.id = ''
    }
    addToast('success', '脚本已删除')
  }
}

async function handleGenerate() {
  addToast('info', '正在生成文案...')
  const res = await ScriptAPI.generateScript({})
  if (res.ok) {
    editingScript.content = res.data.script
    editingScript.status = 'completed'
    editingScript.wordCount = res.data.wordCount
    editingScript.estimatedDuration = res.data.estimatedDuration
    if (editingScript.title === '新建脚本') editingScript.title = 'AI 生成的脚本'
    await handleSave()
    addToast('success', '文案生成完成')
  }
}

async function handleRewrite() {
  addToast('info', '正在改写优化...')
  const res = await ScriptAPI.rewriteScript({})
  if (res.ok) {
    editingScript.content = res.data.rewritten
    editingScript.wordCount = res.data.wordCount
    editingScript.estimatedDuration = res.data.estimatedDuration
    await handleSave()
    addToast('success', '改写完成')
  }
}

watch([searchKeyword, statusFilter], () => {
  fetchScripts()
})

fetchScripts()
</script>
