<script setup lang="ts">
import { computed } from 'vue'
import { Row, Col } from 'ant-design-vue'

interface Props {
  columns?: number | { xs?: number; sm?: number; md?: number; lg?: number; xl?: number; xxl?: number }
  gutter?: number | [number, number]
}

const props = withDefaults(defineProps<Props>(), {
  columns: 4,
  gutter: [16, 16]
})

const colSpan = computed(() => {
  if (typeof props.columns === 'number') {
    return { span: 24 / props.columns }
  }
  const result: Record<string, number> = {}
  if (props.columns.xs) result.xs = 24 / props.columns.xs
  if (props.columns.sm) result.sm = 24 / props.columns.sm
  if (props.columns.md) result.md = 24 / props.columns.md
  if (props.columns.lg) result.lg = 24 / props.columns.lg
  if (props.columns.xl) result.xl = 24 / props.columns.xl
  if (props.columns.xxl) result.xxl = 24 / props.columns.xxl
  return result
})
</script>

<template>
  <Row :gutter="gutter" class="page-grid">
    <slot :col-span="colSpan" />
  </Row>
</template>

<style lang="less" scoped>
.page-grid {
  width: 100%;
}
</style>
