import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { ScriptAPI, StoryboardAPI, MaterialAPI, SoundAPI, EditingAPI, ExportAPI } from '@/api'

export const useWizardStore = defineStore('wizard', () => {
  const currentStep = ref('topic')

  // Step 1: Topic
  const track = ref('')
  const audience = ref('')
  const creativeIdea = ref('')
  const selectedStyle = ref(null)
  const generatedTopics = ref([])
  const selectedTopicId = ref(null)

  // Step 2: Storyboard
  const shots = ref([])

  // Step 3: Material
  const materials = ref([])
  const materialParams = ref({
    model: 'VideoGen-XL', aspectRatio: '9:16', duration: 5,
    style: 'modern_business', resolution: '1080p', seed: 42,
  })

  // Step 4: Sound
  const selectedVoice = ref('xiaomei')
  const voiceEmotion = ref('natural')
  const voiceSpeed = ref(1.0)
  const musicStyle = ref('light_electronic')
  const sfxScene = ref('auto')

  // Step 6: Export
  const exportConfig = ref({
    aspectRatio: '9:16', resolution: '1080p', fps: 30, exportType: 'mp4',
  })

  const stepIndex = computed(() => {
    const steps = ['topic', 'storyboard', 'material', 'sound', 'edit', 'export']
    return steps.indexOf(currentStep.value)
  })

  const isFirstStep = computed(() => stepIndex.value === 0)
  const isLastStep = computed(() => stepIndex.value === 5)

  function goToStep(step) { currentStep.value = step }
  function nextStep() {
    const steps = ['topic', 'storyboard', 'material', 'sound', 'edit', 'export']
    const idx = steps.indexOf(currentStep.value)
    if (idx < steps.length - 1) currentStep.value = steps[idx + 1]
  }
  function prevStep() {
    const steps = ['topic', 'storyboard', 'material', 'sound', 'edit', 'export']
    const idx = steps.indexOf(currentStep.value)
    if (idx > 0) currentStep.value = steps[idx - 1]
  }

  // Actions
  async function generateTopics() {
    const res = await ScriptAPI.generateTopics({ track: track.value, audience: audience.value, style: selectedStyle.value })
    if (res.ok) generatedTopics.value = res.data.topics
    return res
  }

  function selectTopic(topicId) { selectedTopicId.value = topicId }

  async function generateScript() {
    const res = await ScriptAPI.generateScript({ topicId: selectedTopicId.value, style: selectedStyle.value })
    if (res.ok) goToStep('storyboard')
    return res
  }

  async function autoSplitShots() {
    const res = await StoryboardAPI.autoSplit({})
    if (res.ok) shots.value = res.data.shots
    return res
  }

  async function batchGenerateMaterial() {
    const shotIds = shots.value.map(s => s.id)
    const res = await MaterialAPI.batchGenerate({ shotIds, ...materialParams.value })
    return res
  }

  async function generateVoiceover() {
    const lines = shots.value.map(s => ({ text: s.scriptLine }))
    const res = await SoundAPI.textToSpeech({ lines, voice: selectedVoice.value, emotion: voiceEmotion.value, speed: voiceSpeed.value })
    return res
  }

  async function generateMusic() {
    const res = await SoundAPI.generateMusic({ style: musicStyle.value })
    return res
  }

  async function autoEditTimeline() {
    const res = await EditingAPI.autoEdit({ targetDuration: 45 })
    return res
  }

  async function startExport() {
    const res = await ExportAPI.exportMp4(exportConfig.value)
    return res
  }

  return {
    currentStep, track, audience, creativeIdea, selectedStyle, generatedTopics, selectedTopicId,
    shots, materials, materialParams,
    selectedVoice, voiceEmotion, voiceSpeed, musicStyle, sfxScene,
    exportConfig,
    stepIndex, isFirstStep, isLastStep,
    goToStep, nextStep, prevStep,
    generateTopics, selectTopic, generateScript, autoSplitShots,
    batchGenerateMaterial, generateVoiceover, generateMusic,
    autoEditTimeline, startExport,
  }
})
