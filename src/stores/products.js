import { ref } from 'vue'
import { defineStore } from 'pinia'
import { productApi } from '../services/api'

export const useProductStore = defineStore('products', () => {
  const products = ref([])
  const loading = ref(false)
  const searchKeyword = ref('')

  const categories = ref(['全部', '上衣', '下装', '外套', '鞋履', '配饰'])
  const activeCategory = ref('全部')

  // 从 JSON 加载商品数据
  async function loadProducts() {
    if (products.value.length > 0) return
    loading.value = true
    try {
      products.value = await productApi.getAll()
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

    return filtered
  }

  function setCategory(category) {
    activeCategory.value = category
  }

  function setSearchKeyword(keyword) {
    searchKeyword.value = keyword
  }

  return {
    products,
    loading,
    categories,
    activeCategory,
    searchKeyword,
    loadProducts,
    getProductById,
    getFilteredProducts,
    setCategory,
    setSearchKeyword,
  }
})
