import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { productApi } from '../services/api'

// 使用 Vite 的 glob 导入 assets/products 下的所有图片
const productImages = import.meta.glob('@/assets/products/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

// 根据文件名获取解析后的图片 URL
function getImageUrl(filename) {
  if (!filename) return ''
  const key = Object.keys(productImages).find((k) => k.endsWith('/' + filename))
  return key ? productImages[key] : ''
}

export const useProductStore = defineStore('products', () => {
  const products = ref([])
  const loading = ref(false)
  const searchKeyword = ref('')

  const categories = ref(['全部', '上衣', '下装', '外套', '鞋履', '配饰'])
  const activeCategory = ref('全部')

  // ===== 左侧筛选条件 =====
  const priceMin = ref('')
  const priceMax = ref('')
  const minRating = ref(0)
  const selectedSizes = ref([])
  const selectedColors = ref([])

  // 从所有商品中提取唯一尺码和颜色
  const allSizes = computed(() => {
    const set = new Set()
    products.value.forEach((p) => p.sizes?.forEach((s) => set.add(s)))
    return Array.from(set)
  })

  const allColors = computed(() => {
    const set = new Set()
    products.value.forEach((p) => p.colors?.forEach((c) => set.add(c)))
    return Array.from(set)
  })

  // 筛选结果数量
  const filteredCount = computed(() => getFilteredProducts().length)

  // ===== 方法 =====

  // 从 JSON 加载商品数据，并解析本地图片路径
  async function loadProducts() {
    if (products.value.length > 0) return
    loading.value = true
    try {
      const data = await productApi.getAll()
      products.value = data.map((p) => ({
        ...p,
        image: getImageUrl(p.image) || p.image,
        imageFile: p.image, // 保留原始文件名，供详情页缩略图使用
      }))
    } finally {
      loading.value = false
    }
  }

  function getProductById(id) {
    return products.value.find((p) => p.id === Number(id))
  }

  function getFilteredProducts() {
    let filtered = products.value

    // 按分类筛选
    if (activeCategory.value !== '全部') {
      filtered = filtered.filter((p) => p.category === activeCategory.value)
    }

    // 按搜索关键词筛选
    if (searchKeyword.value.trim()) {
      const keyword = searchKeyword.value.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(keyword) ||
          p.description.toLowerCase().includes(keyword) ||
          p.category.toLowerCase().includes(keyword),
      )
    }

    // 按价格区间筛选
    const min = Number(priceMin.value)
    const max = Number(priceMax.value)
    if (priceMin.value !== '' && !isNaN(min)) {
      filtered = filtered.filter((p) => p.price >= min)
    }
    if (priceMax.value !== '' && !isNaN(max)) {
      filtered = filtered.filter((p) => p.price <= max)
    }

    // 按最低评分筛选
    if (minRating.value > 0) {
      filtered = filtered.filter((p) => p.rating >= minRating.value)
    }

    // 按尺码筛选
    if (selectedSizes.value.length > 0) {
      filtered = filtered.filter((p) =>
        p.sizes?.some((s) => selectedSizes.value.includes(s)),
      )
    }

    // 按颜色筛选
    if (selectedColors.value.length > 0) {
      filtered = filtered.filter((p) =>
        p.colors?.some((c) => selectedColors.value.includes(c)),
      )
    }

    return filtered
  }

  function setCategory(category) {
    activeCategory.value = category
  }

  function setSearchKeyword(keyword) {
    searchKeyword.value = keyword
  }

  // ===== 筛选条件方法 =====
  function setPriceRange(min, max) {
    priceMin.value = min
    priceMax.value = max
  }

  function setMinRating(rating) {
    minRating.value = rating
  }

  function toggleSize(size) {
    const idx = selectedSizes.value.indexOf(size)
    if (idx > -1) {
      selectedSizes.value.splice(idx, 1)
    } else {
      selectedSizes.value.push(size)
    }
  }

  function toggleColor(color) {
    const idx = selectedColors.value.indexOf(color)
    if (idx > -1) {
      selectedColors.value.splice(idx, 1)
    } else {
      selectedColors.value.push(color)
    }
  }

  function resetFilters() {
    priceMin.value = ''
    priceMax.value = ''
    minRating.value = 0
    selectedSizes.value = []
    selectedColors.value = []
  }

  return {
    products,
    loading,
    categories,
    activeCategory,
    searchKeyword,
    priceMin,
    priceMax,
    minRating,
    selectedSizes,
    selectedColors,
    allSizes,
    allColors,
    filteredCount,
    loadProducts,
    getProductById,
    getFilteredProducts,
    setCategory,
    setSearchKeyword,
    setPriceRange,
    setMinRating,
    toggleSize,
    toggleColor,
    resetFilters,
  }
})
