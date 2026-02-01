<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Tag, Progress, Table, Badge, Timeline, Steps, Tooltip, Select } from 'ant-design-vue'
import { CheckCircleOutlined, ClockCircleOutlined, DollarOutlined, FileTextOutlined, AuditOutlined } from '@ant-design/icons-vue'
import { GlobalFilter, BaseCard, ChartContainer, MetricCard } from '@/components/common'
import type { EChartsOption } from 'echarts'

const loading = ref(false)

// 财务统计
const financeStats = ref({
  totalContracts: 156,
  pendingInvoice: 23,
  pendingPayment: 18,
  completedAmount: 2850000,
  pendingAmount: 680000,
  overdueAmount: 125000
})

// 合同状态分布
const contractStatusOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'item' },
  legend: { bottom: 0 },
  series: [{
    type: 'pie',
    radius: ['40%', '70%'],
    center: ['50%', '45%'],
    data: [
      { value: 85, name: '已完结', itemStyle: { color: '#52c41a' } },
      { value: 42, name: '执行中', itemStyle: { color: '#1677ff' } },
      { value: 18, name: '待开票', itemStyle: { color: '#faad14' } },
      { value: 11, name: '待回款', itemStyle: { color: '#ff4d4f' } }
    ]
  }]
}))

// 月度回款趋势
const paymentTrendOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'axis' },
  legend: { data: ['计划回款', '实际回款'], bottom: 0 },
  grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
  xAxis: { type: 'category', data: ['1月', '2月', '3月', '4月', '5月', '6月'] },
  yAxis: { type: 'value', name: '万元' },
  series: [
    { name: '计划回款', type: 'bar', data: [120, 95, 150, 180, 165, 200], itemStyle: { color: '#1677ff' } },
    { name: '实际回款', type: 'line', data: [115, 88, 145, 175, 160, 185], lineStyle: { color: '#52c41a' }, itemStyle: { color: '#52c41a' } }
  ]
}))

// 待处理流程
const pendingProcesses = ref([
  { id: '1', school: '杭州二中', type: 'invoice', amount: 85000, days: 3, deadline: '2024-01-18' },
  { id: '2', school: '学军中学', type: 'payment', amount: 120000, days: 15, deadline: '2024-01-20' },
  { id: '3', school: '宁波外国语', type: 'invoice', amount: 65000, days: 5, deadline: '2024-01-22' },
  { id: '4', school: '温州中学', type: 'payment', amount: 95000, days: 20, deadline: '2024-01-10' },
  { id: '5', school: '绍兴一中', type: 'confirm', amount: 78000, days: 2, deadline: '2024-01-25' }
])

const processColumns = [
  { title: '学校', dataIndex: 'school', key: 'school' },
  { title: '流程类型', key: 'type', width: 100 },
  { title: '金额', key: 'amount', width: 120 },
  { title: '等待天数', key: 'days', width: 100 },
  { title: '截止日期', dataIndex: 'deadline', key: 'deadline', width: 120 }
]

// 合同执行详情
const contractDetails = ref([
  { id: '1', name: '2024年度语文培训合作', school: '杭州二中', amount: 280000, invoiced: 200000, received: 180000, status: 'executing' },
  { id: '2', name: '数学教研项目', school: '学军中学', amount: 150000, invoiced: 150000, received: 120000, status: 'invoiced' },
  { id: '3', name: '新课标系列培训', school: '宁波外国语', amount: 320000, invoiced: 320000, received: 320000, status: 'completed' }
])

// 流程时间线
const processTimeline = ref([
  { date: '2024-01-15', title: '杭州二中合同签订', amount: 280000, type: 'contract' },
  { date: '2024-01-12', title: '学军中学开票完成', amount: 150000, type: 'invoice' },
  { date: '2024-01-10', title: '宁波外国语回款到账', amount: 320000, type: 'payment' },
  { date: '2024-01-08', title: '温州中学合同确认', amount: 95000, type: 'confirm' }
])

function getProcessType(type: string) {
  switch (type) {
    case 'invoice': return { color: 'orange', text: '待开票', icon: FileTextOutlined }
    case 'payment': return { color: 'red', text: '待回款', icon: DollarOutlined }
    case 'confirm': return { color: 'blue', text: '待确认', icon: AuditOutlined }
    default: return { color: 'default', text: '未知', icon: ClockCircleOutlined }
  }
}

function getStatusInfo(status: string) {
  switch (status) {
    case 'completed': return { color: 'green', text: '已完结' }
    case 'invoiced': return { color: 'blue', text: '已开票' }
    case 'executing': return { color: 'orange', text: '执行中' }
    default: return { color: 'default', text: '未知' }
  }
}

function formatMoney(value: number) {
  return (value / 10000).toFixed(1) + '万'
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
  <div class="finance-tracking-page">
    <GlobalFilter :show-region="false" :show-school="false" />

    <Row :gutter="[16, 16]" class="stats-row">
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="合同总数" :value="financeStats.totalContracts" suffix="份" color="#1677ff" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="待开票" :value="financeStats.pendingInvoice" suffix="笔" color="#faad14" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="待回款" :value="financeStats.pendingPayment" suffix="笔" color="#ff4d4f" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="已回款" :value="financeStats.completedAmount / 10000" suffix="万" color="#52c41a" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="待回款金额" :value="financeStats.pendingAmount / 10000" suffix="万" color="#722ed1" />
      </Col>
      <Col :xs="12" :sm="8" :md="4">
        <MetricCard title="逾期金额" :value="financeStats.overdueAmount / 10000" suffix="万" color="#eb2f96" />
      </Col>
    </Row>

    <Row :gutter="[16, 16]">
      <Col :xs="24" :lg="12">
        <BaseCard title="合同状态分布" :loading="loading">
          <ChartContainer :option="contractStatusOption" :height="280" />
        </BaseCard>
      </Col>
      <Col :xs="24" :lg="12">
        <BaseCard title="月度回款趋势" :loading="loading">
          <ChartContainer :option="paymentTrendOption" :height="280" />
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <Col :xs="24" :lg="14">
        <BaseCard title="待处理流程">
          <template #extra>
            <Badge :count="pendingProcesses.length" :number-style="{ backgroundColor: '#faad14' }" />
          </template>
          <Table :columns="processColumns" :data-source="pendingProcesses" :pagination="false" size="small">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'type'">
                <Tag :color="getProcessType(record.type).color">
                  {{ getProcessType(record.type).text }}
                </Tag>
              </template>
              <template v-else-if="column.key === 'amount'">
                ¥{{ record.amount.toLocaleString() }}
              </template>
              <template v-else-if="column.key === 'days'">
                <span :style="{ color: record.days > 15 ? '#ff4d4f' : record.days > 7 ? '#faad14' : '#52c41a' }">
                  {{ record.days }}天
                </span>
              </template>
            </template>
          </Table>
        </BaseCard>
      </Col>
      <Col :xs="24" :lg="10">
        <BaseCard title="最近流程动态">
          <Timeline>
            <Timeline.Item
              v-for="item in processTimeline"
              :key="item.date"
              :color="item.type === 'payment' ? 'green' : item.type === 'invoice' ? 'blue' : 'gray'"
            >
              <p style="margin: 0; font-weight: 500">{{ item.title }}</p>
              <p style="margin: 4px 0 0 0; color: #52c41a">¥{{ item.amount.toLocaleString() }}</p>
              <p style="margin: 2px 0 0 0; font-size: 12px; color: #8c8c8c">{{ item.date }}</p>
            </Timeline.Item>
          </Timeline>
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <Col :span="24">
        <BaseCard title="合同执行详情">
          <div class="contract-list">
            <div v-for="contract in contractDetails" :key="contract.id" class="contract-item">
              <div class="contract-info">
                <h4>{{ contract.name }}</h4>
                <p>{{ contract.school }}</p>
              </div>
              <div class="contract-progress">
                <div class="progress-item">
                  <span class="label">合同金额</span>
                  <span class="value">{{ formatMoney(contract.amount) }}</span>
                </div>
                <div class="progress-item">
                  <span class="label">已开票</span>
                  <Progress
                    :percent="Math.round(contract.invoiced / contract.amount * 100)"
                    :stroke-color="'#1677ff'"
                    size="small"
                    style="width: 100px"
                  />
                </div>
                <div class="progress-item">
                  <span class="label">已回款</span>
                  <Progress
                    :percent="Math.round(contract.received / contract.amount * 100)"
                    :stroke-color="'#52c41a'"
                    size="small"
                    style="width: 100px"
                  />
                </div>
              </div>
              <Tag :color="getStatusInfo(contract.status).color">
                {{ getStatusInfo(contract.status).text }}
              </Tag>
            </div>
          </div>
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.finance-tracking-page {
  .stats-row {
    margin-bottom: 16px;
  }

  .contract-list {
    .contract-item {
      display: flex;
      align-items: center;
      padding: 16px;
      border-bottom: 1px solid #f0f0f0;
      gap: 24px;

      &:last-child {
        border-bottom: none;
      }

      .contract-info {
        flex: 0 0 200px;

        h4 {
          margin: 0 0 4px 0;
          font-weight: 500;
        }

        p {
          margin: 0;
          font-size: 12px;
          color: #8c8c8c;
        }
      }

      .contract-progress {
        flex: 1;
        display: flex;
        gap: 32px;

        .progress-item {
          display: flex;
          align-items: center;
          gap: 8px;

          .label {
            font-size: 12px;
            color: #8c8c8c;
            width: 60px;
          }

          .value {
            font-weight: 600;
            color: #1677ff;
          }
        }
      }
    }
  }
}
</style>
