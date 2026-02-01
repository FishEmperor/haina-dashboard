<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Result, Button } from 'ant-design-vue'

const router = useRouter()

function goBack() {
  router.go(-1)
}

function goHome() {
  router.push('/')
}
</script>

<template>
  <div class="error-page">
    <Result
      status="403"
      title="403"
      sub-title="抱歉，您没有权限访问此页面"
    >
      <template #extra>
        <Button type="primary" @click="goHome">返回首页</Button>
        <Button @click="goBack">返回上一页</Button>
      </template>
    </Result>
  </div>
</template>

<style lang="less" scoped>
.error-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f2f5;
}
</style>
