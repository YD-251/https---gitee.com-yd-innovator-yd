<template>
  <div class="home" style="padding: 20px;">
    <!-- 数据卡片区域 -->
    <el-row :gutter="20" style="margin-bottom: 20px;">
      <el-col :span="8">
        <el-card shadow="hover">
          <div class="card-item">
            <p>商品总数</p>
            <h3>500</h3>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover">
          <div class="card-item">
            <p>分类总数</p>
            <h3>20</h3>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover">
          <div class="card-item">
            <p>用户访问</p>
            <h3>121</h3>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 图表区域 -->
    <el-row>
      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="card-header">2025年成交额</div>
          </template>
          <div class="sales-table">
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr style="background-color: #f5f7fa;">
                  <th style="padding: 12px; border: 1px solid #ebeef5; text-align: left;">月份</th>
                  <th style="padding: 12px; border: 1px solid #ebeef5; text-align: left;">销量</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">1月</td>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">120</td>
                </tr>
                <tr>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">3月</td>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">200</td>
                </tr>
                <tr>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">5月</td>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">150</td>
                </tr>
                <tr>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">7月</td>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">80</td>
                </tr>
                <tr>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">9月</td>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">250</td>
                </tr>
                <tr>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">11月</td>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">300</td>
                </tr>
              </tbody>
            </table>
          </div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="card-header">月度销量统计</div>
          </template>
          <div class="category-table">
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr style="background-color: #f5f7fa;">
                  <th style="padding: 12px; border: 1px solid #ebeef5; text-align: left;">月份</th>
                  <th style="padding: 12px; border: 1px solid #ebeef5; text-align: left;">销量</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">1月</td>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">120</td>
                </tr>
                <tr>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">3月</td>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">200</td>
                </tr>
                <tr>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">5月</td>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">150</td>
                </tr>
                <tr>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">7月</td>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">80</td>
                </tr>
                <tr>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">9月</td>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">250</td>
                </tr>
                <tr>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">11月</td>
                  <td style="padding: 12px; border: 1px solid #ebeef5;">300</td>
                </tr>
              </tbody>
            </table>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
// 圆饼图已变成静态表格，无需ECharts
</script>

<style scoped>
.home{
  top: 80px;
}
.card-item {
  text-align: center;
  padding: 10px 0;
}
.card-item h3 {
  font-size: 24px;
  color: #409eff;
  margin-top: 10px;
}
.card-header {
  font-weight: bold;
  font-size: 16px;
}
</style>