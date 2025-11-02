<template>
  <div class="card-grid">
    <!-- 这是一个插槽，它允许父组件将任何内容插入到这里 -->
    <slot></slot>
  </div>
</template>

<style scoped>
.card-grid {
  display: grid;
  /* 创建响应式列，每列最小宽度280px，最大为1fr（平均分配剩余空间） */
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  /* 这里定义了卡片之间的间距 */
  gap: 24px;
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
}
</style>