<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Select, Avatar, Tag, Progress, Table, Card, Badge, Tooltip } from 'ant-design-vue'
import { UserOutlined, BookOutlined, ClockCircleOutlined, CheckCircleOutlined, TrophyOutlined } from '@ant-design/icons-vue'
import { GlobalFilter, BaseCard, ChartContainer, MetricCard, RankingList } from '@/components/common'
import type { EChartsOption } from 'echarts'

const loading = ref(false)
const selectedGroup = ref<string>('group1')

// 教研组选项
const groupOptions = [
  { label: '语文教研组', value: 'group1' },
  { label: '数学教研组', value: 'group2' },
  { label: '英语教研组', value: 'group3' }
]

// 教研组概览
const groupOverview = ref({
  totalMembers: 28,
  activeMembers: 26,
  completionRate: 92.8,
  avgSatisfaction: 4.8,
  totalHours: 168,
  certifiedCount: 22
})

// 成员列表
const memberList = ref([
  { id: '1', name: '张明华', avatar: '', modules: 5, completed: 5, hours: 32, rate: 100, status: 'excellent' },
  { id: '2', name: '李秀英', avatar: '', modules: 5, completed: 5, hours: 30, rate: 100, status: 'excellent' },
  { id: '3', name: '王建国', avatar: '', modules: 5, completed: 4, hours: 28, rate: 80, status: 'good' },
  { id: '4', name: '陈晓燕', avatar: '', modules: 5, completed: 4, hours: 26, rate: 80, status: 'good' },
  { id: '5', name: '刘志强', avatar: '', modules: 5, completed: 3, hours: 22, rate: 60, status: 'warning' },
  { id: '6', name: '赵雪梅', avatar: '', modules: 5, completed: 3, hours: 20, rate: 60, status: 'warning' }
])

const memberColumns = [
  { title: '姓名', dataIndex: 'name', key: 'name', width: 120 },
  { title: '模块完成', key: 'modules', width: 100 },
  { title: '学习课时', dataIndex: 'hours', key: 'hours', width: 100 },
  { title: '完成率', key: 'rate', width: 120 },
  { title: '状态', key: 'status', width: 100 }
]

// 模块学习情况
const moduleProgress = ref([
  { name: '新课标深度解读', total: 28, completed: 28, rate: 100 },
  { name: '单元整体教学设计', total: 28, completed: 26, rate: 92.8 },
  { name: '课堂教学实施', total: 28, completed: 24, rate: 85.7 },
  { name: '学业评价方法', total: 28, completed: 22, rate: 78.6 },
  { name: '教学反思与改进', total: 28, completed: 18, rate: 64.3 }
])

// 组内排名变化图
const rankTrendOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'axis' },
  legend: { data: ['本组平均', '全校平均'], bottom: 0 },
  grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
  xAxis: { type: 'category', data: ['第1周', '第2周', '第3周', '第4周', '第5周', '第6周'] },
  yAxis: { type: 'value', name: '完成率(%)', min: 60, max: 100 },
  series: [
    { name: '本组平均', type: 'line', data: [75, 80, 85, 88, 91, 93], smooth: true, lineStyle: { color: '#1677ff', width: 3 }, itemStyle: { color: '#1677ff' }, areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(22,119,255,0.3)' }, { offset: 1, color: 'rgba(22,119,255,0.05)' }] } } },
    { name: '全校平均', type: 'line', data: [72, 76, 80, 82, 85, 87], smooth: true, lineStyle: { color: '#8c8c8c', width: 2, type: 'dashed' }, itemStyle: { color: '#8c8c8c' } }
  ]
}))

// 待跟进教师
const pendingFollowUp = ref([
  { name: '刘志强', issue: '模块4未开始', days: 5 },
  { name: '赵雪梅', issue: '学习进度落后', days: 3 },
  { name: '孙伟', issue: '未提交作业', days: 7 }
])

function getStatusConfig(status: string) {
  switch (status) {
    case 'excellent': return { color: 'green', text: '优秀' }
    case 'good': return { color: 'blue', text: '良好' }
    case 'warning': return { color: 'orange', text: '待提升' }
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
  <div class="teaching-group-page">
    <GlobalFilter :show-region="false" :show-school="false">
      <Select v-model:value="selectedGroup" :options="groupOptions" style="width: 160px" @change="loadData" />
    </GlobalFilter>

    <!-- 教研组概览 -->
    <Row :gutter="[16, 16]" class="overview-row">
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="组员总数" :value="groupOverview.totalMembers" suffix="人" color="#1677ff">
          <template #footer>
            <span>活跃：{{ groupOverview.activeMembers }}人</span>
          </template>
        </MetricCard>
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="整体完成率" :value="groupOverview.completionRate" type="percent" :precision="1" color="#52c41a" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="平均满意度" :value="groupOverview.avgSatisfaction" suffix="分" :precision="1" color="#fa8c16" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="累计学时" :value="groupOverview.totalHours" suffix="课时" color="#722ed1" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="已认证人数" :value="groupOverview.certifiedCount" suffix="人" color="#13c2c2" />
      </Col>
    </Row>

    <Row :gutter="[16, 16]">
      <!-- 成员学习情况 -->
      <Col :xs="24" :lg="16">
        <BaseCard title="成员学习情况" :loading="loading">
          <Table :columns="memberColumns" :data-source="memberList" :pagination="false" size="small">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'name'">
                <div class="member-name">
                  <Avatar :size="28" :src="record.avatar">
                    <template #icon><UserOutlined /></template>
                  </Avatar>
                  <span>{{ record.name }}</span>
                </div>
              </template>
              <template v-else-if="column.key === 'modules'">
                <span>{{ record.completed }}/{{ record.modules }}</span>
              </template>
              <template v-else-if="column.key === 'hours'">
                <span>{{ record.hours }}课时</span>
              </template>
              <template v-else-if="column.key === 'rate'">
                <Progress
                  :percent="record.rate"
                  :stroke-color="record.rate >= 90 ? '#52c41a' : record.rate >= 70 ? '#1677ff' : '#faad14'"
                  size="small"
                  style="width: 80px"
                />
              </template>
              <template v-else-if="column.key === 'status'">
                <Tag :color="getStatusConfig(record.status).color" size="small">
                  {{ getStatusConfig(record.status).text }}
                </Tag>
              </template>
            </template>
          </Table>
        </BaseCard>
      </Col>

      <!-- 模块进度 -->
      <Col :xs="24" :lg="8">
        <BaseCard title="模块学习进度">
          <div class="module-list">
            <div v-for="(module, index) in moduleProgress" :key="module.name" class="module-item">
              <div class="module-header">
                <span class="module-index">{{ index + 1 }}</span>
                <span class="module-name">{{ module.name }}</span>
              </div>
              <Progress
                :percent="module.rate"
                :stroke-color="module.rate >= 90 ? '#52c41a' : module.rate >= 70 ? '#1677ff' : '#faad14'"
              />
              <div class="module-stats">{{ module.completed }}/{{ module.total }}人完成</div>
            </div>
          </div>
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <!-- 趋势对比 -->
      <Col :xs="24" :lg="14">
        <BaseCard title="完成率趋势对比" :loading="loading">
          <ChartContainer :option="rankTrendOption" :height="280" />
        </BaseCard>
      </Col>

      <!-- 待跟进 -->
      <Col :xs="24" :lg="10">
        <BaseCard title="待跟进教师">
          <template #extra>
            <Badge :count="pendingFollowUp.length" :number-style="{ backgroundColor: '#faad14' }" />
          </template>
          <div class="followup-list">
            <div v-for="item in pendingFollowUp" :key="item.name" class="followup-item">
              <Avatar :size="36">
                <template #icon><UserOutlined /></template>
              </Avatar>
              <div class="followup-info">
                <div class="followup-name">{{ item.name }}</div>
                <div class="followup-issue">
                  <Tag color="orange" size="small">{{ item.issue }}</Tag>
                  <span class="days">已{{ item.days }}天</span>
                </div>
              </div>
              <a class="followup-action">跟进</a>
            </div>
          </div>
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.teaching-group-page {
  .overview-row {
    margin-bottom: 16px;
  }

  .member-name {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .module-list {
    .module-item {
      padding: 12px 0;
      border-bottom: 1px solid @color-border-light;

      &:last-child {
        border-bottom: none;
      }

      .module-header {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 8px;

        .module-index {
          width: 20px;
          height: 20px;
          line-height: 20px;
          text-align: center;
          background: @color-primary;
          color: #fff;
          border-radius: 50%;
          font-size: 12px;
        }

        .module-name {
          font-weight: 500;
          font-size: 13px;
        }
      }

      .module-stats {
        font-size: 12px;
        color: @color-text-tertiary;
        margin-top: 4px;
      }
    }
  }

  .followup-list {
    .followup-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 0;
      border-bottom: 1px solid @color-border-light;

      &:last-child {
        border-bottom: none;
      }

      .followup-info {
        flex: 1;

        .followup-name {
          font-weight: 500;
          margin-bottom: 4px;
        }

        .followup-issue {
          display: flex;
          align-items: center;
          gap: 8px;

          .days {
            font-size: 12px;
            color: @color-text-tertiary;
          }
        }
      }

      .followup-action {
        color: @color-primary;
      }
    }
  }
}
</style>
