<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import { reviewApi } from '../services/api'

// 解析本地商品图片
const productImages = import.meta.glob('@/assets/products/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

function getImageUrl(filename) {
  if (!filename) return ''
  const key = Object.keys(productImages).find((k) => k.endsWith('/' + filename))
  return key ? productImages[key] : ''
}

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const cartStore = useCartStore()

const product = computed(() => productStore.getProductById(route.params.id))
const added = computed(() => cartStore.items.some((item) => item.id === product.value?.id))

const activeTab = ref('description')
const selectedColor = ref(0)
const selectedSize = ref(1)
const quantity = ref(1)
const reviews = ref([])

// 加载评价数据
async function loadReviews(productId) {
  reviews.value = await reviewApi.getByProductId(productId)
}

// 当商品 ID 变化时重新加载评价
watch(
  () => route.params.id,
  (newId) => {
    if (newId) {
      loadReviews(newId)
      selectedColor.value = 0
      selectedSize.value = 1
      quantity.value = 1
      activeTab.value = 'description'
    }
  },
)

onMounted(() => {
  productStore.loadProducts().then(() => {
    if (route.params.id) {
      loadReviews(route.params.id)
    }
  })
})

const relatedProducts = computed(() => {
  if (!product.value) return []
  return productStore.products
    .filter((p) => p.category === product.value.category && p.id !== product.value.id)
    .slice(0, 4)
})

const thumbnails = computed(() => {
  if (!product.value) return []
  const baseFile = product.value.imageFile || 'image1.png'
  const dotIndex = baseFile.lastIndexOf('.')
  const name = dotIndex > -1 ? baseFile.substring(0, dotIndex) : baseFile.replace(/\..+$/, '')
  const ext = dotIndex > -1 ? baseFile.substring(dotIndex) : '.png'
  return [
    product.value.image,
    getImageUrl(`${name}-2${ext}`) || product.value.image,
    getImageUrl(`${name}-3${ext}`) || product.value.image,
    getImageUrl(`${name}-4${ext}`) || product.value.image,
  ]
})

// 使用商品数据中的规格
const specs = computed(() => {
  return (
    product.value?.specs || [
      { label: '面料', value: '100% 精梳棉' },
      { label: '版型', value: '标准剪裁' },
      { label: '季节', value: '四季通用' },
      { label: '风格', value: '休闲 / 通勤' },
      { label: '产地', value: '中国 广州' },
      { label: '保养', value: '30°C 以下机洗' },
    ]
  )
})

// 使用商品数据中的颜色
const colors = computed(() => product.value?.colors || ['黑色', '白色', '棕色', '绿色'])
const colorHexMap = {
  黑色: '#000',
  白色: '#fff',
  棕色: '#8b4513',
  绿色: '#2e8b57',
  蓝色: '#1e90ff',
  灰色: '#808080',
  深蓝: '#00008b',
  浅蓝: '#87ceeb',
  驼色: '#c19a6b',
  深灰: '#404040',
  米白: '#f5f5dc',
  军绿: '#556b2f',
  藏青: '#003153',
  红格纹: '#c0392b',
  蓝格纹: '#2980b9',
  绿格纹: '#27ae60',
  米色: '#d2b48c',
  浅粉: '#ffb6c1',
  经典印花: '#e74c3c',
  蓝白条纹: '#3498db',
  复古碎花: '#e67e22',
}

// 使用商品数据中的尺寸
const sizes = computed(() => product.value?.sizes || ['S', 'M', 'L', 'XL'])

const mainImage = ref('')

function setMainImage(img) {
  mainImage.value = img
}

function addToCart() {
  if (product.value) {
    cartStore.addItem(product.value)
  }
}

function goToCart() {
  router.push('/cart')
}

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
  <div v-if="product" class="detail-page">
    <div class="container">
      <!-- Breadcrumb -->
      <div class="breadcrumb">
        <span @click="router.push('/')">首页</span>
        <span class="sep">/</span>
        <span @click="router.push('/products')">商品列表</span>
        <span class="sep">/</span>
        <span class="current">{{ product.name }}</span>
      </div>

      <!-- === Product Top === -->
      <div class="detail-top">
        <!-- Left: Gallery -->
        <div class="detail-gallery">
          <div class="gallery-main">
            <img :src="mainImage || product.image" :alt="product.name" />
          </div>
          <div class="gallery-thumbs">
            <img
              v-for="(thumb, i) in thumbnails"
              :key="i"
              :src="thumb"
              :class="['thumb', { active: (mainImage || product.image) === thumb }]"
              @click="setMainImage(thumb)"
            />
          </div>
        </div>

        <!-- Right: Info -->
        <div class="detail-info">
          <h1 class="detail-name">{{ product.name }}</h1>

          <div class="detail-rating">
            <span class="stars">{{ stars(product.rating) }}</span>
            <span class="rating-num">{{ product.rating }}/5</span>
            <span class="rating-sold">已售 {{ product.sales }} 件</span>
          </div>

          <div class="detail-price">
            <span class="current-price">¥{{ product.price }}</span>
            <span class="original-price">¥{{ product.originalPrice }}</span>
            <span class="discount-tag">
              -{{ Math.round((1 - product.price / product.originalPrice) * 100) }}%
            </span>
          </div>

          <p class="detail-desc">{{ product.description }}</p>

          <!-- Color -->
          <div class="detail-selector">
            <span class="selector-label">颜色</span>
            <div class="selector-options">
              <span
                v-for="(c, i) in colors"
                :key="i"
                :class="['color-swatch', { active: selectedColor === i }]"
                @click="selectedColor = i"
              >
                <span class="swatch-dot" :style="{ background: colorHexMap[c] || '#ccc' }"></span>
                {{ c }}
              </span>
            </div>
          </div>

          <!-- Size -->
          <div class="detail-selector">
            <span class="selector-label">尺寸</span>
            <div class="selector-options">
              <span
                v-for="(s, i) in sizes"
                :key="i"
                :class="['size-pill', { active: selectedSize === i }]"
                @click="selectedSize = i"
                >{{ s }}</span
              >
            </div>
          </div>

          <!-- Quantity + Add to Cart -->
          <div class="detail-bottom">
            <div class="qty-control">
              <button @click="quantity > 1 && quantity--">−</button>
              <span>{{ quantity }}</span>
              <button @click="quantity++">+</button>
            </div>

            <div class="detail-actions">
              <button v-if="!added" class="btn btn-primary btn-cart" @click="addToCart">
                加入购物车
              </button>
              <button v-else class="btn btn-cart in-cart" @click="goToCart">
                ✓ 已添加 — 去结算
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- === Tabs Section === -->
      <div class="detail-tabs">
        <div class="tabs-header">
          <button
            v-for="tab in [
              { key: 'description', label: '商品描述' },
              { key: 'reviews', label: '用户评价' },
              { key: 'shipping', label: '配送说明' },
            ]"
            :key="tab.key"
            :class="['tab-btn', { active: activeTab === tab.key }]"
            @click="activeTab = tab.key"
          >
            {{ tab.label }}
          </button>
        </div>

        <div class="tabs-content">
          <!-- Tab: Description -->
          <div v-if="activeTab === 'description'" class="tab-panel">
            <p class="desc-text">{{ product.description }}</p>
            <table class="spec-table">
              <tr v-for="spec in specs" :key="spec.label">
                <td class="spec-label">{{ spec.label }}</td>
                <td class="spec-value">{{ spec.value }}</td>
              </tr>
            </table>
          </div>

          <!-- Tab: Reviews -->
          <div v-if="activeTab === 'reviews'" class="tab-panel">
            <div v-if="reviews.length === 0" class="empty-reviews">
              <p>暂无评价</p>
            </div>
            <div v-else v-for="(r, i) in reviews" :key="i" class="review-item">
              <div class="review-head">
                <img v-if="r.avatar" :src="r.avatar" :alt="r.name" class="review-avatar" />
                <strong>{{ r.name }}</strong>
                <span class="review-stars">{{ stars(r.rating) }}</span>
                <span class="review-date">{{ r.date }}</span>
              </div>
              <p>{{ r.text }}</p>
            </div>
          </div>

          <!-- Tab: Shipping -->
          <div v-if="activeTab === 'shipping'" class="tab-panel">
            <div class="shipping-info">
              <div class="ship-row">
                <span class="ship-icon">🚚</span>
                <div>
                  <strong>快递配送</strong>
                  <p>满 199 元包邮，预计 3-5 个工作日送达</p>
                </div>
              </div>
              <div class="ship-row">
                <span class="ship-icon">🔄</span>
                <div>
                  <strong>退换货政策</strong>
                  <p>签收后 7 天内无理由退换（不影响二次销售）</p>
                </div>
              </div>
              <div class="ship-row">
                <span class="ship-icon">💳</span>
                <div>
                  <strong>支付方式</strong>
                  <p>支持微信支付、支付宝、银行卡</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- === Related Products === -->
      <div v-if="relatedProducts.length" class="related-section">
        <h2 class="related-title">相关推荐</h2>
        <div class="related-grid">
          <div
            v-for="item in relatedProducts"
            :key="item.id"
            class="product-card"
            @click="goToProduct(item.id)"
          >
            <img :src="item.image" :alt="item.name" class="product-card-img" />
            <div class="product-card-body">
              <div class="product-card-name">{{ item.name }}</div>
              <div class="product-card-price">
                ¥{{ item.price }}
                <span class="original">¥{{ item.originalPrice }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="empty-state">
    <div class="icon">🔍</div>
    <p>商品不存在</p>
    <button class="btn btn-outline" @click="router.push('/products')" style="margin-top: 16px">
      返回商品列表
    </button>
  </div>
</template>

<style scoped>
/* ===== Breadcrumb ===== */
.breadcrumb {
  padding: 20px 0;
  font-size: 13px;
  color: #999;
}
.breadcrumb span {
  cursor: pointer;
}
.breadcrumb span:hover {
  color: #000;
}
.breadcrumb .sep {
  margin: 0 8px;
  cursor: default;
}
.breadcrumb .current {
  color: #333;
  cursor: default;
}

/* ===== Top Layout ===== */
.detail-top {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  margin-bottom: 60px;
}

/* ===== Gallery ===== */
.gallery-main {
  background: #f2f0f1;
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 12px;
}
.gallery-main img {
  width: 100%;
  aspect-ratio: 3/4;
  object-fit: cover;
  display: block;
}
.gallery-thumbs {
  display: flex;
  gap: 10px;
}
.gallery-thumbs .thumb {
  width: 72px;
  height: 72px;
  border-radius: 10px;
  object-fit: cover;
  cursor: pointer;
  border: 2px solid transparent;
  transition: border-color 0.2s;
  background: #f2f0f1;
}
.gallery-thumbs .thumb.active,
.gallery-thumbs .thumb:hover {
  border-color: #000;
}

/* ===== Info ===== */
.detail-name {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 12px;
  line-height: 1.3;
}
.detail-rating {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}
.stars {
  color: #ffc633;
  font-size: 16px;
  letter-spacing: 1px;
}
.rating-num {
  font-size: 13px;
  color: #666;
  font-weight: 500;
}
.rating-sold {
  font-size: 12px;
  color: #999;
  margin-left: auto;
}

.detail-price {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 20px;
  padding: 16px 20px;
  background: #f5f5f5;
  border-radius: 12px;
}
.current-price {
  font-size: 32px;
  font-weight: 800;
}
.original-price {
  font-size: 16px;
  color: #999;
  text-decoration: line-through;
}
.discount-tag {
  display: inline-block;
  background: #ffebeb;
  color: #ff3333;
  font-size: 12px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 62px;
}

.detail-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.7;
  margin-bottom: 28px;
}

/* ===== Selectors ===== */
.detail-selector {
  margin-bottom: 20px;
}
.selector-label {
  display: block;
  font-size: 13px;
  color: #666;
  font-weight: 500;
  margin-bottom: 10px;
}
.selector-options {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.color-swatch {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 62px;
  background: #f0f0f0;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}
.color-swatch.active {
  background: #000;
  color: #fff;
}
.swatch-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  display: inline-block;
  border: 1px solid rgba(0, 0, 0, 0.1);
}
.size-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  height: 38px;
  padding: 0 18px;
  border-radius: 62px;
  background: #f0f0f0;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}
.size-pill.active {
  background: #000;
  color: #fff;
}

/* ===== Bottom Row ===== */
.detail-bottom {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid #f0f0f0;
}
.qty-control {
  display: flex;
  align-items: center;
  background: #f0f0f0;
  border-radius: 62px;
  overflow: hidden;
  flex-shrink: 0;
}
.qty-control button {
  width: 44px;
  height: 44px;
  background: transparent;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000;
  transition: background 0.2s;
}
.qty-control button:hover {
  background: #e0e0e0;
}
.qty-control span {
  width: 40px;
  text-align: center;
  font-size: 15px;
  font-weight: 600;
}
.detail-actions {
  flex: 1;
}
.btn-cart {
  width: 100%;
  padding: 14px;
  font-size: 15px;
  border-radius: 62px;
}
.btn-cart.in-cart {
  background: #27ae60;
  color: #fff;
}
.btn-cart.in-cart:hover {
  background: #219a52;
}

/* ===== Tabs ===== */
.detail-tabs {
  margin-bottom: 60px;
}
.tabs-header {
  display: flex;
  gap: 0;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 28px;
}
.tab-btn {
  padding: 14px 32px;
  font-size: 15px;
  font-weight: 500;
  background: transparent;
  color: #999;
  border-bottom: 2px solid transparent;
  transition: all 0.2s;
}
.tab-btn.active {
  color: #000;
  border-bottom-color: #000;
}
.tab-btn:hover {
  color: #000;
}
.tab-panel {
  padding: 4px 0;
}

.desc-text {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
  margin-bottom: 28px;
}

/* Spec Table */
.spec-table {
  width: 100%;
  border-collapse: collapse;
  max-width: 500px;
}
.spec-table tr {
  border-bottom: 1px solid #f0f0f0;
}
.spec-table td {
  padding: 12px 16px;
  font-size: 14px;
}
.spec-label {
  color: #999;
  font-weight: 500;
  width: 100px;
}
.spec-value {
  color: #333;
}

/* Reviews Tab */
.review-item {
  padding: 20px 0;
  border-bottom: 1px solid #f0f0f0;
}
.review-item:last-child {
  border-bottom: none;
}
.review-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}
.review-head strong {
  font-size: 14px;
}
.review-stars {
  color: #ffc633;
  font-size: 13px;
}
.review-date {
  font-size: 12px;
  color: #999;
  margin-left: auto;
}
.review-item p {
  font-size: 13px;
  color: #666;
  line-height: 1.6;
}

/* Shipping Tab */
.shipping-info {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.ship-row {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}
.ship-icon {
  font-size: 24px;
  flex-shrink: 0;
}
.ship-row strong {
  font-size: 14px;
  display: block;
  margin-bottom: 2px;
}
.ship-row p {
  font-size: 13px;
  color: #666;
}

/* ===== Related ===== */
.related-section {
  margin-bottom: 60px;
}
.related-title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 24px;
}
.related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}
.related-grid .product-card-img {
  width: 100%;
  aspect-ratio: 3/4;
  object-fit: cover;
  border-radius: 12px;
  background: #f2f0f1;
}
.related-grid .product-card-body {
  padding: 10px 0 0;
}
.related-grid .product-card-name {
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 4px;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.related-grid .product-card-price {
  font-size: 15px;
  font-weight: 700;
}
.related-grid .original {
  font-size: 12px;
  color: #999;
  text-decoration: line-through;
  margin-left: 6px;
  font-weight: 400;
}

/* ===== Responsive ===== */
@media (max-width: 768px) {
  .detail-top {
    grid-template-columns: 1fr;
    gap: 28px;
  }
  .detail-name {
    font-size: 22px;
  }
  .current-price {
    font-size: 26px;
  }
  .tabs-header {
    overflow-x: auto;
  }
  .tab-btn {
    padding: 12px 20px;
    white-space: nowrap;
  }
}
</style>
