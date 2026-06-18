<template>
  <div class="flex h-full">
    <!-- Left: Steps -->
    <div class="w-56 bg-primary border-r border-secondary/50 p-4 shrink-0">
      <h3 class="font-semibold text-sm text-slate-400 mb-4">创作向导</h3>
      <WizardSteps :current-step="wizard.currentStep" @select-step="wizard.goToStep" />
    </div>

    <!-- Center: Step Content -->
    <div class="flex-1 overflow-y-auto p-6">
      <!-- Step 1: Topic -->
      <div v-if="wizard.currentStep === 'topic'">
        <h2 class="text-xl font-bold mb-1">选题定文案</h2>
        <p class="text-sm text-slate-400 mb-6">输入你的创意方向，AI 将为你生成多个选题和口播文案</p>

        <div class="space-y-4 max-w-2xl">
          <div>
            <label class="block text-sm font-medium mb-2">赛道/行业</label>
            <select v-model="wizard.track" class="w-full bg-primary border border-secondary/50 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-cta">
              <option>知识科普</option><option>产品种草</option><option>剧情反转</option><option>口播测评</option><option>企业宣传</option><option>课程讲解</option><option>本地生活</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium mb-2">目标受众</label>
            <input v-model="wizard.audience" type="text" placeholder="例如：25-35岁职场人群" class="w-full bg-primary border border-secondary/50 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-cta">
          </div>
          <div>
            <label class="block text-sm font-medium mb-2">视频主题/创意</label>
            <textarea v-model="wizard.creativeIdea" rows="4" placeholder="描述你的视频主题、核心观点或产品卖点..." class="w-full bg-primary border border-secondary/50 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-cta resize-none"></textarea>
          </div>
          <div>
            <label class="block text-sm font-medium mb-2">内容风格</label>
            <div class="flex gap-2 flex-wrap">
              <span v-for="s in styles" :key="s.key"
                class="px-3 py-1.5 rounded-full text-xs border cursor-pointer transition-colors"
                :class="wizard.selectedStyle === s.key ? 'bg-cta/15 border-cta text-cta' : 'border-secondary/50 hover:border-cta'"
                @click="wizard.selectedStyle = s.key"
              >{{ s.label }}</span>
            </div>
          </div>
          <button @click="handleGenerateTopics" :disabled="generating" class="bg-cta hover:bg-[#BE123A] text-white font-medium px-6 py-2.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50">
            {{ generating ? '生成中...' : '生成选题与文案' }}
          </button>

          <div v-if="wizard.generatedTopics.length > 0" class="space-y-3 mt-4">
            <div class="text-sm font-medium text-slate-400 mb-2">AI 生成的选题方向</div>
            <TopicCard
              v-for="topic in wizard.generatedTopics"
              :key="topic.id"
              :topic="topic"
              :selected="wizard.selectedTopicId === topic.id"
              @select="wizard.selectTopic(topic.id)"
            />
            <button @click="handleConfirmAndGenerate" class="mt-3 bg-cta hover:bg-[#BE123A] text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors cursor-pointer">确认选题并生成脚本</button>
          </div>
        </div>
      </div>

      <!-- Step 2: Storyboard -->
      <div v-if="wizard.currentStep === 'storyboard'">
        <div class="flex items-center justify-between mb-4">
          <div><h2 class="text-xl font-bold mb-1">拆分镜头脚本</h2><p class="text-sm text-slate-400">将脚本拆分为可生成的镜头卡片</p></div>
          <button @click="handleAutoSplit" :disabled="splitting" class="bg-cta hover:bg-[#BE123A] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer disabled:opacity-50">
            {{ splitting ? '拆分中...' : '自动拆分镜头' }}
          </button>
        </div>
        <div class="space-y-3">
          <ShotCard v-for="shot in wizard.shots" :key="shot.id" :shot="shot" variant="wizard" />
        </div>
        <div v-if="wizard.shots.length === 0" class="text-center py-12 text-slate-500">
          <p>点击"自动拆分镜头"根据脚本生成镜头卡片</p>
        </div>
      </div>

      <!-- Step 3: Material -->
      <div v-if="wizard.currentStep === 'material'">
        <div class="flex items-center justify-between mb-4">
          <div><h2 class="text-xl font-bold mb-1">AI 生成画面素材</h2><p class="text-sm text-slate-400">根据镜头提示词批量生成视频和图片素材</p></div>
          <button @click="handleBatchGenerate" class="bg-cta hover:bg-[#BE123A] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer">批量生成</button>
        </div>
        <div class="grid grid-cols-3 gap-4">
          <MaterialCard v-for="m in defaultMaterials" :key="m.shot" :material="m" />
        </div>
      </div>

      <!-- Step 4: Sound -->
      <div v-if="wizard.currentStep === 'sound'">
        <h2 class="text-xl font-bold mb-1">AI 配音与音效</h2>
        <p class="text-sm text-slate-400 mb-6">配置旁白音色、背景音乐和氛围音效</p>
        <div class="grid grid-cols-2 gap-6 max-w-3xl">
          <div class="bg-primary border border-secondary/50 rounded-xl p-5">
            <h3 class="font-semibold mb-4">AI 人声旁白</h3>
            <div class="space-y-3">
              <div><label class="text-xs text-slate-400">音色</label>
                <select v-model="wizard.selectedVoice" class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1">
                  <option value="xiaomei">知性女声 - 小美</option><option value="dapeng">磁性男声 - 大鹏</option><option value="xiaoxiao">温柔女声 - 晓晓</option><option value="laozhang">沉稳男声 - 老张</option>
                </select>
              </div>
              <div><label class="text-xs text-slate-400">情绪</label>
                <select v-model="wizard.voiceEmotion" class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1">
                  <option>自然</option><option>激昂</option><option>温柔</option><option>严肃</option>
                </select>
              </div>
              <div><label class="text-xs text-slate-400">语速</label><input type="range" class="w-full mt-1" min="0.5" max="2" step="0.1" value="1"></div>
              <button @click="handleGenerateVoice" class="w-full bg-secondary hover:bg-[#2D2A5E] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer mt-2">生成配音</button>
            </div>
          </div>
          <div class="bg-primary border border-secondary/50 rounded-xl p-5">
            <h3 class="font-semibold mb-4">背景音乐 & 音效</h3>
            <div class="space-y-3">
              <div><label class="text-xs text-slate-400">音乐风格</label>
                <select v-model="wizard.musicStyle" class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1">
                  <option>轻快电子</option><option>温暖钢琴</option><option>激昂交响</option><option>都市节奏</option>
                </select>
              </div>
              <div><label class="text-xs text-slate-400">氛围音效</label>
                <select class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>自动匹配场景</option><option>城市环境</option><option>自然氛围</option><option>科技感</option></select>
              </div>
              <button @click="handleGenerateMusic" class="w-full bg-secondary hover:bg-[#2D2A5E] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer mt-2">生成音乐与音效</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Step 5: Edit -->
      <div v-if="wizard.currentStep === 'edit'">
        <h2 class="text-xl font-bold mb-1">智能剪辑</h2>
        <p class="text-sm text-slate-400 mb-4">AI 自动拼接素材生成初版时间线</p>
        <div class="bg-primary border border-secondary/50 rounded-xl p-6 text-center">
          <span class="w-16 h-16 text-cta mx-auto mb-4 block" v-html="icons.play"></span>
          <p class="text-slate-400 mb-4">点击下方按钮，AI 将自动按照脚本、字幕、音频节奏和镜头顺序生成初版时间线</p>
          <button @click="handleAutoEdit" class="bg-cta hover:bg-[#BE123A] text-white font-medium px-6 py-2.5 rounded-lg transition-colors cursor-pointer">AI 自动剪辑成片</button>
        </div>
      </div>

      <!-- Step 6: Export -->
      <div v-if="wizard.currentStep === 'export'">
        <h2 class="text-xl font-bold mb-1">导出分发</h2>
        <p class="text-sm text-slate-400 mb-6">选择导出规格并输出成片</p>
        <div class="grid grid-cols-2 gap-6 max-w-2xl">
          <div class="bg-primary border border-secondary/50 rounded-xl p-5">
            <h3 class="font-semibold mb-3">导出配置</h3>
            <div class="space-y-3">
              <div><label class="text-xs text-slate-400">比例</label>
                <select class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>9:16 竖屏（抖音/快手）</option><option>16:9 横屏（B站/YouTube）</option><option>1:1 方形（小红书）</option></select>
              </div>
              <div><label class="text-xs text-slate-400">分辨率</label>
                <select class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>1080p (1920x1080)</option><option>4K (3840x2160)</option></select>
              </div>
              <div><label class="text-xs text-slate-400">帧率</label>
                <select class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>30fps</option><option>24fps</option><option>60fps</option></select>
              </div>
            </div>
          </div>
          <div class="bg-primary border border-secondary/50 rounded-xl p-5">
            <h3 class="font-semibold mb-3">导出类型</h3>
            <div class="space-y-2">
              <label v-for="et in exportTypes" :key="et.key" class="flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors"
                :class="wizard.exportConfig.exportType === et.key ? 'border-cta' : 'border-secondary/50 hover:border-cta'"
              >
                <input type="radio" :value="et.key" v-model="wizard.exportConfig.exportType" class="accent-cta">
                <div><div class="text-sm font-medium">{{ et.label }}</div><div class="text-xs text-slate-400">{{ et.desc }}</div></div>
              </label>
            </div>
          </div>
        </div>
        <button @click="handleExport" class="mt-6 bg-cta hover:bg-[#BE123A] text-white font-medium px-8 py-3 rounded-lg transition-colors cursor-pointer">开始导出</button>
      </div>

      <!-- Bottom Navigation -->
      <div class="mt-8 pt-4 border-t border-secondary/50 flex items-center justify-between max-w-2xl">
        <button
          v-if="!wizard.isFirstStep"
          @click="wizard.prevStep()"
          class="text-sm text-slate-400 hover:text-white transition-colors cursor-pointer"
        >← 上一步</button>
        <div v-else></div>
        <div class="flex gap-3">
          <button class="text-sm text-slate-400 hover:text-white transition-colors cursor-pointer">保存草稿</button>
          <button
            v-if="!wizard.isLastStep"
            @click="wizard.nextStep()"
            class="bg-cta hover:bg-[#BE123A] text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors cursor-pointer"
          >下一步</button>
        </div>
      </div>
    </div>

    <!-- Right: AI Suggestions -->
    <div class="w-64 bg-primary border-l border-secondary/50 p-4 shrink-0 overflow-y-auto">
      <h3 class="font-semibold text-sm text-slate-400 mb-3">AI 建议</h3>
      <div class="space-y-2">
        <div class="bg-secondary/30 border border-secondary/50 rounded-lg p-3 cursor-pointer hover:border-cta transition-colors">
          <div class="text-xs font-medium">增强开头钩子</div>
          <div class="text-[10px] text-slate-500 mt-1">在前3秒增加悬念或冲突</div>
        </div>
        <div class="bg-secondary/30 border border-secondary/50 rounded-lg p-3 cursor-pointer hover:border-cta transition-colors">
          <div class="text-xs font-medium">缩短到 45 秒</div>
          <div class="text-[10px] text-slate-500 mt-1">精简文案，适配短视频节奏</div>
        </div>
        <div class="bg-secondary/30 border border-secondary/50 rounded-lg p-3 cursor-pointer hover:border-cta transition-colors">
          <div class="text-xs font-medium">改成小红书风格</div>
          <div class="text-[10px] text-slate-500 mt-1">更口语化，增加表情语气</div>
        </div>
        <div class="bg-secondary/30 border border-secondary/50 rounded-lg p-3 cursor-pointer hover:border-cta transition-colors">
          <div class="text-xs font-medium">增加对比冲突</div>
          <div class="text-[10px] text-slate-500 mt-1">强化前后对比，提升完播</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useWizardStore } from '@/stores/wizard'
import { useToast } from '@/composables/useToast'
import WizardSteps from '@/components/wizard/WizardSteps.vue'
import TopicCard from '@/components/cards/TopicCard.vue'
import ShotCard from '@/components/cards/ShotCard.vue'
import MaterialCard from '@/components/cards/MaterialCard.vue'
import { icons } from '@/icons'

const wizard = useWizardStore()
const { addToast } = useToast()
const generating = ref(false)
const splitting = ref(false)

const styles = [
  { key: 'professional', label: '专业严谨' }, { key: 'humorous', label: '幽默风趣' },
  { key: 'emotional', label: '情感共鸣' }, { key: 'urgent', label: '制造冲突' }, { key: 'casual', label: '轻松口语' },
]

const exportTypes = [
  { key: 'mp4', label: 'MP4 成片', desc: 'H.264/H.265 编码，直接上传平台' },
  { key: 'jianying', label: '剪映工程', desc: '素材+字幕+音轨+时间线' },
  { key: 'premiere', label: 'PR 工程', desc: '专业后期继续精修' },
  { key: 'ffmpeg', label: 'FFmpeg 压制', desc: '自定义参数批量压制' },
]

const defaultMaterials = [
  { shot: 1, status: 'completed', versions: 3, bestVersion: 'v2' },
  { shot: 2, status: 'completed', versions: 2, bestVersion: 'v1' },
  { shot: 3, status: 'generating', progress: 65 },
  { shot: 4, status: 'queued', progress: 0 },
  { shot: 5, status: 'completed', versions: 4, bestVersion: 'v3' },
  { shot: 6, status: 'failed', progress: 0 },
]

async function handleGenerateTopics() {
  generating.value = true
  addToast('info', '正在生成选题与文案...')
  try {
    await wizard.generateTopics()
    addToast('success', '选题生成完成，请选择一个方向')
  } catch { addToast('error', '生成失败，请重试') }
  generating.value = false
}

async function handleConfirmAndGenerate() {
  addToast('info', '正在生成脚本...')
  await wizard.generateScript()
  addToast('success', '脚本生成完成')
}

async function handleAutoSplit() {
  splitting.value = true
  addToast('info', '正在拆分镜头...')
  await wizard.autoSplitShots()
  addToast('success', `拆分完成，共 ${wizard.shots.length} 个镜头`)
  splitting.value = false
}

async function handleBatchGenerate() { addToast('info', '批量生成任务已提交'); await wizard.batchGenerateMaterial() }
async function handleGenerateVoice() { addToast('info', '正在生成配音...'); await wizard.generateVoiceover(); addToast('success', '配音完成') }
async function handleGenerateMusic() { addToast('info', '正在生成音乐...'); await wizard.generateMusic(); addToast('success', '音乐音效完成') }
async function handleAutoEdit() { addToast('info', 'AI 正在剪辑...'); await wizard.autoEditTimeline(); addToast('success', '初版时间线完成') }
async function handleExport() { addToast('info', '导出任务已提交'); await wizard.startExport(); addToast('success', '导出完成') }
</script>
