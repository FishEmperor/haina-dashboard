<script setup lang="ts">
import { Card, Spin } from 'ant-design-vue'

interface Props {
  title?: string
  loading?: boolean
  bordered?: boolean
  hoverable?: boolean
  bodyStyle?: Record<string, string>
}

withDefaults(defineProps<Props>(), {
  loading: false,
  bordered: false,
  hoverable: false
})
</script>

<template>
  <Card
    :title="title"
    :bordered="bordered"
    :hoverable="hoverable"
    :body-style="bodyStyle"
    class="base-card"
  >
    <template v-if="$slots.extra" #extra>
      <slot name="extra" />
    </template>
    <template v-if="$slots.title" #title>
      <slot name="title" />
    </template>
    <Spin :spinning="loading">
      <slot />
    </Spin>
  </Card>
</template>

<style lang="less" scoped>
.base-card {
  border-radius: @radius-lg;
  box-shadow: @shadow-sm;

  :deep(.ant-card-head) {
    border-bottom: 1px solid @color-border-light;
    min-height: 48px;

    .ant-card-head-title {
      font-weight: 600;
      font-size: 16px;
    }
  }

  :deep(.ant-card-body) {
    padding: 20px;
  }
}
</style>
