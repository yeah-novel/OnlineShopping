<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'
import StyleCollage from '../components/StyleCollage.vue'

const router = useRouter()
const productStore = useProductStore()

// 确保数据已加载
onMounted(() => {
  productStore.loadProducts()
})

const hotProducts = computed(() => {
  return [...productStore.products].sort((a, b) => b.sales - a.sales).slice(0, 4)
})

const newProducts = computed(() => {
  return [...productStore.products].slice(0, 4)
})

const reviews = [
  {
    name: 'Sarah M.',
    rating: 5,
    text: '我非常喜欢这些衣服！品质超出预期，款式也很时尚。配送速度超快，两天就到了！',
  },
  {
    name: 'Alex K.',
    rating: 5,
    text: '找到适合自己风格的衣物从未如此简单。选择丰富，品质一流，强烈推荐！',
  },
  {
    name: 'James L.',
    rating: 4,
    text: '商品品质不错，退换货服务也很方便。已经推荐给朋友们了。',
  },
  {
    name: 'Emily R.',
    rating: 5,
    text: '购物体验太棒了！从浏览到下单都非常顺畅。衣物质感很好，会继续回购。',
  },
]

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
  <div>
    <!-- Hero Section -->
    <section class="hero">
      <div class="container hero-layout">
        <div class="hero-text">
          <h1 class="hero-title">找到属于你的<br />潮流风格</h1>
          <p class="hero-desc">
            浏览我们精心挑选的多样服饰系列——从经典单品到最新潮流， 发现表达真实自我的完美穿搭。
          </p>
          <button class="btn btn-primary btn-lg hero-btn" @click="router.push('/products')">
            立即选购
          </button>

          <div class="hero-stats">
            <div class="stat-item">
              <span class="stat-num">200+</span>
              <span class="stat-label">国际品牌</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-num">2,000+</span>
              <span class="stat-label">优质商品</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-num">30,000+</span>
              <span class="stat-label">满意顾客</span>
            </div>
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-image-wrapper">
            <div class="hero-image-bg"></div>
            <img
              src="/src/assets/home_icon.png"
              alt="Fashion"
              class="hero-image"
            />
          </div>
          <!-- Decorative stars -->
          <span class="deco-star deco-star-1">⭐</span>
          <span class="deco-star deco-star-2">⭐</span>
        </div>
      </div>
    </section>

    <!-- Brand Strip -->
    <section class="brand-strip">
      <div class="brand-strip-inner">
        <span>VERSACE</span>
        <span>ZARA</span>
        <span>GUCCI</span>
        <span>PRADA</span>
        <span>Calvin Klein</span>
      </div>
    </section>

    <!-- New Arrivals -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">新品上市</h2>
        </div>
        <div class="product-grid">
          <div
            v-for="product in newProducts"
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
      </div>
    </section>


    <!-- Style Collage / Outfit Inspirations -->
    <StyleCollage />
    
    <!-- Top Selling -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">热销爆款</h2>
          <button class="btn btn-outline" @click="router.push('/products')">查看全部</button>
        </div>
        <div class="product-grid">
          <div
            v-for="product in hotProducts"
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
      </div>
    </section>

    <!-- Browse by Dress Style -->
    <!-- <section class="section dress-style-section">
      <div class="container">
        <h2 class="section-title" style="text-align: center; margin-bottom: 32px">按风格选购</h2>
        <div class="style-grid">
          <div class="style-card style-card-lg" @click="router.push('/products')">
            <img src="https://picsum.photos/seed/casual/400/500" alt="休闲" />
            <span class="style-label">休闲</span>
          </div>
          <div class="style-card style-card-sm" @click="router.push('/products')">
            <img src="https://picsum.photos/seed/formal/400/300" alt="正装" />
            <span class="style-label">正装</span>
          </div>
          <div class="style-card style-card-sm" @click="router.push('/products')">
            <img src="https://picsum.photos/seed/party/400/300" alt="派对" />
            <span class="style-label">派对</span>
          </div>
          <div class="style-card style-card-lg" @click="router.push('/products')">
            <img src="https://picsum.photos/seed/gym/400/500" alt="运动" />
            <span class="style-label">运动</span>
          </div>
        </div>
      </div>
    </section> -->


    <!-- Happy Customers -->
    <section class="section reviews-section">
      <div class="container">
        <h2 class="section-title" style="margin-bottom: 32px">我们的客户评价</h2>
        <div class="reviews-grid">
          <div class="review-card" v-for="(review, i) in reviews" :key="i">
            <div class="review-stars">
              {{ '★'.repeat(review.rating) }}{{ '☆'.repeat(5 - review.rating) }}
            </div>
            <div class="review-author">
              <strong>{{ review.name }}</strong>
              <span class="verified">✓ 已认证</span>
            </div>
            <p class="review-text">"{{ review.text }}"</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="newsletter-section">
      <div class="container newsletter-container">
        <h2 class="newsletter-title">订阅我们的最新优惠</h2>
        <div class="newsletter-form">
          <input type="email" placeholder="输入您的邮箱地址" class="newsletter-input" />
          <button class="btn btn-primary newsletter-btn">订阅</button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ===== Hero ===== */
.hero {
  background: var(--bauhaus-light-gray);
  padding: 0;
  overflow: hidden;
}

.hero-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  min-height: 600px;
  align-items: center;
}

.hero-text {
  padding: 80px 0;
}

.hero-title {
  font-size: 56px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -1.5px;
  margin-bottom: 24px;
  color: var(--primary-color);
}

.hero-desc {
  font-size: 16px;
  color: var(--bauhaus-gray);
  line-height: 1.6;
  margin-bottom: 32px;
  max-width: 480px;
}

.hero-btn {
  margin-bottom: 48px;
}

.hero-stats {
  display: flex;
  align-items: center;
  gap: 32px;
}

.stat-item {
  display: flex;
  flex-direction: column;
}

.stat-num {
  font-size: 32px;
  font-weight: 800;
  line-height: 1.2;
}

.stat-label {
  font-size: 13px;
  color: #666;
  margin-top: 2px;
}

.stat-divider {
  width: 1px;
  height: 52px;
  background: #ccc;
}

/* Hero Visual */
.hero-visual {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  padding: 40px 0;
}

.hero-image-wrapper {
  position: relative;
}

.hero-image-bg {
  position: absolute;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, rgba(0, 0, 0, 0.03) 0%, transparent 70%);
  border-radius: 50%;
  top: 0;
  left: 0;
}

.hero-image {
  width: 100%;
  max-width: 500px;
  height: auto;
  object-fit: contain;
  position: relative;
  z-index: 1;
  border-radius: 16px;
}

.deco-star {
  position: absolute;
  font-size: 36px;
  animation: float 3s ease-in-out infinite;
}

.deco-star-1 {
  top: 15%;
  right: 10%;
  animation-delay: 0s;
}

.deco-star-2 {
  bottom: 20%;
  left: 5%;
  animation-delay: 1.5s;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-12px);
  }
}

/* ===== Brand Strip ===== */
.brand-strip {
  background: #000;
  padding: 36px 0;
  overflow: hidden;
}

.brand-strip-inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  gap: 40px;
  flex-wrap: wrap;
}

.brand-strip-inner span {
  color: #fff;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 2px;
  opacity: 0.9;
  white-space: nowrap;
}

/* ===== Responsive ===== */
@media (max-width: 900px) {
  .hero-layout {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .hero-text {
    padding: 48px 0 0;
    text-align: center;
  }

  .hero-title {
    font-size: 36px;
  }

  .hero-desc {
    margin: 0 auto 32px;
  }

  .hero-stats {
    justify-content: center;
  }

  .hero-visual {
    padding: 20px 0 40px;
  }

  .hero-image {
    max-width: 350px;
  }
}

/* ===== Dress Style Grid ===== */
.dress-style-section {
  background: #f2f0f1;
  border-radius: 32px;
  margin: 0 20px;
  padding: 48px 0;
}

.style-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.style-card {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s;
}

.style-card:hover {
  transform: scale(1.02);
}

.style-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.style-card-lg {
  aspect-ratio: 3/4;
}

.style-card-sm {
  aspect-ratio: 4/3;
}

.style-label {
  position: absolute;
  top: 16px;
  left: 20px;
  font-size: 24px;
  font-weight: 700;
  color: #000;
  text-shadow: 0 1px 4px rgba(255, 255, 255, 0.6);
}

/* ===== Customer Reviews ===== */
.reviews-section {
  padding: 48px 0;
}

.reviews-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.review-card {
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 16px;
  padding: 24px;
  transition: box-shadow 0.2s;
}

.review-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
}

.review-stars {
  color: #ffc633;
  font-size: 18px;
  letter-spacing: 2px;
  margin-bottom: 12px;
}

.review-author {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.review-author strong {
  font-size: 15px;
}

.verified {
  font-size: 12px;
  color: #27ae60;
  font-weight: 500;
}

.review-text {
  font-size: 13px;
  color: #666;
  line-height: 1.6;
}

/* ===== Newsletter ===== */
.newsletter-section {
  padding: 0 20px 48px;
}

.newsletter-container {
  background: #000;
  border-radius: 24px;
  padding: 40px 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.newsletter-title {
  font-size: 36px;
  font-weight: 700;
  color: #fff;
  line-height: 1.2;
  max-width: 480px;
  flex-shrink: 0;
}

.newsletter-form {
  display: flex;
  gap: 12px;
  flex-shrink: 0;
  width: 100%;
  max-width: 420px;
}

.newsletter-input {
  flex: 1;
  padding: 12px 20px;
  border-radius: 62px;
  border: none;
  font-size: 14px;
  outline: none;
  background: #fff;
}

.newsletter-btn {
  padding: 12px 32px;
  background: #fff;
  color: #000;
  border-radius: 62px;
  font-weight: 600;
  white-space: nowrap;
}

.newsletter-btn:hover {
  background: #f0f0f0;
}

@media (max-width: 768px) {
  .style-grid {
    grid-template-columns: 1fr;
  }

  .newsletter-container {
    flex-direction: column;
    text-align: center;
    padding: 32px 24px;
  }

  .newsletter-title {
    font-size: 28px;
  }

  .newsletter-form {
    flex-direction: column;
  }

  .dress-style-section {
    margin: 0 12px;
    border-radius: 20px;
  }
}
</style>
