<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'

const router = useRouter()
const productStore = useProductStore()

const showMobileFilter = ref(false)

// ===== 分页 =====
const PAGE_SIZE = 12
const currentPage = ref(1)

const filteredProducts = computed(() => productStore.getFilteredProducts())

const totalPages = computed(() => Math.max(1, Math.ceil(filteredProducts.value.length / PAGE_SIZE)))

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * PAGE_SIZE
  return filteredProducts.value.slice(start, start + PAGE_SIZE)
})

// 筛选条件变化时重置到第 1 页
watch(
  [() => productStore.activeCategory, () => productStore.searchKeyword, () => productStore.priceMin, () => productStore.priceMax, () => productStore.minRating, () => productStore.selectedSizes.length, () => productStore.selectedColors.length],
  () => {
    currentPage.value = 1
  },
)

function goToPage(page) {
  if (page < 1 || page > totalPages.value) return
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function pageNumbers() {
  const pages = []
  const total = totalPages.value
  const cur = currentPage.value
  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i)
  } else {
    pages.push(1)
    if (cur > 3) pages.push('...')
    for (let i = Math.max(2, cur - 1); i <= Math.min(total - 1, cur + 1); i++) {
      pages.push(i)
    }
    if (cur < total - 2) pages.push('...')
    pages.push(total)
  }
  return pages
}

onMounted(() => {
  productStore.loadProducts()
})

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

function hasActiveFilters() {
  return (
    productStore.priceMin !== '' ||
    productStore.priceMax !== '' ||
    productStore.minRating > 0 ||
    productStore.selectedSizes.length > 0 ||
    productStore.selectedColors.length > 0
  )
}

// 颜色映射
const colorMap = {
  黑色: '#000000',
  白色: '#ffffff',
  灰色: '#808080',
  深灰: '#404040',
  蓝色: '#1e90ff',
  深蓝: '#00008b',
  浅蓝: '#87ceeb',
  藏青: '#003153',
  绿色: '#2e8b57',
  军绿: '#556b2f',
  棕色: '#8b4513',
  驼色: '#c19a6b',
  米色: '#d2b48c',
  米白: '#f5f5dc',
  浅粉: '#ffb6c1',
  红色: '#e30613',
  红格纹: '#c0392b',
  蓝格纹: '#2980b9',
  绿格纹: '#27ae60',
  经典印花: '#d4a574',
  蓝白条纹: '#87ceeb',
  复古碎花: '#dda0dd',
}

function getColorStyle(color) {
  const hex = colorMap[color] || '#ccc'
  return {
    backgroundColor: hex,
    border: hex.toLowerCase() === '#ffffff' || hex.toLowerCase() === '#f5f5dc' ? '1px solid #ddd' : '1px solid ' + hex,
  }
}
</script>

<template>
  <div class="container" style="padding-top: 32px; padding-bottom: 48px">
    <div class="page-header">
      <h1 class="page-title">全部商品</h1>
      <div class="page-header-actions">
        <span class="result-count">共 {{ productStore.filteredCount }} 件商品{{ totalPages > 1 ? '，第 ' + currentPage + '/' + totalPages + ' 页' : '' }}</span>
        <button
          v-if="hasActiveFilters()"
          class="btn-clear"
          @click="productStore.resetFilters()"
        >
          清除筛选
        </button>
        <button class="btn-mobile-filter" @click="showMobileFilter = !showMobileFilter">
          <span>筛选</span>
          <span v-if="hasActiveFilters()" class="filter-badge">{{ productStore.selectedSizes.length + productStore.selectedColors.length + (productStore.minRating > 0 ? 1 : 0) + (productStore.priceMin !== '' || productStore.priceMax !== '' ? 1 : 0) }}</span>
        </button>
      </div>
    </div>

    <div class="product-layout">
      <!-- ===== 左侧筛选面板 ===== -->
      <aside
        :class="['filter-sidebar', { open: showMobileFilter }]"
      >
        <div class="filter-header">
          <h3>筛选条件</h3>
          <button
            v-if="hasActiveFilters()"
            class="btn-clear-sm"
            @click="productStore.resetFilters()"
          >
            重置
          </button>
          <button class="btn-close-filter" @click="showMobileFilter = false">✕</button>
        </div>

        <!-- 价格区间 -->
        <div class="filter-section">
          <h4 class="filter-section-title">价格区间</h4>
          <div class="price-range">
            <input
              v-model.number="productStore.priceMin"
              type="number"
              placeholder="最低价"
              class="price-input"
              min="0"
            />
            <span class="price-sep">—</span>
            <input
              v-model.number="productStore.priceMax"
              type="number"
              placeholder="最高价"
              class="price-input"
              min="0"
            />
          </div>
        </div>

        <!-- 评分筛选 -->
        <div class="filter-section">
          <h4 class="filter-section-title">最低评分</h4>
          <div class="rating-options">
            <button
              v-for="r in [0, 4, 3, 2, 1]"
              :key="r"
              :class="['rating-btn', { active: productStore.minRating === r }]"
              @click="productStore.setMinRating(r)"
            >
              <template v-if="r === 0">全部</template>
              <template v-else>
                <span v-for="i in r" :key="i">★</span> & up
              </template>
            </button>
          </div>
        </div>

        <!-- 尺码筛选 -->
        <div class="filter-section">
          <h4 class="filter-section-title">尺码</h4>
          <div class="size-options">
            <button
              v-for="size in productStore.allSizes"
              :key="size"
              :class="['size-btn', { active: productStore.selectedSizes.includes(size) }]"
              @click="productStore.toggleSize(size)"
            >
              {{ size }}
            </button>
          </div>
        </div>

        <!-- 颜色筛选 -->
        <div class="filter-section">
          <h4 class="filter-section-title">颜色</h4>
          <div class="color-options">
            <button
              v-for="color in productStore.allColors"
              :key="color"
              :class="['color-btn', { active: productStore.selectedColors.includes(color) }]"
              :style="getColorStyle(color)"
              :title="color"
              @click="productStore.toggleColor(color)"
            >
              <span v-if="productStore.selectedColors.includes(color)" class="color-check">✓</span>
            </button>
          </div>
          <div class="color-names">
            <span
              v-for="color in productStore.allColors"
              :key="color"
              :class="['color-name', { active: productStore.selectedColors.includes(color) }]"
              @click="productStore.toggleColor(color)"
            >
              {{ color }}
            </span>
          </div>
        </div>
      </aside>

      <!-- ===== 右侧主内容 ===== -->
      <div class="product-main">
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
        <div v-if="paginatedProducts.length" class="product-grid">
          <div
            v-for="product in paginatedProducts"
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
          <p>没有找到符合条件的商品</p>
          <button class="btn btn-outline" @click="productStore.resetFilters()">清除筛选条件</button>
        </div>

        <!-- Pagination -->
        <div v-if="totalPages > 1" class="pagination">
          <button
            class="page-btn page-nav"
            :disabled="currentPage === 1"
            @click="goToPage(currentPage - 1)"
          >
            ‹
          </button>

          <template v-for="(p, i) in pageNumbers()" :key="i">
            <span v-if="p === '...'" class="page-ellipsis">…</span>
            <button
              v-else
              :class="['page-btn', { active: p === currentPage }]"
              @click="goToPage(p)"
            >
              {{ p }}
            </button>
          </template>

          <button
            class="page-btn page-nav"
            :disabled="currentPage === totalPages"
            @click="goToPage(currentPage + 1)"
          >
            ›
          </button>
        </div>
      </div>
    </div>

    <!-- 移动端遮罩 -->
    <div
      v-if="showMobileFilter"
      class="filter-overlay"
      @click="showMobileFilter = false"
    ></div>
  </div>
</template>

<style scoped>
/* ===== 页面头部 ===== */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 12px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  margin: 0;
}

.page-header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.result-count {
  color: #666;
  font-size: 14px;
}

.btn-clear {
  padding: 6px 16px;
  border-radius: 62px;
  background: transparent;
  color: #e30613;
  font-size: 13px;
  font-weight: 500;
  border: 1px solid #e30613;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-clear:hover {
  background: #e30613;
  color: #fff;
}

.btn-mobile-filter {
  display: none;
  padding: 8px 18px;
  border-radius: 62px;
  background: #000;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  position: relative;
}

.filter-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #e30613;
  color: #fff;
  font-size: 11px;
  margin-left: 4px;
}

/* ===== 左右布局 ===== */
.product-layout {
  display: flex;
  gap: 32px;
  align-items: flex-start;
}

/* ===== 左侧筛选面板 ===== */
.filter-sidebar {
  width: 260px;
  min-width: 260px;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 16px;
  padding: 20px;
  position: sticky;
  top: 24px;
}

.filter-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.filter-header h3 {
  font-size: 18px;
  font-weight: 700;
  margin: 0;
}

.btn-clear-sm {
  padding: 4px 12px;
  border-radius: 62px;
  background: transparent;
  color: #e30613;
  font-size: 12px;
  font-weight: 500;
  border: 1px solid #e30613;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-clear-sm:hover {
  background: #e30613;
  color: #fff;
}

.btn-close-filter {
  display: none;
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: #666;
}

/* 筛选区块 */
.filter-section {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.filter-section:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.filter-section-title {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 12px;
  color: #333;
}

/* 价格区间 */
.price-range {
  display: flex;
  align-items: center;
  gap: 8px;
}

.price-input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s;
  width: 0;
}

.price-input:focus {
  border-color: #000;
}

.price-input::-webkit-inner-spin-button,
.price-input::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.price-input[type='number'] {
  -moz-appearance: textfield;
  appearance: textfield;
}

.price-sep {
  color: #999;
  font-size: 13px;
}

/* 评分筛选 */
.rating-options {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.rating-btn {
  padding: 8px 12px;
  border-radius: 8px;
  background: #f5f5f5;
  border: 1px solid transparent;
  font-size: 13px;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s;
  color: #666;
}

.rating-btn:hover {
  background: #eee;
}

.rating-btn.active {
  background: #fff3e0;
  border-color: #f5a623;
  color: #e67e00;
  font-weight: 600;
}

.rating-btn span {
  color: #f5a623;
}

/* 尺码筛选 */
.size-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.size-btn {
  padding: 6px 14px;
  border-radius: 8px;
  background: #f5f5f5;
  border: 1px solid transparent;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  color: #555;
}

.size-btn:hover {
  background: #eee;
}

.size-btn.active {
  background: #000;
  color: #fff;
  border-color: #000;
}

/* 颜色筛选 */
.color-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.color-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.color-btn:hover {
  transform: scale(1.15);
}

.color-btn.active {
  border-color: #000;
  transform: scale(1.1);
}

.color-check {
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
}

.color-names {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.color-name {
  padding: 3px 10px;
  border-radius: 62px;
  background: #f5f5f5;
  font-size: 12px;
  color: #666;
  cursor: pointer;
  transition: all 0.2s;
}

.color-name:hover {
  background: #eee;
}

.color-name.active {
  background: #000;
  color: #fff;
}

/* ===== 右侧主内容 ===== */
.product-main {
  flex: 1;
  min-width: 0;
}

/* Category Tabs */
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
  cursor: pointer;
  transition: all 0.2s;
}

.tab:hover {
  background: #e0e0e0;
}

.tab.active {
  background: #000;
  color: #fff;
}

/* Product Grid */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}

.product-card {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  border: 1px solid #f0f0f0;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.product-card-img {
  width: 100%;
  aspect-ratio: 3/4;
  object-fit: cover;
  display: block;
}

.product-card-body {
  padding: 14px;
}

.product-card-name {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 6px;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-card-rating {
  font-size: 13px;
  color: #666;
  margin-bottom: 8px;
}

.product-card-rating span {
  color: #f5a623;
}

.product-card-price {
  font-size: 20px;
  font-weight: 700;
}

.original {
  font-size: 14px;
  color: #999;
  text-decoration: line-through;
  font-weight: 400;
  margin-left: 8px;
}

.discount-tag {
  display: inline-block;
  margin-left: 8px;
  padding: 2px 10px;
  border-radius: 62px;
  background: #ffebee;
  color: #e30613;
  font-size: 12px;
  font-weight: 500;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-state .icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.empty-state p {
  font-size: 16px;
  color: #666;
  margin-bottom: 20px;
}

/* ===== 分页 ===== */
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid #f0f0f0;
}

.page-btn {
  min-width: 38px;
  height: 38px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  background: #fff;
  color: #555;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.page-btn:hover:not(:disabled):not(.active) {
  background: #f5f5f5;
  border-color: #ccc;
}

.page-btn.active {
  background: #000;
  color: #fff;
  border-color: #000;
}

.page-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.page-nav {
  font-size: 18px;
}

.page-ellipsis {
  width: 38px;
  text-align: center;
  color: #999;
  font-size: 14px;
}

/* ===== 响应式 ===== */
@media (max-width: 768px) {
  .product-layout {
    flex-direction: column;
  }

  .filter-sidebar {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 300px;
    height: 100vh;
    z-index: 1001;
    border-radius: 0;
    overflow-y: auto;
    padding-top: 16px;
  }

  .filter-sidebar.open {
    display: block;
  }

  .btn-mobile-filter {
    display: inline-flex;
  }

  .btn-close-filter {
    display: block;
  }

  .filter-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 1000;
  }

  .product-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .page-title {
    font-size: 22px;
  }
}
</style>
