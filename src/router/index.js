import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', redirect: '/dashboard' },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/Login.vue'),
    meta: { title: '登录', guest: true }
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/Register.vue'),
    meta: { title: '注册', guest: true }
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('@/views/Dashboard.vue'),
    meta: { title: '首页', icon: 'home' }
  },
  {
    path: '/creation-wizard',
    name: 'creation-wizard',
    component: () => import('@/views/CreationWizard.vue'),
    meta: { title: '创作向导', icon: 'wand' }
  },
  {
    path: '/script-center',
    name: 'script-center',
    component: () => import('@/views/ScriptCenter.vue'),
    meta: { title: '脚本中心', icon: 'file-text' }
  },
  {
    path: '/storyboard',
    name: 'storyboard',
    component: () => import('@/views/StoryboardWorkbench.vue'),
    meta: { title: '分镜工作台', icon: 'grid' }
  },
  {
    path: '/material',
    name: 'material',
    component: () => import('@/views/MaterialGeneration.vue'),
    meta: { title: '素材生成', icon: 'image' }
  },
  {
    path: '/sound-center',
    name: 'sound-center',
    component: () => import('@/views/SoundCenter.vue'),
    meta: { title: '声音中心', icon: 'volume' }
  },
  {
    path: '/smart-editing',
    name: 'smart-editing',
    component: () => import('@/views/SmartEditing.vue'),
    meta: { title: '智能剪辑', icon: 'scissors' }
  },
  {
    path: '/subtitle-editor',
    name: 'subtitle-editor',
    component: () => import('@/views/SubtitleEditor.vue'),
    meta: { title: '字幕编辑', icon: 'type' }
  },
  {
    path: '/effects-packaging',
    name: 'effects-packaging',
    component: () => import('@/views/EffectsPackaging.vue'),
    meta: { title: '特效包装', icon: 'sparkles' }
  },
  {
    path: '/export-distribution',
    name: 'export-distribution',
    component: () => import('@/views/ExportDistribution.vue'),
    meta: { title: '导出分发', icon: 'download' }
  },
  {
    path: '/project-center',
    name: 'project-center',
    component: () => import('@/views/ProjectCenter.vue'),
    meta: { title: '项目中心', icon: 'folder' }
  },
  {
    path: '/settings',
    name: 'settings',
    component: () => import('@/views/Settings.vue'),
    meta: { title: '设置中心', icon: 'gear' }
  },
  { path: '/:pathMatch(.*)*', redirect: '/dashboard' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.meta.guest) {
    if (token) return next('/dashboard')
    return next()
  }
  if (!token) return next('/login')
  next()
})

export default router
