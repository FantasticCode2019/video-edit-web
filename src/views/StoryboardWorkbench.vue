<template>
  <div class="flex h-full">
    <div class="flex-1 overflow-y-auto p-6">
      <div class="flex items-center justify-between mb-6">
        <div><h2 class="text-xl font-bold">分镜工作台</h2><p class="text-sm text-slate-400">管理镜头卡片、角色场景和画面提示词</p></div>
        <div class="flex gap-3">
          <button @click="handleAutoSplit" class="bg-secondary hover:bg-[#2D2A5E] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer" :disabled="splitting">{{ splitting ? '拆分中...' : '自动拆分' }}</button>
          <button @click="showAddModal = true" class="bg-cta hover:bg-[#BE123A] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer">添加镜头</button>
        </div>
      </div>

      <div class="bg-primary border border-secondary/50 rounded-xl p-4 mb-4 text-sm text-slate-400">
        在职场中，你是否有过这样的经历——明明自己工作做得很好，却总是被领导忽视？ | 其实，问题可能不在于你的能力，而在于你不懂得如何"被看见"。 | 今天分享三个让领导主动关注你的方法。 | 第一，定期汇报进度... | 第二，在会议上主动发言... | 第三，把自己做的事和团队目标关联起来。 | 记住，在职场中，会做事重要，会展示同样重要。
      </div>

      <div class="space-y-4">
        <div v-for="shot in shots" :key="shot.id" class="relative group">
          <button @click="handleDeleteShot(shot)" class="absolute -top-2 -right-2 z-10 w-6 h-6 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-lg" title="删除镜头">
            <span class="w-3 h-3 block" v-html="icons.x"></span>
          </button>
          <ShotCard :shot="shot" variant="full" />
        </div>
      </div>
      <div v-if="shots.length === 0" class="text-center py-16 text-slate-500">
        <p>点击"自动拆分"根据脚本生成镜头卡片，或点击"添加镜头"手动创建</p>
      </div>
    </div>

    <div class="w-72 bg-primary border-l border-secondary/50 p-4 shrink-0 overflow-y-auto">
      <h3 class="font-semibold text-sm text-slate-400 mb-3">项目资产库</h3>
      <div class="space-y-3">
        <div class="bg-secondary/20 rounded-lg p-3">
          <div class="text-xs font-medium mb-2">角色</div>
          <div class="flex gap-2 flex-wrap">
            <span v-for="c in uniqueCharacters" :key="c" class="text-[10px] bg-primary px-2 py-1 rounded">{{ c }}</span>
            <span v-if="uniqueCharacters.length === 0" class="text-[10px] text-slate-500">暂无</span>
          </div>
        </div>
        <div class="bg-secondary/20 rounded-lg p-3">
          <div class="text-xs font-medium mb-2">场景</div>
          <div class="flex gap-2 flex-wrap">
            <span v-for="s in uniqueScenes" :key="s" class="text-[10px] bg-primary px-2 py-1 rounded">{{ s }}</span>
            <span v-if="uniqueScenes.length === 0" class="text-[10px] text-slate-500">暂无</span>
          </div>
        </div>
        <div class="bg-secondary/20 rounded-lg p-3">
          <div class="text-xs font-medium mb-2">景别使用统计</div>
          <div class="space-y-1 text-[10px]">
            <div v-for="item in shotTypeStats" :key="item.type" class="flex justify-between">
              <span>{{ item.label }}</span><span>{{ item.pct }}%</span>
            </div>
            <div v-if="shotTypeStats.length === 0" class="text-slate-500">暂无数据</div>
          </div>
        </div>
        <div class="bg-secondary/20 rounded-lg p-3">
          <div class="text-xs font-medium mb-2">镜头运动</div>
          <div class="flex gap-2 flex-wrap">
            <span v-for="m in uniqueCameraMovements" :key="m" class="text-[10px] bg-primary px-2 py-1 rounded">{{ cameraLabels[m] || m }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Shot Modal -->
    <div v-if="showAddModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60" @click.self="showAddModal = false">
      <div class="bg-primary border border-secondary/50 rounded-2xl p-6 w-full max-w-lg mx-4 max-h-[80vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-lg font-semibold">添加镜头</h3>
          <button @click="showAddModal = false" class="text-slate-500 hover:text-slate-300 cursor-pointer">
            <span class="w-5 h-5 block" v-html="icons.x"></span>
          </button>
        </div>

        <form @submit.prevent="handleAddShot" class="space-y-4">
          <div>
            <label class="block text-xs text-slate-400 mb-1">脚本行</label>
            <textarea v-model="newShot.scriptLine" rows="2" required class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cta transition-colors resize-none" placeholder="输入该镜头对应的脚本内容..."></textarea>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs text-slate-400 mb-1">时长 (秒)</label>
              <input v-model.number="newShot.duration" type="number" step="0.5" min="1" max="30" required class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cta transition-colors" />
            </div>
            <div>
              <label class="block text-xs text-slate-400 mb-1">景别</label>
              <select v-model="newShot.shotType" class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cta">
                <option v-for="s in shotTypes" :key="s.value" :value="s.value">{{ s.label }}</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs text-slate-400 mb-1">场景</label>
              <input v-model="newShot.scene" required class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cta transition-colors" placeholder="如：办公室" />
            </div>
            <div>
              <label class="block text-xs text-slate-400 mb-1">角色</label>
              <input v-model="newShot.character" required class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cta transition-colors" placeholder="如：职场新人" />
            </div>
          </div>

          <div>
            <label class="block text-xs text-slate-400 mb-1">动作描述</label>
            <input v-model="newShot.action" required class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cta transition-colors" placeholder="如：坐在办公桌前" />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs text-slate-400 mb-1">镜头运动</label>
              <select v-model="newShot.cameraMovement" class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cta">
                <option v-for="c in cameraMovements" :key="c.value" :value="c.value">{{ c.label }}</option>
              </select>
            </div>
            <div>
              <label class="block text-xs text-slate-400 mb-1">转场</label>
              <select v-model="newShot.transition" class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cta">
                <option v-for="t in transitions" :key="t.value" :value="t.value">{{ t.label }}</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-xs text-slate-400 mb-1">英文提示词 (Prompt)</label>
            <textarea v-model="newShot.prompt" rows="2" class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cta transition-colors resize-none" placeholder="用于视频生成模型的英文提示词..."></textarea>
          </div>

          <div class="flex gap-3 pt-2">
            <button type="submit" class="flex-1 bg-cta hover:bg-[#BE123A] text-white font-medium py-2.5 rounded-lg transition-colors cursor-pointer">确认添加</button>
            <button type="button" @click="showAddModal = false" class="flex-1 bg-secondary hover:bg-[#2D2A5E] text-white font-medium py-2.5 rounded-lg transition-colors cursor-pointer">取消</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { StoryboardAPI } from '@/api'
import ShotCard from '@/components/cards/ShotCard.vue'
import { useToast } from '@/composables/useToast'
import { icons } from '@/icons'

const { addToast } = useToast()
const shots = ref([])
const splitting = ref(false)
const showAddModal = ref(false)

const newShot = reactive({
  scriptLine: '', duration: 3, scene: '', character: '', action: '',
  shotType: 'medium', cameraMovement: 'static', transition: 'cut', prompt: '',
})

const shotTypes = [
  { value: 'extreme_wide', label: '远景' },
  { value: 'wide', label: '全景' },
  { value: 'medium', label: '中景' },
  { value: 'medium_close', label: '近景' },
  { value: 'close', label: '特写' },
  { value: 'extreme_close', label: '大特写' },
]

const cameraMovements = [
  { value: 'static', label: '固定' },
  { value: 'pan', label: '横摇' },
  { value: 'tilt', label: '纵摇' },
  { value: 'push', label: '推镜' },
  { value: 'pull', label: '拉镜' },
  { value: 'track', label: '跟拍' },
  { value: 'handheld', label: '手持' },
]

const transitions = [
  { value: 'cut', label: '切' },
  { value: 'dissolve', label: '叠化' },
  { value: 'wipe', label: '划像' },
  { value: 'fade_in', label: '淡入' },
  { value: 'fade_out', label: '淡出' },
]

const cameraLabels = Object.fromEntries(cameraMovements.map(c => [c.value, c.label]))
const shotTypeLabels = Object.fromEntries(shotTypes.map(s => [s.value, s.label]))

const uniqueCharacters = computed(() => [...new Set(shots.value.map(s => s.character).filter(Boolean))])
const uniqueScenes = computed(() => [...new Set(shots.value.map(s => s.scene).filter(Boolean))])
const uniqueCameraMovements = computed(() => [...new Set(shots.value.map(s => s.cameraMovement).filter(Boolean))])

const shotTypeStats = computed(() => {
  if (shots.value.length === 0) return []
  const counts = {}
  shots.value.forEach(s => { const t = s.shotType; counts[t] = (counts[t] || 0) + 1 })
  return Object.entries(counts).map(([type, count]) => ({
    type, label: shotTypeLabels[type] || type, count,
    pct: Math.round((count / shots.value.length) * 100),
  })).sort((a, b) => b.count - a.count)
})

async function handleAutoSplit() {
  splitting.value = true
  addToast('info', '正在拆分镜头脚本...')
  try {
    const res = await StoryboardAPI.autoSplit({})
    if (res.ok) {
      shots.value = res.data.shots
      addToast('success', `镜头拆分完成，共 ${res.data.shots.length} 个镜头`)
    }
  } finally {
    splitting.value = false
  }
}

async function handleAddShot() {
  const res = await StoryboardAPI.createShot('proj_001', {
    shotNumber: shots.value.length + 1,
    scriptLine: newShot.scriptLine,
    duration: newShot.duration,
    scene: newShot.scene,
    character: newShot.character,
    action: newShot.action,
    shotType: newShot.shotType,
    cameraMovement: newShot.cameraMovement,
    transition: newShot.transition,
    prompt: newShot.prompt,
  })
  if (res.ok) {
    shots.value.push(res.data)
    showAddModal.value = false
    Object.assign(newShot, { scriptLine: '', duration: 3, scene: '', character: '', action: '', shotType: 'medium', cameraMovement: 'static', transition: 'cut', prompt: '' })
    addToast('success', '镜头已添加')
  }
}

async function handleDeleteShot(shot) {
  const res = await StoryboardAPI.deleteShot('proj_001', shot.id)
  if (res.ok) {
    shots.value = shots.value.filter(s => s.id !== shot.id)
    addToast('success', '镜头已删除')
  }
}
</script>
