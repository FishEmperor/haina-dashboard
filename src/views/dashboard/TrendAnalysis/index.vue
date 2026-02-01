<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Radio, DatePicker, Space, Statistic, Tag } from 'ant-design-vue'
import { GlobalFilter, BaseCard, ChartContainer } from '@/components/common'
import type { EChartsOption } from 'echarts'
import dayjs from 'dayjs'

const { RangePicker } = DatePicker

// 筛选条件
const chartType = ref<'delivery' | 'learning'>('delivery')
const timeRange = ref<[dayjs.Dayjs, dayjs.Dayjs]>([
  dayjs().subtract(12, 'month'),
  dayjs()
])

const loading = ref(false)

// 图表类型选项
const chartTypeOptions = [
  { label: '模块交付', value: 'delivery' },
  { label: '学习趋势', value: 'learning' }
]

// 统计数据
const statistics = ref({
  totalDelivery: 89,
  monthlyAvg: 7.4,
  peakMonth: '9月',
  growthRate: 15.8
})

// 月度数据
const monthlyData = [
  { month: '2023-01', delivery: 5, learning: 420, completion: 82 },
  { month: '2023-02', delivery: 4, learning: 380, completion: 85 },
  { month: '2023-03', delivery: 7, learning: 520, completion: 78 },
  { month: '2023-04', delivery: 6, learning: 480, completion: 81 },
  { month: '2023-05', delivery: 8, learning: 650, completion: 83 },
  { month: '2023-06', delivery: 9, learning: 720, completion: 86 },
  { month: '2023-07', delivery: 5, learning: 380, completion: 88 },
  { month: '2023-08', delivery: 6, learning: 420, completion: 85 },
  { month: '2023-09', delivery: 12, learning: 980, completion: 79 },
  { month: '2023-10', delivery: 10, learning: 850, completion: 82 },
  { month: '2023-11', delivery: 9, learning: 780, completion: 84 },
  { month: '2023-12', delivery: 8, learning: 700, completion: 87 }
]

// 模块交付趋势图
const deliveryChartOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' }
  },
  legend: {
    data: ['交付模块数', '完成率'],
    bottom: 0
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '12%',
    top: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: monthlyData.map(d => d.month.split('-')[1] + '月'),
    axisLabel: { color: '#8c8c8c' }
  },
  yAxis: [
    {
      type: 'value',
      name: '模块数',
      axisLabel: { color: '#8c8c8c' },
      splitLine: { lineStyle: { color: '#f0f0f0' } }
    },
    {
      type: 'value',
      name: '完成率(%)',
      min: 70,
      max: 100,
      axisLabel: { color: '#8c8c8c', formatter: '{value}%' },
      splitLine: { show: false }
    }
  ],
  series: [
    {
      name: '交付模块数',
      type: 'bar',
      data: monthlyData.map(d => d.delivery),
      itemStyle: { color: '#1677ff', borderRadius: [4, 4, 0, 0] },
      barWidth: '40%'
    },
    {
      name: '完成率',
      type: 'line',
      yAxisIndex: 1,
      data: monthlyData.map(d => d.completion),
      lineStyle: { color: '#52c41a', width: 2 },
      itemStyle: { color: '#52c41a' },
      symbol: 'circle',
      symbolSize: 6
    }
  ]
}))

// 学习趋势图
const learningChartOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'axis'
  },
  legend: {
    data: ['学习人次', '活跃用户'],
    bottom: 0
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '12%',
    top: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: monthlyData.map(d => d.month.split('-')[1] + '月'),
    boundaryGap: false,
    axisLabel: { color: '#8c8c8c' }
  },
  yAxis: {
    type: 'value',
    axisLabel: { color: '#8c8c8c' },
    splitLine: { lineStyle: { color: '#f0f0f0' } }
  },
  series: [
    {
      name: '学习人次',
      type: 'line',
      data: monthlyData.map(d => d.learning),
      smooth: true,
      areaStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(114, 46, 209, 0.3)' },
            { offset: 1, color: 'rgba(114, 46, 209, 0.05)' }
          ]
        }
      },
      lineStyle: { color: '#722ed1', width: 2 },
      itemStyle: { color: '#722ed1' }
    },
    {
      name: '活跃用户',
      type: 'line',
      data: monthlyData.map(d => Math.round(d.learning * 0.65)),
      smooth: true,
      lineStyle: { color: '#13c2c2', width: 2 },
      itemStyle: { color: '#13c2c2' }
    }
  ]
}))

// 周环比数据
const weeklyComparison = computed(() => [
  { label: '本周交付', value: 3, trend: 'up', change: 50 },
  { label: '本周学习人次', value: 245, trend: 'up', change: 12 },
  { label: '平均完成时长', value: '4.2h', trend: 'down', change: 8 }
])

// 加载数据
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
  <div class="trend-analysis-page">
    <!-- 筛选器 -->
    <GlobalFilter :show-region="false" :show-school="false" :show-year-quarter="false">
      <Space>
        <Radio.Group v-model:value="chartType" :options="chartTypeOptions" option-type="button" button-style="solid" />
        <RangePicker v-model:value="timeRange" picker="month" />
      </Space>
    </GlobalFilter>

    <!-- 统计卡片 -->
    <Row :gutter="[16, 16]" class="stats-row">
      <Col :xs="12" :sm="6">
        <div class="stat-card">
          <Statistic title="年度交付模块" :value="statistics.totalDelivery" suffix="个" />
        </div>
      </Col>
      <Col :xs="12" :sm="6">
        <div class="stat-card">
          <Statistic title="月均交付" :value="statistics.monthlyAvg" :precision="1" suffix="个" />
        </div>
      </Col>
      <Col :xs="12" :sm="6">
        <div class="stat-card">
          <Statistic title="峰值月份" :value="statistics.peakMonth" />
        </div>
      </Col>
      <Col :xs="12" :sm="6">
        <div class="stat-card">
          <Statistic title="同比增长" :value="statistics.growthRate" suffix="%" value-style="color: #52c41a" />
        </div>
      </Col>
    </Row>

    <!-- 趋势图表 -->
    <Row :gutter="[16, 16]">
      <Col :xs="24" :lg="18">
        <BaseCard :title="chartType === 'delivery' ? '模块交付趋势' : '学习趋势'" :loading="loading">
          <ChartContainer
            :option="chartType === 'delivery' ? deliveryChartOption : learningChartOption"
            :height="380"
          />
        </BaseCard>
      </Col>

      <Col :xs="24" :lg="6">
        <BaseCard title="周环比数据">
          <div class="weekly-stats">
            <div v-for="item in weeklyComparison" :key="item.label" class="weekly-item">
              <div class="weekly-label">{{ item.label }}</div>
              <div class="weekly-value">
                <span class="value">{{ item.value }}</span>
                <Tag :color="item.trend === 'up' ? 'green' : 'red'" size="small">
                  {{ item.trend === 'up' ? '+' : '-' }}{{ item.change }}%
                </Tag>
              </div>
            </div>
          </div>
        </BaseCard>

        <BaseCard title="热门模块" style="margin-top: 16px">
          <div class="hot-modules">
            <div class="module-item">
              <span class="rank">1</span>
              <span class="name">新课标解读</span>
              <span class="count">1,245人</span>
            </div>
            <div class="module-item">
              <span class="rank">2</span>
              <span class="name">课堂教学设计</span>
              <span class="count">986人</span>
            </div>
            <div class="module-item">
              <span class="rank">3</span>
              <span class="name">学科核心素养</span>
              <span class="count">875人</span>
            </div>
            <div class="module-item">
              <span class="rank">4</span>
              <span class="name">信息技术融合</span>
              <span class="count">654人</span>
            </div>
            <div class="module-item">
              <span class="rank">5</span>
              <span class="name">教学评价方法</span>
              <span class="count">532人</span>
            </div>
          </div>
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.trend-analysis-page {
  .stats-row {
    margin-bottom: 16px;

    .stat-card {
      background: #fff;
      padding: 20px;
      border-radius: @radius-lg;
      box-shadow: @shadow-sm;
    }
  }

  .weekly-stats {
    .weekly-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid @color-border-light;

      &:last-child {
        border-bottom: none;
      }

      .weekly-label {
        color: @color-text-secondary;
        font-size: 13px;
      }

      .weekly-value {
        display: flex;
        align-items: center;
        gap: 8px;

        .value {
          font-size: 16px;
          font-weight: 600;
        }
      }
    }
  }

  .hot-modules {
    .module-item {
      display: flex;
      align-items: center;
      padding: 10px 0;
      border-bottom: 1px solid @color-border-light;

      &:last-child {
        border-bottom: none;
      }

      .rank {
        width: 20px;
        height: 20px;
        line-height: 20px;
        text-align: center;
        background: @color-bg-tertiary;
        border-radius: 4px;
        font-size: 12px;
        font-weight: 600;
        margin-right: 10px;

        &:first-child {
          background: #ffd700;
          color: #fff;
        }
      }

      &:nth-child(1) .rank { background: linear-gradient(135deg, #ffd700, #ffb800); color: #fff; }
      &:nth-child(2) .rank { background: linear-gradient(135deg, #c0c0c0, #a0a0a0); color: #fff; }
      &:nth-child(3) .rank { background: linear-gradient(135deg, #cd7f32, #b5651d); color: #fff; }

      .name {
        flex: 1;
        font-size: 13px;
        color: @color-text;
      }

      .count {
        font-size: 12px;
        color: @color-text-tertiary;
      }
    }
  }
}
</style>
