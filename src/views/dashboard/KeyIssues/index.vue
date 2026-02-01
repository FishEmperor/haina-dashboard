<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Select, Tag, Progress, Badge, Tooltip, Empty } from 'ant-design-vue'
import {
  WarningOutlined,
  ClockCircleOutlined,
  TeamOutlined,
  BookOutlined,
  SafetyCertificateOutlined
} from '@ant-design/icons-vue'
import { GlobalFilter, BaseCard, RankingList } from '@/components/common'

const loading = ref(false)
const issueType = ref<string>('')
const severityLevel = ref<string>('')

// 问题类型选项
const issueTypeOptions = [
  { label: '全部类型', value: '' },
  { label: '完成率问题', value: 'completion' },
  { label: '满意度问题', value: 'satisfaction' },
  { label: '参与度问题', value: 'participation' },
  { label: '流程问题', value: 'process' }
]

// 严重程度选项
const severityOptions = [
  { label: '全部级别', value: '' },
  { label: '紧急', value: 'critical' },
  { label: '重要', value: 'high' },
  { label: '一般', value: 'medium' }
]

// 关键问题数据
const keyIssues = ref([
  {
    id: '1',
    type: 'completion',
    severity: 'critical',
    title: '培训完成率持续下降',
    description: '杭州市第三中学连续3个月培训完成率低于60%',
    affected: '156名教师',
    deadline: '2024-01-20',
    status: 'open',
    owner: '张经理'
  },
  {
    id: '2',
    type: 'satisfaction',
    severity: 'high',
    title: '课程满意度偏低',
    description: '《新课标解读》模块平均满意度仅3.2分',
    affected: '420人次评价',
    deadline: '2024-01-25',
    status: 'processing',
    owner: '李主管'
  },
  {
    id: '3',
    type: 'participation',
    severity: 'high',
    title: '在线学习活跃度不足',
    description: '温州区域本周在线学习活跃用户下降35%',
    affected: '12所学校',
    deadline: '2024-01-22',
    status: 'open',
    owner: '王组长'
  },
  {
    id: '4',
    type: 'process',
    severity: 'medium',
    title: '模块审核积压',
    description: '5个模块审核超过10天未完成',
    affected: '3个项目',
    deadline: '2024-01-18',
    status: 'processing',
    owner: '赵助理'
  },
  {
    id: '5',
    type: 'completion',
    severity: 'medium',
    title: '专家资源调配困难',
    description: '2月份专家档期冲突率达40%',
    affected: '8场培训',
    deadline: '2024-02-01',
    status: 'open',
    owner: '钱经理'
  }
])

// 问题统计
const issueStats = computed(() => ({
  total: keyIssues.value.length,
  critical: keyIssues.value.filter(i => i.severity === 'critical').length,
  high: keyIssues.value.filter(i => i.severity === 'high').length,
  medium: keyIssues.value.filter(i => i.severity === 'medium').length,
  open: keyIssues.value.filter(i => i.status === 'open').length,
  processing: keyIssues.value.filter(i => i.status === 'processing').length
}))

// 问题区域排行
const regionIssueRanking = computed(() => [
  { rank: 1, name: '杭州', value: 8, extra: '3紧急', color: '#ff4d4f' },
  { rank: 2, name: '温州', value: 6, extra: '2紧急', color: '#ff7a45' },
  { rank: 3, name: '宁波', value: 4, extra: '1紧急', color: '#ffa940' },
  { rank: 4, name: '嘉兴', value: 3, extra: '0紧急', color: '#ffc53d' },
  { rank: 5, name: '湖州', value: 2, extra: '0紧急', color: '#73d13d' }
])

// 问题类型分布
const issueTypeDistribution = computed(() => [
  { type: 'completion', label: '完成率问题', count: 12, percent: 35 },
  { type: 'satisfaction', label: '满意度问题', count: 8, percent: 24 },
  { type: 'participation', label: '参与度问题', count: 7, percent: 21 },
  { type: 'process', label: '流程问题', count: 7, percent: 20 }
])

function getSeverityColor(severity: string) {
  switch (severity) {
    case 'critical': return 'red'
    case 'high': return 'orange'
    case 'medium': return 'blue'
    default: return 'default'
  }
}

function getSeverityText(severity: string) {
  switch (severity) {
    case 'critical': return '紧急'
    case 'high': return '重要'
    case 'medium': return '一般'
    default: return '未知'
  }
}

function getStatusColor(status: string) {
  switch (status) {
    case 'open': return 'red'
    case 'processing': return 'blue'
    case 'resolved': return 'green'
    default: return 'default'
  }
}

function getStatusText(status: string) {
  switch (status) {
    case 'open': return '待处理'
    case 'processing': return '处理中'
    case 'resolved': return '已解决'
    default: return '未知'
  }
}

function getTypeIcon(type: string) {
  switch (type) {
    case 'completion': return BookOutlined
    case 'satisfaction': return SafetyCertificateOutlined
    case 'participation': return TeamOutlined
    default: return ClockCircleOutlined
  }
}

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
  <div class="key-issues-page">
    <GlobalFilter :show-region="false" :show-school="false">
      <Select v-model:value="issueType" :options="issueTypeOptions" style="width: 140px" />
      <Select v-model:value="severityLevel" :options="severityOptions" style="width: 120px; margin-left: 8px" />
    </GlobalFilter>

    <!-- 统计概览 -->
    <Row :gutter="[16, 16]" class="stats-row">
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card total">
          <div class="stat-value">{{ issueStats.total }}</div>
          <div class="stat-label">问题总数</div>
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card critical">
          <div class="stat-value">{{ issueStats.critical }}</div>
          <div class="stat-label">紧急问题</div>
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card high">
          <div class="stat-value">{{ issueStats.high }}</div>
          <div class="stat-label">重要问题</div>
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card medium">
          <div class="stat-value">{{ issueStats.medium }}</div>
          <div class="stat-label">一般问题</div>
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card open">
          <div class="stat-value">{{ issueStats.open }}</div>
          <div class="stat-label">待处理</div>
        </div>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <div class="stat-card processing">
          <div class="stat-value">{{ issueStats.processing }}</div>
          <div class="stat-label">处理中</div>
        </div>
      </Col>
    </Row>

    <Row :gutter="[16, 16]">
      <!-- 问题列表 -->
      <Col :xs="24" :lg="16">
        <BaseCard title="关键问题排行" :loading="loading">
          <div class="issue-list">
            <div v-for="(issue, index) in keyIssues" :key="issue.id" class="issue-item">
              <div class="issue-rank">{{ index + 1 }}</div>
              <div class="issue-content">
                <div class="issue-header">
                  <span class="issue-title">{{ issue.title }}</span>
                  <Tag :color="getSeverityColor(issue.severity)" size="small">
                    {{ getSeverityText(issue.severity) }}
                  </Tag>
                  <Tag :color="getStatusColor(issue.status)" size="small">
                    {{ getStatusText(issue.status) }}
                  </Tag>
                </div>
                <div class="issue-desc">{{ issue.description }}</div>
                <div class="issue-meta">
                  <span class="meta-item">
                    <component :is="getTypeIcon(issue.type)" />
                    {{ issue.affected }}
                  </span>
                  <span class="meta-item">
                    <ClockCircleOutlined />
                    {{ issue.deadline }}
                  </span>
                  <span class="meta-item">
                    <TeamOutlined />
                    {{ issue.owner }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </BaseCard>
      </Col>

      <!-- 右侧统计 -->
      <Col :xs="24" :lg="8">
        <BaseCard title="问题区域分布">
          <div class="region-ranking">
            <div v-for="item in regionIssueRanking" :key="item.name" class="ranking-item">
              <span class="ranking-name">{{ item.name }}</span>
              <div class="ranking-bar-container">
                <div class="ranking-bar" :style="{ width: `${item.value * 10}%`, backgroundColor: item.color }"></div>
              </div>
              <span class="ranking-value">{{ item.value }}个</span>
              <span class="ranking-extra">{{ item.extra }}</span>
            </div>
          </div>
        </BaseCard>

        <BaseCard title="问题类型分布" style="margin-top: 16px">
          <div class="type-distribution">
            <div v-for="item in issueTypeDistribution" :key="item.type" class="type-item">
              <div class="type-header">
                <span class="type-label">{{ item.label }}</span>
                <span class="type-count">{{ item.count }}个</span>
              </div>
              <Progress :percent="item.percent" :show-info="false" size="small" />
            </div>
          </div>
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.key-issues-page {
  .stats-row {
    margin-bottom: 16px;

    .stat-card {
      background: #fff;
      padding: 16px;
      border-radius: @radius-lg;
      text-align: center;
      box-shadow: @shadow-sm;
      border-left: 3px solid;

      &.total { border-color: @color-primary; }
      &.critical { border-color: @color-danger; }
      &.high { border-color: @color-warning; }
      &.medium { border-color: @color-info; }
      &.open { border-color: #ff4d4f; }
      &.processing { border-color: #1677ff; }

      .stat-value {
        font-size: 28px;
        font-weight: 700;
        color: @color-text;
      }

      .stat-label {
        font-size: 12px;
        color: @color-text-tertiary;
        margin-top: 4px;
      }
    }
  }

  .issue-list {
    .issue-item {
      display: flex;
      padding: 16px;
      border-bottom: 1px solid @color-border-light;
      transition: background 0.2s;

      &:last-child {
        border-bottom: none;
      }

      &:hover {
        background: @color-bg-secondary;
      }

      .issue-rank {
        width: 28px;
        height: 28px;
        line-height: 28px;
        text-align: center;
        background: @color-bg-tertiary;
        border-radius: 50%;
        font-weight: 600;
        font-size: 14px;
        margin-right: 16px;
        flex-shrink: 0;
      }

      &:nth-child(1) .issue-rank { background: linear-gradient(135deg, #ff4d4f, #ff7875); color: #fff; }
      &:nth-child(2) .issue-rank { background: linear-gradient(135deg, #ff7a45, #ffa940); color: #fff; }
      &:nth-child(3) .issue-rank { background: linear-gradient(135deg, #ffc53d, #ffd666); color: #fff; }

      .issue-content {
        flex: 1;

        .issue-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;

          .issue-title {
            font-weight: 600;
            color: @color-text;
          }
        }

        .issue-desc {
          font-size: 13px;
          color: @color-text-secondary;
          margin-bottom: 8px;
        }

        .issue-meta {
          display: flex;
          gap: 16px;
          font-size: 12px;
          color: @color-text-tertiary;

          .meta-item {
            display: flex;
            align-items: center;
            gap: 4px;
          }
        }
      }
    }
  }

  .region-ranking {
    .ranking-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 0;

      .ranking-name {
        width: 40px;
        font-size: 13px;
      }

      .ranking-bar-container {
        flex: 1;
        height: 8px;
        background: @color-bg-tertiary;
        border-radius: 4px;
        overflow: hidden;

        .ranking-bar {
          height: 100%;
          border-radius: 4px;
          transition: width 0.3s;
        }
      }

      .ranking-value {
        width: 36px;
        text-align: right;
        font-size: 13px;
        font-weight: 600;
      }

      .ranking-extra {
        width: 50px;
        font-size: 11px;
        color: @color-text-tertiary;
      }
    }
  }

  .type-distribution {
    .type-item {
      margin-bottom: 16px;

      &:last-child {
        margin-bottom: 0;
      }

      .type-header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 4px;
        font-size: 13px;

        .type-count {
          color: @color-text-tertiary;
        }
      }
    }
  }
}
</style>
