<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Select, Tag, Progress, Table, Badge, Timeline, Tooltip, Steps } from 'ant-design-vue'
import { CheckCircleOutlined, ClockCircleOutlined, SyncOutlined, ExclamationCircleOutlined } from '@ant-design/icons-vue'
import { GlobalFilter, BaseCard, ChartContainer, MetricCard, StatusBar } from '@/components/common'
import type { EChartsOption } from 'echarts'

const loading = ref(false)

// 生命周期统计
const lifecycleStats = ref({
  total: 89,
  planning: 5,
  developing: 12,
  reviewing: 8,
  approved: 15,
  delivering: 32,
  completed: 17
})

// 状态配置
const statusConfig = {
  planning: { color: '#8c8c8c', text: '规划中' },
  developing: { color: '#1677ff', text: '开发中' },
  reviewing: { color: '#faad14', text: '审核中' },
  approved: { color: '#52c41a', text: '已通过' },
  delivering: { color: '#722ed1', text: '交付中' },
  completed: { color: '#13c2c2', text: '已完成' }
}

// 生命周期流程图
const lifecycleFlowOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
  xAxis: { type: 'category', data: ['规划', '开发', '审核', '通过', '交付', '完成'] },
  yAxis: { type: 'value', name: '模块数' },
  series: [
    {
      type: 'bar',
      data: [
        { value: 5, itemStyle: { color: '#8c8c8c' } },
        { value: 12, itemStyle: { color: '#1677ff' } },
        { value: 8, itemStyle: { color: '#faad14' } },
        { value: 15, itemStyle: { color: '#52c41a' } },
        { value: 32, itemStyle: { color: '#722ed1' } },
        { value: 17, itemStyle: { color: '#13c2c2' } }
      ],
      label: { show: true, position: 'top' },
      barWidth: '50%'
    }
  ]
}))

// 模块列表
const moduleList = ref([
  { id: '1', name: '新课标深度解读', subject: '语文', status: 'delivering', progress: 85, schools: 28, deadline: '2024-01-20' },
  { id: '2', name: '教学设计方法论', subject: '数学', status: 'reviewing', progress: 100, schools: 0, deadline: '2024-01-18' },
  { id: '3', name: '课堂管理技巧', subject: '通用', status: 'developing', progress: 65, schools: 0, deadline: '2024-01-25' },
  { id: '4', name: '学科核心素养', subject: '英语', status: 'delivering', progress: 72, schools: 22, deadline: '2024-01-22' },
  { id: '5', name: '信息技术融合', subject: '通用', status: 'completed', progress: 100, schools: 35, deadline: '2024-01-15' }
])

const moduleColumns = [
  { title: '模块名称', dataIndex: 'name', key: 'name' },
  { title: '学科', dataIndex: 'subject', key: 'subject', width: 80 },
  { title: '状态', key: 'status', width: 100 },
  { title: '进度', key: 'progress', width: 150 },
  { title: '交付学校', dataIndex: 'schools', key: 'schools', width: 100 },
  { title: '截止日期', dataIndex: 'deadline', key: 'deadline', width: 120 }
]

// 审核待办
const pendingReview = ref([
  { id: '1', name: '教学设计方法论', submitter: '课程组A', submitDate: '2024-01-15', days: 3 },
  { id: '2', name: '跨学科教学', submitter: '课程组B', submitDate: '2024-01-14', days: 4 },
  { id: '3', name: '学生评价体系', submitter: '课程组C', submitDate: '2024-01-12', days: 6 }
])

// 近期动态
const recentActivities = ref([
  { type: 'success', content: '《信息技术融合》模块完成全部交付', time: '今天 14:30' },
  { type: 'info', content: '《教学设计方法论》进入审核阶段', time: '今天 10:00' },
  { type: 'warning', content: '《课堂管理技巧》开发进度滞后', time: '昨天 16:20' },
  { type: 'info', content: '新增3所学校选择《新课标解读》', time: '昨天 09:15' }
])

function getStatusTag(status: string) {
  const config = statusConfig[status as keyof typeof statusConfig]
  return config || { color: 'default', text: '未知' }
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
  <div class="resource-lifecycle-page">
    <GlobalFilter :show-region="false" :show-school="false" />

    <!-- 状态统计 -->
    <Row :gutter="[16, 16]" class="stats-row">
      <Col :xs="8" :sm="4">
        <div class="stat-card" style="border-left-color: #8c8c8c">
          <div class="stat-value">{{ lifecycleStats.planning }}</div>
          <div class="stat-label">规划中</div>
        </div>
      </Col>
      <Col :xs="8" :sm="4">
        <div class="stat-card" style="border-left-color: #1677ff">
          <div class="stat-value">{{ lifecycleStats.developing }}</div>
          <div class="stat-label">开发中</div>
        </div>
      </Col>
      <Col :xs="8" :sm="4">
        <div class="stat-card" style="border-left-color: #faad14">
          <div class="stat-value">{{ lifecycleStats.reviewing }}</div>
          <div class="stat-label">审核中</div>
        </div>
      </Col>
      <Col :xs="8" :sm="4">
        <div class="stat-card" style="border-left-color: #52c41a">
          <div class="stat-value">{{ lifecycleStats.approved }}</div>
          <div class="stat-label">已通过</div>
        </div>
      </Col>
      <Col :xs="8" :sm="4">
        <div class="stat-card" style="border-left-color: #722ed1">
          <div class="stat-value">{{ lifecycleStats.delivering }}</div>
          <div class="stat-label">交付中</div>
        </div>
      </Col>
      <Col :xs="8" :sm="4">
        <div class="stat-card" style="border-left-color: #13c2c2">
          <div class="stat-value">{{ lifecycleStats.completed }}</div>
          <div class="stat-label">已完成</div>
        </div>
      </Col>
    </Row>

    <Row :gutter="[16, 16]">
      <Col :xs="24" :lg="16">
        <BaseCard title="模块生命周期分布" :loading="loading">
          <ChartContainer :option="lifecycleFlowOption" :height="280" />
        </BaseCard>
      </Col>
      <Col :xs="24" :lg="8">
        <BaseCard title="待审核模块">
          <template #extra>
            <Badge :count="pendingReview.length" />
          </template>
          <div class="review-list">
            <div v-for="item in pendingReview" :key="item.id" class="review-item">
              <div class="review-info">
                <span class="review-name">{{ item.name }}</span>
                <span class="review-submitter">{{ item.submitter }}</span>
              </div>
              <div class="review-meta">
                <Tag :color="item.days > 5 ? 'red' : 'orange'" size="small">
                  等待{{ item.days }}天
                </Tag>
              </div>
            </div>
          </div>
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <Col :xs="24" :lg="16">
        <BaseCard title="模块监控列表">
          <Table :columns="moduleColumns" :data-source="moduleList" :pagination="false" size="small">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'status'">
                <Tag :color="getStatusTag(record.status).color">
                  {{ getStatusTag(record.status).text }}
                </Tag>
              </template>
              <template v-else-if="column.key === 'progress'">
                <Progress
                  :percent="record.progress"
                  :stroke-color="record.progress === 100 ? '#52c41a' : '#1677ff'"
                  size="small"
                  style="width: 100px"
                />
              </template>
              <template v-else-if="column.key === 'schools'">
                {{ record.schools > 0 ? `${record.schools}所` : '-' }}
              </template>
            </template>
          </Table>
        </BaseCard>
      </Col>
      <Col :xs="24" :lg="8">
        <BaseCard title="最新动态">
          <Timeline>
            <Timeline.Item v-for="(item, index) in recentActivities" :key="index" :color="item.type === 'success' ? 'green' : item.type === 'warning' ? 'orange' : 'blue'">
              <p style="margin: 0">{{ item.content }}</p>
              <p style="margin: 4px 0 0 0; font-size: 12px; color: #8c8c8c">{{ item.time }}</p>
            </Timeline.Item>
          </Timeline>
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.resource-lifecycle-page {
  .stats-row {
    margin-bottom: 16px;

    .stat-card {
      background: #fff;
      padding: 16px;
      border-radius: @radius-lg;
      box-shadow: @shadow-sm;
      border-left: 3px solid;
      text-align: center;

      .stat-value {
        font-size: 28px;
        font-weight: 700;
      }

      .stat-label {
        font-size: 12px;
        color: @color-text-tertiary;
        margin-top: 4px;
      }
    }
  }

  .review-list {
    .review-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid @color-border-light;

      &:last-child {
        border-bottom: none;
      }

      .review-info {
        .review-name {
          display: block;
          font-weight: 500;
        }

        .review-submitter {
          font-size: 12px;
          color: @color-text-tertiary;
        }
      }
    }
  }
}
</style>
