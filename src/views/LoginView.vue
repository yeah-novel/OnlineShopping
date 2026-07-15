<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const router = useRouter()
const userStore = useUserStore()

function guestLogin() {
  userStore.login('guest@shop.co', 'guest123')
  const redirect = router.currentRoute.value.query.redirect
  router.push(redirect || '/')
}

const isRegister = ref(false)
const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')
const loading = ref(false)

function toggleMode() {
  isRegister.value = !isRegister.value
  error.value = ''
}

function handleSubmit() {
  error.value = ''
  loading.value = true

  if (isRegister.value) {
    if (!name.value.trim()) {
      error.value = '请输入姓名'
      loading.value = false
      return
    }
    if (password.value !== confirmPassword.value) {
      error.value = '两次输入的密码不一致'
      loading.value = false
      return
    }
    if (password.value.length < 6) {
      error.value = '密码至少需要 6 位'
      loading.value = false
      return
    }
  }

  if (!email.value.trim() || !password.value) {
    error.value = '请填写所有必填字段'
    loading.value = false
    return
  }

  // 模拟网络延迟
  setTimeout(() => {
    if (isRegister.value) {
      userStore.register(name.value, email.value, password.value)
    } else {
      userStore.login(email.value, password.value)
    }
    loading.value = false
    const redirect = router.currentRoute.value.query.redirect
    router.push(redirect || '/profile')
  }, 600)
}
</script>

<template>
  <div class="login-page">
    <div class="container">
      <div class="login-card">
        <h1 class="login-title">{{ isRegister ? '创建账户' : '登录' }}</h1>
        <p class="login-subtitle">
          {{ isRegister ? '注册即可享受首单 8 折优惠' : '欢迎回来，请登录你的账户' }}
        </p>

        <form class="login-form" @submit.prevent="handleSubmit">
          <div v-if="isRegister" class="form-group">
            <label for="name">姓名</label>
            <input id="name" v-model="name" type="text" placeholder="请输入你的姓名" />
          </div>

          <div class="form-group">
            <label for="email">邮箱</label>
            <input id="email" v-model="email" type="email" placeholder="请输入邮箱地址" />
          </div>

          <div class="form-group">
            <label for="password">密码</label>
            <input id="password" v-model="password" type="password" placeholder="请输入密码" />
          </div>

          <div v-if="isRegister" class="form-group">
            <label for="confirmPassword">确认密码</label>
            <input
              id="confirmPassword"
              v-model="confirmPassword"
              type="password"
              placeholder="请再次输入密码"
            />
          </div>

          <p v-if="error" class="form-error">{{ error }}</p>

          <button type="submit" class="btn btn-primary btn-lg login-btn" :disabled="loading">
            {{ loading ? '处理中...' : isRegister ? '注册' : '登录' }}
          </button>
        </form>

        <div class="login-divider">
          <span>或</span>
        </div>

        <div class="social-login">
          <button class="social-btn" @click="guestLogin"><span>👤</span> 游客模式</button>
        </div>

        <p class="login-toggle">
          {{ isRegister ? '已有账户？' : '还没有账户？' }}
          <a href="#" @click.prevent="toggleMode">
            {{ isRegister ? '立即登录' : '立即注册' }}
          </a>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  padding: 60px 0;
  min-height: calc(100vh - 200px);
  display: flex;
  align-items: center;
}

.login-card {
  max-width: 440px;
  margin: 0 auto;
  width: 100%;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 20px;
  padding: 48px 40px;
}

.login-title {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.3px;
  margin-bottom: 8px;
}

.login-subtitle {
  font-size: 14px;
  color: #666;
  margin-bottom: 32px;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 13px;
  font-weight: 600;
  color: #333;
}

.form-group input {
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
  font-family: inherit;
}

.form-group input:focus {
  border-color: #000;
}

.form-error {
  font-size: 13px;
  color: #ff3333;
  margin: -8px 0;
}

.login-btn {
  width: 100%;
  margin-top: 4px;
}

.login-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.login-divider {
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 28px 0;
  color: #999;
  font-size: 13px;
}

.login-divider::before,
.login-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #e0e0e0;
}

.social-login {
  display: flex;
  gap: 12px;
}

.social-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  background: #fff;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
}

.social-btn:hover {
  background: #f8f8f8;
  border-color: #ccc;
}

.login-toggle {
  text-align: center;
  font-size: 14px;
  color: #666;
  margin-top: 24px;
}

.login-toggle a {
  color: #000;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}
</style>
