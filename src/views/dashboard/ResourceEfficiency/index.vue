<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Select, Statistic, Tag, Progress, Tooltip } from 'ant-design-vue'
import { GlobalFilter, BaseCard, ChartContainer, RankingList } from '@/components/common'
import type { EChartsOption } from 'echarts'

const loading = ref(false)

// 资源效能核心数据
const efficiencyData = ref({
  totalExperts: 86,
  avgUtilization: 78.5,
  utilizationTrend: 5.2,
  totalClassHours: 3240,
  avgHoursPerExpert: 37.7,
  costEfficiency: 92.3
})

// 专家利用率分布
const expertUtilizationOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'value',
    max: 100,
    axisLabel: { formatter: '{value}%' }
  },
  yAxis: {
    type: 'category',
    data: ['高级专家', '中级专家', '初级专家', '外聘讲师', '内部讲师']
  },
  series: [
    {
      name: '利用率',
      type: 'bar',
      data: [
        { value: 92, itemStyle: { color: '#52c41a' } },
        { value: 85, itemStyle: { color: '#52c41a' } },
        { value: 78, itemStyle: { color: '#1677ff' } },
        { value: 65, itemStyle: { color: '#faad14' } },
        { value: 72, itemStyle: { color: '#1677ff' } }
      ],
      label: {
        show: true,
        position: 'right',
        formatter: '{c}%'
      }
    }
  ]
}))

// 资源效能趋势
const efficiencyTrendOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'axis'
  },
  legend: {
    data: ['利用率', '人均课时', '成本效率'],
    bottom: 0
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '15%',
    top: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: ['1月', '2月', '3月', '4月', '5月', '6月']
  },
  yAxis: [
    { type: 'value', name: '百分比(%)', max: 100 },
    { type: 'value', name: '课时数' }
  ],
  series: [
    {
      name: '利用率',
      type: 'line',
      data: [72, 68, 75, 78, 82, 78],
      smooth: true,
      lineStyle: { color: '#1677ff' },
      itemStyle: { color: '#1677ff' }
    },
    {
      name: '成本效率',
      type: 'line',
      data: [85, 82, 88, 90, 95, 92],
      smooth: true,
      lineStyle: { color: '#52c41a' },
      itemStyle: { color: '#52c41a' }
    },
    {
      name: '人均课时',
      type: 'bar',
      yAxisIndex: 1,
      data: [32, 28, 38, 42, 45, 41],
      itemStyle: { color: '#722ed1', opacity: 0.6 }
    }
  ]
}))

// 专家效能排行
const expertRankingData = computed(() => [
  { rank: 1, name: '张教授', value: 156, extra: '高级专家', trend: 'up' as const, trendValue: 12 },
  { rank: 2, name: '李研究员', value: 142, extra: '高级专家', trend: 'up' as const, trendValue: 8 },
  { rank: 3, name: '王讲师', value: 128, extra: '中级专家', trend: 'flat' as const },
  { rank: 4, name: '陈博士', value: 115, extra: '高级专家', trend: 'down' as const, trendValue: 3 },
  { rank: 5, name: '刘老师', value: 98, extra: '内部讲师', trend: 'up' as const, trendValue: 15 }
])

// 资源分配情况
const resourceAllocation = ref([
  { category: '课程开发', allocated: 25, used: 22, efficiency: 88 },
  { category: '线下培训', allocated: 35, used: 32, efficiency: 91 },
  { category: '在线指导', allocated: 15, used: 14, efficiency: 93 },
  { category: '评审督导', allocated: 11, used: 8, efficiency: 73 }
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
  <div class="resource-efficiency-page">
    <GlobalFilter :show-region="false" :show-school="false" />

    <!-- 核心指标 -->
    <Row :gutter="[16, 16]" class="stats-row">
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card">
          <Statistic title="专家总数" :value="efficiencyData.totalExperts" suffix="人" />
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card highlight">
          <Statistic title="平均利用率" :value="efficiencyData.avgUtilization" :precision="1" suffix="%" />
          <Tag color="green" size="small" style="margin-top: 8px">+{{ efficiencyData.utilizationTrend }}%</Tag>
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card">
          <Statistic title="总交付课时" :value="efficiencyData.totalClassHours" suffix="课时" />
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card">
          <Statistic title="人均课时" :value="efficiencyData.avgHoursPerExpert" :precision="1" suffix="课时" />
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card">
          <Statistic title="成本效率" :value="efficiencyData.costEfficiency" :precision="1" suffix="%" value-style="color: #52c41a" />
        </div>
      </Col>
    </Row>

    <Row :gutter="[16, 16]">
      <!-- 利用率分布 -->
      <Col :xs="24" :lg="12">
        <BaseCard title="专家利用率分布" :loading="loading">
          <ChartContainer :option="expertUtilizationOption" :height="280" />
        </BaseCard>
      </Col>

      <!-- 效能趋势 -->
      <Col :xs="24" :lg="12">
        <BaseCard title="资源效能趋势" :loading="loading">
          <ChartContainer :option="efficiencyTrendOption" :height="280" />
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <!-- 专家效能排行 -->
      <Col :xs="24" :lg="12">
        <BaseCard title="专家效能排行">
          <template #extra>
            <span class="unit-hint">单位：课时</span>
          </template>
          <RankingList :data="expertRankingData" unit="课时" :show-trend="true" />
        </BaseCard>
      </Col>

      <!-- 资源分配情况 -->
      <Col :xs="24" :lg="12">
        <BaseCard title="资源分配与使用">
          <div class="allocation-list">
            <div v-for="item in resourceAllocation" :key="item.category" class="allocation-item">
              <div class="allocation-header">
                <span class="category">{{ item.category }}</span>
                <span class="usage">{{ item.used }}/{{ item.allocated }}人</span>
              </div>
              <Progress
                :percent="(item.used / item.allocated) * 100"
                :stroke-color="item.efficiency >= 90 ? '#52c41a' : item.efficiency >= 80 ? '#1677ff' : '#faad14'"
              />
              <div class="allocation-footer">
                <span>使用效率</span>
                <Tag :color="item.efficiency >= 90 ? 'green' : item.efficiency >= 80 ? 'blue' : 'orange'" size="small">
                  {{ item.efficiency }}%
                </Tag>
              </div>
            </div>
          </div>
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.resource-efficiency-page {
  .stats-row {
    margin-bottom: 16px;

    .stat-card {
      background: #fff;
      padding: 20px;
      border-radius: @radius-lg;
      box-shadow: @shadow-sm;

      &.highlight {
        background: linear-gradient(135deg, #722ed1 0%, #531dab 100%);

        :deep(.ant-statistic-title),
        :deep(.ant-statistic-content) {
          color: #fff;
        }
      }
    }
  }

  .unit-hint {
    font-size: 12px;
    color: @color-text-tertiary;
  }

  .allocation-list {
    .allocation-item {
      padding: 16px 0;
      border-bottom: 1px solid @color-border-light;

      &:last-child {
        border-bottom: none;
      }

      .allocation-header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 8px;

        .category {
          font-weight: 500;
        }

        .usage {
          color: @color-text-secondary;
          font-size: 13px;
        }
      }

      .allocation-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 8px;
        font-size: 12px;
        color: @color-text-tertiary;
      }
    }
  }
}
</style>
