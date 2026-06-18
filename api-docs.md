# VideoGen Studio API 接口文档

> **Base URL:** `/api/v1`  
> **Content-Type:** `application/json`  
> **Auth:** Bearer Token (Header: `Authorization: Bearer <token>`)  
> **Version:** 1.0.0

---

## 目录

1. [项目管理](#1-项目管理)
2. [选题与文案](#2-选题与文案)
3. [分镜脚本](#3-分镜脚本)
4. [素材生成（视频模型接口）](#4-素材生成视频模型接口)
5. [声音中心](#5-声音中心)
6. [字幕管理](#6-字幕管理)
7. [智能剪辑](#7-智能剪辑)
8. [特效包装](#8-特效包装)
9. [导出分发](#9-导出分发)
10. [资产库](#10-资产库)
11. [任务队列](#11-任务队列)
12. [通用模型](#12-通用数据模型)

---

## 1. 项目管理

### 1.1 获取项目列表

```http
GET /projects
```

**Query Parameters:**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| page | integer | 否 | 页码，默认 1 |
| pageSize | integer | 否 | 每页数量，默认 20 |
| status | string | 否 | 筛选状态：draft, generating, completed, exported |
| keyword | string | 否 | 搜索关键词（标题模糊匹配） |
| sortBy | string | 否 | 排序字段：createdAt, updatedAt |

**Response (200):**
```json
{
  "ok": true,
  "data": {
    "items": [
      {
        "id": "proj_abc123",
        "title": "职场沟通技巧",
        "description": "分享职场高效沟通方法",
        "status": "generating",
        "coverUrl": "https://cdn.example.com/covers/abc123.jpg",
        "aspectRatio": "9:16",
        "duration": 45,
        "currentStep": "editing",
        "templateId": null,
        "createdAt": "2026-06-01T10:00:00Z",
        "updatedAt": "2026-06-02T08:30:00Z"
      }
    ],
    "total": 12,
    "page": 1,
    "pageSize": 20
  }
}
```

### 1.2 创建项目

```http
POST /projects
```

**Request Body:**
```json
{
  "title": "职场沟通技巧",
  "description": "分享职场高效沟通方法",
  "track": "职场技能",
  "aspectRatio": "9:16",
  "sourceType": "topic",
  "sourceData": {
    "topic": "如何让领导主动关注你",
    "audience": "25-35岁职场人群",
    "style": "知识科普"
  }
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| title | string | 是 | 项目名称 |
| description | string | 否 | 项目描述 |
| track | string | 是 | 赛道：知识科普、产品种草、剧情反转、口播测评、企业宣传、课程讲解、本地生活 |
| aspectRatio | string | 否 | 默认导出比例：9:16, 16:9, 1:1 |
| sourceType | string | 是 | 创建来源：topic, template, import, duplicate |
| sourceData | object | 否 | 来源数据（主题信息、模板ID、导入素材URL等） |

**Response (201):**
```json
{
  "ok": true,
  "data": {
    "id": "proj_abc123",
    "title": "职场沟通技巧",
    "status": "draft",
    "currentStep": "topic",
    "createdAt": "2026-06-02T10:00:00Z"
  }
}
```

### 1.3 获取项目详情

```http
GET /projects/{projectId}
```

**Response (200):**
```json
{
  "ok": true,
  "data": {
    "id": "proj_abc123",
    "title": "职场沟通技巧",
    "description": "分享职场高效沟通方法",
    "status": "generating",
    "aspectRatio": "9:16",
    "currentStep": "editing",
    "script": { "id": "scr_001", "status": "confirmed" },
    "storyboard": { "shotCount": 7, "status": "confirmed" },
    "materials": { "totalGenerated": 15, "adoptedCount": 7 },
    "sound": { "voiceoverStatus": "completed", "musicStatus": "completed" },
    "subtitle": { "status": "completed", "lineCount": 10 },
    "timeline": { "version": 3, "duration": 45 },
    "exports": [],
    "createdAt": "2026-06-01T10:00:00Z",
    "updatedAt": "2026-06-02T08:30:00Z"
  }
}
```

### 1.4 更新项目

```http
PATCH /projects/{projectId}
```

### 1.5 删除项目

```http
DELETE /projects/{projectId}
```

### 1.6 复制项目

```http
POST /projects/{projectId}/duplicate
```

---

## 2. 选题与文案

### 2.1 生成选题方向

```http
POST /projects/{projectId}/script/generate-topics
```

**Request Body:**
```json
{
  "track": "职场技能",
  "audience": "25-35岁职场人群",
  "productInfo": "",
  "style": "知识科普",
  "keywords": ["职场沟通", "向上管理"],
  "referenceUrls": []
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| track | string | 是 | 内容赛道 |
| audience | string | 否 | 目标受众描述 |
| productInfo | string | 否 | 产品/服务信息 |
| style | string | 是 | 内容风格：professional, humorous, emotional, urgent, casual |
| keywords | string[] | 否 | 关键词标签 |
| referenceUrls | string[] | 否 | 参考链接 |

**Response (200):**
```json
{
  "ok": true,
  "data": {
    "topics": [
      {
        "id": "topic_abc",
        "title": "职场中如何让领导主动关注你？3个立即可用的方法",
        "direction": "职场技能",
        "style": "知识科普",
        "estimatedDuration": 45,
        "hookStrength": 92,
        "copyScore": 88,
        "outline": "开头钩子(3s) → 痛点共鸣(5s) → 方法一(10s) → 方法二(10s) → 方法三(10s) → 总结号召(7s)",
        "suggestedTitle": "职场沟通技巧",
        "complianceWarnings": []
      }
    ],
    "generationId": "gen_topic_123"
  }
}
```

### 2.2 生成口播文案

```http
POST /projects/{projectId}/script/generate-script
```

**Request Body:**
```json
{
  "topicId": "topic_abc",
  "style": "knowledge",
  "tone": "professional",
  "targetDuration": 45,
  "platform": "douyin",
  "additionalRequirements": "需要包含具体可执行的方法"
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| topicId | string | 是 | 选定的选题ID |
| style | string | 是 | 内容风格 |
| tone | string | 否 | 语气：professional, casual, urgent, emotional, humorous |
| targetDuration | integer | 否 | 目标视频时长（秒） |
| platform | string | 否 | 目标平台：douyin, xiaohongshu, bilibili, kuaishou |
| additionalRequirements | string | 否 | 额外要求说明 |

**Response (200):**
```json
{
  "ok": true,
  "data": {
    "script": "在职场中，你是否有过这样的经历...",
    "wordCount": 218,
    "estimatedDuration": 42,
    "subtitleLines": [
      {
        "id": "sub_001",
        "text": "在职场中，你是否有过这样的经历——",
        "estimatedStartTime": 0,
        "estimatedEndTime": 2.5,
        "speaker": "narrator"
      }
    ],
    "structureAnalysis": {
      "hook": { "detected": true, "score": 92, "text": "职场困境+反问" },
      "painPoint": { "detected": true, "score": 85 },
      "solution": { "detected": true, "score": 90 },
      "cta": { "detected": true, "score": 88 }
    },
    "complianceCheck": {
      "sensitiveWords": [],
      "copyrightRisk": "low",
      "warnings": []
    }
  }
}
```

### 2.3 改写优化文案

```http
POST /projects/{projectId}/script/rewrite
```

**Request Body:**
```json
{
  "scriptId": "scr_001",
  "targetStyle": "casual",
  "targetDuration": 35,
  "instructions": "更口语化，增加网络热词"
}
```

### 2.4 更新脚本

```http
PATCH /projects/{projectId}/script/{scriptId}
```

### 2.5 保存字幕稿

```http
PUT /projects/{projectId}/script/subtitle-script
```

**Request Body:**
```json
{
  "lines": [
    {
      "text": "在职场中，你是否有过这样的经历——",
      "speaker": "narrator",
      "estimatedDuration": 2.5
    }
  ]
}
```

---

## 3. 分镜脚本

### 3.1 自动拆分镜头

```http
POST /projects/{projectId}/storyboard/auto-split
```

**Request Body:**
```json
{
  "scriptId": "scr_001",
  "splitMode": "semantic",
  "maxShotDuration": 8,
  "includeSceneSuggestions": true,
  "includeCharacterSuggestions": true
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| scriptId | string | 是 | 关联的脚本ID |
| splitMode | string | 否 | 拆分模式：semantic（语义）, by_sentence（按句）, by_duration（按时长） |
| maxShotDuration | integer | 否 | 单个镜头最大时长（秒） |
| includeSceneSuggestions | boolean | 否 | 是否推荐场景 |
| includeCharacterSuggestions | boolean | 否 | 是否推荐角色 |

**Response (200):**
```json
{
  "ok": true,
  "data": {
    "shots": [
      {
        "id": "shot_001",
        "shotNumber": 1,
        "scriptLine": "在职场中，你是否有过这样的经历——明明自己工作做得很好，却总是被领导忽视？",
        "duration": 5.0,
        "scene": "现代办公室",
        "character": "职场新人",
        "props": ["电脑", "办公桌"],
        "action": "坐在办公桌前，面露困惑",
        "shotType": "medium",
        "cameraMovement": "static",
        "transition": "cut",
        "transitionFrom": null,
        "prompt": "A young professional sitting at a modern office desk, looking confused and frustrated, warm office lighting, photorealistic style, 9:16 aspect ratio",
        "status": "draft"
      }
    ],
    "characterSuggestions": [
      { "name": "职场新人", "type": "person", "attributes": { "age": "25-30", "attire": "现代职场装" } }
    ],
    "sceneSuggestions": [
      { "name": "现代办公室", "tags": ["室内", "职场", "明亮"] },
      { "name": "会议室", "tags": ["室内", "专业", "会议"] }
    ],
    "totalDuration": 31,
    "generationId": "gen_story_123"
  }
}
```

### 3.2 更新镜头信息

```http
PATCH /projects/{projectId}/storyboard/shots/{shotId}
```

**Request Body:**
```json
{
  "duration": 6.0,
  "scene": "休闲咖啡厅",
  "shotType": "close_up",
  "cameraMovement": "push",
  "transition": "dissolve",
  "prompt": "Close-up shot of professional working on laptop at a cozy cafe..."
}
```

### 3.3 调整镜头顺序

```http
PUT /projects/{projectId}/storyboard/reorder
```

**Request Body:**
```json
{
  "shotIds": ["shot_003", "shot_001", "shot_002"]
}
```

### 3.4 批量优化提示词

```http
POST /projects/{projectId}/storyboard/batch-enhance-prompts
```

**Request Body:**
```json
{
  "shotIds": ["shot_001", "shot_002"],
  "style": "cinematic",
  "aspectRatio": "9:16",
  "characterReferences": { "职场新人": "char_ref_url_or_id" }
}
```

### 3.5 获取分镜列表

```http
GET /projects/{projectId}/storyboard/shots
```

### 3.6 添加自定义镜头

```http
POST /projects/{projectId}/storyboard/shots
```

### 3.7 删除镜头

```http
DELETE /projects/{projectId}/storyboard/shots/{shotId}
```

---

## 4. 素材生成（视频模型接口）

> **重要说明：** 本章节接口定义为视频生成模型的抽象接口层。当前为接口占位（Placeholder），后续可接入具体的视频生成模型（如 Runway Gen-4、Stable Video Diffusion、Kling 等），无需修改上层业务逻辑。

### 4.1 文生视频

从文本提示词生成视频片段。每个镜头可多次调用以生成多个候选版本。

```http
POST /projects/{projectId}/materials/text-to-video
```

**Request Body:**
```json
{
  "shotId": "shot_001",
  "prompt": "A young professional sitting at a modern office desk, looking confused...",
  "negativePrompt": "deformed, blurry, low quality, watermark, text",
  "model": "VideoGen-XL",
  "duration": 5,
  "resolution": "1080p",
  "aspectRatio": "9:16",
  "fps": 24,
  "motionStrength": 0.7,
  "styleReference": "cinematic",
  "characterReference": "char_workplace_newbie",
  "seed": 42,
  "numOutputs": 3,
  "callbackUrl": "https://example.com/webhooks/generation"
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| shotId | string | 是 | 关联的分镜ID |
| prompt | string | 是 | 正向提示词 |
| negativePrompt | string | 否 | 反向提示词 |
| model | string | 是 | 模型名称（见下方 Model 枚举） |
| duration | integer | 是 | 视频时长（秒），1-30 |
| resolution | string | 否 | 分辨率：720p, 1080p, 4K |
| aspectRatio | string | 否 | 画面比例：9:16, 16:9, 1:1 |
| fps | integer | 否 | 帧率：24, 30, 60 |
| motionStrength | float | 否 | 运动强度 0.0-1.0 |
| styleReference | string | 否 | 风格参考标识 |
| characterReference | string | 否 | 角色一致性引用ID |
| seed | integer | 否 | 随机种子（相同种子+相同参数可复现结果） |
| numOutputs | integer | 否 | 生成数量（多版本） |
| callbackUrl | string | 否 | 异步回调URL |

**模型枚举（Model）：**

| 模型标识 | 说明 | 支持能力 | 状态 |
|----------|------|----------|------|
| `VideoGen-XL` | 默认视频生成模型 | 文生视频、5-10s、1080p | Placeholder |
| `VideoGen-Pro` | 高质量视频模型 | 文生视频、图生视频、最长30s、4K | Placeholder |
| `ImageGen-Studio` | 图片生成模型 | 文生图、风格迁移 | Placeholder |
| `StableVideo-Diffusion` | 开源视频扩散模型 | 图生视频、可控运动 | Placeholder |
| `Runway-Gen4` | Runway Gen-4 模型 | 高运动质量、角色一致性 | Placeholder |
| `Kling-Video` | Kling 视频模型 | 文生视频、高画质 | Placeholder |

> **扩展方式：**
> 1. 在 Model 枚举中注册新模型标识
> 2. 实现对应的 Adapter 类（实现 `VideoGenerationAdapter` 接口）
> 3. 在模型路由配置中添加映射关系
> 4. 本接口的请求/响应格式保持不变，新模型自动适配

**Response (202 Accepted):**
```json
{
  "ok": true,
  "data": {
    "taskId": "task_vid_abc123",
    "status": "queued",
    "model": "VideoGen-XL",
    "estimatedCost": 15,
    "estimatedTime": 30,
    "message": "任务已提交，请通过 taskId 查询进度"
  }
}
```

### 4.2 图生视频

基于参考图片生成动态视频，确保风格一致性。

```http
POST /projects/{projectId}/materials/image-to-video
```

**Request Body:**
```json
{
  "shotId": "shot_002",
  "referenceImageUrl": "https://cdn.example.com/references/office_scene.jpg",
  "referenceImageId": "img_ref_001",
  "prompt": "Camera slowly moving forward, professional walking towards window...",
  "model": "VideoGen-Pro",
  "duration": 4,
  "motionStrength": 0.5,
  "characterReference": "char_workplace_newbie",
  "seed": 123
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| referenceImageUrl | string | 二选一 | 参考图片URL |
| referenceImageId | string | 二选一 | 系统中已上传的参考图ID |
| prompt | string | 是 | 运动描述提示词 |
| model | string | 是 | 模型名称 |
| motionStrength | float | 否 | 运动幅度控制 |

**Response (202):** 同文生视频

### 4.3 文生图

为分镜生成参考图片或静帧。

```http
POST /projects/{projectId}/materials/text-to-image
```

**Request Body:**
```json
{
  "shotId": "shot_001",
  "prompt": "Modern office with warm lighting, photorealistic...",
  "negativePrompt": "deformed, blurry",
  "model": "ImageGen-Studio",
  "resolution": "1024x1792",
  "styleReference": "cinematic",
  "characterReference": "char_workplace_newbie",
  "seed": 42,
  "numOutputs": 4
}
```

### 4.4 批量生成素材

对多个镜头批量提交生成任务。

```http
POST /projects/{projectId}/materials/batch-generate
```

**Request Body:**
```json
{
  "shotIds": ["shot_001", "shot_002", "shot_003"],
  "model": "VideoGen-XL",
  "aspectRatio": "9:16",
  "resolution": "1080p",
  "styleReference": "cinematic",
  "characterReference": "char_workplace_newbie",
  "concurrencyLimit": 3
}
```

**Response (202):**
```json
{
  "ok": true,
  "data": {
    "batchTaskId": "batch_abc123",
    "status": "processing",
    "totalShots": 3,
    "subTasks": [
      { "shotId": "shot_001", "taskId": "task_vid_001", "status": "queued" },
      { "shotId": "shot_002", "taskId": "task_vid_002", "status": "queued" },
      { "shotId": "shot_003", "taskId": "task_vid_003", "status": "queued" }
    ]
  }
}
```

### 4.5 查询生成任务状态

```http
GET /projects/{projectId}/materials/tasks/{taskId}
```

**Response (200):**
```json
{
  "ok": true,
  "data": {
    "taskId": "task_vid_abc123",
    "shotId": "shot_001",
    "status": "completed",
    "progress": 100,
    "outputs": [
      {
        "id": "mat_vid_001",
        "url": "https://cdn.example.com/outputs/vid_001.mp4",
        "thumbnailUrl": "https://cdn.example.com/thumbnails/vid_001.jpg",
        "duration": 5.0,
        "resolution": "1920x1080",
        "fileSize": "12.5 MB",
        "format": "mp4",
        "model": "VideoGen-XL",
        "prompt": "...",
        "seed": 42,
        "qualityScore": 0.87,
        "generationTime": 12.5,
        "cost": 15
      }
    ],
    "failedOutputs": [],
    "errorMessage": null,
    "retryCount": 0,
    "maxRetries": 3
  }
}
```

### 4.6 素材版本管理

**标记素材状态：**
```http
PATCH /projects/{projectId}/materials/{materialId}/status
```

```json
{
  "status": "adopted"
}
```

状态枚举：`adopted`（采用）, `backup`（备选）, `rejected`（废弃）, `needs_regenerate`（需重生成）

**获取镜头素材列表：**
```http
GET /projects/{projectId}/materials?shotId={shotId}&status={status}
```

### 4.7 重试失败任务

```http
POST /projects/{projectId}/materials/tasks/{taskId}/retry
```

### 4.8 取消生成任务

```http
DELETE /projects/{projectId}/materials/tasks/{taskId}
```

---

## 5. 声音中心

### 5.1 文本转语音（AI 配音）

```http
POST /projects/{projectId}/sound/text-to-speech
```

**Request Body:**
```json
{
  "lines": [
    {
      "id": "sub_001",
      "text": "在职场中，你是否有过这样的经历——",
      "speaker": "narrator",
      "voice": "xiaomei",
      "emotion": "natural",
      "speed": 1.0,
      "pitch": 0,
      "pauseAfter": 0.3
    }
  ],
  "globalSettings": {
    "voice": "xiaomei",
    "emotion": "natural",
    "speed": 1.0,
    "volume": 0.85,
    "sampleRate": 24000
  }
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| lines | array | 是 | 配音行列表 |
| lines[].text | string | 是 | 文本内容 |
| lines[].speaker | string | 是 | 说话人标识：narrator, role_a, role_b |
| lines[].voice | string | 是 | 音色ID（见音色枚举） |
| lines[].emotion | string | 否 | 情绪：natural, excited, gentle, serious, sad |
| lines[].speed | float | 否 | 语速：0.5-2.0 |
| lines[].pitch | integer | 否 | 音调调整：-12 ~ +12 |
| lines[].pauseAfter | float | 否 | 句末停顿（秒） |
| globalSettings | object | 是 | 全局默认设置 |

**音色枚举：**

| 音色ID | 名称 | 性别 | 特点 |
|--------|------|------|------|
| xiaomei | 小美 | 女 | 知性、专业、适合知识科普 |
| dapeng | 大鹏 | 男 | 磁性、沉稳、适合商业宣传 |
| xiaoxiao | 晓晓 | 女 | 温柔、亲切、适合情感内容 |
| laozhang | 老张 | 男 | 成熟、稳重、适合新闻播报 |
| tongtong | 童童 | 女 | 活泼、年轻、适合娱乐内容 |

> **Placeholder:** TTS 接口为占位实现。后续可接入 ElevenLabs、Azure TTS、火山引擎 TTS 等服务。

**Response (202):**
```json
{
  "ok": true,
  "data": {
    "taskId": "task_tts_abc123",
    "status": "processing",
    "totalLines": 10,
    "estimatedDuration": 42.0
  }
}
```

### 5.2 生成背景音乐

```http
POST /projects/{projectId}/sound/background-music
```

**Request Body:**
```json
{
  "style": "light_electronic",
  "mood": "inspiring",
  "targetDuration": 45,
  "bpm": 120,
  "autoTrim": true,
  "fadeInDuration": 2,
  "fadeOutDuration": 3,
  "referenceTrackUrl": null
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| style | string | 是 | 音乐风格：light_electronic, warm_piano, orchestral, urban_beat |
| mood | string | 否 | 情绪：inspiring, relaxing, energetic, emotional |
| targetDuration | integer | 是 | 目标时长（秒），自动裁剪 |
| bpm | integer | 否 | 期望 BPM |
| autoTrim | boolean | 否 | 是否自动裁剪到视频长度 |

> **Placeholder:** 音乐生成接口。后续可接入 Suno、Udio、Mubert 等音乐生成服务。

### 5.3 生成氛围音效

```http
POST /projects/{projectId}/sound/ambient-sfx
```

**Request Body:**
```json
{
  "soundEffects": [
    {
      "shotId": "shot_001",
      "scene": "现代办公室",
      "type": "ambient",
      "description": "键盘打字声、轻微空调声、远处交谈声",
      "duration": 5.0,
      "volume": 0.3
    }
  ]
}
```

### 5.4 混音配置

```http
PUT /projects/{projectId}/sound/mix-settings
```

**Request Body:**
```json
{
  "voiceVolume": 0.85,
  "musicVolume": 0.3,
  "sfxVolume": 0.4,
  "autoDucking": true,
  "duckingAmount": 0.2,
  "fadeInDuration": 1.0,
  "fadeOutDuration": 2.0,
  "loudnessTarget": -14
}
```

### 5.5 获取音色列表

```http
GET /sound/voices
```

### 5.6 试听配音

```http
POST /projects/{projectId}/sound/preview
```

---

## 6. 字幕管理

### 6.1 自动语音转文字（ASR 字幕生成）

```http
POST /projects/{projectId}/subtitles/generate-from-audio
```

**Request Body:**
```json
{
  "audioUrl": "https://cdn.example.com/audio/voiceover.mp3",
  "language": "zh-CN",
  "model": "whisper-large-v3",
  "speakerDiarization": true,
  "maxSpeakers": 3,
  "vadFilter": true
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| audioUrl | string | 是 | 音频文件URL |
| language | string | 否 | 语言代码 |
| model | string | 否 | ASR 模型 |
| speakerDiarization | boolean | 否 | 是否区分说话人 |

> **Placeholder:** ASR 接口。后续可接入 Whisper、阿里云语音识别、讯飞等。

**Response (200):**
```json
{
  "ok": true,
  "data": {
    "subtitles": [
      {
        "id": "sub_001",
        "text": "在职场中，你是否有过这样的经历——",
        "startTime": 0.0,
        "endTime": 2.5,
        "speaker": "speaker_1",
        "confidence": 0.99
      }
    ],
    "language": "zh-CN",
    "totalDuration": 31.0
  }
}
```

### 6.2 更新单条字幕

```http
PATCH /projects/{projectId}/subtitles/{subtitleId}
```

```json
{
  "text": "修改后的文本",
  "startTime": 0.2,
  "endTime": 2.8
}
```

### 6.3 批量更新字幕

```http
PUT /projects/{projectId}/subtitles/batch
```

### 6.4 字幕样式

```http
PUT /projects/{projectId}/subtitles/style
```

**Request Body:**
```json
{
  "templateId": "template_knowledge",
  "fontFamily": "system-default",
  "fontSize": 48,
  "fontColor": "#FFFFFF",
  "strokeColor": "#000000",
  "strokeWidth": 2,
  "shadowColor": "#000000",
  "shadowBlur": 4,
  "backgroundColor": "transparent",
  "position": "bottom-center",
  "animation": {
    "type": "word_highlight",
    "highlightColor": "#E11D48",
    "speed": "normal"
  }
}
```

### 6.5 字幕模板

```http
GET /subtitles/style-templates
```

**Response:**
```json
{
  "ok": true,
  "data": {
    "templates": [
      { "id": "template_knowledge", "name": "知识科普样式", "previewUrl": "..." },
      { "id": "template_product", "name": "产品种草样式", "previewUrl": "..." },
      { "id": "template_drama", "name": "剧情反转样式", "previewUrl": "..." },
      { "id": "template_marketing", "name": "营销类样式", "previewUrl": "..." }
    ]
  }
}
```

### 6.6 多语言翻译字幕

```http
POST /projects/{projectId}/subtitles/translate
```

**Request Body:**
```json
{
  "targetLanguage": "en",
  "displayMode": "bilingual"
}
```

---

## 7. 智能剪辑

### 7.1 AI 自动剪辑成片

将分镜素材、配音、音乐、字幕自动拼接为完整时间线。

```http
POST /projects/{projectId}/editing/auto-edit
```

**Request Body:**
```json
{
  "mode": "auto",
  "targetDuration": 45,
  "musicSync": true,
  "removeSilence": true,
  "silenceThreshold": 0.3,
  "transitionMode": "auto",
  "defaultTransition": "cut",
  "keepBestMaterialOnly": true,
  "outputAspectRatio": "9:16"
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| mode | string | 否 | 剪辑模式：auto, by_script, by_music |
| targetDuration | integer | 否 | 目标时长（秒） |
| musicSync | boolean | 否 | 是否根据音乐节奏卡点 |
| removeSilence | boolean | 否 | 是否删除静音段落 |
| silenceThreshold | float | 否 | 静音检测阈值（秒） |
| transitionMode | string | 否 | 转场模式 |
| keepBestMaterialOnly | boolean | 否 | 是否只采用"已采用"状态的素材 |

**Response (202):**
```json
{
  "ok": true,
  "data": {
    "taskId": "task_edit_abc123",
    "status": "processing",
    "timelineVersion": 1
  }
}
```

### 7.2 自然语言编辑

通过自然语言指令修改时间线，类似 Descript Underlord 的 AI 视频代理。

```http
POST /projects/{projectId}/editing/nlp-command
```

**Request Body:**
```json
{
  "instruction": "把这条视频剪到 45 秒，让节奏更快",
  "context": {
    "currentTime": 12.5,
    "selectedClipId": null
  }
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| instruction | string | 是 | 自然语言编辑指令 |
| context | object | 否 | 编辑上下文（当前播放位置、选中片段） |

**Response (200):**
```json
{
  "ok": true,
  "data": {
    "taskId": "task_nlp_abc123",
    "understood": true,
    "proposedChanges": [
      { "type": "trim", "target": "overall", "from": 45, "removeSegments": ["00:35-00:38"] },
      { "type": "speed", "target": "clip_003", "speed": 1.2 },
      { "type": "transition", "target": "all", "duration": 0.3 }
    ],
    "previewUrl": "https://cdn.example.com/previews/edit_v2.mp4",
    "confirmRequired": true
  }
}
```

### 7.3 时间线操作

**获取时间线：**
```http
GET /projects/{projectId}/editing/timeline
```

**Response:**
```json
{
  "ok": true,
  "data": {
    "id": "timeline_001",
    "version": 3,
    "duration": 45.0,
    "tracks": {
      "video": [
        {
          "id": "clip_v_001",
          "materialId": "mat_vid_001",
          "shotId": "shot_001",
          "startTime": 0.0,
          "endTime": 5.0,
          "trimStart": 0.0,
          "trimEnd": 5.0,
          "speed": 1.0,
          "scale": 1.0,
          "position": { "x": 0, "y": 0 },
          "transitions": { "in": { "type": "none" }, "out": { "type": "cut" } },
          "filters": []
        }
      ],
      "subtitle": [],
      "voice": [],
      "music": [],
      "sfx": [],
      "effects": []
    }
  }
}
```

**更新时间线：**
```http
PUT /projects/{projectId}/editing/timeline
```

### 7.4 版本快照

```http
POST /projects/{projectId}/editing/snapshots
```

```http
GET /projects/{projectId}/editing/snapshots
```

```http
POST /projects/{projectId}/editing/snapshots/{snapshotId}/restore
```

---

## 8. 特效包装

### 8.1 获取包装模板列表

```http
GET /effects/templates?category={category}
```

类别：knowledge, product, drama, review, brand, course

### 8.2 应用包装模板

```http
POST /projects/{projectId}/effects/apply-template
```

**Request Body:**
```json
{
  "templateId": "template_knowledge_pack",
  "applyFilters": true,
  "applyTransitions": true,
  "applyStickers": true,
  "applyIntroOutro": true,
  "customizations": {
    "introText": "职场沟通技巧",
    "logoUrl": "https://cdn.example.com/brand/logo.png",
    "brandColor": "#E11D48",
    "watermarkUrl": null
  }
}
```

### 8.3 滤镜调色

```http
PUT /projects/{projectId}/effects/color-grading
```

```json
{
  "filterId": "filter_cinematic",
  "preset": "cinematic",
  "intensity": 0.8,
  "applyToAll": true
}
```

### 8.4 片头片尾

```http
PUT /projects/{projectId}/effects/intro-outro
```

```json
{
  "intro": { "enabled": true, "templateId": "intro_001", "duration": 3, "text": "职场沟通技巧" },
  "outro": { "enabled": true, "templateId": "outro_001", "duration": 3, "ctaText": "关注获取更多职场干货" }
}
```

### 8.5 转场配置

```http
PUT /projects/{projectId}/effects/transitions
```

```json
{
  "defaultTransition": "cut",
  "rhythmBasedAutoInsert": true,
  "customTransitions": [
    { "betweenShots": [1, 2], "type": "dissolve", "duration": 0.5 }
  ]
}
```

### 8.6 封面生成

```http
POST /projects/{projectId}/effects/generate-cover
```

**Request Body:**
```json
{
  "title": "职场沟通技巧",
  "subtitle": "3个方法让领导关注你",
  "characterImage": "char_workplace_newbie",
  "style": "knowledge",
  "brandColor": "#E11D48",
  "numOutputs": 4
}
```

---

## 9. 导出分发

### 9.1 导出 MP4 成片

```http
POST /projects/{projectId}/exports/mp4
```

**Request Body:**
```json
{
  "aspectRatio": "9:16",
  "resolution": "1080p",
  "fps": 30,
  "codec": "h264",
  "bitrate": "10M",
  "audioCodec": "aac",
  "audioBitrate": "256k",
  "loudnessTarget": -14,
  "burnSubtitles": true,
  "watermarkUrl": null
}
```

**Response (202):**
```json
{
  "ok": true,
  "data": {
    "taskId": "task_export_abc123",
    "status": "queued",
    "estimatedFileSize": "35.2 MB",
    "estimatedDuration": 45
  }
}
```

### 9.2 导出剪映工程

```http
POST /projects/{projectId}/exports/jianying
```

**Request Body:**
```json
{
  "includeMaterials": true,
  "includeAudio": true,
  "includeSubtitles": true,
  "includeEffects": true,
  "timelineOnly": false
}
```

> **Placeholder:** 剪映工程导出。输出格式为剪映草稿文件结构，包含素材、字幕、音轨和时间线信息。具体格式需参考剪映工程文件规范。

**Response (202):**
```json
{
  "ok": true,
  "data": {
    "taskId": "task_jy_abc123",
    "status": "queued",
    "format": "jianying_draft",
    "estimatedFileSize": "120 MB"
  }
}
```

### 9.3 导出 Premiere Pro 工程

```http
POST /projects/{projectId}/exports/premiere-pro
```

**Request Body:**
```json
{
  "formatVersion": "2025",
  "includeProxies": false,
  "organizeByBins": true
}
```

> **Placeholder:** PR 工程导出为 XML/AAF 格式，包含剪辑序列、素材引用和基础效果。

### 9.4 FFmpeg 自定义压制

```http
POST /projects/{projectId}/exports/ffmpeg
```

**Request Body:**
```json
{
  "commandTemplate": "custom",
  "videoCodec": "libx265",
  "crf": 23,
  "preset": "medium",
  "pixelFormat": "yuv420p",
  "additionalFlags": "-movflags +faststart",
  "outputContainer": "mp4"
}
```

### 9.5 多平台批量导出

```http
POST /projects/{projectId}/exports/multi-platform
```

**Request Body:**
```json
{
  "platforms": [
    { "platform": "douyin", "aspectRatio": "9:16", "resolution": "1080p", "maxDuration": 180 },
    { "platform": "xiaohongshu", "aspectRatio": "1:1", "resolution": "1080p", "maxDuration": 300 },
    { "platform": "bilibili", "aspectRatio": "16:9", "resolution": "1080p", "maxDuration": 600 }
  ],
  "baseProject": true
}
```

### 9.6 导出状态查询

```http
GET /projects/{projectId}/exports/{taskId}/status
```

### 9.7 导出记录

```http
GET /projects/{projectId}/exports?page=1&pageSize=20
```

### 9.8 下载导出文件

```http
GET /projects/{projectId}/exports/{exportId}/download
```

---

## 10. 资产库

### 10.1 资产列表

```http
GET /assets?type={type}&page={page}&pageSize={pageSize}&keyword={keyword}
```

type 枚举：character, scene, brand, voice, template, music, sfx

### 10.2 上传资产

```http
POST /assets/upload
```

Content-Type: multipart/form-data

| 字段 | 类型 | 说明 |
|------|------|------|
| file | file | 文件 |
| type | string | 资产类型 |
| name | string | 资产名称 |
| tags | string[] | 标签 |
| metadata | object | 自定义元数据 |

### 10.3 创建角色资产

```http
POST /assets/characters
```

```json
{
  "name": "职场新人",
  "type": "virtual_human",
  "referenceImages": ["url1", "url2"],
  "attributes": { "age": "25-30", "gender": "male", "attire": "现代职场装" },
  "voiceMapping": { "defaultVoice": "xiaomei" }
}
```

### 10.4 资产 CRUD

```http
GET    /assets/{assetId}
PATCH  /assets/{assetId}
DELETE /assets/{assetId}
```

---

## 11. 任务队列

### 11.1 获取任务列表

```http
GET /tasks?status={status}&type={type}&projectId={projectId}
```

### 11.2 查询任务详情

```http
GET /tasks/{taskId}
```

### 11.3 重试任务

```http
POST /tasks/{taskId}/retry
```

### 11.4 取消任务

```http
DELETE /tasks/{taskId}
```

### 11.5 批量重试

```http
POST /tasks/batch-retry
```

```json
{ "taskIds": ["task_1", "task_2"] }
```

---

## 12. 通用数据模型

### 12.1 项目状态枚举

| 状态 | 说明 |
|------|------|
| `draft` | 草稿，尚未开始生成 |
| `generating` | 生成中，有任务在执行 |
| `completed` | 已完成，等待导出 |
| `exported` | 已导出 |
| `archived` | 已归档 |

### 12.2 项目阶段枚举

| 阶段 | 说明 |
|------|------|
| `topic` | 选题定文案 |
| `script` | 文案编辑 |
| `storyboard` | 分镜制作 |
| `material` | 素材生成 |
| `sound` | 声音制作 |
| `editing` | 剪辑中 |
| `export` | 导出 |
| `done` | 完成 |

### 12.3 景别枚举

| 值 | 中文 | 说明 |
|----|------|------|
| `extreme_long` | 远景 | 展示整体环境 |
| `long` | 全景 | 人物全身+环境 |
| `medium_long` | 中全景 | 人物膝盖以上 |
| `medium` | 中景 | 人物腰部以上 |
| `medium_close` | 中近景 | 人物胸部以上 |
| `close_up` | 近景 | 人物肩部以上 |
| `extreme_close` | 特写 | 局部细节 |

### 12.4 镜头运动枚举

| 值 | 中文 |
|----|------|
| `static` | 静态 |
| `push` | 推 |
| `pull` | 拉 |
| `pan` | 摇 |
| `tilt` | 移 |
| `track` | 跟拍 |
| `zoom` | 变焦 |
| `handheld` | 手持 |

### 12.5 转场枚举

| 值 | 中文 |
|----|------|
| `cut` | 硬切 |
| `dissolve` | 淡入淡出 |
| `white_flash` | 闪白 |
| `zoom_transition` | 缩放转场 |
| `push_transition` | 推拉转场 |
| `mask` | 遮罩转场 |
| `match_cut` | 匹配剪辑 |

### 12.6 通用响应格式

**成功响应:**
```json
{ "ok": true, "data": { ... } }
```

**分页响应:**
```json
{ "ok": true, "data": { "items": [...], "total": 100, "page": 1, "pageSize": 20 } }
```

**异步任务响应 (202):**
```json
{ "ok": true, "data": { "taskId": "task_xxx", "status": "queued", "message": "..." } }
```

**错误响应:**
```json
{
  "ok": false,
  "error": {
    "code": "INSUFFICIENT_CREDITS",
    "message": "积分不足，当前剩余 50 积分，本次需要 120 积分",
    "details": { "required": 120, "available": 50 }
  }
}
```

---

## 附录 A: 视频模型集成指南

本系统设计为模型无关（Model-Agnostic）架构。所有视频生成接口均为抽象接口层，通过 Adapter 模式接入具体模型。

### 接入新模型步骤：

1. **注册模型标识** — 在 Model 枚举中新增模型 ID
2. **实现 Adapter 接口** — 实现以下接口方法：
   ```typescript
   interface VideoGenerationAdapter {
     generateVideo(params: VideoGenParams): Promise<GenTask>;
     generateImage(params: ImageGenParams): Promise<GenTask>;
     queryTask(taskId: string): Promise<TaskStatus>;
     cancelTask(taskId: string): Promise<void>;
     getModelCapabilities(): ModelCapabilities;
   }
   ```
3. **配置模型路由** — 在 `model-routing.json` 中添加模型到 Adapter 的映射
4. **无需修改上层 API** — 所有生成接口的请求/响应格式保持不变

### 推荐模型服务商（按需集成）：

| 服务商 | 产品 | 集成方式 | 适用场景 |
|--------|------|----------|----------|
| Runway | Gen-4 | REST API | 高质量文生视频 |
| Stability AI | Stable Video Diffusion | REST API | 图生视频 |
| Kuaishou | Kling | REST API | 文生视频 |
| OpenAI | Sora | REST API | 高质量视频生成 |
| Midjourney | Image Generation | REST API | 高质量图片生成 |
| DALL-E | Image Generation | REST API | 图片生成 |

---

## 附录 B: 错误码

| 错误码 | HTTP Status | 说明 |
|--------|-------------|------|
| `INVALID_PARAMS` | 400 | 请求参数错误 |
| `UNAUTHORIZED` | 401 | 未授权 |
| `FORBIDDEN` | 403 | 无权限 |
| `NOT_FOUND` | 404 | 资源不存在 |
| `RATE_LIMITED` | 429 | 请求频率限制 |
| `INSUFFICIENT_CREDITS` | 402 | 积分不足 |
| `MODEL_UNAVAILABLE` | 503 | 模型服务不可用 |
| `GENERATION_FAILED` | 500 | 生成失败 |
| `EXPORT_FAILED` | 500 | 导出失败 |
| `QUOTA_EXCEEDED` | 429 | 配额超限 |
| `CONTENT_VIOLATION` | 422 | 内容违规 |

---

> **文档版本:** 1.0.0 | **最后更新:** 2026-06-02 | **维护团队:** VideoGen Studio
