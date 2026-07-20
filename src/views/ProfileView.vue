<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import { useCartStore } from '../stores/cart'
import { useOrderStore } from '../stores/order'

const router = useRouter()
const userStore = useUserStore()
const cartStore = useCartStore()
const orderStore = useOrderStore()

// 如果没有登录，跳转到登录页
if (!userStore.isLoggedIn) {
  router.replace({ name: 'login', query: { redirect: '/profile' } })
}

const activeTab = ref('profile')

const editMode = ref(false)
const editName = ref('')
const editPhone = ref('')

function startEdit() {
  editName.value = userStore.user?.name || ''
  editPhone.value = userStore.user?.phone || ''
  editMode.value = true
}

function saveProfile() {
  userStore.updateProfile({
    name: editName.value,
    phone: editPhone.value,
  })
  editMode.value = false
}

function cancelEdit() {
  editMode.value = false
}

function logout() {
  userStore.logout()
  router.push('/')
}

function goToProduct(id) {
  router.push(`/product/${id}`)
}

// 加载订单数据
onMounted(() => {
  if (userStore.isLoggedIn) {
    orderStore.loadUserOrders(userStore.user.id)
  }
})

// 切换到订单 tab 时刷新
watch(activeTab, (tab) => {
  if (tab === 'orders' && userStore.isLoggedIn) {
    orderStore.loadUserOrders(userStore.user.id)
  }
})
</script>

<template>
  <div v-if="userStore.isLoggedIn" class="profile-page">
    <div class="container">
      <h1 class="page-title">个人中心</h1>

      <div class="profile-layout">
        <!-- Sidebar -->
        <aside class="profile-sidebar">
          <div class="profile-avatar">
            <img :src="userStore.user?.avatar" :alt="userStore.user?.name" />
          </div>
          <h2 class="profile-name">{{ userStore.user?.name }}</h2>
          <p class="profile-email">{{ userStore.user?.email }}</p>
          <p class="profile-joined">注册时间：{{ userStore.user?.createdAt }}</p>

          <nav class="profile-nav">
            <button
              :class="['profile-nav-item', { active: activeTab === 'profile' }]"
              @click="activeTab = 'profile'"
            >
              📋 个人信息
            </button>
            <button
              :class="['profile-nav-item', { active: activeTab === 'orders' }]"
              @click="activeTab = 'orders'"
            >
              📦 我的订单
            </button>
            <button
              :class="['profile-nav-item', { active: activeTab === 'cart' }]"
              @click="activeTab = 'cart'"
            >
              🛒 购物车（{{ cartStore.totalCount }}）
            </button>
          </nav>

          <button class="btn btn-outline logout-btn" @click="logout">退出登录</button>
        </aside>

        <!-- Main Content -->
        <div class="profile-main">
          <!-- Profile Tab -->
          <div v-if="activeTab === 'profile'" class="profile-card">
            <div class="profile-card-header">
              <h3>个人信息</h3>
              <button
                v-if="!editMode"
                class="btn btn-outline"
                style="padding: 6px 20px"
                @click="startEdit"
              >
                编辑
              </button>
            </div>

            <div v-if="!editMode" class="profile-info-list">
              <div class="info-row">
                <span class="info-label">姓名</span>
                <span class="info-value">{{ userStore.user?.name }}</span>
              </div>
              <div class="info-row">
                <span class="info-label">邮箱</span>
                <span class="info-value">{{ userStore.user?.email }}</span>
              </div>
              <div class="info-row">
                <span class="info-label">手机</span>
                <span class="info-value">{{ userStore.user?.phone || '未设置' }}</span>
              </div>
              <div class="info-row">
                <span class="info-label">注册时间</span>
                <span class="info-value">{{ userStore.user?.createdAt }}</span>
              </div>
            </div>

            <div v-else class="profile-edit-form">
              <div class="form-group">
                <label>姓名</label>
                <input v-model="editName" type="text" class="form-input" />
              </div>
              <div class="form-group">
                <label>手机</label>
                <input
                  v-model="editPhone"
                  type="text"
                  class="form-input"
                  placeholder="请输入手机号"
                />
              </div>
              <div class="form-actions">
                <button class="btn btn-primary" @click="saveProfile">保存</button>
                <button class="btn btn-outline" @click="cancelEdit">取消</button>
              </div>
            </div>
          </div>

          <!-- Orders Tab -->
          <div v-if="activeTab === 'orders'" class="profile-card">
            <div class="profile-card-header">
              <h3>我的订单</h3>
            </div>

            <div v-if="orderStore.loading" style="padding: 40px 0; text-align: center; color: #999">
              加载中...
            </div>

            <div v-else-if="orderStore.orders.length" class="order-list">
              <div v-for="order in orderStore.orders" :key="order.id" class="order-item">
                <div class="order-top">
                  <span class="order-id">{{ order.id }}</span>
                  <span
                    :class="['order-status', order.status === '已收货' ? 'status-delivered' : '']"
                  >
                    {{ order.status }}
                  </span>
                </div>
                <div class="order-bottom">
                  <span class="order-date">{{ order.date }}</span>
                  <span class="order-meta"
                    >共 {{ order.items.length }} 件 · ¥{{ order.total.toFixed(2) }}</span
                  >
                </div>
              </div>
            </div>

            <div v-else class="empty-state" style="padding: 40px 0">
              <div class="icon">📦</div>
              <p>暂无订单记录</p>
            </div>
          </div>

          <!-- Cart Tab -->
          <div v-if="activeTab === 'cart'" class="profile-card">
            <div class="profile-card-header">
              <h3>购物车商品</h3>
              <RouterLink to="/cart" class="btn btn-outline" style="padding: 6px 20px">
                管理购物车
              </RouterLink>
            </div>

            <template v-if="cartStore.items.length">
              <div class="mini-cart-list">
                <div
                  v-for="item in cartStore.items.slice(0, 5)"
                  :key="item.id"
                  class="mini-cart-item"
                >
                  <img
                    :src="item.image"
                    :alt="item.name"
                    class="mini-cart-img"
                    @click="goToProduct(item.id)"
                  />
                  <div class="mini-cart-info">
                    <h4 class="mini-cart-name" @click="goToProduct(item.id)">{{ item.name }}</h4>
                    <div class="mini-cart-meta">¥{{ item.price }} × {{ item.quantity }}</div>
                  </div>
                </div>
              </div>
              <div v-if="cartStore.items.length > 5" class="mini-cart-more">
                还有 {{ cartStore.items.length - 5 }} 件商品
              </div>
            </template>

            <div v-else class="empty-state" style="padding: 40px 0">
              <div class="icon">🛍️</div>
              <p>购物车是空的</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-page {
  padding: 32px 0 60px;
}

.profile-layout {
  display: flex;
  gap: 32px;
  align-items: flex-start;
}

/* Sidebar */
.profile-sidebar {
  width: 280px;
  flex-shrink: 0;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 20px;
  padding: 32px 24px;
  text-align: center;
  position: sticky;
  top: 104px;
}

.profile-avatar {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto 16px;
  background: #f2f0f1;
  border: 3px solid #f0f0f0;
}

.profile-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-name {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 4px;
}

.profile-email,
.profile-joined {
  font-size: 13px;
  color: #999;
  margin-bottom: 2px;
}

.profile-joined {
  margin-bottom: 24px;
}

.profile-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 24px;
}

.profile-nav-item {
  padding: 12px 16px;
  border-radius: 12px;
  background: transparent;
  font-size: 14px;
  font-weight: 500;
  text-align: left;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
}

.profile-nav-item:hover {
  background: #f8f8f8;
}

.profile-nav-item.active {
  background: #000;
  color: #fff;
}

.logout-btn {
  width: 100%;
}

/* Main Content */
.profile-main {
  flex: 1;
  min-width: 0;
}

.profile-card {
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 20px;
  padding: 32px;
}

.profile-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.profile-card-header h3 {
  font-size: 20px;
  font-weight: 700;
}

/* Info List */
.profile-info-list {
  display: flex;
  flex-direction: column;
}

.info-row {
  display: flex;
  align-items: center;
  padding: 14px 0;
  border-bottom: 1px solid #f5f5f5;
}

.info-row:last-child {
  border-bottom: none;
}

.info-label {
  width: 100px;
  font-size: 14px;
  color: #999;
  flex-shrink: 0;
}

.info-value {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

/* Edit Form */
.profile-edit-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 400px;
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

.form-input {
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
  font-family: inherit;
}

.form-input:focus {
  border-color: #000;
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 4px;
}

/* Orders */
.order-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.order-item {
  padding: 16px;
  border: 1px solid #f0f0f0;
  border-radius: 12px;
  transition: background 0.2s;
}

.order-item:hover {
  background: #fafafa;
}

.order-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.order-id {
  font-size: 14px;
  font-weight: 600;
}

.order-status {
  font-size: 12px;
  padding: 3px 10px;
  border-radius: 62px;
  background: #f0f0f0;
  color: #666;
}

.status-delivered {
  background: #e8f5e9;
  color: #2e7d32;
}

.order-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: #999;
}

.order-meta {
  font-weight: 500;
  color: #666;
}

/* Mini Cart */
.mini-cart-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mini-cart-item {
  display: flex;
  gap: 12px;
  padding: 12px;
  border: 1px solid #f0f0f0;
  border-radius: 12px;
  align-items: center;
}

.mini-cart-img {
  width: 64px;
  height: 64px;
  border-radius: 8px;
  object-fit: cover;
  background: #f2f0f1;
  cursor: pointer;
  flex-shrink: 0;
}

.mini-cart-info {
  flex: 1;
  min-width: 0;
}

.mini-cart-name {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 4px;
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mini-cart-name:hover {
  color: #666;
}

.mini-cart-meta {
  font-size: 13px;
  color: #999;
}

.mini-cart-more {
  text-align: center;
  padding: 16px 0 0;
  font-size: 13px;
  color: #999;
}

/* Responsive */
@media (max-width: 768px) {
  .profile-layout {
    flex-direction: column;
  }

  .profile-sidebar {
    width: 100%;
    position: static;
  }
}
</style>
