<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Avatar, Tag, Progress, Table, Card, Statistic, Timeline, Select, Badge } from 'ant-design-vue'
import { UserOutlined, PhoneOutlined, MailOutlined, BankOutlined, TeamOutlined, BookOutlined } from '@ant-design/icons-vue'
import { GlobalFilter, BaseCard, ChartContainer, MetricCard, RankingList } from '@/components/common'
import type { EChartsOption } from 'echarts'

const loading = ref(false)
const selectedSchool = ref('1')

// 学校列表
const schoolOptions = [
  { value: '1', label: '杭州市第二中学' },
  { value: '2', label: '学军中学' },
  { value: '3', label: '宁波外国语学校' }
]

// 学校负责人信息
const leaderInfo = ref({
  name: '王建国',
  position: '教务处主任',
  phone: '138****5678',
  email: 'wjg@hz2z.edu.cn',
  school: '杭州市第二中学',
  cooperationYears: 3
})

// 学校培训统计
const schoolStats = ref({
  totalTeachers: 156,
  participatedTeachers: 142,
  completionRate: 91.2,
  avgSatisfaction: 4.7,
  totalHours: 2840,
  certificateRate: 85.5
})

// 培训进度
const trainingProgress = ref([
  { module: '新课标解读', total: 156, completed: 148, rate: 94.8 },
  { module: '教学设计', total: 156, completed: 138, rate: 88.5 },
  { module: '课堂管理', total: 156, completed: 125, rate: 80.1 },
  { module: '信息技术', total: 156, completed: 142, rate: 91.0 }
])

// 学科完成情况
const subjectProgressOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  legend: { data: ['已完成', '进行中', '未开始'], bottom: 0 },
  grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
  xAxis: { type: 'category', data: ['语文', '数学', '英语', '物理', '化学', '生物'] },
  yAxis: { type: 'value', name: '人数' },
  series: [
    { name: '已完成', type: 'bar', stack: 'total', data: [28, 25, 22, 18, 15, 12], itemStyle: { color: '#52c41a' } },
    { name: '进行中', type: 'bar', stack: 'total', data: [4, 5, 6, 4, 5, 4], itemStyle: { color: '#1677ff' } },
    { name: '未开始', type: 'bar', stack: 'total', data: [2, 3, 4, 3, 4, 5], itemStyle: { color: '#d9d9d9' } }
  ]
}))

// 月度学习趋势
const monthlyTrendOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'axis' },
  legend: { data: ['学习时长', '完成率'], bottom: 0 },
  grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
  xAxis: { type: 'category', data: ['1月', '2月', '3月', '4月', '5月', '6月'] },
  yAxis: [
    { type: 'value', name: '时长(h)' },
    { type: 'value', name: '完成率', min: 60, max: 100 }
  ],
  series: [
    { name: '学习时长', type: 'bar', data: [420, 380, 520, 480, 560, 480], itemStyle: { color: '#1677ff' } },
    { name: '完成率', type: 'line', yAxisIndex: 1, data: [82, 78, 88, 85, 92, 91], lineStyle: { color: '#52c41a' }, itemStyle: { color: '#52c41a' } }
  ]
}))

// 教师排行
const teacherRanking = computed(() => [
  { rank: 1, name: '张明华', value: 168, extra: '语文组', trend: 'up' as const },
  { rank: 2, name: '李晓红', value: 152, extra: '数学组', trend: 'up' as const },
  { rank: 3, name: '王建军', value: 145, extra: '英语组', trend: 'flat' as const },
  { rank: 4, name: '陈思远', value: 138, extra: '物理组', trend: 'down' as const },
  { rank: 5, name: '刘婷婷', value: 125, extra: '化学组', trend: 'up' as const }
])

// 沟通记录
const communicationRecords = ref([
  { date: '2024-01-15', type: '电话', content: '确认下学期培训计划安排', status: 'completed' },
  { date: '2024-01-12', type: '会议', content: '季度培训效果汇报会', status: 'completed' },
  { date: '2024-01-08', type: '邮件', content: '发送培训进度报告', status: 'completed' },
  { date: '2024-01-20', type: '拜访', content: '新年度合作洽谈（计划）', status: 'pending' }
])

// 关注事项
const attentionItems = ref([
  { id: '1', title: '物理组参训率偏低', level: 'warning', description: '当前参训率75%，低于学校平均水平' },
  { id: '2', title: '新入职教师培训', level: 'info', description: '8名新教师需安排基础模块培训' },
  { id: '3', title: '年度合同即将到期', level: 'danger', description: '合同将于2024-03-31到期，需提前续签' }
])

function getLevelColor(level: string) {
  switch (level) {
    case 'danger': return '#ff4d4f'
    case 'warning': return '#faad14'
    case 'info': return '#1677ff'
    default: return '#8c8c8c'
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
  <div class="school-leader-page">
    <GlobalFilter :show-region="false" :show-year-quarter="false">
      <Select v-model:value="selectedSchool" :options="schoolOptions" style="width: 200px" placeholder="选择学校" />
    </GlobalFilter>

    <!-- 负责人信息卡 -->
    <Card class="leader-card" :loading="loading">
      <div class="leader-header">
        <Avatar :size="64">
          <template #icon><UserOutlined /></template>
        </Avatar>
        <div class="leader-info">
          <h3>{{ leaderInfo.name }}</h3>
          <p class="position">{{ leaderInfo.position }}</p>
          <div class="contact">
            <span><PhoneOutlined /> {{ leaderInfo.phone }}</span>
            <span><MailOutlined /> {{ leaderInfo.email }}</span>
          </div>
        </div>
        <div class="school-info">
          <BankOutlined style="font-size: 24px; color: #1677ff" />
          <div>
            <p class="school-name">{{ leaderInfo.school }}</p>
            <p class="cooperation">合作{{ leaderInfo.cooperationYears }}年</p>
          </div>
        </div>
      </div>
    </Card>

    <Row :gutter="[16, 16]" class="stats-row">
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="教师总数" :value="schoolStats.totalTeachers" suffix="人" color="#1677ff" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="参训教师" :value="schoolStats.participatedTeachers" suffix="人" color="#52c41a" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="完成率" :value="schoolStats.completionRate" type="percent" :precision="1" color="#722ed1" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="满意度" :value="schoolStats.avgSatisfaction" suffix="分" :precision="1" color="#fa8c16" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="总学时" :value="schoolStats.totalHours" suffix="时" color="#13c2c2" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="认证率" :value="schoolStats.certificateRate" type="percent" :precision="1" color="#eb2f96" />
      </Col>
    </Row>

    <Row :gutter="[16, 16]">
      <Col :xs="24" :lg="12">
        <BaseCard title="各模块培训进度">
          <div class="module-progress-list">
            <div v-for="item in trainingProgress" :key="item.module" class="module-item">
              <div class="module-info">
                <span class="name">{{ item.module }}</span>
                <span class="count">{{ item.completed }}/{{ item.total }}</span>
              </div>
              <Progress :percent="item.rate" :stroke-color="item.rate >= 90 ? '#52c41a' : item.rate >= 80 ? '#1677ff' : '#faad14'" />
            </div>
          </div>
        </BaseCard>
      </Col>
      <Col :xs="24" :lg="12">
        <BaseCard title="学科完成情况">
          <ChartContainer :option="subjectProgressOption" :height="280" />
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <Col :xs="24" :lg="14">
        <BaseCard title="月度学习趋势">
          <ChartContainer :option="monthlyTrendOption" :height="280" />
        </BaseCard>
      </Col>
      <Col :xs="24" :lg="10">
        <BaseCard title="教师学习排行">
          <RankingList :data="teacherRanking" unit="学时" :show-trend="true" />
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <Col :xs="24" :lg="12">
        <BaseCard title="沟通记录">
          <Timeline>
            <Timeline.Item
              v-for="record in communicationRecords"
              :key="record.date"
              :color="record.status === 'pending' ? 'gray' : 'blue'"
            >
              <div class="record-item">
                <Tag size="small">{{ record.type }}</Tag>
                <span class="content">{{ record.content }}</span>
                <span v-if="record.status === 'pending'" class="pending-tag">
                  <Badge status="processing" text="待办" />
                </span>
              </div>
              <p style="margin: 4px 0 0 0; font-size: 12px; color: #8c8c8c">{{ record.date }}</p>
            </Timeline.Item>
          </Timeline>
        </BaseCard>
      </Col>
      <Col :xs="24" :lg="12">
        <BaseCard title="关注事项">
          <div class="attention-list">
            <div v-for="item in attentionItems" :key="item.id" class="attention-item">
              <div class="indicator" :style="{ backgroundColor: getLevelColor(item.level) }"></div>
              <div class="attention-content">
                <h4>{{ item.title }}</h4>
                <p>{{ item.description }}</p>
              </div>
            </div>
          </div>
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.school-leader-page {
  .leader-card {
    margin-bottom: 16px;

    .leader-header {
      display: flex;
      align-items: center;
      gap: 24px;

      @media (max-width: 768px) {
        flex-direction: column;
        text-align: center;
      }

      .leader-info {
        flex: 1;

        h3 {
          margin: 0 0 4px 0;
          font-size: 20px;
        }

        .position {
          margin: 0 0 8px 0;
          color: #8c8c8c;
        }

        .contact {
          display: flex;
          gap: 24px;
          font-size: 13px;
          color: #595959;

          @media (max-width: 768px) {
            flex-direction: column;
            gap: 4px;
          }

          .anticon {
            margin-right: 4px;
            color: #1677ff;
          }
        }
      }

      .school-info {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 16px 24px;
        background: #f5f5f5;
        border-radius: 8px;

        .school-name {
          margin: 0;
          font-weight: 600;
        }

        .cooperation {
          margin: 4px 0 0 0;
          font-size: 12px;
          color: #8c8c8c;
        }
      }
    }
  }

  .stats-row {
    margin-bottom: 16px;
  }

  .module-progress-list {
    .module-item {
      margin-bottom: 16px;

      &:last-child {
        margin-bottom: 0;
      }

      .module-info {
        display: flex;
        justify-content: space-between;
        margin-bottom: 4px;

        .name {
          font-weight: 500;
        }

        .count {
          font-size: 12px;
          color: #8c8c8c;
        }
      }
    }
  }

  .record-item {
    display: flex;
    align-items: center;
    gap: 8px;

    .content {
      flex: 1;
    }

    .pending-tag {
      :deep(.ant-badge-status-text) {
        color: #8c8c8c;
        font-size: 12px;
      }
    }
  }

  .attention-list {
    .attention-item {
      display: flex;
      gap: 12px;
      padding: 12px 0;
      border-bottom: 1px solid #f0f0f0;

      &:last-child {
        border-bottom: none;
      }

      .indicator {
        width: 4px;
        border-radius: 2px;
        flex-shrink: 0;
      }

      .attention-content {
        h4 {
          margin: 0 0 4px 0;
          font-size: 14px;
        }

        p {
          margin: 0;
          font-size: 12px;
          color: #8c8c8c;
        }
      }
    }
  }
}
</style>
