# 🛍️ 闪购商城 (SHOP.CO) — 在线购物平台

**闪购商城**是一个基于 Vue 3 构建的前端在线购物单页应用（SPA），采用 Pinia 进行状态管理、Vue Router 进行路由控制，并使用模拟 JSON 数据模拟后端接口，适合用于学习 Vue 生态或作为电商前端项目的参考实现。

## 技术栈

| 技术            | 版本    | 用途               |
| --------------- | ------- | ------------------ |
| **Vue**         | ^3.5    | 前端框架           |
| **Pinia**       | ^3.0    | 状态管理           |
| **Vue Router**  | ^5.0    | 前端路由           |
| **Vite**        | ^8.0    | 构建工具           |
| **Prettier**    | 3.8     | 代码格式化         |
| **Node.js**     | ≥20.19  | 运行环境           |

## 功能特性

### 🏠 首页
- **英雄横幅** — 品牌宣传与快速入口
- **热卖商品** — 按销量排序展示 Top 4
- **新品推荐** — 展示最新上架商品
- **客户评价** — 轮播展示真实用户好评
- **品牌展示** — 合作伙伴 Logo 墙

### 👕 商品浏览
- **分类筛选** — 支持「全部 / 上衣 / 下装 / 外套 / 鞋履 / 配饰」分类切换
- **关键词搜索** — 按商品名称、描述、分类模糊匹配
- **商品卡片** — 展示商品图、名称、评分、价格及折扣信息

### 📄 商品详情
- 商品主图与多角度缩略图
- 颜色、尺码选择
- 规格参数展示（面料、版型、季节、风格等）
- 用户评价列表
- 相关商品推荐

### 🛒 购物车
- 添加 / 删除商品
- 数量增减（支持键盘输入）
- 实时计算合计金额与商品件数
- 数据自动持久化到 `localStorage`

### 👤 用户系统
- **登录 / 注册** — 模拟邮箱密码认证
- **个人中心** — 查看和编辑个人信息
- **订单历史** — 查看历史订单记录
- **退出登录**

### 📦 订单管理
- 结算下单（需登录 + 填写收货地址）
- 自动生成订单号与订单记录
- 订单数据模拟持久化

## 项目结构

```bash
src/
├── App.vue                    # 根组件（导航栏、页脚、公告栏）
├── main.js                    # 入口文件（注册 Pinia、Router）
├── assets/
│   ├── base.css               # 基础样式
│   └── main.css               # 全局样式（包豪斯设计风格）
├── components/                # 可复用组件
│   ├── HelloWorld.vue
│   ├── TheWelcome.vue
│   ├── WelcomeItem.vue
│   └── icons/                 # SVG 图标组件
├── data/                      # 模拟 JSON 数据
│   ├── products.json          # 商品数据
│   ├── users.json             # 用户数据
│   ├── orders.json            # 订单数据
│   └── reviews.json           # 评价数据
├── router/
│   └── index.js               # 路由配置
├── services/
│   └── api.js                 # 模拟 API（含延迟，模拟后端请求）
├── stores/                    # Pinia 状态仓库
│   ├── cart.js                # 购物车（含 localStorage 持久化）
│   ├── counter.js             # 计数器（示例）
│   ├── order.js               # 订单管理
│   ├── products.js            # 商品加载与筛选
│   └── user.js                # 用户认证与信息管理
└── views/                     # 页面视图
    ├── HomeView.vue           # 首页
    ├── ProductList.vue        # 商品列表
    ├── ProductDetail.vue      # 商品详情
    ├── CartView.vue           # 购物车
    ├── LoginView.vue          # 登录 / 注册
    ├── ProfileView.vue        # 个人中心
    └── AboutView.vue          # 关于页面
```

## 路由说明

| 路径               | 名称             | 页面         | 说明               |
| ------------------ | ---------------- | ------------ | ------------------ |
| `/`                | `home`           | 首页         | 品牌展示与商品推荐 |
| `/products`        | `products`       | 商品列表     | 分类筛选与搜索     |
| `/product/:id`     | `product-detail` | 商品详情     | 查看单个商品       |
| `/cart`            | `cart`           | 购物车       | 管理购物车商品     |
| `/login`           | `login`          | 登录 / 注册  | 支持 `redirect` 参数 |
| `/profile`         | `profile`        | 个人中心     | 个人信息与订单     |

## 快速开始

### 环境要求

- Node.js ≥ 20.19 或 ≥ 22.12
- npm（随 Node.js 一同安装）

### 安装与运行

```bash
# 1. 克隆项目
git clone <repository-url>
cd online-shopping

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev

# 4. 构建生产版本
npm run build

# 5. 预览构建结果
npm run preview
```

### 代码格式化

```bash
npm run format
```

## 设计风格

项目采用 **包豪斯（Bauhaus）** 设计理念，以简洁的几何线条、高对比度色彩（红、蓝、黄）和功能至上的原则构建 UI。

## 数据说明

所有数据均为 **前端模拟数据**，存放在 `src/data/` 目录下的 JSON 文件中。API 服务（`src/services/api.js`）模拟了 300~800ms 的网络延迟，以贴近真实后端请求体验。

- 商品数据包含 16 种商品，覆盖 6 个分类
- 用户数据预置了 3 个测试账号，可在 `users.json` 中查看
- 购物车数据通过 `localStorage` 持久化，刷新页面不丢失

## 许可证

本项目仅供学习参考，未指定开源许可证。

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```
