<template>
  <div class="goods-container" style="padding: 20px;">
    <div style="margin-bottom: 20px; text-align: right;">
      <el-button type="primary" icon="Plus" @click="openAddDialog">新增商品</el-button>
    </div>
    
    <el-card shadow="hover">
      <el-table :data="goodsList" border style="width: 100%;" :header-cell-style="{background: '#f5f5f5'}">
        <!-- 商品编号列 -->
        <el-table-column prop="id" label="商品编号" width="100" align="center" />
        <!-- 商品名称列 -->
        <el-table-column prop="name" label="商品名称" width="150" align="center" />
        <!-- 商品价格列 -->
        <el-table-column prop="price" label="商品价格" width="100" align="center">
          <template #default="scope">¥{{ scope.row.price }}</template>
        </el-table-column>
        <!-- 商品分类列 -->
        <el-table-column prop="category" label="商品分类" width="120" align="center" />
        <!-- 商品库存列 -->
        <el-table-column prop="stock" label="商品库存" width="100" align="center" />
        <!-- 商品简介列 -->
        <el-table-column prop="desc" label="商品简介" min-width="300" />
        <!-- 商品图片列 -->
        <el-table-column prop="imgUrl" label="商品图片" width="120" align="center">
          <template #default="scope">
            <div class="img-box">
              <img 
                :src="getImageUrl(scope.row)" 
                alt="商品图" 
                @error="(e) => e.target.src = getFallbackImage(scope.row)"
              />
            </div>
          </template>
        </el-table-column>
        <!-- 操作列 -->
        <el-table-column id="caozuo" label="操作" width="80px" align="center" >
          <template #default="scope">
            <div class="button-group">
              <el-button type="primary" size="small" @click="openEditDialog(scope.row)">编辑</el-button>
              <el-button type="danger" size="small" @click="deleteGoods(scope.row.id)">删除</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 新增/编辑商品弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      title="新增商品"
      width="600px"
      :close-on-click-modal="false"
    >
      <el-form :model="goodsForm" label-width="100px" class="goods-form">
        <el-form-item label="商品名称" required>
          <el-input v-model="goodsForm.name" placeholder="请输入商品名称" />
        </el-form-item>
        <el-form-item label="商品价格" required>
          <el-input v-model="goodsForm.price" type="number" placeholder="请输入商品价格" />
        </el-form-item>
        <el-form-item label="商品分类" required>
          <el-select v-model="goodsForm.category" placeholder="请选择商品分类" style="width: 100%;">
            <el-option
              v-for="category in categoryOptions"
              :key="category"
              :label="category"
              :value="category"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="商品图片">
          <el-upload
            action="#"
            :show-file-list="false"
            :on-change="handleImgUpload"
            accept="image/*"
          >
            <el-button type="primary">选择图片</el-button>
          </el-upload>
          <img 
            v-if="goodsForm.imgUrl" 
            :src="goodsForm.imgUrl" 
            alt="预览图" 
            style="width: 100px; height: 100px; margin-top: 10px; object-fit: cover;" 
          />
        </el-form-item>
        <el-form-item label="商品库存" required>
          <el-input v-model="goodsForm.stock" type="number" placeholder="请输入商品库存" />
        </el-form-item>
        <el-form-item label="商品简介" required>
          <el-input v-model="goodsForm.desc" type="textarea" rows="6" placeholder="请输入商品简介" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="closeDialog">取消</el-button>
        <el-button type="primary" @click="submitGoods">新增</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

// 图片映射配置
const imageMapping = {
  '001': '1.png',
  '002': '2.png', 
  '003': '3.png',
  '004': '4.png',
  '005': '5.png',
  '006': '6.png',
  '007': '7.png'
}

// 获取图片URL
const getImageUrl = (row) => {
  if (row.imgUrl) {
    return row.imgUrl.startsWith('http') ? row.imgUrl : `/src/assets/images/${row.imgUrl}`
  }
  return `/src/assets/images/${imageMapping[row.id] || '7.png'}`
}

// 获取备用图片URL
const getFallbackImage = (row) => {
  return `/src/assets/images/${imageMapping[row.id] || '7.png'}`
}

// 控制弹窗
const dialogVisible = ref(false)
const isEdit = ref(false)
const editId = ref('')

// 商品分类选项
const categoryOptions = [
  '生鲜果蔬'
]

// 商品表单
const goodsForm = reactive({
  name: '',
  price: '',
  category: '',
  stock: '',
  desc: '',
  imgUrl: ''
})

// 商品列表数据：使用本地图片
const goodsList = ref([
  {
    id: '001',
    name: '葡萄柚',
    price: 8.8,
    category: '生鲜果蔬',
    stock: 25,
    desc: '进口优质葡萄柚，果肉饱满多汁，酸甜适中，富含维生素C，营养健康。',
    imgUrl: '1.png'
  },
  {
    id: '002',
    name: '葡萄',
    price: 18.8,
    category: '生鲜果蔬',
    stock: 80,
    desc: '新鲜葡萄，颗粒饱满，甜度适宜，口感清甜，开胃消食，老少皆宜。',
    imgUrl: '2.png'
  },
  {
    id: '003',
    name: '西红柿',
    price: 6.9,
    category: '生鲜果蔬',
    stock: 120,
    desc: '新鲜西红柿，酸甜可口，营养丰富，富含维生素C，生熟两吃皆宜。',
    imgUrl: '3.png'
  },
  {
    id: '004',
    name: '生菜',
    price: 4.9,
    category: '生鲜果蔬',
    stock: 60,
    desc: '新鲜生菜，叶片脆嫩，清香爽口，低热量高营养，适合凉拌或炒食。',
    imgUrl: '4.png'
  },
  {
    id: '005',
    name: '菠菜',
    price: 5.9,
    category: '生鲜果蔬',
    stock: 50,
    desc: '新鲜菠菜，叶片嫩绿，营养丰富，含铁量高，凉拌炒食均可，老少皆宜。',
    imgUrl: '5.png'
  },
  {
    id: '006',
    name: '黄瓜',
    price: 3.9,
    category: '生鲜果蔬',
    stock: 100,
    desc: '新鲜黄瓜，口感清脆，水分充足，清热解腻，生吃凉拌或炒制都很美味。',
    imgUrl: '6.png'
  },
  {
    id: '007',
    name: '香菇',
    price: 16.8,
    category: '生鲜果蔬',
    stock: 40,
    desc: '优质香菇，肉质肥厚，香气浓郁，营养丰富，适合炒菜炖汤，味美鲜香。',
    imgUrl: '7.png'
  }
])

// 打开新增弹窗
const openAddDialog = () => {
  resetForm()
  isEdit.value = false
  dialogVisible.value = true
}

// 打开编辑弹窗
const openEditDialog = (row) => {
  isEdit.value = true
  editId.value = row.id
  Object.assign(goodsForm, row)
  dialogVisible.value = true
}

// 关闭弹窗
const closeDialog = () => {
  dialogVisible.value = false
  resetForm()
}

// 重置表单
const resetForm = () => {
  goodsForm.name = ''
  goodsForm.price = ''
  goodsForm.category = ''
  goodsForm.stock = ''
  goodsForm.desc = ''
  goodsForm.imgUrl = ''
}

// 图片上传预览
const handleImgUpload = (file) => {
  goodsForm.imgUrl = URL.createObjectURL(file.raw)
  ElMessage.success('图片预览成功')
}

// 提交商品
const submitGoods = () => {
  if (!goodsForm.name || !goodsForm.price || !goodsForm.category || !goodsForm.stock || !goodsForm.desc) {
    ElMessage.warning('请填写完整商品信息！')
    return
  }

  if (isEdit.value) {
    const index = goodsList.value.findIndex(item => item.id === editId.value)
    goodsList.value[index] = { ...goodsList.value[index], ...goodsForm }
    ElMessage.success('编辑成功！')
  } else {
    const newId = `0${goodsList.value.length + 1}`.padStart(3, '0')
    // 新增商品默认分配本地图片（1-7循环）
    const imageIndex = (goodsList.value.length % 7) + 1
    goodsForm.imgUrl = goodsForm.imgUrl || `${imageIndex}.png`
    goodsList.value.push({ id: newId, ...goodsForm })
    ElMessage.success('新增成功！')
  }
  closeDialog()
}

// 删除商品
const deleteGoods = (id) => {
  goodsList.value = goodsList.value.filter(item => item.id !== id)
  ElMessage.success('删除成功！')
}
</script>

<style scoped>
#caozuo{
  width: 100%;
}
.goods-container{
  width: 100%;
  flex: 1;
}
/* 商品图片容器 */
.img-box {
  width: 100px;
  height: 100px;
  margin: 0 auto;
  border: 1px solid #eee;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

.img-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 操作按钮组样式 */
.button-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
}

.button-group .el-button {
  width: 60px;
  margin: 0;
}
</style>