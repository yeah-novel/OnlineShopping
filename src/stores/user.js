import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { userApi } from '../services/api'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)
  const loading = ref(false)

  const isLoggedIn = computed(() => user.value !== null)

  // 从 localStorage 恢复用户状态
  function loadUser() {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        user.value = JSON.parse(savedUser)
      } catch (e) {
        localStorage.removeItem('user')
      }
    }
  }

  // 保存用户到 localStorage
  function saveUser() {
    if (user.value) {
      localStorage.setItem('user', JSON.stringify(user.value))
    } else {
      localStorage.removeItem('user')
    }
  }

  async function login(email, password) {
    loading.value = true
    try {
      const userData = await userApi.login(email, password)
      user.value = userData
      saveUser()
      return { success: true }
    } catch (error) {
      return { success: false, message: error.message }
    } finally {
      loading.value = false
    }
  }

  async function register(name, email, password) {
    loading.value = true
    try {
      const userData = await userApi.register(name, email, password)
      user.value = userData
      saveUser()
      return { success: true }
    } catch (error) {
      return { success: false, message: error.message }
    } finally {
      loading.value = false
    }
  }

  function logout() {
    user.value = null
    saveUser()
  }

  async function updateProfile(data) {
    if (!user.value) return

    loading.value = true
    try {
      const updatedUser = await userApi.updateProfile(user.value.id, data)
      user.value = updatedUser
      saveUser()
      return { success: true }
    } catch (error) {
      return { success: false, message: error.message }
    } finally {
      loading.value = false
    }
  }

  // 初始化时加载用户
  loadUser()

  return { user, loading, isLoggedIn, login, register, logout, updateProfile, loadUser }
})
