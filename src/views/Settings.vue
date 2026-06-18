<template>
  <div class="flex flex-col h-full">
    <!-- Header -->
    <div class="border-b border-secondary/50 px-6 py-4">
      <h2 class="text-xl font-bold">设置中心</h2>
      <p class="text-sm text-slate-400 mt-1">管理 API 配置、积分充值和模型市场</p>
    </div>

    <!-- Tabs -->
    <div class="border-b border-secondary/50 px-6">
      <div class="flex gap-6">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          @click="activeTab = tab.key"
          class="py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer"
          :class="activeTab === tab.key ? 'border-cta text-cta' : 'border-transparent text-slate-400 hover:text-slate-300'"
        >{{ tab.label }}</button>
      </div>
    </div>

    <!-- Tab Content -->
    <div class="flex-1 overflow-y-auto p-6">

      <!-- Tab 1: API Configuration -->
      <div v-if="activeTab === 'api'" class="max-w-4xl">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div v-for="(group, cat) in groupedKeys" :key="cat" class="bg-primary border border-secondary/50 rounded-xl p-4">
            <div class="flex items-center gap-2 mb-3">
              <span class="text-sm">{{ categoryIcons[cat] || '🔧' }}</span>
              <h3 class="text-sm font-semibold">{{ categoryLabels[cat] || cat }}</h3>
              <span class="w-2 h-2 rounded-full ml-auto" :class="categoryStatus[cat] ? 'bg-emerald-400' : 'bg-slate-600'"></span>
            </div>
            <div class="space-y-3">
              <div v-for="key in group" :key="key.id" class="bg-secondary/20 rounded-lg p-3">
                <div class="flex items-center justify-between mb-2">
                  <div>
                    <div class="text-sm font-medium">{{ key.modelName }}</div>
                    <div class="text-[10px] text-slate-500">{{ key.provider }}</div>
                  </div>
                  <span class="text-[10px] px-1.5 py-0.5 rounded" :class="key.configured ? 'bg-emerald-400/10 text-emerald-400' : 'bg-slate-600/30 text-slate-500'">
                    {{ key.configured ? '已配置' : '未配置' }}
                  </span>
                </div>
                <div class="flex gap-2">
                  <div class="relative flex-1">
                    <input
                      :type="showKeys[key.id] ? 'text' : 'password'"
                      v-model="keyInputs[key.id]"
                      :placeholder="key.configured ? key.maskedKey : '输入 API Key...'"
                      class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-cta transition-colors pr-8"
                    />
                    <button @click="toggleShowKey(key.id)" class="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer">
                      <span class="w-3.5 h-3.5 block" v-html="showKeys[key.id] ? icons['eye-off'] : icons.eye"></span>
                    </button>
                  </div>
                  <button @click="handleSaveKey(key)" :disabled="savingKeys[key.id]" class="bg-cta hover:bg-[#BE123A] text-white text-xs px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap">
                    {{ savingKeys[key.id] ? '保存中' : '保存' }}
                  </button>
                </div>
                <div class="flex gap-2 mt-2">
                  <button @click="handleTestConnection(key)" :disabled="testingKeys[key.id] || !key.configured" class="text-[10px] text-cta hover:underline disabled:text-slate-600 disabled:no-underline cursor-pointer">
                    {{ testingKeys[key.id] ? '测试中...' : '测试连接' }}
                  </button>
                  <button v-if="key.configured" @click="handleDeleteKey(key)" class="text-[10px] text-red-400 hover:underline cursor-pointer">清除</button>
                </div>
                <div v-if="testResults[key.id]" class="text-[10px] mt-1" :class="testResults[key.id].ok ? 'text-emerald-400' : 'text-red-400'">
                  {{ testResults[key.id].ok ? '✓ 连接成功' : '✗ 连接失败' }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tab 2: Credits Management -->
      <div v-if="activeTab === 'credits'" class="max-w-4xl">
        <!-- Balance Card -->
        <div class="bg-gradient-to-br from-secondary to-primary border border-secondary/50 rounded-2xl p-8 mb-8">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-slate-400 mb-1">当前积分余额</p>
              <div class="flex items-baseline gap-2">
                <span class="text-4xl font-bold text-text-primary">{{ balance }}</span>
                <span class="text-slate-400 text-sm">积分</span>
              </div>
            </div>
            <div class="w-16 h-16 rounded-full bg-cta/10 flex items-center justify-center">
              <span class="w-8 h-8 text-cta" v-html="icons.coin"></span>
            </div>
          </div>
        </div>

        <!-- Recharge Packages -->
        <h3 class="font-semibold mb-4">充值套餐</h3>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div
            v-for="pkg in packages"
            :key="pkg.id"
            @click="handleRecharge(pkg)"
            class="bg-primary border rounded-2xl p-5 text-center cursor-pointer transition-all hover:scale-105"
            :class="pkg.popular ? 'border-cta relative' : 'border-secondary/50 hover:border-cta/50'"
          >
            <div v-if="pkg.popular" class="absolute -top-2 left-1/2 -translate-x-1/2 bg-cta text-white text-[10px] px-3 py-0.5 rounded-full font-medium">推荐</div>
            <div class="text-2xl font-bold mb-1">{{ pkg.credits }}</div>
            <div class="text-xs text-slate-400 mb-3">积分</div>
            <div class="text-lg font-semibold text-cta">¥{{ pkg.price }}</div>
            <button class="mt-3 w-full bg-cta/10 hover:bg-cta/20 text-cta text-sm font-medium py-2 rounded-lg transition-colors cursor-pointer" :disabled="recharging === pkg.id">
              {{ recharging === pkg.id ? '处理中...' : '立即充值' }}
            </button>
          </div>
        </div>

        <!-- Transaction History -->
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-semibold">消费记录</h3>
          <select v-model="txnFilter" class="bg-surface border border-secondary/50 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-cta">
            <option value="all">全部</option>
            <option value="充值">充值</option>
            <option value="消耗">消耗</option>
          </select>
        </div>
        <div class="bg-primary border border-secondary/50 rounded-xl overflow-hidden">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-secondary/50 text-xs text-slate-500">
                <th class="text-left py-3 px-4">时间</th>
                <th class="text-left py-3 px-4">描述</th>
                <th class="text-left py-3 px-4">模型</th>
                <th class="text-right py-3 px-4">金额</th>
                <th class="text-right py-3 px-4">余额</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="txn in filteredTransactions" :key="txn.id" class="border-b border-secondary/20 last:border-0 hover:bg-secondary/10 transition-colors">
                <td class="py-3 px-4 text-xs text-slate-400">{{ formatDate(txn.createdAt) }}</td>
                <td class="py-3 px-4">{{ txn.description }}</td>
                <td class="py-3 px-4 text-xs text-slate-400">{{ txn.model || '-' }}</td>
                <td class="py-3 px-4 text-right" :class="txn.amount > 0 ? 'text-emerald-400' : 'text-red-400'">
                  {{ txn.amount > 0 ? '+' : '' }}{{ txn.amount }}
                </td>
                <td class="py-3 px-4 text-right text-slate-400">{{ txn.balance }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Tab 3: Model Market -->
      <div v-if="activeTab === 'market'" class="max-w-5xl">
        <div class="flex items-center gap-3 mb-6">
          <div class="relative flex-1 max-w-xs">
            <span class="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" v-html="icons.search"></span>
            <input v-model="modelSearch" placeholder="搜索模型..." class="w-full bg-surface border border-secondary/50 rounded-lg pl-8 pr-3 py-2 text-sm focus:outline-none focus:border-cta" />
          </div>
          <select v-model="modelCategory" class="bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cta">
            <option value="all">全部分类</option>
            <option v-for="cat in modelCategories" :key="cat" :value="cat">{{ categoryLabels[cat] || cat }}</option>
          </select>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            v-for="model in filteredModels"
            :key="model.id"
            class="bg-primary border border-secondary/50 rounded-xl p-5 transition-all hover:border-cta/30"
          >
            <div class="flex items-start justify-between mb-3">
              <div>
                <div class="flex items-center gap-2 mb-1">
                  <span class="text-xl">{{ model.icon }}</span>
                  <h4 class="font-semibold text-sm">{{ model.name }}</h4>
                </div>
                <p class="text-xs text-slate-500">{{ model.provider }}</p>
              </div>
              <button
                @click="handleToggleModel(model)"
                class="relative w-9 h-5 rounded-full transition-colors cursor-pointer"
                :class="model.enabled ? 'bg-cta' : 'bg-slate-600'"
              >
                <span class="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform" :class="model.enabled ? 'left-4' : 'left-0.5'"></span>
              </button>
            </div>
            <p class="text-xs text-slate-400 mb-3">{{ model.description }}</p>
            <div class="flex items-center justify-between">
              <span class="text-[10px] px-2 py-0.5 rounded" :class="model.enabled ? 'bg-emerald-400/10 text-emerald-400' : 'bg-slate-600/30 text-slate-500'">
                {{ model.enabled ? '已启用' : '已停用' }}
              </span>
              <span class="text-xs text-cta font-medium">{{ model.costPerUse }} 积分/次</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { SettingsAPI, CreditAPI, ModelMarketAPI } from '@/api'
import { useToast } from '@/composables/useToast'
import { icons } from '@/icons'

const { addToast } = useToast()

const activeTab = ref('api')
const tabs = [
  { key: 'api', label: 'API 配置' },
  { key: 'credits', label: '积分管理' },
  { key: 'market', label: '模型市场' },
]

const categoryIcons = { LLM: '🧠', TTS: '🗣️', 'Video Gen': '🎬', 'Image Gen': '🖼️', 'Music Gen': '🎵', ASR: '📝' }
const categoryLabels = { LLM: '大语言模型', TTS: '语音合成', 'Video Gen': '视频生成', 'Image Gen': '图片生成', 'Music Gen': '音乐生成', ASR: '语音识别' }

// --- Tab 1: API Keys ---
const apiKeys = ref([])
const keyInputs = reactive({})
const showKeys = reactive({})
const savingKeys = reactive({})
const testingKeys = reactive({})
const testResults = reactive({})

const groupedKeys = computed(() => {
  const groups = {}
  apiKeys.value.forEach(k => {
    const cat = k.category
    if (!groups[cat]) groups[cat] = []
    groups[cat].push(k)
  })
  return groups
})

const categoryStatus = computed(() => {
  const status = {}
  for (const [cat, keys] of Object.entries(groupedKeys.value)) {
    status[cat] = keys.every(k => k.configured)
  }
  return status
})

function toggleShowKey(id) { showKeys[id] = !showKeys[id] }

async function handleSaveKey(key) {
  savingKeys[key.id] = true
  const res = await SettingsAPI.saveApiKey(key.id, keyInputs[key.id] || '')
  if (res.ok) {
    const idx = apiKeys.value.findIndex(k => k.id === key.id)
    if (idx !== -1) apiKeys.value[idx] = res.data
    keyInputs[key.id] = ''
    testResults[key.id] = null
    addToast('success', 'API Key 已保存')
  }
  savingKeys[key.id] = false
}

async function handleTestConnection(key) {
  testingKeys[key.id] = true
  const res = await SettingsAPI.testConnection(key.id)
  testResults[key.id] = res
  testingKeys[key.id] = false
}

async function handleDeleteKey(key) {
  const res = await SettingsAPI.deleteApiKey(key.id)
  if (res.ok) {
    const idx = apiKeys.value.findIndex(k => k.id === key.id)
    if (idx !== -1) apiKeys.value[idx] = res.data
    addToast('success', 'API Key 已清除')
  }
}

// --- Tab 2: Credits ---
const balance = ref(0)
const packages = ref([])
const transactions = ref([])
const txnFilter = ref('all')
const recharging = ref(null)

const filteredTransactions = computed(() => {
  if (txnFilter.value === 'all') return transactions.value
  return transactions.value.filter(t => t.type === txnFilter.value)
})

function formatDate(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
}

async function handleRecharge(pkg) {
  recharging.value = pkg.id
  const res = await CreditAPI.recharge(pkg.id)
  if (res.ok) {
    balance.value = res.data.balance
    transactions.value.unshift(res.data.transaction)
    addToast('success', `成功充值 ${pkg.credits} 积分`)
  }
  recharging.value = null
}

// --- Tab 3: Model Market ---
const marketModels = ref([])
const modelSearch = ref('')
const modelCategory = ref('all')
const modelCategories = ['LLM', 'TTS', 'Video Gen', 'Image Gen', 'Music Gen', 'ASR']

const filteredModels = computed(() => {
  let items = marketModels.value
  if (modelSearch.value) {
    const kw = modelSearch.value.toLowerCase()
    items = items.filter(m => m.name.toLowerCase().includes(kw) || m.provider.toLowerCase().includes(kw))
  }
  if (modelCategory.value !== 'all') {
    items = items.filter(m => m.category === modelCategory.value)
  }
  return items
})

async function handleToggleModel(model) {
  const res = await ModelMarketAPI.toggleModel(model.id)
  if (res.ok) {
    const idx = marketModels.value.findIndex(m => m.id === model.id)
    if (idx !== -1) marketModels.value[idx] = res.data
    addToast('success', `${model.name} 已${res.data.enabled ? '启用' : '停用'}`)
  }
}

onMounted(async () => {
  const [keysRes, balanceRes, pkgsRes, txnRes, modelsRes] = await Promise.all([
    SettingsAPI.listApiKeys(),
    CreditAPI.getBalance(),
    CreditAPI.listPackages(),
    CreditAPI.listTransactions(),
    ModelMarketAPI.listModels(),
  ])
  if (keysRes.ok) apiKeys.value = keysRes.data.items
  if (balanceRes.ok) balance.value = balanceRes.data.balance
  if (pkgsRes.ok) packages.value = pkgsRes.data.packages
  if (txnRes.ok) transactions.value = txnRes.data.items
  if (modelsRes.ok) marketModels.value = modelsRes.data.items
})
</script>
