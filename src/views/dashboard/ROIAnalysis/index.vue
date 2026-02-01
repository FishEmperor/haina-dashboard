<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Select, Statistic, Tag, Table, Tooltip, Progress } from 'ant-design-vue'
import { ArrowUpOutlined, ArrowDownOutlined, InfoCircleOutlined } from '@ant-design/icons-vue'
import { GlobalFilter, BaseCard, ChartContainer } from '@/components/common'
import type { EChartsOption } from 'echarts'

const loading = ref(false)
const selectedYear = ref<number>(2024)

// 年份选项
const yearOptions = [
  { label: '2024年', value: 2024 },
  { label: '2023年', value: 2023 },
  { label: '2022年', value: 2022 }
]

// ROI 核心数据
const roiData = ref({
  totalInvestment: 2580000,
  totalReturn: 4120000,
  roi: 59.7,
  roiTrend: 8.5,
  costPerStudent: 856,
  revenuePerSchool: 26410
})

// ROI 趋势图
const roiTrendOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'axis'
  },
  legend: {
    data: ['投入', '产出', 'ROI'],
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
    data: ['Q1', 'Q2', 'Q3', 'Q4']
  },
  yAxis: [
    {
      type: 'value',
      name: '金额(万)',
      axisLabel: { formatter: '{value}' }
    },
    {
      type: 'value',
      name: 'ROI(%)',
      axisLabel: { formatter: '{value}%' }
    }
  ],
  series: [
    {
      name: '投入',
      type: 'bar',
      data: [52, 68, 75, 63],
      itemStyle: { color: '#1677ff' }
    },
    {
      name: '产出',
      type: 'bar',
      data: [78, 95, 125, 112],
      itemStyle: { color: '#52c41a' }
    },
    {
      name: 'ROI',
      type: 'line',
      yAxisIndex: 1,
      data: [50, 40, 67, 78],
      lineStyle: { color: '#fa8c16', width: 2 },
      itemStyle: { color: '#fa8c16' }
    }
  ]
}))

// 投入结构饼图
const investmentPieOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c}万 ({d}%)'
  },
  legend: {
    orient: 'vertical',
    right: '5%',
    top: 'center'
  },
  series: [
    {
      type: 'pie',
      radius: ['40%', '65%'],
      center: ['40%', '50%'],
      data: [
        { value: 98, name: '专家费用', itemStyle: { color: '#1677ff' } },
        { value: 65, name: '平台运营', itemStyle: { color: '#52c41a' } },
        { value: 48, name: '课程开发', itemStyle: { color: '#722ed1' } },
        { value: 32, name: '市场推广', itemStyle: { color: '#fa8c16' } },
        { value: 15, name: '其他支出', itemStyle: { color: '#8c8c8c' } }
      ]
    }
  ]
}))

// 区域 ROI 排行
const regionROIList = ref([
  { region: '绍兴', investment: 35, return: 68, roi: 94.3 },
  { region: '宁波', investment: 52, return: 92, roi: 76.9 },
  { region: '杭州', investment: 68, return: 115, roi: 69.1 },
  { region: '嘉兴', investment: 42, return: 65, roi: 54.8 },
  { region: '温州', investment: 38, return: 55, roi: 44.7 },
  { region: '湖州', investment: 23, return: 27, roi: 17.4 }
])

const columns = [
  { title: '区域', dataIndex: 'region', key: 'region', width: 80 },
  { title: '投入(万)', dataIndex: 'investment', key: 'investment', width: 100 },
  { title: '产出(万)', dataIndex: 'return', key: 'return', width: 100 },
  { title: 'ROI', dataIndex: 'roi', key: 'roi', width: 120 }
]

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
  <div class="roi-analysis-page">
    <GlobalFilter :show-region="false" :show-school="false" :show-year-quarter="false">
      <Select v-model:value="selectedYear" :options="yearOptions" style="width: 100px" />
    </GlobalFilter>

    <!-- 核心指标 -->
    <Row :gutter="[16, 16]" class="stats-row">
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card">
          <Statistic title="总投入" :value="roiData.totalInvestment" :precision="0" prefix="¥" />
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card">
          <Statistic title="总产出" :value="roiData.totalReturn" :precision="0" prefix="¥" value-style="color: #52c41a" />
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card highlight">
          <Statistic title="ROI" :value="roiData.roi" :precision="1" suffix="%" />
          <Tag color="green" size="small" style="margin-top: 8px">
            <ArrowUpOutlined /> +{{ roiData.roiTrend }}%
          </Tag>
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card">
          <Statistic title="人均成本" :value="roiData.costPerStudent" :precision="0" prefix="¥" />
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card">
          <Statistic title="校均产出" :value="roiData.revenuePerSchool" :precision="0" prefix="¥" />
        </div>
      </Col>
    </Row>

    <Row :gutter="[16, 16]">
      <!-- ROI 趋势 -->
      <Col :xs="24" :lg="14">
        <BaseCard title="季度ROI趋势" :loading="loading">
          <ChartContainer :option="roiTrendOption" :height="320" />
        </BaseCard>
      </Col>

      <!-- 投入结构 -->
      <Col :xs="24" :lg="10">
        <BaseCard title="投入结构分析" :loading="loading">
          <ChartContainer :option="investmentPieOption" :height="320" />
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <!-- 区域 ROI 排行 -->
      <Col :xs="24" :lg="12">
        <BaseCard title="区域ROI排行">
          <Table :columns="columns" :data-source="regionROIList" :pagination="false" size="small">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'roi'">
                <div class="roi-cell">
                  <Progress
                    :percent="record.roi"
                    :show-info="false"
                    size="small"
                    :stroke-color="record.roi >= 60 ? '#52c41a' : record.roi >= 40 ? '#faad14' : '#ff4d4f'"
                    style="width: 60px"
                  />
                  <span :style="{ color: record.roi >= 60 ? '#52c41a' : record.roi >= 40 ? '#faad14' : '#ff4d4f' }">
                    {{ record.roi }}%
                  </span>
                </div>
              </template>
            </template>
          </Table>
        </BaseCard>
      </Col>

      <!-- ROI 分析建议 -->
      <Col :xs="24" :lg="12">
        <BaseCard title="ROI优化建议">
          <div class="suggestion-list">
            <div class="suggestion-item success">
              <div class="suggestion-icon">💡</div>
              <div class="suggestion-content">
                <div class="suggestion-title">绍兴模式推广</div>
                <div class="suggestion-desc">绍兴区域ROI达94.3%，建议总结其成功经验并推广至其他区域</div>
              </div>
            </div>
            <div class="suggestion-item warning">
              <div class="suggestion-icon">⚠️</div>
              <div class="suggestion-content">
                <div class="suggestion-title">湖州区域优化</div>
                <div class="suggestion-desc">湖州ROI仅17.4%，需分析原因并制定改进计划</div>
              </div>
            </div>
            <div class="suggestion-item info">
              <div class="suggestion-icon">📊</div>
              <div class="suggestion-content">
                <div class="suggestion-title">成本结构优化</div>
                <div class="suggestion-desc">专家费用占比38%偏高，可探索线上培训方式降低成本</div>
              </div>
            </div>
            <div class="suggestion-item info">
              <div class="suggestion-icon">🎯</div>
              <div class="suggestion-content">
                <div class="suggestion-title">续约率提升</div>
                <div class="suggestion-desc">提升续约率5%可增加ROI约12个百分点</div>
              </div>
            </div>
          </div>
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.roi-analysis-page {
  .stats-row {
    margin-bottom: 16px;

    .stat-card {
      background: #fff;
      padding: 20px;
      border-radius: @radius-lg;
      box-shadow: @shadow-sm;

      &.highlight {
        background: linear-gradient(135deg, #1677ff 0%, #0958d9 100%);

        :deep(.ant-statistic-title),
        :deep(.ant-statistic-content) {
          color: #fff;
        }
      }
    }
  }

  .roi-cell {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .suggestion-list {
    .suggestion-item {
      display: flex;
      gap: 12px;
      padding: 16px;
      border-radius: @radius-base;
      margin-bottom: 12px;
      background: @color-bg-secondary;

      &:last-child {
        margin-bottom: 0;
      }

      &.success { border-left: 3px solid @color-success; }
      &.warning { border-left: 3px solid @color-warning; }
      &.info { border-left: 3px solid @color-primary; }

      .suggestion-icon {
        font-size: 24px;
      }

      .suggestion-content {
        .suggestion-title {
          font-weight: 600;
          margin-bottom: 4px;
        }

        .suggestion-desc {
          font-size: 13px;
          color: @color-text-secondary;
        }
      }
    }
  }
}
</style>
