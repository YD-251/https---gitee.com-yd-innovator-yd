<template>
  <div class="login-container">
    <div class="login-box">
      <h2 class="login-title">微商城后台管理系统</h2>
      <!-- 登录表单 -->
      <el-form :model="loginForm" label-width="80px" class="login-form">
        <el-form-item label="用户名">
          <el-input v-model="loginForm.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="loginForm.password" type="password" placeholder="请输入密码" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleLogin" class="login-btn">登录</el-button>
          <el-button @click="handleReset" class="reset-btn">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router' // 引入路由跳转方法
import { ElMessage } from 'element-plus' // 引入提示组件

// 创建路由实例
const router = useRouter()

// 登录表单数据
const loginForm = reactive({
  username: '', // 用户名
  password: ''  // 密码
})

// 登录按钮点击事件（加了密码验证）
const handleLogin = () => {
  console.log('登录按钮被点击')
  console.log('用户名:', loginForm.username)
  console.log('密码:', loginForm.password)
  
  // 简单非空验证
  if (!loginForm.username) {
    ElMessage.warning('请输入用户名！')
    return
  }
  if (!loginForm.password) {
    ElMessage.warning('请输入密码！')
    return
  }
  // 固定密码验证（密码只能是123456）
  if (loginForm.password !== '123456') {
    ElMessage.error('密码错误！')
    return
  }
  // 验证通过，保存登录状态并跳转到首页
  console.log('登录验证通过')
  ElMessage.success('登录成功！')
  localStorage.setItem('isLogin', 'true')
  console.log('准备跳转到 /admin/home')
  router.push('/admin/home')
}

// 重置按钮点击事件
const handleReset = () => {
  // 清空表单
  loginForm.username = ''
  loginForm.password = ''
  ElMessage.info('表单已重置')
}
</script>

<style scoped>
/* 登录页整体样式 */
.login-container {
  width: 100%;
  height: 100vh;
  background-color: #f5f5f5;
  display: flex;
  justify-content: center;
  align-items: center;
}
/* 登录框样式 */
.login-box {
  width: 400px;
  padding: 30px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}
/* 登录标题 */
.login-title {
  text-align: center;
  margin-bottom: 20px;
  color: #409eff;
}
/* 表单按钮 */
.login-form {
  margin-top: 20px;
}
.login-btn, .reset-btn {
  width: 48%;
  margin: 0 1%;
}
</style>