import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { AuthAPI } from '@/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || null)

  const isLoggedIn = computed(() => !!token.value && !!user.value)

  function setAuth(data) {
    token.value = data.token
    user.value = data.user
    localStorage.setItem('token', data.token)
  }

  function clearAuth() {
    token.value = null
    user.value = null
    localStorage.removeItem('token')
  }

  async function login(email, password) {
    const res = await AuthAPI.login({ email, password })
    if (res.ok) setAuth(res.data)
    return res
  }

  async function register(username, email, password) {
    const res = await AuthAPI.register({ username, email, password })
    if (res.ok) setAuth(res.data)
    return res
  }

  async function fetchProfile() {
    if (!token.value) return
    const res = await AuthAPI.getProfile()
    if (res.ok) user.value = res.data
    else clearAuth()
  }

  function logout() {
    clearAuth()
  }

  return { user, token, isLoggedIn, login, register, fetchProfile, logout }
})
