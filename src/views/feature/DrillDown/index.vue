<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Row, Col, Breadcrumb, Tag, Table, Select, Button, Tabs, Descriptions, Timeline, Progress } from 'ant-design-vue'
import { ArrowLeftOutlined, DownOutlined, RightOutlined, ExportOutlined } from '@ant-design/icons-vue'
import { BaseCard, ChartContainer, MetricCard, RankingList } from '@/components/common'
import type { EChartsOption } from 'echarts'

const route = useRoute()
const router = useRouter()
const loading = ref(false)
const activeTab = ref('overview')

// 下钻层级
const drillPath = ref([
  { level: 'global', name: '全局概览', id: null },
  { level: 'region', name: '杭州市', id: '1' },
  { level: 'school', name: '杭州市第二中学', id: '101' }
])

const currentLevel = computed(() => drillPath.value[drillPath.value.length - 1])

// 维度选择
const dimensionOptions = [
  { value: 'completion', label: '完成率' },
  { value: 'satisfaction', label: '满意度' },
  { value: 'participation', label: '参训率' },
  { value: 'hours', label: '学习时长' }
]
const selectedDimension = ref('completion')

// 时间选择
const timeRange = ref('month')

// 详情统计
const detailStats = ref({
  totalTeachers: 156,
  participatedTeachers: 142,
  completionRate: 91.2,
  avgSatisfaction: 4.7,
  totalHours: 2840,
  ranking: 3
})

// 趋势图表
const trendOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'axis' },
  legend: { data: ['当前', '同期'], bottom: 0 },
  grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
  xAxis: { type: 'category', data: ['1月', '2月', '3月', '4月', '5月', '6月'] },
  yAxis: { type: 'value', min: 70, max: 100 },
  series: [
    { name: '当前', type: 'line', data: [82, 78, 85, 88, 92, 91], lineStyle: { color: '#1677ff' }, itemStyle: { color: '#1677ff' }, areaStyle: { color: 'rgba(22, 119, 255, 0.1)' } },
    { name: '同期', type: 'line', data: [78, 75, 80, 82, 85, 86], lineStyle: { color: '#8c8c8c', type: 'dashed' }, itemStyle: { color: '#8c8c8c' } }
  ]
}))

// 构成分析图
const compositionOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'item' },
  legend: { bottom: 0 },
  series: [{
    type: 'pie',
    radius: ['40%', '70%'],
    center: ['50%', '45%'],
    data: [
      { value: 45, name: '优秀(≥90%)', itemStyle: { color: '#52c41a' } },
      { value: 32, name: '良好(80-90%)', itemStyle: { color: '#1677ff' } },
      { value: 18, name: '合格(70-80%)', itemStyle: { color: '#faad14' } },
      { value: 5, name: '待提升(<70%)', itemStyle: { color: '#ff4d4f' } }
    ]
  }]
}))

// 子级列表（可继续下钻）
const childrenList = ref([
  { id: '1', name: '语文教研组', value: 94.5, count: 32, trend: 'up', canDrill: true },
  { id: '2', name: '数学教研组', value: 91.2, count: 28, trend: 'up', canDrill: true },
  { id: '3', name: '英语教研组', value: 88.5, count: 25, trend: 'flat', canDrill: true },
  { id: '4', name: '物理教研组', value: 85.3, count: 22, trend: 'down', canDrill: true },
  { id: '5', name: '化学教研组', value: 82.1, count: 18, trend: 'up', canDrill: true }
])

const childColumns = [
  { title: '名称', dataIndex: 'name', key: 'name' },
  { title: selectedDimension.value === 'completion' ? '完成率' : '数值', key: 'value', width: 120 },
  { title: '人数', dataIndex: 'count', key: 'count', width: 80 },
  { title: '趋势', key: 'trend', width: 80 },
  { title: '操作', key: 'action', width: 100 }
]

// 详细数据表
const detailData = ref([
  { id: '1', name: '张明华', module: '新课标解读', progress: 100, score: 95, hours: 12 },
  { id: '2', name: '李晓红', module: '新课标解读', progress: 85, score: null, hours: 10 },
  { id: '3', name: '王建军', module: '教学设计', progress: 100, score: 88, hours: 8 },
  { id: '4', name: '陈思远', module: '教学设计', progress: 60, score: null, hours: 6 },
  { id: '5', name: '刘婷婷', module: '课堂管理', progress: 100, score: 92, hours: 10 }
])

const detailColumns = [
  { title: '姓名', dataIndex: 'name', key: 'name', width: 100 },
  { title: '模块', dataIndex: 'module', key: 'module', width: 120 },
  { title: '进度', key: 'progress', width: 150 },
  { title: '得分', key: 'score', width: 80 },
  { title: '学习时长', key: 'hours', width: 100 }
]

// 操作历史
const operationHistory = ref([
  { time: '14:32', action: '从「杭州市」下钻到「杭州市第二中学」' },
  { time: '14:30', action: '从「全局概览」下钻到「杭州市」' },
  { time: '14:28', action: '切换维度为「完成率」' }
])

function goBack() {
  if (drillPath.value.length > 1) {
    drillPath.value.pop()
    loadData()
  } else {
    router.back()
  }
}

function drillTo(item: any) {
  if (item.canDrill) {
    const levelMap: Record<string, string> = {
      'global': 'region',
      'region': 'school',
      'school': 'group'
    }
    const nextLevel = levelMap[currentLevel.value.level] || 'detail'
    drillPath.value.push({
      level: nextLevel,
      name: item.name,
      id: item.id
    })
    loadData()
  }
}

function jumpToLevel(index: number) {
  drillPath.value = drillPath.value.slice(0, index + 1)
  loadData()
}

function getTrendTag(trend: string) {
  switch (trend) {
    case 'up': return { color: 'green', text: '↑' }
    case 'down': return { color: 'red', text: '↓' }
    default: return { color: 'default', text: '—' }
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
  <div class="drill-down-page">
    <!-- 导航面包屑 -->
    <div class="drill-header">
      <Button type="text" @click="goBack">
        <ArrowLeftOutlined /> 返回
      </Button>
      <Breadcrumb class="drill-breadcrumb">
        <Breadcrumb.Item
          v-for="(item, index) in drillPath"
          :key="index"
          @click="jumpToLevel(index)"
          :class="{ clickable: index < drillPath.length - 1 }"
        >
          {{ item.name }}
        </Breadcrumb.Item>
      </Breadcrumb>
      <div class="drill-actions">
        <Select v-model:value="selectedDimension" :options="dimensionOptions" style="width: 120px" />
        <Select v-model:value="timeRange" style="width: 100px">
          <Select.Option value="week">本周</Select.Option>
          <Select.Option value="month">本月</Select.Option>
          <Select.Option value="quarter">本季</Select.Option>
          <Select.Option value="year">本年</Select.Option>
        </Select>
        <Button><ExportOutlined /> 导出</Button>
      </div>
    </div>

    <!-- 当前层级信息 -->
    <BaseCard class="current-info-card">
      <Row :gutter="24" align="middle">
        <Col :span="6">
          <h2 style="margin: 0">{{ currentLevel.name }}</h2>
          <Tag color="blue">{{ currentLevel.level === 'school' ? '学校' : currentLevel.level === 'region' ? '区域' : '全局' }}</Tag>
        </Col>
        <Col :span="18">
          <Row :gutter="16">
            <Col :span="4">
              <div class="quick-stat">
                <span class="label">教师总数</span>
                <span class="value">{{ detailStats.totalTeachers }}</span>
              </div>
            </Col>
            <Col :span="4">
              <div class="quick-stat">
                <span class="label">参训人数</span>
                <span class="value">{{ detailStats.participatedTeachers }}</span>
              </div>
            </Col>
            <Col :span="4">
              <div class="quick-stat">
                <span class="label">完成率</span>
                <span class="value highlight">{{ detailStats.completionRate }}%</span>
              </div>
            </Col>
            <Col :span="4">
              <div class="quick-stat">
                <span class="label">满意度</span>
                <span class="value">{{ detailStats.avgSatisfaction }}分</span>
              </div>
            </Col>
            <Col :span="4">
              <div class="quick-stat">
                <span class="label">总学时</span>
                <span class="value">{{ detailStats.totalHours }}</span>
              </div>
            </Col>
            <Col :span="4">
              <div class="quick-stat">
                <span class="label">排名</span>
                <span class="value rank">第{{ detailStats.ranking }}名</span>
              </div>
            </Col>
          </Row>
        </Col>
      </Row>
    </BaseCard>

    <Tabs v-model:activeKey="activeTab" style="margin-top: 16px">
      <Tabs.TabPane key="overview" tab="概览分析">
        <Row :gutter="[16, 16]">
          <Col :xs="24" :lg="14">
            <BaseCard title="趋势分析" :loading="loading">
              <ChartContainer :option="trendOption" :height="300" />
            </BaseCard>
          </Col>
          <Col :xs="24" :lg="10">
            <BaseCard title="构成分析" :loading="loading">
              <ChartContainer :option="compositionOption" :height="300" />
            </BaseCard>
          </Col>
        </Row>
      </Tabs.TabPane>

      <Tabs.TabPane key="children" tab="下级数据">
        <BaseCard :loading="loading">
          <Table :columns="childColumns" :data-source="childrenList" :pagination="false">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'value'">
                <span :style="{ color: record.value >= 90 ? '#52c41a' : record.value >= 80 ? '#1677ff' : '#faad14', fontWeight: 600 }">
                  {{ record.value }}%
                </span>
              </template>
              <template v-else-if="column.key === 'trend'">
                <Tag :color="getTrendTag(record.trend).color">{{ getTrendTag(record.trend).text }}</Tag>
              </template>
              <template v-else-if="column.key === 'action'">
                <Button v-if="record.canDrill" type="link" size="small" @click="drillTo(record)">
                  下钻 <RightOutlined />
                </Button>
              </template>
            </template>
          </Table>
        </BaseCard>
      </Tabs.TabPane>

      <Tabs.TabPane key="detail" tab="明细数据">
        <BaseCard :loading="loading">
          <Table :columns="detailColumns" :data-source="detailData" :pagination="{ pageSize: 10 }">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'progress'">
                <Progress :percent="record.progress" size="small" :status="record.progress === 100 ? 'success' : 'active'" style="width: 100px" />
              </template>
              <template v-else-if="column.key === 'score'">
                <span v-if="record.score" :style="{ color: record.score >= 90 ? '#52c41a' : '#1677ff' }">
                  {{ record.score }}分
                </span>
                <span v-else style="color: #d9d9d9">-</span>
              </template>
              <template v-else-if="column.key === 'hours'">
                {{ record.hours }}小时
              </template>
            </template>
          </Table>
        </BaseCard>
      </Tabs.TabPane>
    </Tabs>

    <!-- 操作历史侧边栏 -->
    <div class="operation-history">
      <h4>操作历史</h4>
      <Timeline size="small">
        <Timeline.Item v-for="(item, index) in operationHistory" :key="index" color="gray">
          <p style="margin: 0; font-size: 12px">{{ item.action }}</p>
          <p style="margin: 2px 0 0 0; font-size: 11px; color: #bfbfbf">{{ item.time }}</p>
        </Timeline.Item>
      </Timeline>
    </div>
  </div>
</template>

<style lang="less" scoped>
.drill-down-page {
  position: relative;

  .drill-header {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 12px 16px;
    background: #fff;
    border-radius: 8px;
    margin-bottom: 16px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);

    .drill-breadcrumb {
      flex: 1;

      :deep(.ant-breadcrumb-link) {
        &.clickable {
          cursor: pointer;
          color: #1677ff;

          &:hover {
            text-decoration: underline;
          }
        }
      }
    }

    .drill-actions {
      display: flex;
      gap: 8px;
    }
  }

  .current-info-card {
    :deep(.ant-card-body) {
      padding: 20px 24px;
    }

    .quick-stat {
      text-align: center;

      .label {
        display: block;
        font-size: 12px;
        color: #8c8c8c;
        margin-bottom: 4px;
      }

      .value {
        font-size: 20px;
        font-weight: 600;

        &.highlight {
          color: #1677ff;
        }

        &.rank {
          color: #faad14;
        }
      }
    }
  }

  .operation-history {
    position: fixed;
    right: 24px;
    top: 200px;
    width: 200px;
    padding: 16px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

    h4 {
      margin: 0 0 12px 0;
      font-size: 13px;
      color: #8c8c8c;
    }

    @media (max-width: 1400px) {
      display: none;
    }
  }
}
</style>
