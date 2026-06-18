<template>
  <aside
    class="bg-primary border-r border-secondary/50 flex flex-col shrink-0 transition-all duration-200"
    :class="appStore.sidebarCollapsed ? 'w-16' : 'w-60'"
  >
    <div class="p-5 border-b border-secondary/50 flex items-center gap-3">
      <svg class="w-8 h-8 text-cta shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
      <span v-show="!appStore.sidebarCollapsed" class="font-bold text-lg text-text-primary whitespace-nowrap">VideoGen Studio</span>
    </div>

    <nav class="flex-1 overflow-y-auto py-3 px-3 space-y-1">
      <router-link
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-400 hover:bg-secondary/50 hover:text-text-primary transition-all duration-150"
        active-class="!bg-cta/15 !text-cta !font-semibold"
      >
        <span class="w-[18px] h-[18px] shrink-0" v-html="icons[item.icon]"></span>
        <span v-show="!appStore.sidebarCollapsed" class="whitespace-nowrap">{{ item.label }}</span>
      </router-link>
    </nav>

    <div class="p-4 border-t border-secondary/50">
      <div v-if="authStore.isLoggedIn" class="flex items-center gap-3 text-sm text-slate-400">
        <div class="w-8 h-8 rounded-full bg-cta flex items-center justify-center font-bold text-white shrink-0 text-xs">{{ authStore.user?.username?.charAt(0)?.toUpperCase() || 'U' }}</div>
        <div v-show="!appStore.sidebarCollapsed" class="flex-1 min-w-0">
          <div class="text-slate-300 font-medium text-sm truncate">{{ authStore.user?.username || '用户' }}</div>
          <div class="text-xs" :class="authStore.user?.plan === 'professional' ? 'text-cta' : ''">{{ authStore.user?.plan === 'professional' ? '专业版' : '免费版' }}</div>
        </div>
        <button v-show="!appStore.sidebarCollapsed" @click="handleLogout" class="text-slate-500 hover:text-cta transition-colors cursor-pointer shrink-0" title="退出登录">
          <span class="w-4 h-4 block" v-html="icons['log-out']"></span>
        </button>
      </div>
      <router-link v-else to="/login" class="flex items-center gap-3 text-sm text-slate-400 hover:text-cta transition-colors">
        <div class="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
          <span class="w-4 h-4" v-html="icons.user"></span>
        </div>
        <span v-show="!appStore.sidebarCollapsed">点击登录</span>
      </router-link>
    </div>
  </aside>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'
import { icons } from '@/icons'

const router = useRouter()
const appStore = useAppStore()
const authStore = useAuthStore()

function handleLogout() {
  authStore.logout()
  router.push('/login')
}

const navItems = [
  { to: '/dashboard', label: '首页', icon: 'home' },
  { to: '/creation-wizard', label: '创作向导', icon: 'wand' },
  { to: '/project-center', label: '项目中心', icon: 'folder' },
  { to: '/settings', label: '设置中心', icon: 'gear' },
]
</script>
