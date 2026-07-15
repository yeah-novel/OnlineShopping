import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)

  const isLoggedIn = computed(() => user.value !== null)

  function login(email, password) {
    // 模拟登录 - 实际项目应调用后端 API
    user.value = {
      id: 1,
      name: '张三',
      email: email,
      phone: '138****8888',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      createdAt: '2026-01-15',
    }
    return true
  }

  function register(name, email, password) {
    // 模拟注册
    user.value = {
      id: Date.now(),
      name: name,
      email: email,
      phone: '',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      createdAt: new Date().toISOString().slice(0, 10),
    }
    return true
  }

  function logout() {
    user.value = null
  }

  function updateProfile(data) {
    if (user.value) {
      user.value = { ...user.value, ...data }
    }
  }

  return { user, isLoggedIn, login, register, logout, updateProfile }
})
