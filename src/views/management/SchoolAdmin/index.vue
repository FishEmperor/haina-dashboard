<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Select, Statistic, Tag, Progress, Table, Avatar, Timeline, Card } from 'ant-design-vue'
import { UserOutlined, BookOutlined, ClockCircleOutlined, TrophyOutlined } from '@ant-design/icons-vue'
import { GlobalFilter, BaseCard, ChartContainer, MetricCard, RankingList } from '@/components/common'
import type { EChartsOption } from 'echarts'

const loading = ref(false)
const selectedSchool = ref<string>('school1')

// 学校选项
const schoolOptions = [
  { label: '杭州二中', value: 'school1' },
  { label: '学军中学', value: 'school2' },
  { label: '杭州外国语', value: 'school3' }
]

// 学校概览数据
const schoolOverview = ref({
  totalTeachers: 156,
  activeTeachers: 142,
  completedModules: 12,
  totalModules: 15,
  completionRate: 89.5,
  avgSatisfaction: 4.7,
  totalHours: 480,
  avgProgress: 78
})

// 学科完成情况
const subjectProgressData = ref([
  { subject: '语文', total: 28, completed: 26, rate: 92.8 },
  { subject: '数学', total: 32, completed: 29, rate: 90.6 },
  { subject: '英语', total: 24, completed: 22, rate: 91.7 },
  { subject: '物理', total: 18, completed: 15, rate: 83.3 },
  { subject: '化学', total: 16, completed: 14, rate: 87.5 },
  { subject: '生物', total: 12, completed: 11, rate: 91.7 },
  { subject: '政治', total: 10, completed: 10, rate: 100 },
  { subject: '历史', total: 8, completed: 7, rate: 87.5 },
  { subject: '地理', total: 8, completed: 8, rate: 100 }
])

// 教师完成率排行
const teacherRankingData = computed(() => [
  { rank: 1, name: '张老师', value: 100, extra: '语文组', trend: 'flat' as const },
  { rank: 2, name: '李老师', value: 95, extra: '数学组', trend: 'up' as const, trendValue: 5 },
  { rank: 3, name: '王老师', value: 92, extra: '英语组', trend: 'up' as const, trendValue: 8 },
  { rank: 4, name: '陈老师', value: 88, extra: '物理组', trend: 'down' as const, trendValue: 2 },
  { rank: 5, name: '刘老师', value: 85, extra: '化学组', trend: 'up' as const, trendValue: 10 }
])

// 模块完成进度图
const moduleProgressOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  grid: { left: '3%', right: '10%', bottom: '3%', top: '3%', containLabel: true },
  xAxis: { type: 'value', max: 100, axisLabel: { formatter: '{value}%' } },
  yAxis: { type: 'category', data: ['新课标解读', '教学设计', '课堂管理', '学科素养', '评价方法'].reverse() },
  series: [
    {
      type: 'bar',
      data: [95, 88, 82, 75, 68].reverse().map(v => ({
        value: v,
        itemStyle: { color: v >= 90 ? '#52c41a' : v >= 80 ? '#1677ff' : v >= 70 ? '#faad14' : '#ff4d4f' }
      })),
      label: { show: true, position: 'right', formatter: '{c}%' }
    }
  ]
}))

// 近期动态
const recentActivities = ref([
  { type: 'success', content: '语文组完成《新课标解读》模块学习', time: '今天 14:30' },
  { type: 'info', content: '数学组28人参加线上培训', time: '今天 10:00' },
  { type: 'warning', content: '物理组3人学习进度滞后', time: '昨天 16:45' },
  { type: 'success', content: '学校整体完成率突破85%', time: '昨天 09:00' }
])

// 待完成任务
const pendingTasks = ref([
  { id: '1', title: '完成《教学设计》模块', deadline: '2024-01-20', progress: 75 },
  { id: '2', title: '提交课堂实录', deadline: '2024-01-22', progress: 30 },
  { id: '3', title: '参加在线研讨', deadline: '2024-01-25', progress: 0 }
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
  <div class="school-admin-page">
    <GlobalFilter :show-region="false" :show-school="false">
      <Select v-model:value="selectedSchool" :options="schoolOptions" style="width: 160px" @change="loadData" />
    </GlobalFilter>

    <!-- 学校概览 -->
    <Row :gutter="[16, 16]" class="overview-row">
      <Col :xs="12" :sm="8" :md="6">
        <MetricCard title="教师总数" :value="schoolOverview.totalTeachers" suffix="人" color="#1677ff">
          <template #footer>
            <span>活跃：{{ schoolOverview.activeTeachers }}人</span>
          </template>
        </MetricCard>
      </Col>
      <Col :xs="12" :sm="8" :md="6">
        <MetricCard title="模块完成" :value="`${schoolOverview.completedModules}/${schoolOverview.totalModules}`" color="#52c41a" />
      </Col>
      <Col :xs="12" :sm="8" :md="6">
        <MetricCard title="整体完成率" :value="schoolOverview.completionRate" type="percent" :precision="1" color="#722ed1" />
      </Col>
      <Col :xs="12" :sm="8" :md="6">
        <MetricCard title="累计学时" :value="schoolOverview.totalHours" suffix="课时" color="#fa8c16" />
      </Col>
    </Row>

    <Row :gutter="[16, 16]">
      <!-- 学科完成情况 -->
      <Col :xs="24" :lg="14">
        <BaseCard title="学科完成情况" :loading="loading">
          <div class="subject-grid">
            <div v-for="item in subjectProgressData" :key="item.subject" class="subject-item">
              <div class="subject-header">
                <span class="subject-name">{{ item.subject }}</span>
                <span class="subject-count">{{ item.completed }}/{{ item.total }}人</span>
              </div>
              <Progress
                :percent="item.rate"
                :stroke-color="item.rate >= 90 ? '#52c41a' : item.rate >= 80 ? '#1677ff' : '#faad14'"
                size="small"
              />
            </div>
          </div>
        </BaseCard>
      </Col>

      <!-- 教师排行 -->
      <Col :xs="24" :lg="10">
        <BaseCard title="教师完成率TOP5" :loading="loading">
          <RankingList :data="teacherRankingData" unit="%" :show-trend="true" />
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <!-- 模块进度 -->
      <Col :xs="24" :lg="12">
        <BaseCard title="模块完成进度" :loading="loading">
          <ChartContainer :option="moduleProgressOption" :height="250" />
        </BaseCard>
      </Col>

      <!-- 动态和任务 -->
      <Col :xs="24" :lg="12">
        <Row :gutter="[16, 16]">
          <Col :span="24">
            <BaseCard title="近期动态">
              <Timeline>
                <Timeline.Item
                  v-for="(activity, index) in recentActivities"
                  :key="index"
                  :color="activity.type === 'success' ? 'green' : activity.type === 'warning' ? 'orange' : 'blue'"
                >
                  <p style="margin: 0">{{ activity.content }}</p>
                  <p style="margin: 4px 0 0 0; font-size: 12px; color: #8c8c8c">{{ activity.time }}</p>
                </Timeline.Item>
              </Timeline>
            </BaseCard>
          </Col>
          <Col :span="24">
            <BaseCard title="待完成任务">
              <div class="task-list">
                <div v-for="task in pendingTasks" :key="task.id" class="task-item">
                  <div class="task-header">
                    <span class="task-title">{{ task.title }}</span>
                    <Tag :color="task.progress === 0 ? 'default' : task.progress >= 50 ? 'blue' : 'orange'" size="small">
                      {{ task.progress }}%
                    </Tag>
                  </div>
                  <Progress :percent="task.progress" size="small" :show-info="false" />
                  <div class="task-deadline">
                    <ClockCircleOutlined /> 截止：{{ task.deadline }}
                  </div>
                </div>
              </div>
            </BaseCard>
          </Col>
        </Row>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.school-admin-page {
  .overview-row {
    margin-bottom: 16px;
  }

  .subject-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;

    @media (max-width: 768px) {
      grid-template-columns: repeat(2, 1fr);
    }

    .subject-item {
      padding: 12px;
      background: @color-bg-secondary;
      border-radius: @radius-base;

      .subject-header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 8px;

        .subject-name {
          font-weight: 500;
        }

        .subject-count {
          font-size: 12px;
          color: @color-text-tertiary;
        }
      }
    }
  }

  .task-list {
    .task-item {
      padding: 12px 0;
      border-bottom: 1px solid @color-border-light;

      &:last-child {
        border-bottom: none;
      }

      .task-header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 8px;

        .task-title {
          font-weight: 500;
        }
      }

      .task-deadline {
        font-size: 12px;
        color: @color-text-tertiary;
        margin-top: 8px;
      }
    }
  }
}
</style>
