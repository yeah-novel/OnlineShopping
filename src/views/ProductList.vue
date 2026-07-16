<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'

const router = useRouter()
const productStore = useProductStore()

onMounted(() => {
  productStore.loadProducts()
})

const filteredProducts = computed(() => productStore.getFilteredProducts())

function goToProduct(id) {
  router.push(`/product/${id}`)
}

function stars(rating) {
  const full = Math.floor(rating)
  let s = ''
  for (let i = 0; i < full; i++) s += '★'
  if (rating % 1 >= 0.5) s += '⭐'
  return s
}
</script>

<template>
  <div class="container" style="padding-top: 32px; padding-bottom: 48px">
    <h1 class="page-title">全部商品</h1>

    <!-- Category Tabs -->
    <div class="category-tabs">
      <button
        v-for="cat in productStore.categories"
        :key="cat"
        :class="['tab', { active: productStore.activeCategory === cat }]"
        @click="productStore.setCategory(cat)"
      >
        {{ cat }}
      </button>
    </div>

    <!-- Product Grid -->
    <div v-if="filteredProducts.length" class="product-grid">
      <div
        v-for="product in filteredProducts"
        :key="product.id"
        class="product-card"
        @click="goToProduct(product.id)"
      >
        <img :src="product.image" :alt="product.name" class="product-card-img" />
        <div class="product-card-body">
          <div class="product-card-name">{{ product.name }}</div>
          <div class="product-card-rating">
            <span>{{ stars(product.rating) }}</span>
            {{ product.rating }}/5
          </div>
          <div class="product-card-price">
            ¥{{ product.price }}
            <span class="original">¥{{ product.originalPrice }}</span>
            <span class="discount-tag">
              -{{ Math.round((1 - product.price / product.originalPrice) * 100) }}%
            </span>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="empty-state">
      <div class="icon">👗</div>
      <p>该分类暂无商品</p>
    </div>
  </div>
</template>

<style scoped>
.category-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 28px;
}

.tab {
  padding: 10px 24px;
  border-radius: 62px;
  background: #f0f0f0;
  color: #666;
  font-size: 14px;
  font-weight: 500;
  border: none;
  transition: all 0.2s;
}

.tab:hover {
  background: #e0e0e0;
}

.tab.active {
  background: #000;
  color: #fff;
}
</style>
