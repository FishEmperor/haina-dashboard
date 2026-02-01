<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Statistic, Tag, Progress, Table, Badge, DatePicker, Timeline } from 'ant-design-vue'
import { GlobalFilter, BaseCard, ChartContainer, MetricCard } from '@/components/common'
import type { EChartsOption } from 'echarts'
import dayjs from 'dayjs'

const { RangePicker } = DatePicker
const loading = ref(false)

// 运营统计
const operationStats = ref({
  todaySessions: 8,
  weekSessions: 45,
  monthSessions: 156,
  totalParticipants: 2450,
  avgAttendance: 92.5,
  avgSatisfaction: 4.6
})

// 今日培训列表
const todayTrainings = ref([
  { id: '1', time: '09:00-12:00', module: '新课标解读', school: '杭州二中', expert: '张教授', participants: 45, status: 'completed' },
  { id: '2', time: '14:00-17:00', module: '教学设计', school: '学军中学', expert: '李讲师', participants: 38, status: 'ongoing' },
  { id: '3', time: '14:30-17:30', module: '课堂管理', school: '宁波外国语', expert: '王研究员', participants: 52, status: 'ongoing' },
  { id: '4', time: '19:00-21:00', module: '在线研讨', school: '线上', expert: '陈博士', participants: 120, status: 'pending' }
])

const columns = [
  { title: '时间', dataIndex: 'time', key: 'time', width: 120 },
  { title: '培训模块', dataIndex: 'module', key: 'module' },
  { title: '学校', dataIndex: 'school', key: 'school', width: 120 },
  { title: '专家', dataIndex: 'expert', key: 'expert', width: 100 },
  { title: '参训人数', dataIndex: 'participants', key: 'participants', width: 100 },
  { title: '状态', key: 'status', width: 100 }
]

// 周培训趋势
const weekTrendOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'axis' },
  legend: { data: ['培训场次', '参训人数'], bottom: 0 },
  grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
  xAxis: { type: 'category', data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'] },
  yAxis: [
    { type: 'value', name: '场次' },
    { type: 'value', name: '人数' }
  ],
  series: [
    { name: '培训场次', type: 'bar', data: [8, 12, 10, 15, 18, 5, 3], itemStyle: { color: '#1677ff' } },
    { name: '参训人数', type: 'line', yAxisIndex: 1, data: [120, 180, 150, 225, 270, 75, 45], lineStyle: { color: '#52c41a' }, itemStyle: { color: '#52c41a' } }
  ]
}))

function getStatusTag(status: string) {
  switch (status) {
    case 'completed': return { color: 'green', text: '已完成' }
    case 'ongoing': return { color: 'blue', text: '进行中' }
    case 'pending': return { color: 'orange', text: '待开始' }
    default: return { color: 'default', text: '未知' }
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
  <div class="training-operation-page">
    <GlobalFilter :show-region="false" :show-school="false" :show-year-quarter="false">
      <RangePicker :default-value="[dayjs(), dayjs().add(7, 'day')]" />
    </GlobalFilter>

    <Row :gutter="[16, 16]" class="stats-row">
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="今日培训" :value="operationStats.todaySessions" suffix="场" color="#1677ff" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="本周培训" :value="operationStats.weekSessions" suffix="场" color="#52c41a" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="本月培训" :value="operationStats.monthSessions" suffix="场" color="#722ed1" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="累计参训" :value="operationStats.totalParticipants" suffix="人" color="#fa8c16" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="平均出勤率" :value="operationStats.avgAttendance" type="percent" :precision="1" color="#13c2c2" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="平均满意度" :value="operationStats.avgSatisfaction" suffix="分" :precision="1" color="#eb2f96" />
      </Col>
    </Row>

    <Row :gutter="[16, 16]">
      <Col :xs="24" :lg="14">
        <BaseCard title="今日培训安排" :loading="loading">
          <template #extra>
            <Badge :count="todayTrainings.length" :number-style="{ backgroundColor: '#1677ff' }">
              <span>共{{ todayTrainings.length }}场</span>
            </Badge>
          </template>
          <Table :columns="columns" :data-source="todayTrainings" :pagination="false" size="small">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'status'">
                <Tag :color="getStatusTag(record.status).color">
                  {{ getStatusTag(record.status).text }}
                </Tag>
              </template>
            </template>
          </Table>
        </BaseCard>
      </Col>
      <Col :xs="24" :lg="10">
        <BaseCard title="本周培训趋势" :loading="loading">
          <ChartContainer :option="weekTrendOption" :height="300" />
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.training-operation-page {
  .stats-row {
    margin-bottom: 16px;
  }
}
</style>
