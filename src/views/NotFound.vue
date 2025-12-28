<template>
  <div class="not-found">
    <h1 style="font-size: 60px; color: #e6a23c;">404</h1>
    <p style="font-size: 18px; margin: 20px 0;">页面走丢啦~</p>
    <el-button type="primary" @click="$router.push('/home')">返回首页</el-button>
  </div>
</template>

<script setup>
// 无需额外逻辑
</script>

<style scoped>
.not-found {
  text-align: center;
  padding-top: 100px;
  height: 100%;
  background-color: #f5f5f5;
}
</style>