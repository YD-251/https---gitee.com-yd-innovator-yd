<template>
  <div class="sidebar">
    <div class="sidebar-title">微商城后台管理</div>
    <!-- Element Plus的菜单组件，绑定当前路由实现高亮 -->
    <el-menu 
      :default-active="$route.path" 
      router 
      class="sidebar-menu"
      background-color="#2e3b4e"
      text-color="#fff"
      active-text-color="#409eff"
    >
      <el-menu-item index="/home">
        <el-icon><House /></el-icon>
        <span slot="title">数据概览</span>
      </el-menu-item>
      <el-menu-item index="/category">
        <el-icon><Menu /></el-icon>
        <span slot="title">分类管理</span>
      </el-menu-item>
      <el-menu-item index="/goods">
        <el-icon><ShoppingCart /></el-icon>
        <span slot="title">商品管理</span>
      </el-menu-item>
      <el-menu-item index="/profile">
        <el-icon><User /></el-icon>
        <span slot="title">个人中心</span>
      </el-menu-item>
      <!-- 新增退出登录按钮 -->
      <el-menu-item index="/login" @click="logout">
        <el-icon><SwitchButton /></el-icon>
        <span slot="title">退出登录</span>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script setup>
// 引入Element Plus的图标（加了SwitchButton退出图标）
import { House, Menu, ShoppingCart, User, SwitchButton } from '@element-plus/icons-vue'
// 引入路由和提示组件（退出登录要用）
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()

// 退出登录函数
const logout = () => {
  // 清除本地的登录状态
  localStorage.removeItem('isLogin')
  ElMessage.success('退出成功！')
  // 跳回登录页
  router.push('/login')
}
</script>

<style scoped>
.sidebar {
  width: 200px; /* 侧边栏宽度 */
  height: 100%;
  background-color: #2e3b4e; /* 深色背景 */
}
.sidebar-title {
  color: #fff;
  font-size: 16px;
  text-align: center;
  padding: 20px 0;
  border-bottom: 1px solid #444;
}
.sidebar-menu {
  border-right: none; /* 去掉默认边框 */
}
/* 鼠标悬浮效果 */
:deep(.el-menu-item:hover) {
  background-color: #38465c !important;
}
</style>