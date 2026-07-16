import { ref } from 'vue'
import { defineStore } from 'pinia'
import { orderApi } from '../services/api'

export const useOrderStore = defineStore('order', () => {
  const orders = ref([])
  const loading = ref(false)

  // 获取用户订单
  async function loadUserOrders(userId) {
    loading.value = true
    try {
      orders.value = await orderApi.getByUserId(userId)
    } finally {
      loading.value = false
    }
  }

  // 创建订单
  async function createOrder(userId, cartItems, total, address) {
    loading.value = true
    try {
      const orderData = {
        userId,
        items: cartItems.map((item) => ({
          productId: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        total,
        address,
      }

      const newOrder = await orderApi.create(orderData)
      orders.value.unshift(newOrder)
      return { success: true, order: newOrder }
    } catch (error) {
      return { success: false, message: error.message }
    } finally {
      loading.value = false
    }
  }

  return {
    orders,
    loading,
    loadUserOrders,
    createOrder,
  }
})
