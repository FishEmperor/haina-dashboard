<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { Spin, Empty } from 'ant-design-vue'
import * as echarts from 'echarts'
import type { EChartsOption, ECharts } from 'echarts'
import { debounce } from 'lodash-es'

interface Props {
  option: EChartsOption
  height?: string | number
  loading?: boolean
  empty?: boolean
  emptyText?: string
  theme?: 'light' | 'dark'
  autoResize?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  height: 300,
  loading: false,
  empty: false,
  emptyText: '暂无数据',
  theme: 'light',
  autoResize: true
})

const emit = defineEmits<{
  (e: 'chartClick', params: any): void
  (e: 'chartInit', chart: ECharts): void
}>()

const chartRef = ref<HTMLDivElement>()
let chartInstance: ECharts | null = null

const chartHeight = typeof props.height === 'number' ? `${props.height}px` : props.height

// 初始化图表
function initChart() {
  if (!chartRef.value) return

  chartInstance = echarts.init(chartRef.value, props.theme)
  chartInstance.setOption(props.option)

  // 绑定点击事件
  chartInstance.on('click', (params) => {
    emit('chartClick', params)
  })

  emit('chartInit', chartInstance)
}

// 更新图表配置
function updateChart() {
  if (chartInstance) {
    chartInstance.setOption(props.option, { notMerge: true })
  }
}

// 调整尺寸
const handleResize = debounce(() => {
  chartInstance?.resize()
}, 200)

// 暴露方法
function getChartInstance() {
  return chartInstance
}

function resize() {
  chartInstance?.resize()
}

function clear() {
  chartInstance?.clear()
}

defineExpose({
  getChartInstance,
  resize,
  clear
})

// 监听配置变化
watch(
  () => props.option,
  () => {
    nextTick(() => {
      updateChart()
    })
  },
  { deep: true }
)

// 监听主题变化
watch(
  () => props.theme,
  () => {
    if (chartInstance) {
      chartInstance.dispose()
      initChart()
    }
  }
)

onMounted(() => {
  nextTick(() => {
    if (!props.empty) {
      initChart()
    }
    if (props.autoResize) {
      window.addEventListener('resize', handleResize)
    }
  })
})

onUnmounted(() => {
  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
  }
  if (props.autoResize) {
    window.removeEventListener('resize', handleResize)
  }
})
</script>

<template>
  <div class="chart-container" :style="{ height: chartHeight }">
    <Spin v-if="loading" class="loading-mask" />
    <Empty v-else-if="empty" :description="emptyText" class="empty-state" />
    <div v-else ref="chartRef" class="chart-canvas" />
  </div>
</template>

<style lang="less" scoped>
.chart-container {
  position: relative;
  width: 100%;

  .loading-mask {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  .empty-state {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  .chart-canvas {
    width: 100%;
    height: 100%;
  }
}
</style>
