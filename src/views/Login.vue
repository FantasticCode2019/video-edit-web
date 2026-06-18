<template>
  <div class="min-h-screen flex items-center justify-center bg-surface px-4">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <svg class="w-12 h-12 text-cta mx-auto mb-4" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        <h1 class="text-2xl font-bold text-text-primary">VideoGen Studio</h1>
        <p class="text-sm text-slate-400 mt-1">AI 视频生产工作台</p>
      </div>

      <div class="bg-primary border border-secondary/50 rounded-2xl p-8">
        <h2 class="text-lg font-semibold mb-6">登录</h2>

        <form @submit.prevent="handleLogin" class="space-y-4">
          <div>
            <label class="block text-sm text-slate-400 mb-1.5">邮箱</label>
            <input
              v-model="form.email"
              type="email"
              required
              placeholder="your@email.com"
              class="w-full bg-surface border border-secondary/50 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-cta transition-colors"
            />
          </div>

          <div>
            <label class="block text-sm text-slate-400 mb-1.5">密码</label>
            <div class="relative">
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                required
                placeholder="输入密码"
                class="w-full bg-surface border border-secondary/50 rounded-lg px-4 py-2.5 pr-10 text-sm focus:outline-none focus:border-cta transition-colors"
              />
              <button type="button" @click="showPassword = !showPassword" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer">
                <span class="w-4 h-4 block" v-html="showPassword ? icons['eye-off'] : icons.eye"></span>
              </button>
            </div>
          </div>

          <div v-if="errorMsg" class="text-xs text-red-400 bg-red-400/10 rounded-lg px-3 py-2">{{ errorMsg }}</div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full bg-cta hover:bg-[#BE123A] text-white font-medium py-2.5 rounded-lg transition-colors disabled:opacity-50 cursor-pointer"
          >{{ loading ? '登录中...' : '登录' }}</button>
        </form>

        <p class="text-sm text-slate-500 text-center mt-6">
          还没有账号？
          <router-link to="/register" class="text-cta hover:underline">立即注册</router-link>
        </p>

        <div class="mt-6 pt-6 border-t border-secondary/30">
          <p class="text-xs text-slate-500 text-center mb-3">演示账号（点击快速填充）</p>
          <button @click="fillDemo" class="w-full bg-secondary/30 hover:bg-secondary/50 text-sm text-slate-300 py-2 rounded-lg transition-colors cursor-pointer">demo@videogen.studio / ********</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/composables/useToast'
import { icons } from '@/icons'

const router = useRouter()
const authStore = useAuthStore()
const { addToast } = useToast()

const showPassword = ref(false)
const loading = ref(false)
const errorMsg = ref('')
const form = reactive({ email: '', password: '' })

function fillDemo() {
  form.email = 'demo@videogen.studio'
  form.password = 'demo123456'
}

async function handleLogin() {
  errorMsg.value = ''
  loading.value = true
  try {
    const res = await authStore.login(form.email, form.password)
    if (res.ok) {
      addToast('success', '登录成功')
      router.push('/dashboard')
    } else {
      errorMsg.value = res.error?.message || '登录失败'
    }
  } catch {
    errorMsg.value = '网络错误，请重试'
  } finally {
    loading.value = false
  }
}
</script>
