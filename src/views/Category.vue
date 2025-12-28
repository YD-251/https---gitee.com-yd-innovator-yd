<template>
  <!-- 1. 分类管理卡片容器 -->
  <div class="card">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
      <h1>分类管理</h1>
      <button @click="openAddModal" style="padding: 8px 16px; background: #1ab394; color: white; border: none; border-radius: 4px; cursor: pointer;">新增分类</button>
    </div>

    <!-- 2. 分类表格 -->
    <table style="width: 100%; border-collapse: collapse; text-align: center;">
      <thead>
        <tr style="background: #f5f5f5;">
          <th style="border: 1px solid #eee; padding: 10px;">分类ID</th>
          <th style="border: 1px solid #eee; padding: 10px;">分类名称</th>
          <th style="border: 1px solid #eee; padding: 10px;">分类级别</th>
          <th style="border: 1px solid #eee; padding: 10px;">分类编号</th>
          <th style="border: 1px solid #eee; padding: 10px;">分类图片</th>
          <th style="border: 1px solid #eee; padding: 10px;">操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="cate in categoryList" :key="cate.id">
          <td style="border: 1px solid #eee; padding: 10px;">{{ cate.id }}</td>
          <td style="border: 1px solid #eee; padding: 10px;">{{ cate.name }}</td>
          <td style="border: 1px solid #eee; padding: 10px;">{{ cate.level === 1 ? '一级分类' : '二级分类' }}</td>
          <td style="border: 1px solid #eee; padding: 10px;">{{ cate.code }}</td>
          <td style="border: 1px solid #eee; padding: 10px;">
            <img :src="getCategoryImage(cate)" style="width: 50px; height: 50px; object-fit: cover; border: 1px solid #ddd;" :onerror="handleImageError" alt="分类图">
          </td>
          <td style="border: 1px solid #eee; padding: 10px;">
            <button @click="openEditModal(cate)" style="margin-right: 5px; padding: 4px 8px; background: #409eff; color: white; border: none; border-radius: 4px; cursor: pointer;">编辑</button>
            <button @click="delCategory(cate.id)" style="padding: 4px 8px; background: #f56c6c; color: white; border: none; border-radius: 4px; cursor: pointer;">删除</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- 3. 新增/编辑分类弹窗 -->
    <div v-if="modalVisible" style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); display: flex; justify-content: center; align-items: center; z-index: 999;">
      <div style="width: 400px; background: white; padding: 20px; border-radius: 4px;">
        <h3 style="margin-bottom: 20px;">{{ isEdit ? '编辑分类' : '新增分类' }}</h3>
        <div style="margin-bottom: 15px;">
          <label style="display: block; margin-bottom: 5px;">分类名称：</label>
          <input v-model="form.name" style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px;">
        </div>
        <div style="margin-bottom: 15px;">
          <label style="display: block; margin-bottom: 5px;">分类级别：</label>
          <select v-model="form.level" style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px;">
            <option value="1">一级分类</option>
            <option value="2">二级分类</option>
          </select>
        </div>
        <div v-if="form.level === 2" style="margin-bottom: 15px;">
          <label style="display: block; margin-bottom: 5px;">上级分类：</label>
          <select v-model="form.parentId" style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px;">
            <option value="">请选择上级分类</option>
            <option v-for="c in categoryList.filter(item => item.level === 1)" :value="c.id">{{ c.name }}</option>
          </select>
        </div>
        <div style="margin-bottom: 15px;">
          <label style="display: block; margin-bottom: 5px;">分类图片：</label>
          <div style="font-size: 12px; color: #666;">图片将根据分类ID自动映射</div>
        </div>
        <div style="display: flex; gap: 10px; justify-content: flex-end;">
          <button @click="closeModal" style="padding: 6px 12px; background: #ccc; color: white; border: none; border-radius: 4px; cursor: pointer;">取消</button>
          <button @click="saveCategory" style="padding: 6px 12px; background: #1ab394; color: white; border: none; border-radius: 4px; cursor: pointer;">{{ isEdit ? '保存' : '新增' }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 导入Vue的响应式方法
import { ref, onMounted } from 'vue'

// 图片映射配置
const categoryImageMapping = {
  1: '01.png',
  2: '02.png', 
  3: '03.png',
  4: '04.png'
}

// 获取分类图片URL
const getCategoryImage = (category) => {
  return `/src/assets/images/${categoryImageMapping[category.id] || '01.png'}`
}

// 处理图片加载错误
const handleImageError = (e) => {
  e.target.src = '/src/assets/images/01.png'
}

// ********** 这里是分类数据（使用本地图片）**********
const categoryList = ref([
  { id: 1, name: '羽绒服', level: 1, code: '1' },
  { id: 2, name: '连衣裙', level: 1, code: '2' },
  { id: 3, name: '手机', level: 1, code: '3' },
  { id: 4, name: '鞋子', level: 1, code: '4' }
])

// 弹窗相关数据
const modalVisible = ref(false)
const isEdit = ref(false)
const form = ref({
  id: '',
  name: '',
  level: 1,
  code: '',
  parentId: ''
})

// 页面加载时执行
onMounted(() => {
  generateCode() // 生成分类编号
})

// 生成分类编号的方法
const generateCode = () => {
  categoryList.value.forEach(cate => {
    if (cate.level === 1) {
      cate.code = cate.id.toString()
    } else {
      cate.code = cate.parentId + '0' + (cate.id - categoryList.value.filter(item => item.level === 1).length)
    }
  })
}

// 打开新增分类弹窗
const openAddModal = () => {
  form.value = { id: '', name: '', level: 1, code: '', parentId: '' }
  isEdit.value = false
  modalVisible.value = true
}

// 打开编辑分类弹窗
const openEditModal = (cate) => {
  form.value = { ...cate }
  isEdit.value = true
  modalVisible.value = true
}

// 关闭弹窗
const closeModal = () => {
  modalVisible.value = false
}

// 保存/新增分类
const saveCategory = () => {
  if (!form.value.name) {
    alert('请输入分类名称！')
    return
  }
  if (form.value.level === 2 && !form.value.parentId) {
    alert('二级分类请选择上级分类！')
    return
  }

  if (isEdit.value) {
    const index = categoryList.value.findIndex(item => item.id === form.value.id)
    categoryList.value[index] = { ...form.value }
  } else {
    const newId = Math.max(...categoryList.value.map(item => item.id)) + 1
    form.value.id = newId
    categoryList.value.push({ ...form.value })
  }

  generateCode()
  closeModal()
  alert(isEdit.value ? '分类编辑成功！' : '分类新增成功！')
}

// 删除分类
const delCategory = (id) => {
  const hasChild = categoryList.value.some(item => item.parentId === id)
  if (hasChild) {
    alert('该分类下有子分类，无法删除！')
    return
  }
  categoryList.value = categoryList.value.filter(cate => cate.id !== id)
}
</script>