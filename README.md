# VideoGen Studio — AI 视频生产工作台

基于 AI 的短视频生产力工作台，覆盖从选题、脚本、分镜、素材生成、配音、剪辑、字幕、特效包装到导出的全流程。

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Vue 3 (Composition API + `<script setup>`) |
| 构建 | Vite 5 |
| 路由 | Vue Router 4 |
| 状态管理 | Pinia |
| 样式 | Tailwind CSS 3 (自定义深色主题) |
| 图标 | 内联 SVG (零外部依赖) |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建产物
npm run preview
```

开发服务器默认运行在 `http://localhost:5173`。

## 项目结构

```
src/
├── main.js                    # 应用入口
├── App.vue                    # 根组件
├── api/
│   └── index.js               # Mock API 层 (14 个模块, 50+ 端点)
├── assets/styles/
│   └── main.css               # Tailwind + 自定义样式
├── components/
│   ├── cards/                 # 卡片组件
│   │   ├── MaterialCard.vue   # 素材生成状态卡片
│   │   ├── ProjectCard.vue    # 项目摘要卡片
│   │   ├── ShotCard.vue       # 分镜镜头卡片
│   │   └── TopicCard.vue      # AI 选题卡片
│   ├── common/
│   │   ├── StatusBadge.vue    # 状态徽章
│   │   └── ToastContainer.vue # 全局 Toast 通知
│   ├── layout/
│   │   ├── AppHeader.vue      # 顶部导航
│   │   ├── AppLayout.vue      # 主布局
│   │   ├── AppSidebar.vue     # 侧边栏 (含登录状态)
│   │   └── TaskPanel.vue      # 任务队列面板
│   └── wizard/
│       └── WizardSteps.vue    # 6 步向导进度指示器
├── composables/
│   └── useToast.js            # Toast 组合式函数
├── icons/
│   └── index.js               # 32 个内联 SVG 图标
├── router/
│   └── index.js               # 路由配置 (含 auth 守卫)
├── stores/
│   ├── app.js                 # 全局应用状态
│   ├── auth.js                # 认证状态 (登录/注册/登出)
│   ├── project.js             # 项目管理
│   └── wizard.js              # 创作向导状态
└── views/
    ├── Login.vue              # 登录页
    ├── Register.vue           # 注册页
    ├── Dashboard.vue          # 首页仪表盘
    ├── CreationWizard.vue     # 6 步创作向导
    ├── ScriptCenter.vue       # 脚本中心 (含列表管理)
    ├── StoryboardWorkbench.vue # 分镜工作台 (含手动添加)
    ├── MaterialGeneration.vue  # 素材生成
    ├── SoundCenter.vue        # 声音中心 (含模型配置)
    ├── SmartEditing.vue       # 智能剪辑时间线
    ├── SubtitleEditor.vue     # 字幕编辑器
    ├── EffectsPackaging.vue   # 特效包装
    ├── ExportDistribution.vue # 导出分发
    ├── ProjectCenter.vue      # 项目中心
    └── Settings.vue           # 设置中心 (API配置/积分/模型市场)
```

## 路由表

| 路径 | 页面 | 认证 |
|------|------|------|
| `/login` | 登录 | 免认证 |
| `/register` | 注册 | 免认证 |
| `/dashboard` | 首页 | 需认证 |
| `/creation-wizard` | 创作向导 | 需认证 |
| `/script-center` | 脚本中心 | 需认证 |
| `/storyboard` | 分镜工作台 | 需认证 |
| `/material` | 素材生成 | 需认证 |
| `/sound-center` | 声音中心 | 需认证 |
| `/smart-editing` | 智能剪辑 | 需认证 |
| `/subtitle-editor` | 字幕编辑 | 需认证 |
| `/effects-packaging` | 特效包装 | 需认证 |
| `/export-distribution` | 导出分发 | 需认证 |
| `/project-center` | 项目中心 | 需认证 |
| `/settings` | 设置中心 | 需认证 |

## 功能模块

### 选题与脚本
- AI 生成多个选题方向（含钩子强度/文案评分）
- 生成完整口播脚本 + 字幕行 + 结构分析
- 脚本库 CRUD 管理，按赛道和状态筛选
- AI 改写（口语化/正式等风格转换）

### 分镜
- AI 自动拆分脚本为镜头卡片
- 手动添加/编辑/删除镜头
- 每个镜头包含：脚本行、时长、场景、角色、动作、景别、镜头运动、转场、Prompt
- 资产库实时统计角色/场景/景别分布

### 素材生成
- 文本转视频、图片转视频、文本转图片
- 批量生成素材
- 多版本管理（采用/备选/废弃）
- 模型无关设计，支持 Runway、Kling、Stable Diffusion 等

### 声音中心
- AI 语音合成（5 种音色，可调语速/音量/情绪）
- 背景音乐生成（多种风格）
- 氛围音效生成
- TTS 模型选择（OpenAI TTS / Azure Speech / MiniMax / ElevenLabs）
- 混音参数配置

### 智能剪辑
- 多轨时间线（视频、字幕、人声、音乐、音效、包装）
- 自然语言剪辑指令
- AI 自动时间线构建

### 字幕编辑
- ASR 语音识别 + 说话人分离
- 在线字幕编辑（时间码、文本、置信度）
- 字幕样式模板与动画

### 特效包装
- 行业包装模板（知识科普/产品种草/剧情反转/企业宣传）
- 滤镜调色预设（8 种）
- 片头片尾、动态贴纸、AI 封面生成

### 导出分发
- MP4 (H.264/H.265)
- 剪映 / Premiere Pro 工程文件
- 多平台版本导出（抖音/小红书/B站/视频号）

### 设置中心
- **API 配置** — 6 类模型 API Key 管理（LLM/TTS/Video/Image/Music/ASR），支持测试连接
- **积分管理** — 余额查询、4 档充值套餐、消费记录明细
- **模型市场** — 12 个模型浏览、搜索、启用/停用

## API 文档

API 文档使用 OpenAPI 3.1 规范编写在 `api.yaml` 中。

```bash
# 使用 Redocly 预览 API 文档
npx -y @redocly/cli@1.34.0 preview-docs api.yaml
```

API 覆盖 14 个模块、50+ 端点：
- Auth (4 端点) — 登录/注册/个人资料/刷新 Token
- Projects (6 端点) — CRUD + 复制
- Scripts (8 端点) — CRUD + AI 生成选题/脚本/改写
- Storyboard (5 端点) — 自动拆分 + CRUD + 排序
- Materials (6 端点) — 文生视频/图生视频/文生图/批量生成/状态查询/反馈
- Sound (6 端点) — TTS/音乐/音效/模型列表/模型配置
- Subtitles (3 端点) — ASR 生成/编辑/样式
- Editing (2 端点) — 自动剪辑/NLP 指令
- Export (5 端点) — MP4/剪映/PR/状态/历史
- Assets (3 端点) — 上传/列表/删除
- Tasks (3 端点) — 队列/重试/取消
- Settings (4 端点) — API Key CRUD + 测试
- Credits (4 端点) — 余额/套餐/充值/记录
- ModelMarket (2 端点) — 列表/启停切换

## 认证

演示账号：`demo@videogen.studio` / `demo123456`

所有 API 请求需携带 `Authorization: Bearer <token>` 头（认证端点除外）。

## License

MIT
