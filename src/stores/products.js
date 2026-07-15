import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useProductStore = defineStore('products', () => {
  const products = ref([
    {
      id: 1,
      name: '经典修身牛仔夹克',
      description:
        '采用优质纯棉丹宁面料，经典修身剪裁。复古做旧工艺，可翻领设计，前后工装口袋装饰。百搭不挑身材，适合春秋季节穿搭。',
      price: 599,
      originalPrice: 899,
      image: 'https://picsum.photos/seed/jacket/600/800',
      category: '上衣',
      sales: 2847,
      rating: 4.7,
    },
    {
      id: 2,
      name: '宽松抽绳运动长裤',
      description:
        '柔软亲肤针织面料，宽松直筒版型。腰部抽绳设计自由调节松紧，两侧斜插口袋。休闲运动两不误，打造慵懒街头风。',
      price: 259,
      originalPrice: 359,
      image: 'https://picsum.photos/seed/sweatpants/600/800',
      category: '下装',
      sales: 5632,
      rating: 4.5,
    },
    {
      id: 3,
      name: '纯棉圆领短袖 T 恤',
      description:
        '100% 精梳棉，柔软透气不起球。经典圆领设计，宽松版型。基础百搭款，多色可选，是衣橱必备单品。',
      price: 129,
      originalPrice: 199,
      image: 'https://picsum.photos/seed/tshirt/600/800',
      category: '上衣',
      sales: 12034,
      rating: 4.6,
    },
    {
      id: 4,
      name: '羊毛混纺长款大衣',
      description:
        '高端羊毛混纺面料，挺括有型。双排扣设计，大翻领修饰脸型。两侧插手袋实用保暖，内衬顺滑。秋冬通勤必备单品。',
      price: 1299,
      originalPrice: 1899,
      image: 'https://picsum.photos/seed/coat/600/800',
      category: '外套',
      sales: 1890,
      rating: 4.8,
    },
    {
      id: 5,
      name: '高腰直筒牛仔裤',
      description:
        '经典高腰直筒版型，修饰腿型显腿长。优质弹力牛仔面料，舒适不紧绷。经典五袋设计，前门襟拉链闭合。',
      price: 329,
      originalPrice: 459,
      image: 'https://picsum.photos/seed/jeans/600/800',
      category: '下装',
      sales: 8921,
      rating: 4.6,
    },
    {
      id: 6,
      name: '简约帆布单肩斜挎包',
      description:
        '加厚帆布面料，耐磨耐用。大容量主袋可放平板和随身物品，内置拉链暗袋。可调节肩带，肩背斜挎两用。',
      price: 199,
      originalPrice: 299,
      image: 'https://picsum.photos/seed/bag/600/800',
      category: '配饰',
      sales: 4321,
      rating: 4.4,
    },
    {
      id: 7,
      name: '轻量运动连帽夹克',
      description:
        '轻薄尼龙面料，防风防泼水。可收纳连帽设计，松紧袖口和下摆。多口袋设计，轻便易携带，春秋户外运动首选。',
      price: 459,
      originalPrice: 599,
      image: 'https://picsum.photos/seed/hooded-jacket/600/800',
      category: '外套',
      sales: 3456,
      rating: 4.5,
    },
    {
      id: 8,
      name: '复古格纹衬衫',
      description:
        '经典格纹图案，细纺棉面料柔软亲肤。胸前贴袋装饰，弧形下摆可塞入裤装。复古文艺风格，单穿或叠穿皆可。',
      price: 289,
      originalPrice: 389,
      image: 'https://picsum.photos/seed/shirt/600/800',
      category: '上衣',
      sales: 5678,
      rating: 4.3,
    },
    {
      id: 9,
      name: '真皮休闲运动鞋',
      description:
        '头层牛皮鞋面，质感出众。柔软记忆鞋垫，缓震中底。耐磨橡胶外底防滑抓地。简约百搭，日常通勤休闲皆宜。',
      price: 699,
      originalPrice: 999,
      image: 'https://picsum.photos/seed/sneakers/600/800',
      category: '鞋履',
      sales: 7654,
      rating: 4.7,
    },
    {
      id: 10,
      name: '针织冷感防晒披肩',
      description:
        '冰丝凉感面料，UPF50+ 防晒指数。宽松镂空针织纹理，透气不闷热。可作空调衫或防晒外披，轻便可折叠携带。',
      price: 159,
      originalPrice: 239,
      image: 'https://picsum.photos/seed/cardigan/600/800',
      category: '外套',
      sales: 6789,
      rating: 4.2,
    },
    {
      id: 11,
      name: '真丝方巾领巾装饰',
      description:
        '100% 桑蚕丝面料，柔滑细腻。经典印花图案，精致卷边工艺。多用途设计，可系颈间、包饰或头饰。',
      price: 189,
      originalPrice: 299,
      image: 'https://picsum.photos/seed/scarf/600/800',
      category: '配饰',
      sales: 2345,
      rating: 4.8,
    },
    {
      id: 12,
      name: '马丁靴 8 孔系带短靴',
      description:
        '头层牛皮鞋面，固特异工艺耐穿。经典 8 孔系带设计，侧拉链穿脱方便。加厚鞋底缓冲减震，增高显腿长。',
      price: 859,
      originalPrice: 1199,
      image: 'https://picsum.photos/seed/boots/600/800',
      category: '鞋履',
      sales: 4567,
      rating: 4.9,
    },
  ])

  const categories = ref(['全部', '上衣', '下装', '外套', '鞋履', '配饰'])

  const activeCategory = ref('全部')

  function getProductById(id) {
    return products.value.find((p) => p.id === Number(id))
  }

  function getFilteredProducts() {
    if (activeCategory.value === '全部') return products.value
    return products.value.filter((p) => p.category === activeCategory.value)
  }

  function setCategory(category) {
    activeCategory.value = category
  }

  return {
    products,
    categories,
    activeCategory,
    getProductById,
    getFilteredProducts,
    setCategory,
  }
})
