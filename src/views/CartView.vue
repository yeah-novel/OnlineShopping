<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useUserStore } from '../stores/user'
import { useOrderStore } from '../stores/order'

const router = useRouter()
const cartStore = useCartStore()
const userStore = useUserStore()
const orderStore = useOrderStore()

const address = ref('')
const showCheckout = ref(false)

function goToProduct(id) {
  router.push(`/product/${id}`)
}

async function checkout() {
  if (cartStore.totalCount === 0) return

  // 检查是否登录
  if (!userStore.isLoggedIn) {
    alert('请先登录后再结算')
    router.push({ name: 'login', query: { redirect: '/cart' } })
    return
  }

  // // 检查地址
  // if (!address.value.trim()) {
  //   alert('请填写收货地址')
  //   return
  // }

  // 创建订单
  const result = await orderStore.createOrder(
    userStore.user.id,
    cartStore.items,
    cartStore.totalPrice,
    address.value,
  )

  if (result.success) {
    alert(`🎉 订单创建成功！\n订单号：${result.order.id}\n感谢您的购买！`)
    cartStore.clearCart()
    showCheckout.value = false
    address.value = ''
    router.push('/profile')
  } else {
    alert('订单创建失败：' + result.message)
  }
}
</script>

<template>
  <div class="container" style="padding-top: 32px; padding-bottom: 48px">
    <h1 class="page-title">购物车</h1>

    <template v-if="cartStore.items.length">
      <div class="cart-list">
        <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
          <img
            :src="item.image"
            :alt="item.name"
            class="cart-item-img"
            @click="goToProduct(item.id)"
          />
          <div class="cart-item-info">
            <h3 class="cart-item-name" @click="goToProduct(item.id)">{{ item.name }}</h3>
            <div class="cart-item-price">¥{{ item.price }}</div>
          </div>
          <div class="cart-item-qty">
            <button class="qty-btn" @click="cartStore.updateQuantity(item.id, item.quantity - 1)">
              −
            </button>
            <span class="qty-value">{{ item.quantity }}</span>
            <button class="qty-btn" @click="cartStore.updateQuantity(item.id, item.quantity + 1)">
              +
            </button>
          </div>
          <div class="cart-item-subtotal">¥{{ (item.price * item.quantity).toFixed(2) }}</div>
          <button class="cart-item-remove" @click="cartStore.removeItem(item.id)" title="删除">
            ✕
          </button>
        </div>
      </div>

      <div class="cart-footer">
        <div class="cart-summary">
          <span class="cart-total-label">合计：</span>
          <span class="cart-total-price">¥{{ cartStore.totalPrice.toFixed(2) }}</span>
          <span class="cart-count">（共 {{ cartStore.totalCount }} 件）</span>
        </div>
        <button class="btn btn-primary btn-checkout" @click="checkout">立即结算</button>
      </div>
    </template>

    <div v-else class="empty-state">
      <div class="icon">🛍️</div>
      <p>购物车是空的</p>
      <button class="btn btn-primary" style="margin-top: 16px" @click="router.push('/products')">
        去逛逛
      </button>
    </div>
  </div>
</template>

<style scoped>
.cart-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  border: 1px solid #f0f0f0;
}

.cart-item-img {
  width: 100px;
  height: 100px;
  border-radius: 12px;
  object-fit: cover;
  cursor: pointer;
  background: #f2f0f1;
  flex-shrink: 0;
}

.cart-item-info {
  flex: 1;
  min-width: 0;
}

.cart-item-name {
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 8px;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.cart-item-name:hover {
  opacity: 0.7;
}

.cart-item-price {
  font-size: 15px;
  font-weight: 600;
}

.cart-item-qty {
  display: flex;
  align-items: center;
  gap: 0;
  background: #f0f0f0;
  border-radius: 62px;
  overflow: hidden;
}

.qty-btn {
  width: 40px;
  height: 40px;
  background: transparent;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000;
  transition: background 0.2s;
}

.qty-btn:hover {
  background: #e0e0e0;
}

.qty-value {
  width: 36px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
}

.cart-item-subtotal {
  font-size: 18px;
  font-weight: 700;
  min-width: 90px;
  text-align: right;
}

.cart-item-remove {
  background: none;
  font-size: 16px;
  color: #999;
  transition: color 0.2s;
  padding: 8px;
  line-height: 1;
}

.cart-item-remove:hover {
  color: #000;
}

.cart-footer {
  margin-top: 24px;
  background: #fff;
  border-radius: 16px;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  border: 1px solid #f0f0f0;
}

.cart-summary {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.cart-total-label {
  font-size: 15px;
  color: #666;
}

.cart-total-price {
  font-size: 26px;
  font-weight: 700;
}

.cart-count {
  font-size: 13px;
  color: #999;
}

.btn-checkout {
  padding: 14px 48px;
  font-size: 16px;
}

@media (max-width: 640px) {
  .cart-item {
    flex-wrap: wrap;
  }
  .cart-item-subtotal {
    min-width: auto;
  }
  .cart-footer {
    flex-direction: column;
    align-items: stretch;
  }
  .cart-summary {
    justify-content: center;
  }
}
</style>
