<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Avatar, Tag, Table, Badge, Timeline, Rate, Tooltip, Select } from 'ant-design-vue'
import { UserOutlined, PhoneOutlined, MailOutlined, CalendarOutlined } from '@ant-design/icons-vue'
import { GlobalFilter, BaseCard, ChartContainer, MetricCard, RankingList } from '@/components/common'
import type { EChartsOption } from 'echarts'

const loading = ref(false)

// 专家统计
const expertStats = ref({
  totalExperts: 86,
  activeExperts: 72,
  avgUtilization: 78.5,
  monthlyHours: 1240
})

// 专家列表
const expertList = ref([
  { id: '1', name: '张教授', level: '高级', subject: '语文', hours: 156, rating: 4.9, status: 'available' },
  { id: '2', name: '李研究员', level: '高级', subject: '数学', hours: 142, rating: 4.8, status: 'busy' },
  { id: '3', name: '王讲师', level: '中级', subject: '英语', hours: 128, rating: 4.7, status: 'available' },
  { id: '4', name: '陈博士', level: '高级', subject: '物理', hours: 115, rating: 4.6, status: 'busy' },
  { id: '5', name: '刘老师', level: '初级', subject: '化学', hours: 98, rating: 4.5, status: 'available' }
])

const expertColumns = [
  { title: '专家', key: 'name', width: 150 },
  { title: '级别', dataIndex: 'level', key: 'level', width: 80 },
  { title: '学科', dataIndex: 'subject', key: 'subject', width: 80 },
  { title: '授课时长', dataIndex: 'hours', key: 'hours', width: 100 },
  { title: '评分', key: 'rating', width: 120 },
  { title: '状态', key: 'status', width: 100 }
]

// 专家分布
const expertDistOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'item' },
  legend: { bottom: 0 },
  series: [{
    type: 'pie',
    radius: ['40%', '70%'],
    center: ['50%', '45%'],
    data: [
      { value: 28, name: '高级专家', itemStyle: { color: '#722ed1' } },
      { value: 35, name: '中级专家', itemStyle: { color: '#1677ff' } },
      { value: 23, name: '初级专家', itemStyle: { color: '#52c41a' } }
    ]
  }]
}))

// 联络记录
const contactRecords = ref([
  { date: '2024-01-15 14:30', expert: '张教授', type: '档期确认', content: '确认2月份培训档期' },
  { date: '2024-01-14 10:00', expert: '李研究员', type: '课程对接', content: '讨论新模块开发方案' },
  { date: '2024-01-13 16:20', expert: '王讲师', type: '费用结算', content: '1月份劳务费结算' }
])

function getStatusTag(status: string) {
  switch (status) {
    case 'available': return { color: 'green', text: '可约' }
    case 'busy': return { color: 'red', text: '忙碌' }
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
  <div class="expert-resource-page">
    <GlobalFilter :show-region="false" :show-school="false" />

    <Row :gutter="[16, 16]" class="stats-row">
      <Col :xs="12" :sm="6">
        <MetricCard title="专家总数" :value="expertStats.totalExperts" suffix="人" color="#722ed1" />
      </Col>
      <Col :xs="12" :sm="6">
        <MetricCard title="活跃专家" :value="expertStats.activeExperts" suffix="人" color="#1677ff" />
      </Col>
      <Col :xs="12" :sm="6">
        <MetricCard title="平均利用率" :value="expertStats.avgUtilization" type="percent" :precision="1" color="#52c41a" />
      </Col>
      <Col :xs="12" :sm="6">
        <MetricCard title="月度课时" :value="expertStats.monthlyHours" suffix="课时" color="#fa8c16" />
      </Col>
    </Row>

    <Row :gutter="[16, 16]">
      <Col :xs="24" :lg="16">
        <BaseCard title="专家资源列表" :loading="loading">
          <Table :columns="expertColumns" :data-source="expertList" :pagination="false" size="small">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'name'">
                <div style="display: flex; align-items: center; gap: 8px">
                  <Avatar :size="32"><template #icon><UserOutlined /></template></Avatar>
                  <span>{{ record.name }}</span>
                </div>
              </template>
              <template v-else-if="column.key === 'hours'">{{ record.hours }}课时</template>
              <template v-else-if="column.key === 'rating'">
                <Rate :value="record.rating" disabled allow-half :style="{ fontSize: '12px' }" />
                <span style="margin-left: 4px">{{ record.rating }}</span>
              </template>
              <template v-else-if="column.key === 'status'">
                <Tag :color="getStatusTag(record.status).color">{{ getStatusTag(record.status).text }}</Tag>
              </template>
            </template>
          </Table>
        </BaseCard>
      </Col>
      <Col :xs="24" :lg="8">
        <BaseCard title="专家级别分布">
          <ChartContainer :option="expertDistOption" :height="250" />
        </BaseCard>
        <BaseCard title="最近联络" style="margin-top: 16px">
          <Timeline>
            <Timeline.Item v-for="(record, index) in contactRecords" :key="index">
              <p style="margin: 0"><Tag size="small">{{ record.type }}</Tag> {{ record.expert }}</p>
              <p style="margin: 4px 0 0 0; font-size: 12px; color: #8c8c8c">{{ record.content }}</p>
              <p style="margin: 2px 0 0 0; font-size: 11px; color: #bfbfbf">{{ record.date }}</p>
            </Timeline.Item>
          </Timeline>
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.expert-resource-page {
  .stats-row {
    margin-bottom: 16px;
  }
}
</style>
