const API_BASE = '/api/v1'

function delay(ms = 800) {
  return new Promise(resolve => setTimeout(resolve, ms + Math.random() * 400))
}

// ==================== AUTH ====================

export const AuthAPI = {
  async login({ email, password }) {
    await delay(600)
    return {
      ok: true,
      data: {
        token: 'mock_jwt_' + Date.now(),
        user: { id: 'user_001', username: email.split('@')[0], email, plan: 'professional', credits: 1250, avatar: '', createdAt: '2026-01-15T08:00:00Z' }
      }
    }
  },
  async register({ username, email, password }) {
    await delay(800)
    return {
      ok: true,
      data: {
        token: 'mock_jwt_' + Date.now(),
        user: { id: 'user_' + Date.now(), username, email, plan: 'free', credits: 100, avatar: '', createdAt: new Date().toISOString() }
      }
    }
  },
  async getProfile() {
    await delay(300)
    return { ok: true, data: { id: 'user_001', username: 'demo_user', email: 'demo@videogen.studio', plan: 'professional', credits: 1250, avatar: '', createdAt: '2026-01-15T08:00:00Z' } }
  },
  async refreshToken() {
    await delay(200)
    return { ok: true, data: { token: 'mock_jwt_refreshed_' + Date.now() } }
  },
}

// ==================== PROJECTS ====================

export const ProjectAPI = {
  async list(params = {}) {
    await delay(400)
    return {
      ok: true,
      data: {
        items: [
          { id: 'proj_001', title: '职场沟通技巧', status: 'generating', coverUrl: '', aspectRatio: '9:16', duration: 45, createdAt: '2026-06-01T10:00:00Z', updatedAt: '2026-06-02T08:30:00Z', step: 'editing' },
          { id: 'proj_002', title: '产品种草-护肤精华', status: 'exported', coverUrl: '', aspectRatio: '9:16', duration: 60, createdAt: '2026-05-28T14:00:00Z', updatedAt: '2026-06-01T16:20:00Z', step: 'done' },
          { id: 'proj_003', title: 'AI 工具测评', status: 'draft', coverUrl: '', aspectRatio: '16:9', duration: 0, createdAt: '2026-06-02T09:00:00Z', updatedAt: '2026-06-02T09:00:00Z', step: 'script' },
          { id: 'proj_004', title: '品牌宣传片-夏季新品', status: 'completed', coverUrl: '', aspectRatio: '9:16', duration: 30, createdAt: '2026-05-20T08:00:00Z', updatedAt: '2026-05-25T18:00:00Z', step: 'done' },
          { id: 'proj_005', title: '课程切片-设计思维', status: 'draft', coverUrl: '', aspectRatio: '16:9', duration: 0, createdAt: '2026-06-01T14:00:00Z', updatedAt: '2026-06-01T14:00:00Z', step: 'topic' },
          { id: 'proj_006', title: '本地探店-网红餐厅', status: 'completed', coverUrl: '', aspectRatio: '9:16', duration: 55, createdAt: '2026-05-20T09:00:00Z', updatedAt: '2026-05-22T11:00:00Z', step: 'done' },
          { id: 'proj_007', title: '企业招聘宣传片', status: 'exported', coverUrl: '', aspectRatio: '16:9', duration: 90, createdAt: '2026-05-18T10:00:00Z', updatedAt: '2026-05-21T16:00:00Z', step: 'done' },
          { id: 'proj_008', title: '科技产品开箱测评', status: 'generating', coverUrl: '', aspectRatio: '9:16', duration: 0, createdAt: '2026-06-02T11:00:00Z', updatedAt: '2026-06-02T11:30:00Z', step: 'material' },
        ],
        total: 12,
        page: params.page || 1,
        pageSize: params.pageSize || 20,
      }
    }
  },
  async create(data) {
    await delay(600)
    return { ok: true, data: { id: 'proj_' + Date.now(), ...data, status: 'draft', createdAt: new Date().toISOString(), step: 'topic' } }
  },
  async get(id) {
    await delay(300)
    return { ok: true, data: { id, title: '职场沟通技巧', status: 'generating', aspectRatio: '9:16', createdAt: '2026-06-01T10:00:00Z' } }
  },
  async update(id, data) {
    await delay(400)
    return { ok: true, data: { id, ...data, updatedAt: new Date().toISOString() } }
  },
  async delete(id) {
    await delay(300)
    return { ok: true, data: { id, deleted: true } }
  },
  async duplicate(id) {
    await delay(500)
    return { ok: true, data: { id: 'proj_' + Date.now(), originalId: id, title: '(副本) 职场沟通技巧' } }
  },
}

// ==================== SCRIPT / TOPIC ====================

let scriptIdCounter = 10
const mockScripts = [
  { id: 'script_1', title: '职场沟通技巧-口播脚本', content: '在职场中，你是否有过这样的经历——明明自己工作做得很好，却总是被领导忽视？\n\n其实，问题可能不在于你的能力，而在于你不懂得如何"被看见"。\n\n今天分享三个让领导主动关注你的方法。第一，定期汇报进度，不要等领导来问——每周五下午用3句话总结本周成果和下周三件事。第二，在会议上主动发言，哪怕只是提出一个问题，让在场的人记住你的声音。第三，把自己做的事和团队目标关联起来，让领导知道你的工作对整体意味着什么。\n\n记住，在职场中，会做事重要，会展示同样重要。试着从今天开始改变，你会发现不一样的结果。', template: '知识科普', status: 'completed', wordCount: 218, estimatedDuration: 42, projectId: 'proj_001', createdAt: '2026-06-01T10:00:00Z', updatedAt: '2026-06-02T08:30:00Z' },
  { id: 'script_2', title: '产品种草-护肤精华脚本', content: '姐妹们，今天要给你们安利一款我用了三个月的精华液！\n\n先说结论：用完一瓶，毛孔真的小了，肤色也均匀了。\n\n它的核心成分是二裂酵母发酵产物，浓度做到了15%，比市面上一大半产品都高。质地是那种水润的啫喱状，一点不黏腻。\n\n重点来了——价格只要大牌的三分之一。链接已经放在评论区了，趁活动赶紧囤！', template: '产品种草', status: 'draft', wordCount: 145, estimatedDuration: 28, projectId: 'proj_002', createdAt: '2026-05-28T14:30:00Z', updatedAt: '2026-05-30T10:00:00Z' },
  { id: 'script_3', title: 'AI工具测评-开场白', content: 'AI到底能不能替代人类工作？今天我用三个真实案例告诉你答案。\n\n第一个案例，某电商公司用AI写文案，转化率提升了30%。第二个案例，一家设计工作室用AI生成初稿，效率翻了三倍。第三个案例最震撼——一个独立开发者，用AI辅助三个月做出了估值千万的产品。\n\n但这些成功背后都有一个共同点，你们发现了吗？', template: '口播测评', status: 'draft', wordCount: 160, estimatedDuration: 32, projectId: 'proj_003', createdAt: '2026-06-02T09:15:00Z', updatedAt: '2026-06-02T09:15:00Z' },
  { id: 'script_4', title: '品牌故事-夏季新品发布', content: '夏天来了，我们准备了整整一年，只为这一刻。\n\n全新海洋系列，灵感来自深海的光芒。每一个瓶身都是手工吹制，每一滴精华都蕴含了三种海洋活性成分。\n\n这不是一款普通的面霜，这是我们对海洋的致敬。7月1日，正式开售。第一批只有2000瓶，售完即止。', template: '企业宣传', status: 'completed', wordCount: 135, estimatedDuration: 27, projectId: 'proj_004', createdAt: '2026-05-20T08:00:00Z', updatedAt: '2026-05-25T16:00:00Z' },
  { id: 'script_5', title: '面试技巧-话术模板', content: '面试中最常被问到的三个问题，给你满分话术模板。\n\n第一，"你最大的缺点是什么？"——不要说"我太追求完美"这种老套答案。正确回答：说一个真实但不致命的缺点，然后强调你已经采取的措施来改进它。\n\n掌握了这些话术，面试通过率至少提升50%！', template: '知识科普', status: 'completed', wordCount: 180, estimatedDuration: 36, projectId: 'proj_005', createdAt: '2026-06-01T14:00:00Z', updatedAt: '2026-06-01T16:30:00Z' },
  { id: 'script_6', title: '探店脚本-网红餐厅打卡', content: '今天打卡这家排队两小时的网红火锅店，看看值不值！\n\n先说环境——工业风装修配上云雾缭绕的干冰效果，确实出片。\n\n再说菜品——毛肚七上八下15秒，脆到飞起。招牌鸭血嫩得像豆腐。\n\n价格方面，人均150左右，在这个地段算正常。\n\n综合评分：环境9分，口味8分，性价比7分。建议工作日来，周末排队太夸张。', template: '剧情反转', status: 'draft', wordCount: 175, estimatedDuration: 35, projectId: 'proj_006', createdAt: '2026-05-20T09:00:00Z', updatedAt: '2026-05-21T11:00:00Z' },
]

export const ScriptAPI = {
  async listScripts(params = {}) {
    await delay(400)
    let items = [...mockScripts]
    if (params.status && params.status !== 'all') {
      items = items.filter(s => s.status === params.status)
    }
    if (params.keyword) {
      const kw = params.keyword.toLowerCase()
      items = items.filter(s => s.title.toLowerCase().includes(kw) || s.content.toLowerCase().includes(kw))
    }
    return { ok: true, data: { items, total: items.length } }
  },
  async getScript(id) {
    await delay(300)
    const script = mockScripts.find(s => s.id === id)
    return script ? { ok: true, data: script } : { ok: false, error: { code: 'NOT_FOUND', message: '脚本不存在' } }
  },
  async createScript(data) {
    await delay(500)
    const newScript = { id: 'script_' + (++scriptIdCounter), title: data.title || '未命名脚本', content: data.content || '', template: data.template || '', status: 'draft', wordCount: (data.content || '').length, estimatedDuration: Math.ceil((data.content || '').length / 5), projectId: data.projectId || '', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    mockScripts.unshift(newScript)
    return { ok: true, data: newScript }
  },
  async updateScript(id, data) {
    await delay(400)
    const idx = mockScripts.findIndex(s => s.id === id)
    if (idx === -1) return { ok: false, error: { code: 'NOT_FOUND', message: '脚本不存在' } }
    mockScripts[idx] = { ...mockScripts[idx], ...data, updatedAt: new Date().toISOString() }
    return { ok: true, data: mockScripts[idx] }
  },
  async deleteScript(id) {
    await delay(300)
    const idx = mockScripts.findIndex(s => s.id === id)
    if (idx !== -1) mockScripts.splice(idx, 1)
    return { ok: true, data: { id, deleted: true } }
  },
  async generateTopics(params) {
    await delay(2000)
    return {
      ok: true,
      data: {
        topics: [
          { id: 'topic_1', title: '职场中如何让领导主动关注你？3个立即可用的方法', direction: '职场技能', style: '知识科普', estimatedDuration: 45, hookStrength: 92, copyScore: 88, outline: '开头钩子(3s) → 痛点共鸣(5s) → 方法一(10s) → 方法二(10s) → 方法三(10s) → 总结号召(7s)' },
          { id: 'topic_2', title: '工作5年才明白：会展示比会做事更重要', direction: '职场成长', style: '情感共鸣', estimatedDuration: 38, hookStrength: 85, copyScore: 82, outline: '个人故事(8s) → 核心观点(5s) → 三个转变(18s) → 结尾(7s)' },
          { id: 'topic_3', title: '领导喜欢的下属都做对了什么？这3点80%的人忽略了', direction: '职场技巧', style: '制造冲突', estimatedDuration: 52, hookStrength: 78, copyScore: 90, outline: '反常识观点(5s) → 常见误区(10s) → 三个关键点(30s) → 行动建议(7s)' },
        ]
      }
    }
  },
  async generateScript(params) {
    await delay(2500)
    return {
      ok: true,
      data: {
        script: '在职场中，你是否有过这样的经历——明明自己工作做得很好，却总是被领导忽视？\n\n其实，问题可能不在于你的能力，而在于你不懂得如何"被看见"。\n\n今天分享三个让领导主动关注你的方法。第一，定期汇报进度，不要等领导来问——每周五下午用3句话总结本周成果和下周三件事。第二，在会议上主动发言，哪怕只是提出一个问题，让在场的人记住你的声音。第三，把自己做的事和团队目标关联起来，让领导知道你的工作对整体意味着什么。\n\n记住，在职场中，会做事重要，会展示同样重要。试着从今天开始改变，你会发现不一样的结果。',
        wordCount: 218,
        estimatedDuration: 42,
        subtitleLines: [
          { id: 'sub_1', text: '在职场中，你是否有过这样的经历——', startTime: 0, endTime: 2.5, speaker: 'narrator', confidence: 0.99 },
          { id: 'sub_2', text: '明明自己工作做得很好，却总是被领导忽视？', startTime: 2.5, endTime: 5.0, speaker: 'narrator', confidence: 0.96 },
          { id: 'sub_3', text: '其实，问题可能不在于你的能力，', startTime: 5.0, endTime: 7.0, speaker: 'narrator', confidence: 0.98 },
          { id: 'sub_4', text: '而在于你不懂得如何"被看见"。', startTime: 7.0, endTime: 9.0, speaker: 'narrator', confidence: 0.94 },
          { id: 'sub_5', text: '今天分享三个让领导主动关注你的方法。', startTime: 9.0, endTime: 12.0, speaker: 'narrator', confidence: 0.97 },
          { id: 'sub_6', text: '第一，定期汇报进度，不要等领导来问。', startTime: 12.0, endTime: 16.0, speaker: 'narrator', confidence: 0.95 },
          { id: 'sub_7', text: '第二，在会议上主动发言，哪怕只是提出一个问题。', startTime: 16.0, endTime: 20.5, speaker: 'narrator', confidence: 0.93 },
          { id: 'sub_8', text: '第三，把自己做的事和团队目标关联起来。', startTime: 20.5, endTime: 24.0, speaker: 'narrator', confidence: 0.96 },
          { id: 'sub_9', text: '记住，在职场中，会做事重要，会展示同样重要。', startTime: 24.0, endTime: 28.0, speaker: 'narrator', confidence: 0.97 },
          { id: 'sub_10', text: '试着从今天开始改变，你会发现不一样的结果。', startTime: 28.0, endTime: 31.0, speaker: 'narrator', confidence: 0.98 },
        ],
        structureAnalysis: {
          hook: { detected: true, score: 92, text: '职场困境+反问' },
          painPoint: { detected: true, score: 85, text: '被领导忽视' },
          solution: { detected: true, score: 90, text: '三个具体方法' },
          cta: { detected: true, score: 88, text: '从今天开始改变' },
        }
      }
    }
  },
  async rewriteScript(params) {
    await delay(1500)
    return {
      ok: true,
      data: {
        rewritten: '你是不是也有这种感觉？明明活干得最多，升职加薪却没有你的份。\n\n告诉你一个扎心的事实：问题不在你的能力，而在于你不懂"向上管理"。\n\n今天教你三招。第一招：周五下午别急着走，花2分钟给领导发条消息，说说这周干了啥、下周准备干啥。第二招：开会的时候别沉默，哪怕就是提个问题，让领导注意到你的存在。第三招：把你的工作和团队KPI挂钩，让领导看到你的价值。\n\n职场就一句话：会干的不如会说的。从今天起，做个会说的人。',
        styleApplied: 'casual',
        wordCount: 180,
        estimatedDuration: 35,
      }
    }
  },
}

// ==================== STORYBOARD ====================

export const StoryboardAPI = {
  async autoSplit(params) {
    await delay(1500)
    return {
      ok: true,
      data: {
        shots: [
          { id: 'shot_1', shotNumber: 1, scriptLine: '在职场中，你是否有过这样的经历——明明自己工作做得很好，却总是被领导忽视？', duration: 5.0, scene: '现代办公室', character: '职场新人', action: '坐在办公桌前，面露困惑', shotType: 'medium', cameraMovement: 'static', transition: 'cut', prompt: 'A young professional sitting at a modern office desk, looking confused and frustrated, warm office lighting, photorealistic style, 9:16 aspect ratio', status: 'pending', versions: [] },
          { id: 'shot_2', shotNumber: 2, scriptLine: '其实，问题可能不在于你的能力，而在于你不懂得如何"被看见"。', duration: 4.0, scene: '现代办公室', character: '职场新人', action: '站起来走向窗边，沉思', shotType: 'medium', cameraMovement: 'track', transition: 'dissolve', prompt: 'Professional walking towards window in modern office, contemplative mood, natural daylight, cinematic lighting, photorealistic style, 9:16', status: 'pending', versions: [] },
          { id: 'shot_3', shotNumber: 3, scriptLine: '今天分享三个让领导主动关注你的方法。', duration: 3.0, scene: '会议室', character: '职场新人', action: '面对镜头开始讲解', shotType: 'medium_close', cameraMovement: 'static', transition: 'cut', prompt: 'Close-up shot of professional speaking directly to camera, confident expression, modern meeting room background, soft key light, 9:16', status: 'pending', versions: [] },
          { id: 'shot_4', shotNumber: 4, scriptLine: '第一，定期汇报进度，不要等领导来问。', duration: 4.0, scene: '办公桌', character: '职场新人', action: '在电脑前打字', shotType: 'extreme_close', cameraMovement: 'push', transition: 'cut', prompt: 'Close-up of hands typing on laptop keyboard, modern desk setup, focused work atmosphere, shallow depth of field, 9:16', status: 'pending', versions: [] },
          { id: 'shot_5', shotNumber: 5, scriptLine: '第二，在会议上主动发言，哪怕只是提出一个问题。', duration: 4.5, scene: '会议室', character: '职场新人+同事', action: '在会议中举手发言', shotType: 'medium', cameraMovement: 'pan', transition: 'cut', prompt: 'Team meeting scene, one person raising hand to speak, diverse colleagues around table, bright office, professional atmosphere, 9:16', status: 'pending', versions: [] },
          { id: 'shot_6', shotNumber: 6, scriptLine: '第三，把自己做的事和团队目标关联起来。', duration: 3.5, scene: '办公室白板前', character: '职场新人', action: '在白板上画关联图', shotType: 'medium', cameraMovement: 'push', transition: 'cut', prompt: 'Professional drawing connection diagram on whiteboard, arrows linking tasks to team goals, bright modern office, 9:16', status: 'pending', versions: [] },
          { id: 'shot_7', shotNumber: 7, scriptLine: '记住，在职场中，会做事重要，会展示同样重要。试着从今天开始改变，你会发现不一样的结果。', duration: 7.0, scene: '办公室', character: '职场新人', action: '面对镜头微笑，自信', shotType: 'medium_close', cameraMovement: 'static', transition: 'dissolve', prompt: 'Professional smiling confidently at camera, warm and hopeful expression, blurred modern office background, golden hour lighting, 9:16', status: 'pending', versions: [] },
        ],
        totalDuration: 31,
        characterSuggestions: ['职场新人 (25-30岁，现代职场着装)'],
        sceneSuggestions: ['现代办公室', '会议室', '办公桌', '白板区'],
      }
    }
  },
  async updateShot(projectId, shotId, data) {
    await delay(300)
    return { ok: true, data: { id: shotId, ...data } }
  },
  async reorderShots(projectId, shotIds) {
    await delay(300)
    return { ok: true, data: { reordered: true, shotIds } }
  },
  async createShot(projectId, data) {
    await delay(400)
    return {
      ok: true,
      data: {
        id: 'shot_' + Date.now(),
        shotNumber: data.shotNumber || 1,
        scriptLine: data.scriptLine || '',
        duration: data.duration || 3,
        scene: data.scene || '',
        character: data.character || '',
        action: data.action || '',
        shotType: data.shotType || 'medium',
        cameraMovement: data.cameraMovement || 'static',
        transition: data.transition || 'cut',
        prompt: data.prompt || '',
        status: 'pending',
        versions: [],
      }
    }
  },
  async deleteShot(projectId, shotId) {
    await delay(300)
    return { ok: true, data: { id: shotId, deleted: true } }
  },
}

// ==================== MATERIALS (Video Model Placeholders) ====================

export const MaterialAPI = {
  async textToVideo(params) {
    await delay(5000)
    return {
      ok: true,
      data: {
        taskId: 'task_vid_' + Date.now(),
        status: 'completed',
        outputs: [{ id: 'vid_' + Date.now(), url: '', thumbnailUrl: '', duration: params.duration || 5, resolution: params.resolution || '1080p', model: params.model || 'VideoGen-XL', prompt: params.prompt, seed: params.seed || 42, generationTime: 12.5, cost: 15 }],
        message: 'Placeholder: video model not yet integrated. See api-docs.md for integration guide.',
      }
    }
  },
  async imageToVideo(params) {
    await delay(4000)
    return {
      ok: true,
      data: {
        taskId: 'task_i2v_' + Date.now(),
        status: 'completed',
        outputs: [{ id: 'vid_' + Date.now(), url: '', thumbnailUrl: '', duration: params.duration || 4, referenceImage: params.referenceImageUrl, model: params.model || 'VideoGen-Pro', prompt: params.prompt, generationTime: 10.2, cost: 12 }],
        message: 'Placeholder: image-to-video model not yet integrated.',
      }
    }
  },
  async textToImage(params) {
    await delay(2000)
    return {
      ok: true,
      data: {
        taskId: 'task_img_' + Date.now(),
        status: 'completed',
        outputs: [{ id: 'img_' + Date.now(), url: '', resolution: params.resolution || '1024x1792', model: params.model || 'ImageGen-Studio', prompt: params.prompt, seed: params.seed, generationTime: 3.8, cost: 5 }],
        message: 'Placeholder: image model not yet integrated.',
      }
    }
  },
  async batchGenerate(params) {
    await delay(params.shotIds.length * 3000)
    return {
      ok: true,
      data: {
        taskId: 'task_batch_' + Date.now(),
        status: 'processing',
        totalShots: params.shotIds.length,
        completed: params.shotIds.length,
        failed: 0,
        outputs: params.shotIds.map((id, i) => ({ shotId: id, taskId: 'task_vid_' + (Date.now() + i), status: 'completed', url: '' })),
        message: 'Placeholder: batch generation endpoint. Connect to video model API.',
      }
    }
  },
  async getTaskStatus(taskId) {
    await delay(200)
    return { ok: true, data: { taskId, status: 'completed', progress: 100 } }
  },
  async submitFeedback(shotId, materialId, status) {
    await delay(200)
    return { ok: true, data: { shotId, materialId, status } }
  },
}

// ==================== SOUND ====================

export const SoundAPI = {
  async textToSpeech(params) {
    await delay(3000)
    return {
      ok: true,
      data: {
        taskId: 'task_tts_' + Date.now(),
        status: 'completed',
        outputs: params.lines.map((line, i) => ({ id: 'tts_' + Date.now() + '_' + i, url: '', text: line.text, duration: (line.text.length / 5), voice: params.voice || '小美', emotion: params.emotion || '自然', speed: params.speed || 1.0 })),
        message: 'Placeholder: TTS model not yet integrated.',
      }
    }
  },
  async generateMusic(params) {
    await delay(2000)
    return {
      ok: true,
      data: { taskId: 'task_music_' + Date.now(), status: 'completed', outputs: [{ id: 'music_' + Date.now(), url: '', style: params.style || '轻快电子', duration: params.duration || 45, bpm: 120 }] }
    }
  },
  async generateSoundEffects(params) {
    await delay(1500)
    return {
      ok: true,
      data: {
        taskId: 'task_sfx_' + Date.now(),
        status: 'completed',
        outputs: params.scenes.map((scene, i) => ({ id: 'sfx_' + Date.now() + '_' + i, url: '', scene, type: 'ambient' })),
      }
    }
  },
  async listVoiceModels() {
    await delay(300)
    return {
      ok: true,
      data: {
        models: [
          { id: 'tts_openai', name: 'OpenAI TTS-1', provider: 'OpenAI', voices: ['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'], costPerChar: 0.015, configured: false },
          { id: 'tts_azure', name: 'Azure Speech', provider: 'Microsoft Azure', voices: ['zh-CN-Xiaoxiao', 'zh-CN-Yunxi', 'zh-CN-Xiaohan', 'zh-CN-Yunjian'], costPerChar: 0.01, configured: false },
          { id: 'tts_minimax', name: 'MiniMax TTS', provider: 'MiniMax', voices: ['知性女声', '磁性男声', '温柔女声', '沉稳男声', '活泼女声'], costPerChar: 0.008, configured: true },
          { id: 'tts_elevenlabs', name: 'ElevenLabs', provider: 'ElevenLabs', voices: ['Rachel', 'Adam', 'Emily', 'Josh'], costPerChar: 0.02, configured: false },
        ]
      }
    }
  },
  async listMusicModels() {
    await delay(300)
    return {
      ok: true,
      data: {
        models: [
          { id: 'music_suno', name: 'Suno AI', provider: 'Suno', styles: ['轻快电子', '温暖钢琴', '激昂交响', '都市节奏', '中国风'], costPerSecond: 0.5, configured: false },
          { id: 'music_udio', name: 'Udio', provider: 'Udio', styles: ['流行', '摇滚', '爵士', '电子', '古典'], costPerSecond: 0.4, configured: false },
        ]
      }
    }
  },
  async configureVoiceModel(modelId, config) {
    await delay(400)
    return { ok: true, data: { modelId, ...config, updated: true } }
  },
}

// ==================== SUBTITLES ====================

export const SubtitleAPI = {
  async generateFromAudio(params) {
    await delay(2000)
    return {
      ok: true,
      data: {
        taskId: 'task_asr_' + Date.now(),
        status: 'completed',
        subtitles: [
          { id: 'sub_1', text: '在职场中，你是否有过这样的经历——', startTime: 0, endTime: 2.5, speaker: 'speaker_1', confidence: 0.99 },
          { id: 'sub_2', text: '明明自己工作做得很好，却总是被领导忽视？', startTime: 2.5, endTime: 5.0, speaker: 'speaker_1', confidence: 0.96 },
          { id: 'sub_3', text: '今天分享三个让领导主动关注你的方法。', startTime: 5.0, endTime: 8.5, speaker: 'speaker_1', confidence: 0.87 },
        ],
        message: 'Placeholder: ASR model not yet integrated.',
      }
    }
  },
  async updateSubtitle(id, data) {
    await delay(200)
    return { ok: true, data: { id, ...data } }
  },
  async applyStyle(styleId, subtitleIds) {
    await delay(300)
    return { ok: true, data: { styleId, applied: subtitleIds.length } }
  },
}

// ==================== EDITING ====================

export const EditingAPI = {
  async autoEdit(params) {
    await delay(3000)
    return {
      ok: true,
      data: {
        taskId: 'task_edit_' + Date.now(),
        status: 'completed',
        timeline: { duration: params.targetDuration || 45, tracks: { video: [], subtitle: [], voice: [], music: [], sfx: [], effects: [] } },
        message: 'Placeholder: auto-editing pipeline.',
      }
    }
  },
  async nlpEdit(params) {
    await delay(1500)
    return {
      ok: true,
      data: {
        taskId: 'task_nlp_' + Date.now(),
        instruction: params.instruction,
        changes: [],
        message: 'Placeholder: NLP editing not yet integrated.',
      }
    }
  },
}

// ==================== EXPORT ====================

export const ExportAPI = {
  async exportMp4(params) {
    await delay(5000)
    return {
      ok: true,
      data: { taskId: 'task_export_' + Date.now(), status: 'completed', outputUrl: '', format: 'mp4', resolution: params.resolution || '1080p', fileSize: '45.2 MB', message: 'Placeholder: FFmpeg export.' }
    }
  },
  async exportJianying(params) {
    await delay(3000)
    return { ok: true, data: { taskId: 'task_jy_' + Date.now(), status: 'completed', projectFile: '', message: 'Placeholder: Jianying project export.' } }
  },
  async exportPremierePro(params) {
    await delay(3000)
    return { ok: true, data: { taskId: 'task_pr_' + Date.now(), status: 'completed', projectFile: '', message: 'Placeholder: PR project export.' } }
  },
  async getExportStatus(taskId) {
    await delay(200)
    return { ok: true, data: { taskId, status: 'completed', progress: 100 } }
  },
  async listExports(projectId) {
    await delay(300)
    return {
      ok: true,
      data: {
        items: [
          { id: 'export_1', projectId, type: 'mp4', status: 'completed', outputUrl: '', fileSize: '45.2 MB', createdAt: '2026-06-01T14:30:00Z' },
          { id: 'export_2', projectId, type: 'jianying', status: 'completed', outputUrl: '', createdAt: '2026-06-01T15:00:00Z' },
        ]
      }
    }
  },
}

// ==================== ASSETS ====================

export const AssetAPI = {
  async list(type, params = {}) {
    await delay(300)
    return { ok: true, data: { items: [], type, total: 0 } }
  },
  async upload(file) {
    await delay(1000)
    return { ok: true, data: { id: 'asset_' + Date.now(), url: '', fileName: file?.name || 'unknown' } }
  },
  async delete(id) {
    await delay(300)
    return { ok: true, data: { id, deleted: true } }
  },
}

// ==================== TASKS ====================

export const TaskAPI = {
  async list(params = {}) {
    await delay(200)
    return {
      ok: true,
      data: {
        items: [
          { id: 'task_1', type: '视频生成', status: 'running', progress: 65, projectId: 'proj_001', shotId: 'shot_4', message: '正在生成视频...' },
          { id: 'task_2', type: '视频生成', status: 'queued', progress: 0, projectId: 'proj_001', shotId: 'shot_5', message: '排队等待中' },
          { id: 'task_3', type: '导出', status: 'completed', progress: 100, projectId: 'proj_002', message: '导出完成' },
        ]
      }
    }
  },
  async retry(taskId) {
    await delay(500)
    return { ok: true, data: { taskId, status: 'queued' } }
  },
  async cancel(taskId) {
    await delay(300)
    return { ok: true, data: { taskId, status: 'cancelled' } }
  },
}

// ==================== SETTINGS / API KEYS ====================

let apiKeys = [
  { id: 'key_1', category: 'LLM', provider: 'OpenAI', modelName: 'GPT-4o', apiKey: '', maskedKey: '', configured: false, status: 'disconnected' },
  { id: 'key_2', category: 'TTS', provider: 'MiniMax', modelName: 'MiniMax TTS', apiKey: '', maskedKey: '', configured: false, status: 'disconnected' },
  { id: 'key_3', category: 'TTS', provider: 'Microsoft Azure', modelName: 'Azure Speech', apiKey: '', maskedKey: '', configured: false, status: 'disconnected' },
  { id: 'key_4', category: 'Video Gen', provider: 'Runway', modelName: 'Gen-4', apiKey: '', maskedKey: '', configured: false, status: 'disconnected' },
  { id: 'key_5', category: 'Video Gen', provider: 'Kling', modelName: 'Kling 2.0', apiKey: '', maskedKey: '', configured: false, status: 'disconnected' },
  { id: 'key_6', category: 'Image Gen', provider: 'Stability AI', modelName: 'Stable Diffusion 3', apiKey: '', maskedKey: '', configured: false, status: 'disconnected' },
  { id: 'key_7', category: 'Music Gen', provider: 'Suno', modelName: 'Suno AI', apiKey: '', maskedKey: '', configured: false, status: 'disconnected' },
  { id: 'key_8', category: 'ASR', provider: 'OpenAI', modelName: 'Whisper', apiKey: '', maskedKey: '', configured: false, status: 'disconnected' },
]

export const SettingsAPI = {
  async listApiKeys() {
    await delay(300)
    return { ok: true, data: { items: apiKeys } }
  },
  async saveApiKey(id, apiKey) {
    await delay(400)
    const key = apiKeys.find(k => k.id === id)
    if (key) {
      key.apiKey = apiKey
      key.maskedKey = apiKey ? apiKey.slice(0, 4) + '****' + apiKey.slice(-4) : ''
      key.configured = !!apiKey
      key.status = apiKey ? 'connected' : 'disconnected'
    }
    return { ok: true, data: key }
  },
  async deleteApiKey(id) {
    await delay(300)
    const key = apiKeys.find(k => k.id === id)
    if (key) { key.apiKey = ''; key.maskedKey = ''; key.configured = false; key.status = 'disconnected' }
    return { ok: true, data: { id, deleted: true } }
  },
  async testConnection(id) {
    await delay(1500)
    const key = apiKeys.find(k => k.id === id)
    if (key?.configured) {
      key.status = 'connected'
      return { ok: true, data: { id, status: 'connected', message: '连接成功' } }
    }
    return { ok: false, error: { code: 'NOT_CONFIGURED', message: '请先配置 API Key' } }
  },
}

// ==================== CREDITS ====================

let creditBalance = 1250
const mockTransactions = [
  { id: 'txn_1', type: '消耗', amount: -30, balance: 1250, description: '视频生成 - 镜头4 (Runway Gen-4)', model: 'Runway Gen-4', createdAt: '2026-06-02T08:30:00Z' },
  { id: 'txn_2', type: '消耗', amount: -15, balance: 1280, description: '语音合成 - 旁白配音 (MiniMax TTS)', model: 'MiniMax TTS', createdAt: '2026-06-02T08:15:00Z' },
  { id: 'txn_3', type: '充值', amount: 500, balance: 1295, description: '500积分充值套餐', model: '', createdAt: '2026-06-01T14:00:00Z' },
  { id: 'txn_4', type: '消耗', amount: -5, balance: 795, description: '图片生成 - 封面图 (SD3)', model: 'Stable Diffusion 3', createdAt: '2026-06-01T10:20:00Z' },
  { id: 'txn_5', type: '充值', amount: 100, balance: 800, description: '100积分体验包', model: '', createdAt: '2026-05-30T16:00:00Z' },
  { id: 'txn_6', type: '消耗', amount: -20, balance: 700, description: '音乐生成 - 背景音乐 (Suno AI)', model: 'Suno AI', createdAt: '2026-05-29T11:00:00Z' },
  { id: 'txn_7', type: '消耗', amount: -10, balance: 720, description: '文案生成 - 选题分析 (GPT-4o)', model: 'GPT-4o', createdAt: '2026-05-28T15:30:00Z' },
]

const creditPackages = [
  { id: 'pkg_1', name: '体验包', credits: 100, price: 9.9, popular: false },
  { id: 'pkg_2', name: '基础包', credits: 500, price: 39.9, popular: true },
  { id: 'pkg_3', name: '进阶包', credits: 2000, price: 139.9, popular: false },
  { id: 'pkg_4', name: '专业包', credits: 5000, price: 299.9, popular: false },
]

export const CreditAPI = {
  async getBalance() {
    await delay(200)
    return { ok: true, data: { balance: creditBalance } }
  },
  async listPackages() {
    await delay(200)
    return { ok: true, data: { packages: creditPackages } }
  },
  async recharge(packageId) {
    await delay(800)
    const pkg = creditPackages.find(p => p.id === packageId)
    if (!pkg) return { ok: false, error: { code: 'NOT_FOUND', message: '套餐不存在' } }
    creditBalance += pkg.credits
    const txn = { id: 'txn_' + Date.now(), type: '充值', amount: pkg.credits, balance: creditBalance, description: `${pkg.credits}积分充值`, model: '', createdAt: new Date().toISOString() }
    mockTransactions.unshift(txn)
    return { ok: true, data: { balance: creditBalance, transaction: txn } }
  },
  async listTransactions(params = {}) {
    await delay(300)
    let items = [...mockTransactions]
    if (params.type && params.type !== 'all') items = items.filter(t => t.type === params.type)
    return { ok: true, data: { items, total: items.length } }
  },
}

// ==================== MODEL MARKET ====================

const marketModels = [
  { id: 'model_1', name: 'GPT-4o', provider: 'OpenAI', category: 'LLM', description: '先进的大语言模型，用于文案生成和改写优化', costPerUse: 5, enabled: true, icon: '🧠' },
  { id: 'model_2', name: 'Claude 4 Opus', provider: 'Anthropic', category: 'LLM', description: '深度推理模型，适合复杂脚本创作', costPerUse: 8, enabled: true, icon: '🧠' },
  { id: 'model_3', name: 'MiniMax TTS', provider: 'MiniMax', category: 'TTS', description: '高表现力中文语音合成，5种音色可选', costPerUse: 3, enabled: true, icon: '🗣️' },
  { id: 'model_4', name: 'Azure Speech', provider: 'Microsoft Azure', category: 'TTS', description: '微软神经网络语音合成，多语言支持', costPerUse: 2, enabled: false, icon: '🗣️' },
  { id: 'model_5', name: 'ElevenLabs', provider: 'ElevenLabs', category: 'TTS', description: '情感丰富的AI语音克隆与合成', costPerUse: 6, enabled: false, icon: '🗣️' },
  { id: 'model_6', name: 'Runway Gen-4', provider: 'Runway', category: 'Video Gen', description: '最新一代文本/图像转视频模型', costPerUse: 30, enabled: true, icon: '🎬' },
  { id: 'model_7', name: 'Kling 2.0', provider: 'Kling', category: 'Video Gen', description: '高保真AI视频生成，支持长时序', costPerUse: 25, enabled: false, icon: '🎬' },
  { id: 'model_8', name: 'Stable Diffusion 3', provider: 'Stability AI', category: 'Image Gen', description: '开源图像生成模型，高质量输出', costPerUse: 5, enabled: true, icon: '🖼️' },
  { id: 'model_9', name: 'Suno AI', provider: 'Suno', category: 'Music Gen', description: 'AI音乐创作，支持多种风格', costPerUse: 10, enabled: true, icon: '🎵' },
  { id: 'model_10', name: 'Udio', provider: 'Udio', category: 'Music Gen', description: '高音质AI音乐生成与编辑', costPerUse: 8, enabled: false, icon: '🎵' },
  { id: 'model_11', name: 'Whisper', provider: 'OpenAI', category: 'ASR', description: '高精度语音识别与说话人分离', costPerUse: 1, enabled: true, icon: '📝' },
]

export const ModelMarketAPI = {
  async listModels(params = {}) {
    await delay(300)
    let items = [...marketModels]
    if (params.category && params.category !== 'all') items = items.filter(m => m.category === params.category)
    if (params.keyword) {
      const kw = params.keyword.toLowerCase()
      items = items.filter(m => m.name.toLowerCase().includes(kw) || m.provider.toLowerCase().includes(kw))
    }
    return { ok: true, data: { items, total: items.length } }
  },
  async toggleModel(id) {
    await delay(300)
    const model = marketModels.find(m => m.id === id)
    if (model) model.enabled = !model.enabled
    return { ok: true, data: model }
  },
}
