<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Statistic, Tag, Progress, Table, Select } from 'ant-design-vue'
import { GlobalFilter, BaseCard, ChartContainer, MetricCard, RankingList } from '@/components/common'
import type { EChartsOption } from 'echarts'

const loading = ref(false)

// 学习效果统计
const effectStats = ref({
  avgCompletion: 86.5,
  avgScore: 88.2,
  avgSatisfaction: 4.6,
  certificationRate: 78.5
})

// 完成率分布
const completionDistOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'item' },
  legend: { bottom: 0 },
  series: [{
    type: 'pie',
    radius: ['40%', '70%'],
    center: ['50%', '45%'],
    data: [
      { value: 45, name: '90%以上', itemStyle: { color: '#52c41a' } },
      { value: 32, name: '80-90%', itemStyle: { color: '#1677ff' } },
      { value: 18, name: '70-80%', itemStyle: { color: '#faad14' } },
      { value: 5, name: '70%以下', itemStyle: { color: '#ff4d4f' } }
    ]
  }]
}))

// 学习效果趋势
const effectTrendOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'axis' },
  legend: { data: ['完成率', '平均分', '满意度'], bottom: 0 },
  grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
  xAxis: { type: 'category', data: ['1月', '2月', '3月', '4月', '5月', '6月'] },
  yAxis: [
    { type: 'value', name: '百分比', min: 70, max: 100 },
    { type: 'value', name: '分数', min: 4, max: 5 }
  ],
  series: [
    { name: '完成率', type: 'line', data: [82, 78, 85, 88, 86, 87], lineStyle: { color: '#1677ff' }, itemStyle: { color: '#1677ff' } },
    { name: '平均分', type: 'line', data: [85, 82, 88, 90, 88, 88], lineStyle: { color: '#52c41a' }, itemStyle: { color: '#52c41a' } },
    { name: '满意度', type: 'line', yAxisIndex: 1, data: [4.3, 4.2, 4.5, 4.6, 4.5, 4.6], lineStyle: { color: '#fa8c16' }, itemStyle: { color: '#fa8c16' } }
  ]
}))

// 模块效果排行
const moduleRanking = computed(() => [
  { rank: 1, name: '新课标解读', value: 92.5, extra: '4.8分', trend: 'up' as const },
  { rank: 2, name: '教学设计', value: 90.2, extra: '4.7分', trend: 'up' as const },
  { rank: 3, name: '课堂管理', value: 88.5, extra: '4.6分', trend: 'flat' as const },
  { rank: 4, name: '学科素养', value: 85.3, extra: '4.5分', trend: 'down' as const },
  { rank: 5, name: '技术融合', value: 82.1, extra: '4.4分', trend: 'up' as const }
])

async function loadData() {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadData()
})
</script>

<template>
  <div class="learning-effect-page">
    <GlobalFilter :show-school="false" />

    <Row :gutter="[16, 16]" class="stats-row">
      <Col :xs="12" :sm="6">
        <MetricCard title="平均完成率" :value="effectStats.avgCompletion" type="percent" :precision="1" color="#1677ff" />
      </Col>
      <Col :xs="12" :sm="6">
        <MetricCard title="平均成绩" :value="effectStats.avgScore" suffix="分" :precision="1" color="#52c41a" />
      </Col>
      <Col :xs="12" :sm="6">
        <MetricCard title="平均满意度" :value="effectStats.avgSatisfaction" suffix="分" :precision="1" color="#fa8c16" />
      </Col>
      <Col :xs="12" :sm="6">
        <MetricCard title="认证通过率" :value="effectStats.certificationRate" type="percent" :precision="1" color="#722ed1" />
      </Col>
    </Row>

    <Row :gutter="[16, 16]">
      <Col :xs="24" :lg="12">
        <BaseCard title="完成率分布" :loading="loading">
          <ChartContainer :option="completionDistOption" :height="280" />
        </BaseCard>
      </Col>
      <Col :xs="24" :lg="12">
        <BaseCard title="学习效果趋势" :loading="loading">
          <ChartContainer :option="effectTrendOption" :height="280" />
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <Col :span="24">
        <BaseCard title="模块效果排行">
          <RankingList :data="moduleRanking" unit="%" :show-trend="true" />
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.learning-effect-page {
  .stats-row {
    margin-bottom: 16px;
  }
}
</style>
