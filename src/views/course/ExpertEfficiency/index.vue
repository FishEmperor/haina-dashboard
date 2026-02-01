<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Avatar, Tag, Progress, Table, Rate, Select, Card, Statistic, Tooltip } from 'ant-design-vue'
import { UserOutlined, ClockCircleOutlined, StarOutlined, RiseOutlined, FallOutlined } from '@ant-design/icons-vue'
import { GlobalFilter, BaseCard, ChartContainer, MetricCard, RankingList } from '@/components/common'
import type { EChartsOption } from 'echarts'

const loading = ref(false)

// 专家效能统计
const efficiencyStats = ref({
  totalExperts: 86,
  avgUtilization: 78.5,
  avgSatisfaction: 4.6,
  totalHours: 4280,
  avgHoursPerExpert: 49.8,
  costEfficiency: 1.25
})

// 专家利用率分布
const utilizationDistOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'item' },
  legend: { bottom: 0 },
  series: [{
    type: 'pie',
    radius: ['40%', '70%'],
    center: ['50%', '45%'],
    data: [
      { value: 32, name: '高利用(>80%)', itemStyle: { color: '#52c41a' } },
      { value: 38, name: '正常(60-80%)', itemStyle: { color: '#1677ff' } },
      { value: 12, name: '偏低(40-60%)', itemStyle: { color: '#faad14' } },
      { value: 4, name: '闲置(<40%)', itemStyle: { color: '#ff4d4f' } }
    ]
  }]
}))

// 专家效能趋势
const efficiencyTrendOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'axis' },
  legend: { data: ['利用率', '满意度', '成本效率'], bottom: 0 },
  grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
  xAxis: { type: 'category', data: ['1月', '2月', '3月', '4月', '5月', '6月'] },
  yAxis: [
    { type: 'value', name: '百分比', min: 60, max: 100 },
    { type: 'value', name: '效率', min: 1, max: 1.5 }
  ],
  series: [
    { name: '利用率', type: 'line', data: [72, 68, 75, 78, 80, 79], lineStyle: { color: '#1677ff' }, itemStyle: { color: '#1677ff' } },
    { name: '满意度', type: 'line', data: [92, 88, 90, 92, 93, 92], lineStyle: { color: '#52c41a' }, itemStyle: { color: '#52c41a' } },
    { name: '成本效率', type: 'line', yAxisIndex: 1, data: [1.15, 1.12, 1.20, 1.22, 1.28, 1.25], lineStyle: { color: '#722ed1' }, itemStyle: { color: '#722ed1' } }
  ]
}))

// 学科专家分布
const subjectDistOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
  xAxis: { type: 'value' },
  yAxis: { type: 'category', data: ['语文', '数学', '英语', '物理', '化学', '通用'] },
  series: [{
    type: 'bar',
    data: [
      { value: 15, itemStyle: { color: '#1677ff' } },
      { value: 18, itemStyle: { color: '#52c41a' } },
      { value: 12, itemStyle: { color: '#faad14' } },
      { value: 14, itemStyle: { color: '#722ed1' } },
      { value: 10, itemStyle: { color: '#13c2c2' } },
      { value: 17, itemStyle: { color: '#eb2f96' } }
    ],
    label: { show: true, position: 'right' }
  }]
}))

// 专家效能列表
const expertList = ref([
  { id: '1', name: '张教授', level: '高级', subject: '语文', hours: 156, utilization: 92, satisfaction: 4.9, trend: 'up' },
  { id: '2', name: '李研究员', level: '高级', subject: '数学', hours: 142, utilization: 85, satisfaction: 4.8, trend: 'up' },
  { id: '3', name: '王讲师', level: '中级', subject: '英语', hours: 128, utilization: 78, satisfaction: 4.7, trend: 'flat' },
  { id: '4', name: '陈博士', level: '高级', subject: '物理', hours: 115, utilization: 72, satisfaction: 4.6, trend: 'down' },
  { id: '5', name: '刘老师', level: '初级', subject: '化学', hours: 98, utilization: 65, satisfaction: 4.5, trend: 'up' },
  { id: '6', name: '赵专家', level: '高级', subject: '通用', hours: 168, utilization: 95, satisfaction: 4.9, trend: 'up' }
])

const expertColumns = [
  { title: '专家', key: 'name', width: 160 },
  { title: '级别', dataIndex: 'level', key: 'level', width: 80 },
  { title: '学科', dataIndex: 'subject', key: 'subject', width: 80 },
  { title: '授课时长', key: 'hours', width: 100 },
  { title: '利用率', key: 'utilization', width: 120 },
  { title: '满意度', key: 'satisfaction', width: 140 },
  { title: '趋势', key: 'trend', width: 80 }
]

// 成本效益分析
const costAnalysis = ref([
  { category: '高级专家', count: 28, avgCost: 800, avgRevenue: 1050, roi: 1.31 },
  { category: '中级专家', count: 35, avgCost: 500, avgRevenue: 620, roi: 1.24 },
  { category: '初级专家', count: 23, avgCost: 300, avgRevenue: 360, roi: 1.20 }
])

// 专家效能排行
const expertRanking = computed(() => [
  { rank: 1, name: '赵专家', value: 95, extra: '4.9分', trend: 'up' as const },
  { rank: 2, name: '张教授', value: 92, extra: '4.9分', trend: 'up' as const },
  { rank: 3, name: '李研究员', value: 85, extra: '4.8分', trend: 'flat' as const },
  { rank: 4, name: '王讲师', value: 78, extra: '4.7分', trend: 'up' as const },
  { rank: 5, name: '陈博士', value: 72, extra: '4.6分', trend: 'down' as const }
])

function getTrendIcon(trend: string) {
  switch (trend) {
    case 'up': return { icon: RiseOutlined, color: '#52c41a' }
    case 'down': return { icon: FallOutlined, color: '#ff4d4f' }
    default: return { icon: null, color: '#8c8c8c' }
  }
}

function getUtilizationColor(value: number) {
  if (value >= 80) return '#52c41a'
  if (value >= 60) return '#1677ff'
  if (value >= 40) return '#faad14'
  return '#ff4d4f'
}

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
  <div class="expert-efficiency-page">
    <GlobalFilter :show-region="false" :show-school="false" />

    <Row :gutter="[16, 16]" class="stats-row">
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="专家总数" :value="efficiencyStats.totalExperts" suffix="人" color="#1677ff" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="平均利用率" :value="efficiencyStats.avgUtilization" type="percent" :precision="1" color="#52c41a" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="平均满意度" :value="efficiencyStats.avgSatisfaction" suffix="分" :precision="1" color="#fa8c16" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="总授课时长" :value="efficiencyStats.totalHours" suffix="时" color="#722ed1" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="人均课时" :value="efficiencyStats.avgHoursPerExpert" suffix="时" :precision="1" color="#13c2c2" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="成本效率" :value="efficiencyStats.costEfficiency" suffix="倍" :precision="2" color="#eb2f96" />
      </Col>
    </Row>

    <Row :gutter="[16, 16]">
      <Col :xs="24" :lg="8">
        <BaseCard title="利用率分布" :loading="loading">
          <ChartContainer :option="utilizationDistOption" :height="280" />
        </BaseCard>
      </Col>
      <Col :xs="24" :lg="8">
        <BaseCard title="学科专家分布" :loading="loading">
          <ChartContainer :option="subjectDistOption" :height="280" />
        </BaseCard>
      </Col>
      <Col :xs="24" :lg="8">
        <BaseCard title="效能排行">
          <RankingList :data="expertRanking" unit="%" :show-trend="true" />
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <Col :span="24">
        <BaseCard title="专家效能趋势" :loading="loading">
          <ChartContainer :option="efficiencyTrendOption" :height="300" />
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <Col :xs="24" :lg="16">
        <BaseCard title="专家效能明细">
          <Table :columns="expertColumns" :data-source="expertList" :pagination="false" size="small">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'name'">
                <div style="display: flex; align-items: center; gap: 8px">
                  <Avatar :size="32"><template #icon><UserOutlined /></template></Avatar>
                  <span>{{ record.name }}</span>
                </div>
              </template>
              <template v-else-if="column.key === 'hours'">
                {{ record.hours }}课时
              </template>
              <template v-else-if="column.key === 'utilization'">
                <Progress
                  :percent="record.utilization"
                  :stroke-color="getUtilizationColor(record.utilization)"
                  size="small"
                  style="width: 80px"
                />
              </template>
              <template v-else-if="column.key === 'satisfaction'">
                <Rate :value="record.satisfaction" disabled allow-half :style="{ fontSize: '12px' }" />
                <span style="margin-left: 4px">{{ record.satisfaction }}</span>
              </template>
              <template v-else-if="column.key === 'trend'">
                <component
                  v-if="getTrendIcon(record.trend).icon"
                  :is="getTrendIcon(record.trend).icon"
                  :style="{ color: getTrendIcon(record.trend).color, fontSize: '16px' }"
                />
                <span v-else style="color: #8c8c8c">—</span>
              </template>
            </template>
          </Table>
        </BaseCard>
      </Col>
      <Col :xs="24" :lg="8">
        <BaseCard title="成本效益分析">
          <div class="cost-analysis-list">
            <div v-for="item in costAnalysis" :key="item.category" class="cost-item">
              <div class="cost-header">
                <span class="category">{{ item.category }}</span>
                <Tag :color="item.roi >= 1.3 ? 'green' : item.roi >= 1.2 ? 'blue' : 'orange'">
                  ROI {{ item.roi }}
                </Tag>
              </div>
              <div class="cost-detail">
                <div class="detail-item">
                  <span class="label">人数</span>
                  <span class="value">{{ item.count }}人</span>
                </div>
                <div class="detail-item">
                  <span class="label">均成本</span>
                  <span class="value">¥{{ item.avgCost }}/时</span>
                </div>
                <div class="detail-item">
                  <span class="label">均产出</span>
                  <span class="value highlight">¥{{ item.avgRevenue }}/时</span>
                </div>
              </div>
              <Progress
                :percent="(item.roi - 1) * 100"
                :stroke-color="item.roi >= 1.3 ? '#52c41a' : item.roi >= 1.2 ? '#1677ff' : '#faad14'"
                :format="() => `+${((item.roi - 1) * 100).toFixed(0)}%`"
                size="small"
              />
            </div>
          </div>
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.expert-efficiency-page {
  .stats-row {
    margin-bottom: 16px;
  }

  .cost-analysis-list {
    .cost-item {
      padding: 16px;
      background: #fafafa;
      border-radius: 8px;
      margin-bottom: 12px;

      &:last-child {
        margin-bottom: 0;
      }

      .cost-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;

        .category {
          font-weight: 600;
        }
      }

      .cost-detail {
        display: flex;
        justify-content: space-between;
        margin-bottom: 12px;

        .detail-item {
          text-align: center;

          .label {
            display: block;
            font-size: 12px;
            color: #8c8c8c;
            margin-bottom: 2px;
          }

          .value {
            font-size: 13px;

            &.highlight {
              color: #52c41a;
              font-weight: 500;
            }
          }
        }
      }
    }
  }
}
</style>
