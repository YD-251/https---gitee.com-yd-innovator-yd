<template>
  <div class="profile-container">
    <el-row :gutter="20">
      <!-- 左侧头像修改区域 -->
      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <div class="card-title">头像信息</div>
          </template>
          <div class="avatar-box">
            <!-- 头像展示 -->
<el-avatar :size="150" :src="avatarUrl" class="avatar">
  <template v-if="!avatarUrl">默认头像</template>
</el-avatar>
            <!-- 头像上传按钮 -->
            <el-upload
              action="#"
              :show-file-list="false"
              :on-change="handleAvatarChange"
              accept="image/*"
              class="upload-btn"
            >
              <el-button type="primary" size="small" style="margin-top: 20px;">选择头像</el-button>
            </el-upload>
          </div>
        </el-card>
      </el-col>

      <!-- 右侧个人信息修改区域 -->
      <el-col :span="16">
        <el-card shadow="hover">
          <template #header>
            <div class="card-title">个人信息修改</div>
          </template>
          <el-form :model="userForm" label-width="100px" class="info-form">
            <el-form-item label="用户名">
              <el-input v-model="userForm.username" placeholder="请输入新用户名" />
            </el-form-item>
            <el-form-item label="原密码">
              <el-input v-model="userForm.oldPwd" type="password" placeholder="请输入原密码" />
            </el-form-item>
            <el-form-item label="新密码">
              <el-input v-model="userForm.newPwd" type="password" placeholder="请输入新密码" />
            </el-form-item>
            <el-form-item label="确认新密码">
              <el-input v-model="userForm.confirmPwd" type="password" placeholder="请再次输入新密码" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSubmit">提交修改</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

// 头像地址（默认空，选择图片后赋值）
const avatarUrl = ref('')

// 个人信息表单数据
const userForm = reactive({
  username: '',
  oldPwd: '',
  newPwd: '',
  confirmPwd: ''
})

// 头像上传本地预览
const handleAvatarChange = (file) => {
  // 将选择的图片转为本地预览地址
  avatarUrl.value = URL.createObjectURL(file.raw)
  ElMessage.success('头像预览成功（仅本地，未上传服务器）')
}

// 提交信息修改
const handleSubmit = () => {
  // 简单验证
  if (!userForm.username) {
    ElMessage.warning('请输入用户名！')
    return
  }
  if (!userForm.oldPwd) {
    ElMessage.warning('请输入原密码！')
    return
  }
  if (userForm.newPwd !== userForm.confirmPwd) {
    ElMessage.error('两次输入的新密码不一致！')
    return
  }
  // 模拟修改成功
  ElMessage.success('个人信息修改成功！')
  // 重置表单
  handleReset()
}

// 重置表单
const handleReset = () => {
  userForm.username = ''
  userForm.oldPwd = ''
  userForm.newPwd = ''
  userForm.confirmPwd = ''
}
</script>

<style scoped>
.profile-container {
  padding: 20px;
}
.card-title {
  font-weight: bold;
  font-size: 16px;
}
.avatar-box {
  text-align: center;
  padding: 20px 0;
}
.avatar {
  margin: 0 auto;
}
.upload-btn {
  display: block;
  text-align: center;
}
.info-form {
  margin-top: 20px;
}
</style>