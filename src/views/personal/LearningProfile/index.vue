<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Avatar, Tag, Progress, Card, Statistic, Table, Timeline, Tabs, Rate, Divider } from 'ant-design-vue'
import {
  UserOutlined,
  TrophyOutlined,
  BookOutlined,
  ClockCircleOutlined,
  StarOutlined,
  SafetyCertificateOutlined,
  RiseOutlined
} from '@ant-design/icons-vue'
import { BaseCard, ChartContainer, MetricCard } from '@/components/common'
import type { EChartsOption } from 'echarts'

const loading = ref(false)
const activeTab = ref('overview')

// 用户信息
const userProfile = ref({
  name: '张明华',
  avatar: '',
  school: '杭州市第二中学',
  subject: '语文',
  teachingYears: 15,
  title: '高级教师',
  group: '语文教研组'
})

// 学习统计
const learningStats = ref({
  totalHours: 168,
  completedModules: 12,
  totalModules: 15,
  certificates: 8,
  avgScore: 92.5,
  ranking: 12,
  totalParticipants: 156
})

// 能力雷达图
const abilityRadarOption = computed<EChartsOption>(() => ({
  radar: {
    indicator: [
      { name: '课程设计', max: 100 },
      { name: '教学实施', max: 100 },
      { name: '学科素养', max: 100 },
      { name: '教育技术', max: 100 },
      { name: '评价反思', max: 100 },
      { name: '专业发展', max: 100 }
    ],
    radius: '65%'
  },
  series: [
    {
      type: 'radar',
      data: [
        {
          value: [92, 88, 85, 78, 90, 82],
          name: '能力评估',
          areaStyle: { color: 'rgba(22, 119, 255, 0.3)' },
          lineStyle: { color: '#1677ff' },
          itemStyle: { color: '#1677ff' }
        }
      ]
    }
  ]
}))

// 学习趋势图
const learningTrendOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'axis' },
  legend: { data: ['学习时长', '完成模块'], bottom: 0 },
  grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
  xAxis: { type: 'category', data: ['1月', '2月', '3月', '4月', '5月', '6月'] },
  yAxis: [
    { type: 'value', name: '时长(h)' },
    { type: 'value', name: '模块数' }
  ],
  series: [
    { name: '学习时长', type: 'bar', data: [24, 18, 32, 28, 35, 31], itemStyle: { color: '#1677ff' } },
    { name: '完成模块', type: 'line', yAxisIndex: 1, data: [2, 1, 3, 2, 2, 2], lineStyle: { color: '#52c41a' }, itemStyle: { color: '#52c41a' } }
  ]
}))

// 已完成模块
const completedModules = ref([
  { id: '1', name: '新课标深度解读', score: 95, date: '2024-01-10', hours: 12, certificate: true },
  { id: '2', name: '教学设计方法', score: 92, date: '2024-01-05', hours: 10, certificate: true },
  { id: '3', name: '课堂管理技巧', score: 88, date: '2023-12-28', hours: 8, certificate: true },
  { id: '4', name: '学科核心素养', score: 90, date: '2023-12-20', hours: 10, certificate: true },
  { id: '5', name: '信息技术融合', score: 85, date: '2023-12-15', hours: 8, certificate: false }
])

const moduleColumns = [
  { title: '模块名称', dataIndex: 'name', key: 'name' },
  { title: '得分', dataIndex: 'score', key: 'score', width: 80 },
  { title: '完成日期', dataIndex: 'date', key: 'date', width: 120 },
  { title: '学习时长', dataIndex: 'hours', key: 'hours', width: 100 },
  { title: '证书', key: 'certificate', width: 80 }
]

// 获得的证书
const certificates = ref([
  { id: '1', name: '新课标培训合格证书', issueDate: '2024-01-10', issuer: '浙江省教育厅' },
  { id: '2', name: '教学设计能力认证', issueDate: '2024-01-05', issuer: '海纳教育研究院' },
  { id: '3', name: '课堂管理专项证书', issueDate: '2023-12-28', issuer: '海纳教育研究院' },
  { id: '4', name: '学科素养培训证书', issueDate: '2023-12-20', issuer: '杭州市教育局' }
])

// 成长里程碑
const milestones = ref([
  { date: '2024-01-10', title: '获得新课标培训合格证书', type: 'certificate' },
  { date: '2024-01-08', title: '学校排名进入前10', type: 'achievement' },
  { date: '2024-01-05', title: '完成教学设计方法模块', type: 'module' },
  { date: '2023-12-28', title: '累计学习时长突破150小时', type: 'milestone' },
  { date: '2023-12-20', title: '获得学科素养培训证书', type: 'certificate' }
])

function getMilestoneColor(type: string) {
  switch (type) {
    case 'certificate': return 'green'
    case 'achievement': return 'gold'
    case 'module': return 'blue'
    case 'milestone': return 'purple'
    default: return 'gray'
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
  <div class="learning-profile-page">
    <!-- 个人信息卡片 -->
    <Card class="profile-card" :loading="loading">
      <div class="profile-header">
        <Avatar :size="80" :src="userProfile.avatar">
          <template #icon><UserOutlined /></template>
        </Avatar>
        <div class="profile-info">
          <h2>{{ userProfile.name }}</h2>
          <div class="profile-tags">
            <Tag color="blue">{{ userProfile.subject }}</Tag>
            <Tag color="purple">{{ userProfile.title }}</Tag>
            <Tag>{{ userProfile.group }}</Tag>
          </div>
          <p class="profile-school">{{ userProfile.school }} · 从教{{ userProfile.teachingYears }}年</p>
        </div>
        <div class="profile-stats">
          <div class="stat-item">
            <ClockCircleOutlined />
            <Statistic title="学习时长" :value="learningStats.totalHours" suffix="小时" />
          </div>
          <div class="stat-item">
            <BookOutlined />
            <Statistic title="完成模块" :value="learningStats.completedModules" :suffix="`/${learningStats.totalModules}`" />
          </div>
          <div class="stat-item">
            <TrophyOutlined />
            <Statistic title="获得证书" :value="learningStats.certificates" suffix="个" />
          </div>
          <div class="stat-item">
            <StarOutlined />
            <Statistic title="平均得分" :value="learningStats.avgScore" :precision="1" suffix="分" />
          </div>
        </div>
      </div>
    </Card>

    <Tabs v-model:activeKey="activeTab" style="margin-top: 16px">
      <Tabs.TabPane key="overview" tab="学习概览">
        <Row :gutter="[16, 16]">
          <Col :xs="24" :lg="12">
            <BaseCard title="能力画像">
              <ChartContainer :option="abilityRadarOption" :height="300" />
            </BaseCard>
          </Col>
          <Col :xs="24" :lg="12">
            <BaseCard title="学习趋势">
              <ChartContainer :option="learningTrendOption" :height="300" />
            </BaseCard>
          </Col>
        </Row>

        <Row :gutter="[16, 16]" style="margin-top: 16px">
          <Col :xs="24" :lg="14">
            <BaseCard title="学习成绩">
              <Table :columns="moduleColumns" :data-source="completedModules" :pagination="false" size="small">
                <template #bodyCell="{ column, record }">
                  <template v-if="column.key === 'score'">
                    <span :style="{ color: record.score >= 90 ? '#52c41a' : record.score >= 80 ? '#1677ff' : '#faad14' }">
                      {{ record.score }}
                    </span>
                  </template>
                  <template v-else-if="column.key === 'hours'">
                    {{ record.hours }}小时
                  </template>
                  <template v-else-if="column.key === 'certificate'">
                    <SafetyCertificateOutlined v-if="record.certificate" style="color: #52c41a; font-size: 18px" />
                    <span v-else style="color: #d9d9d9">-</span>
                  </template>
                </template>
              </Table>
            </BaseCard>
          </Col>
          <Col :xs="24" :lg="10">
            <BaseCard title="成长里程碑">
              <Timeline>
                <Timeline.Item v-for="item in milestones" :key="item.date" :color="getMilestoneColor(item.type)">
                  <p style="margin: 0; font-weight: 500">{{ item.title }}</p>
                  <p style="margin: 4px 0 0 0; font-size: 12px; color: #8c8c8c">{{ item.date }}</p>
                </Timeline.Item>
              </Timeline>
            </BaseCard>
          </Col>
        </Row>
      </Tabs.TabPane>

      <Tabs.TabPane key="certificates" tab="我的证书">
        <Row :gutter="[16, 16]">
          <Col v-for="cert in certificates" :key="cert.id" :xs="24" :sm="12" :md="8" :lg="6">
            <Card class="certificate-card">
              <div class="cert-icon">
                <SafetyCertificateOutlined />
              </div>
              <h4>{{ cert.name }}</h4>
              <p class="cert-issuer">{{ cert.issuer }}</p>
              <p class="cert-date">{{ cert.issueDate }}</p>
              <Button type="link" size="small">查看证书</Button>
            </Card>
          </Col>
        </Row>
      </Tabs.TabPane>

      <Tabs.TabPane key="ranking" tab="排名信息">
        <Row :gutter="[16, 16]">
          <Col :xs="24" :md="8">
            <Card class="ranking-card">
              <Statistic
                title="学校排名"
                :value="learningStats.ranking"
                :suffix="`/ ${learningStats.totalParticipants}`"
              >
                <template #prefix>
                  <TrophyOutlined style="color: #faad14" />
                </template>
              </Statistic>
              <Progress :percent="((learningStats.totalParticipants - learningStats.ranking) / learningStats.totalParticipants) * 100" :show-info="false" status="active" />
              <p class="ranking-tip">超过 {{ Math.round((learningStats.totalParticipants - learningStats.ranking) / learningStats.totalParticipants * 100) }}% 的同事</p>
            </Card>
          </Col>
          <Col :xs="24" :md="8">
            <Card class="ranking-card">
              <Statistic title="学科组排名" :value="3" suffix="/ 28">
                <template #prefix>
                  <RiseOutlined style="color: #52c41a" />
                </template>
              </Statistic>
              <Tag color="green" style="margin-top: 12px">上升2位</Tag>
            </Card>
          </Col>
          <Col :xs="24" :md="8">
            <Card class="ranking-card">
              <Statistic title="区域排名" :value="45" suffix="/ 2450">
                <template #prefix>
                  <StarOutlined style="color: #1677ff" />
                </template>
              </Statistic>
              <Tag color="blue" style="margin-top: 12px">前2%</Tag>
            </Card>
          </Col>
        </Row>
      </Tabs.TabPane>
    </Tabs>
  </div>
</template>

<style lang="less" scoped>
.learning-profile-page {
  .profile-card {
    .profile-header {
      display: flex;
      align-items: flex-start;
      gap: 24px;

      @media (max-width: 768px) {
        flex-direction: column;
        align-items: center;
        text-align: center;
      }

      .profile-info {
        flex: 1;

        h2 {
          margin: 0 0 8px 0;
          font-size: 24px;
        }

        .profile-tags {
          margin-bottom: 8px;
        }

        .profile-school {
          color: @color-text-secondary;
          margin: 0;
        }
      }

      .profile-stats {
        display: flex;
        gap: 32px;

        @media (max-width: 768px) {
          gap: 16px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .stat-item {
          text-align: center;

          .anticon {
            font-size: 20px;
            color: @color-primary;
            margin-bottom: 8px;
          }

          :deep(.ant-statistic-title) {
            font-size: 12px;
          }

          :deep(.ant-statistic-content) {
            font-size: 20px;
          }
        }
      }
    }
  }

  .certificate-card {
    text-align: center;
    transition: all 0.3s;

    &:hover {
      box-shadow: @shadow-md;
      transform: translateY(-4px);
    }

    .cert-icon {
      font-size: 48px;
      color: @color-success;
      margin-bottom: 12px;
    }

    h4 {
      margin: 0 0 8px 0;
      font-size: 14px;
    }

    .cert-issuer {
      font-size: 12px;
      color: @color-text-secondary;
      margin: 0 0 4px 0;
    }

    .cert-date {
      font-size: 12px;
      color: @color-text-tertiary;
      margin: 0 0 12px 0;
    }
  }

  .ranking-card {
    text-align: center;
    padding: 24px;

    .ranking-tip {
      margin: 12px 0 0 0;
      font-size: 13px;
      color: @color-text-secondary;
    }
  }
}
</style>
