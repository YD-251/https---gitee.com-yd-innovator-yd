import { createRouter, createWebHistory } from 'vue-router'// 引入Element Plus的提示组件（路由守卫要用）
import { ElMessage } from 'element-plus'// 引入各个页面组件
import Layout from './components/Layout.vue'
import Login from './views/Login.vue'
import Home from './views/Home.vue'
import Category from './views/Category.vue'
import Goods from './views/Goods.vue'
import Profile from './views/Profile.vue'
import NotFound from './views/NotFound.vue'

// 定义路由规则
const routes = [
  { path: '/', redirect: '/login' }, 
  { path: '/login', component: Login }, // 登录页（无导航栏）
  {
    path: '/admin',
    component: Layout, // 管理页面布局（有导航栏）
    children: [
      { path: '', redirect: 'home' },
      { path: 'home', component: Home }, // 数据概览页
      { path: 'category', component: Category }, // 分类管理页
      { path: 'goods', component: Goods }, // 商品管理页
      { path: 'profile', component: Profile }, // 个人中心页
    ]
  },
  { path: '/:pathMatch(.*)*', component: NotFound } // 404页面
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(), // 使用HTML5的历史模式
  routes // 注入路由规则
})

// 路由守卫：未登录不能访问后台页面
router.beforeEach((to, from, next) => {
  console.log('路由守卫:', '从', from.path, '跳转到', to.path)
  
  // 获取本地的登录状态
  const isLogin = localStorage.getItem('isLogin')
  console.log('登录状态:', isLogin)
  
  // 如果访问的不是登录页，且没有登录，强制跳回登录页
  if (to.path !== '/login' && !isLogin) {
    console.log('未登录，跳转到登录页')
    ElMessage.warning('请先登录！')
    next('/login')
  } else {
    // 已登录或访问的是登录页，正常放行
    console.log('允许访问')
    next()
  }
})

// 导出路由实例，供main.js使用
export default router