<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Statistic, Tag, Progress, Timeline, Badge, Table, DatePicker } from 'ant-design-vue'
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  SyncOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons-vue'
import { GlobalFilter, BaseCard, ChartContainer, StatusBar } from '@/components/common'
import type { EChartsOption } from 'echarts'
import dayjs from 'dayjs'

const { RangePicker } = DatePicker

const loading = ref(false)
const dateRange = ref<[dayjs.Dayjs, dayjs.Dayjs]>([
  dayjs().subtract(7, 'day'),
  dayjs()
])

// 运营核心数据
const operationStats = ref({
  totalSessions: 156,
  completedSessions: 142,
  ongoingSessions: 8,
  pendingSessions: 6,
  avgAttendance: 92.5,
  avgSatisfaction: 4.5
})

// 状态统计
const statusItems = computed(() => [
  { key: 'completed', label: '已完成', value: operationStats.value.completedSessions, status: 'success' as const },
  { key: 'ongoing', label: '进行中', value: operationStats.value.ongoingSessions, status: 'processing' as const },
  { key: 'pending', label: '待开始', value: operationStats.value.pendingSessions, status: 'warning' as const }
])

// 周培训量趋势
const weeklyTrendOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'axis'
  },
  legend: {
    data: ['培训场次', '参训人数'],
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
    data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
  },
  yAxis: [
    { type: 'value', name: '场次' },
    { type: 'value', name: '人数' }
  ],
  series: [
    {
      name: '培训场次',
      type: 'bar',
      data: [8, 12, 10, 15, 18, 5, 3],
      itemStyle: { color: '#1677ff' }
    },
    {
      name: '参训人数',
      type: 'line',
      yAxisIndex: 1,
      data: [120, 180, 150, 225, 270, 75, 45],
      smooth: true,
      lineStyle: { color: '#52c41a' },
      itemStyle: { color: '#52c41a' }
    }
  ]
}))

// 区域培训分布
const regionDistributionOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c}场 ({d}%)'
  },
  legend: {
    orient: 'vertical',
    right: '5%',
    top: 'center'
  },
  series: [
    {
      type: 'pie',
      radius: ['0%', '65%'],
      center: ['40%', '50%'],
      roseType: 'radius',
      data: [
        { value: 42, name: '杭州', itemStyle: { color: '#1677ff' } },
        { value: 35, name: '宁波', itemStyle: { color: '#52c41a' } },
        { value: 28, name: '温州', itemStyle: { color: '#722ed1' } },
        { value: 25, name: '嘉兴', itemStyle: { color: '#fa8c16' } },
        { value: 18, name: '绍兴', itemStyle: { color: '#13c2c2' } },
        { value: 8, name: '湖州', itemStyle: { color: '#eb2f96' } }
      ]
    }
  ]
}))

// 今日培训安排
const todaySchedule = ref([
  { id: '1', time: '09:00-12:00', module: '新课标解读', school: '杭州二中', expert: '张教授', status: 'completed', attendance: 45 },
  { id: '2', time: '14:00-17:00', module: '教学设计实践', school: '宁波外国语', expert: '李讲师', status: 'ongoing', attendance: 38 },
  { id: '3', time: '14:30-17:30', module: '学科核心素养', school: '温州中学', expert: '王研究员', status: 'ongoing', attendance: 52 },
  { id: '4', time: '19:00-21:00', module: '信息技术融合', school: '在线培训', expert: '陈博士', status: 'pending', attendance: 0 }
])

const scheduleColumns = [
  { title: '时间', dataIndex: 'time', key: 'time', width: 120 },
  { title: '培训模块', dataIndex: 'module', key: 'module' },
  { title: '学校', dataIndex: 'school', key: 'school', width: 120 },
  { title: '专家', dataIndex: 'expert', key: 'expert', width: 100 },
  { title: '状态', dataIndex: 'status', key: 'status', width: 100 },
  { title: '参训人数', dataIndex: 'attendance', key: 'attendance', width: 100 }
]

// 最近动态
const recentActivities = ref([
  { type: 'success', content: '杭州二中《新课标解读》培训圆满完成，满意度4.8分', time: '12:30' },
  { type: 'processing', content: '宁波外国语《教学设计实践》培训正在进行中', time: '14:00' },
  { type: 'warning', content: '温州第三中学明日培训专家档期待确认', time: '13:45' },
  { type: 'info', content: '本周已完成培训56场，超额完成目标10%', time: '10:00' }
])

function getStatusTag(status: string) {
  switch (status) {
    case 'completed':
      return { color: 'green', text: '已完成', icon: CheckCircleOutlined }
    case 'ongoing':
      return { color: 'blue', text: '进行中', icon: SyncOutlined }
    case 'pending':
      return { color: 'orange', text: '待开始', icon: ClockCircleOutlined }
    default:
      return { color: 'default', text: '未知', icon: ExclamationCircleOutlined }
  }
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
  <div class="service-operation-page">
    <GlobalFilter :show-region="false" :show-school="false" :show-year-quarter="false">
      <RangePicker v-model:value="dateRange" />
    </GlobalFilter>

    <!-- 核心指标 -->
    <Row :gutter="[16, 16]" class="stats-row">
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card">
          <Statistic title="培训总场次" :value="operationStats.totalSessions" suffix="场" />
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card success">
          <Statistic title="已完成" :value="operationStats.completedSessions" suffix="场" value-style="color: #52c41a" />
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card">
          <Statistic title="进行中" :value="operationStats.ongoingSessions" suffix="场" value-style="color: #1677ff" />
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card">
          <Statistic title="待开始" :value="operationStats.pendingSessions" suffix="场" value-style="color: #faad14" />
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card">
          <Statistic title="平均出勤率" :value="operationStats.avgAttendance" :precision="1" suffix="%" />
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card">
          <Statistic title="平均满意度" :value="operationStats.avgSatisfaction" :precision="1" suffix="分" />
        </div>
      </Col>
    </Row>

    <Row :gutter="[16, 16]">
      <!-- 周培训趋势 -->
      <Col :xs="24" :lg="14">
        <BaseCard title="本周培训趋势" :loading="loading">
          <ChartContainer :option="weeklyTrendOption" :height="300" />
        </BaseCard>
      </Col>

      <!-- 区域分布 -->
      <Col :xs="24" :lg="10">
        <BaseCard title="区域培训分布" :loading="loading">
          <ChartContainer :option="regionDistributionOption" :height="300" />
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <!-- 今日安排 -->
      <Col :xs="24" :lg="16">
        <BaseCard title="今日培训安排">
          <template #extra>
            <Badge :count="4" :number-style="{ backgroundColor: '#1677ff' }">
              <span>共4场培训</span>
            </Badge>
          </template>
          <Table :columns="scheduleColumns" :data-source="todaySchedule" :pagination="false" size="small">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'status'">
                <Tag :color="getStatusTag(record.status).color">
                  <component :is="getStatusTag(record.status).icon" :spin="record.status === 'ongoing'" />
                  {{ getStatusTag(record.status).text }}
                </Tag>
              </template>
              <template v-else-if="column.key === 'attendance'">
                <span v-if="record.status === 'pending'">-</span>
                <span v-else>{{ record.attendance }}人</span>
              </template>
            </template>
          </Table>
        </BaseCard>
      </Col>

      <!-- 最近动态 -->
      <Col :xs="24" :lg="8">
        <BaseCard title="运营动态">
          <Timeline>
            <Timeline.Item v-for="(activity, index) in recentActivities" :key="index" :color="activity.type === 'success' ? 'green' : activity.type === 'warning' ? 'orange' : 'blue'">
              <p class="activity-content">{{ activity.content }}</p>
              <p class="activity-time">{{ activity.time }}</p>
            </Timeline.Item>
          </Timeline>
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.service-operation-page {
  .stats-row {
    margin-bottom: 16px;

    .stat-card {
      background: #fff;
      padding: 20px;
      border-radius: @radius-lg;
      box-shadow: @shadow-sm;

      &.success {
        border-left: 3px solid @color-success;
      }
    }
  }

  .activity-content {
    margin: 0;
    font-size: 13px;
    color: @color-text;
  }

  .activity-time {
    margin: 4px 0 0 0;
    font-size: 12px;
    color: @color-text-tertiary;
  }
}
</style>
