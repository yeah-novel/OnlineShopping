import productsData from '../data/products.json'
import usersData from '../data/users.json'
import ordersData from '../data/orders.json'
import reviewsData from '../data/reviews.json'

// 模拟网络延迟
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))

// 商品相关 API
export const productApi = {
  // 获取所有商品
  async getAll() {
    await delay()
    return [...productsData]
  },

  // 根据 ID 获取商品
  async getById(id) {
    await delay()
    const product = productsData.find((p) => p.id === Number(id))
    if (!product) throw new Error('商品不存在')
    return { ...product }
  },

  // 根据分类获取商品
  async getByCategory(category) {
    await delay()
    if (category === '全部') return [...productsData]
    return productsData.filter((p) => p.category === category)
  },

  // 搜索商品
  async search(keyword) {
    await delay()
    const lowerKeyword = keyword.toLowerCase()
    return productsData.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerKeyword) ||
        p.description.toLowerCase().includes(lowerKeyword) ||
        p.category.toLowerCase().includes(lowerKeyword),
    )
  },

  // 获取热销商品
  async getHot(limit = 4) {
    await delay()
    return [...productsData].sort((a, b) => b.sales - a.sales).slice(0, limit)
  },

  // 获取新品
  async getNew(limit = 4) {
    await delay()
    return [...productsData].slice(0, limit)
  },

  // 获取相关商品
  async getRelated(productId, limit = 4) {
    await delay()
    const product = productsData.find((p) => p.id === Number(productId))
    if (!product) return []
    return productsData
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, limit)
  },
}

// 用户相关 API
export const userApi = {
  // 登录
  async login(email, password) {
    await delay(500)
    const user = usersData.find((u) => u.email === email && u.password === password)
    if (!user) throw new Error('邮箱或密码错误')
    const { password: _, ...userWithoutPassword } = user
    return userWithoutPassword
  },

  // 注册
  async register(name, email, password) {
    await delay(500)
    const exists = usersData.find((u) => u.email === email)
    if (exists) throw new Error('该邮箱已被注册')

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      phone: '',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      createdAt: new Date().toISOString().slice(0, 10),
    }

    // 注意：这里只是模拟，实际应该持久化到后端
    usersData.push(newUser)

    const { password: _, ...userWithoutPassword } = newUser
    return userWithoutPassword
  },

  // 获取用户信息
  async getProfile(userId) {
    await delay()
    const user = usersData.find((u) => u.id === userId)
    if (!user) throw new Error('用户不存在')
    const { password: _, ...userWithoutPassword } = user
    return userWithoutPassword
  },

  // 更新用户信息
  async updateProfile(userId, data) {
    await delay()
    const user = usersData.find((u) => u.id === userId)
    if (!user) throw new Error('用户不存在')

    Object.assign(user, data)
    const { password: _, ...userWithoutPassword } = user
    return userWithoutPassword
  },
}

// 订单相关 API
export const orderApi = {
  // 获取用户订单
  async getByUserId(userId) {
    await delay()
    return ordersData.filter((o) => o.userId === userId)
  },

  // 创建订单
  async create(orderData) {
    await delay(800)
    const newOrder = {
      id: `ORD-${Date.now()}`,
      userId: orderData.userId,
      date: new Date().toISOString().slice(0, 10),
      status: '待发货',
      items: orderData.items,
      total: orderData.total,
      address: orderData.address,
    }

    ordersData.push(newOrder)
    return newOrder
  },

  // 获取订单详情
  async getById(orderId) {
    await delay()
    const order = ordersData.find((o) => o.id === orderId)
    if (!order) throw new Error('订单不存在')
    return order
  },
}

// 评价相关 API
export const reviewApi = {
  // 获取商品评价
  async getByProductId(productId) {
    await delay()
    return reviewsData[productId] || []
  },

  // 添加评价
  async create(productId, reviewData) {
    await delay()
    const newReview = {
      id: Date.now(),
      name: reviewData.name,
      rating: reviewData.rating,
      text: reviewData.text,
      date: new Date().toISOString().slice(0, 10),
      avatar: reviewData.avatar,
    }

    if (!reviewsData[productId]) {
      reviewsData[productId] = []
    }
    reviewsData[productId].unshift(newReview)

    return newReview
  },
}
