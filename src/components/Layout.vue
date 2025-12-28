<template>
  <div class="admin-container">
    <!-- 侧边栏 -->
    <div class="sidebar">
      <div class="menu-item" @click="$router.push('/admin/home')">首页</div>
      <div class="menu-item" @click="$router.push('/admin/category')">分类管理</div>
      <div class="menu-item" @click="$router.push('/admin/goods')">商品管理</div>
      <div class="menu-item" @click="$router.push('/admin/profile')">个人中心</div>
    </div>
    
    <!-- 主内容区 -->
    <!-- 顶部导航 -->
    <div class="header">
      <div style="color: #FFD700;">微商城后台管理系统</div>
      <div class="tuichu" @click="logout" style="cursor: pointer">退出登录</div>
    </div>
    
    <div class="main-content">
      <!-- 路由视图 -->
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

// 退出登录逻辑
const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('isLogin')
  router.push('/login')
}
</script>

<style scoped>
.tuichu {
  left: 1400px;
  position: absolute;
}
</style>

<style>
@import "../style.css";
</style>