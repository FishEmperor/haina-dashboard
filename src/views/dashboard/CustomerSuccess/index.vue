<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Progress, Tag, Table, Badge, Tooltip, Avatar } from 'ant-design-vue'
import { SmileOutlined, MehOutlined, FrownOutlined } from '@ant-design/icons-vue'
import { GlobalFilter, BaseCard, ChartContainer, RankingList } from '@/components/common'
import type { EChartsOption } from 'echarts'

const loading = ref(false)

// 客户健康度统计
const healthStats = ref({
  healthy: { count: 98, percent: 62.8, trend: 5 },
  attention: { count: 42, percent: 26.9, trend: -3 },
  risk: { count: 16, percent: 10.3, trend: -2 }
})

// 健康度趋势图
const healthTrendOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'cross' }
  },
  legend: {
    data: ['健康', '关注', '风险'],
    bottom: 0
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '15%',
    top: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: ['Q1', 'Q2', 'Q3', 'Q4']
  },
  yAxis: {
    type: 'value',
    name: '学校数量'
  },
  series: [
    {
      name: '健康',
      type: 'bar',
      stack: 'total',
      data: [85, 90, 95, 98],
      itemStyle: { color: '#52c41a' }
    },
    {
      name: '关注',
      type: 'bar',
      stack: 'total',
      data: [48, 45, 44, 42],
      itemStyle: { color: '#faad14' }
    },
    {
      name: '风险',
      type: 'bar',
      stack: 'total',
      data: [23, 20, 17, 16],
      itemStyle: { color: '#ff4d4f' }
    }
  ]
}))

// 续约意向分布
const renewalOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c}所 ({d}%)'
  },
  legend: {
    orient: 'vertical',
    right: '5%',
    top: 'center'
  },
  series: [
    {
      type: 'pie',
      radius: ['40%', '65%'],
      center: ['40%', '50%'],
      data: [
        { value: 89, name: '明确续约', itemStyle: { color: '#52c41a' } },
        { value: 35, name: '待定', itemStyle: { color: '#faad14' } },
        { value: 20, name: '可能流失', itemStyle: { color: '#ff7875' } },
        { value: 12, name: '已流失', itemStyle: { color: '#ff4d4f' } }
      ]
    }
  ]
}))

// 风险学校列表
const riskSchools = ref([
  { id: '1', name: '温州第五中学', region: '温州', health: 35, issues: ['完成率低', '满意度下降'], contact: '王经理' },
  { id: '2', name: '湖州实验学校', region: '湖州', health: 42, issues: ['参与度不足'], contact: '李主管' },
  { id: '3', name: '嘉兴南湖中学', region: '嘉兴', health: 45, issues: ['续约意向不明'], contact: '张经理' },
  { id: '4', name: '杭州育英中学', region: '杭州', health: 48, issues: ['沟通不畅'], contact: '陈主管' }
])

const riskColumns = [
  { title: '学校名称', dataIndex: 'name', key: 'name' },
  { title: '区域', dataIndex: 'region', key: 'region', width: 80 },
  { title: '健康度', dataIndex: 'health', key: 'health', width: 100 },
  { title: '主要问题', dataIndex: 'issues', key: 'issues' },
  { title: '负责人', dataIndex: 'contact', key: 'contact', width: 80 }
]

// 满意度排行
const satisfactionRanking = computed(() => [
  { rank: 1, name: '绍兴鲁迅中学', value: 4.9, extra: '绍兴', trend: 'up' as const },
  { rank: 2, name: '宁波外国语', value: 4.8, extra: '宁波', trend: 'flat' as const },
  { rank: 3, name: '杭州二中', value: 4.7, extra: '杭州', trend: 'up' as const },
  { rank: 4, name: '嘉兴一中', value: 4.6, extra: '嘉兴', trend: 'flat' as const },
  { rank: 5, name: '温州中学', value: 4.5, extra: '温州', trend: 'down' as const }
])

function getHealthColor(value: number) {
  if (value >= 70) return '#52c41a'
  if (value >= 50) return '#faad14'
  return '#ff4d4f'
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
  <div class="customer-success-page">
    <GlobalFilter :show-school="false" />

    <!-- 健康度概览 -->
    <Row :gutter="[16, 16]" class="health-overview">
      <Col :xs="24" :sm="8">
        <div class="health-card healthy">
          <div class="health-icon">
            <SmileOutlined />
          </div>
          <div class="health-info">
            <div class="health-count">{{ healthStats.healthy.count }}</div>
            <div class="health-label">健康客户</div>
          </div>
          <div class="health-percent">
            <span class="percent">{{ healthStats.healthy.percent }}%</span>
            <Tag color="green" size="small">+{{ healthStats.healthy.trend }}</Tag>
          </div>
        </div>
      </Col>
      <Col :xs="24" :sm="8">
        <div class="health-card attention">
          <div class="health-icon">
            <MehOutlined />
          </div>
          <div class="health-info">
            <div class="health-count">{{ healthStats.attention.count }}</div>
            <div class="health-label">需关注</div>
          </div>
          <div class="health-percent">
            <span class="percent">{{ healthStats.attention.percent }}%</span>
            <Tag color="orange" size="small">{{ healthStats.attention.trend }}</Tag>
          </div>
        </div>
      </Col>
      <Col :xs="24" :sm="8">
        <div class="health-card risk">
          <div class="health-icon">
            <FrownOutlined />
          </div>
          <div class="health-info">
            <div class="health-count">{{ healthStats.risk.count }}</div>
            <div class="health-label">风险客户</div>
          </div>
          <div class="health-percent">
            <span class="percent">{{ healthStats.risk.percent }}%</span>
            <Tag color="red" size="small">{{ healthStats.risk.trend }}</Tag>
          </div>
        </div>
      </Col>
    </Row>

    <Row :gutter="[16, 16]">
      <!-- 健康度趋势 -->
      <Col :xs="24" :lg="12">
        <BaseCard title="客户健康度趋势" :loading="loading">
          <ChartContainer :option="healthTrendOption" :height="300" />
        </BaseCard>
      </Col>

      <!-- 续约意向分布 -->
      <Col :xs="24" :lg="12">
        <BaseCard title="续约意向分布" :loading="loading">
          <ChartContainer :option="renewalOption" :height="300" />
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <!-- 风险客户列表 -->
      <Col :xs="24" :lg="14">
        <BaseCard title="风险客户预警">
          <template #extra>
            <Badge :count="riskSchools.length" :number-style="{ backgroundColor: '#ff4d4f' }">
              <a>查看全部</a>
            </Badge>
          </template>
          <Table :columns="riskColumns" :data-source="riskSchools" :pagination="false" size="small">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'health'">
                <div class="health-cell">
                  <Progress
                    type="circle"
                    :percent="record.health"
                    :width="40"
                    :stroke-color="getHealthColor(record.health)"
                    :format="(percent: number) => `${percent}`"
                  />
                </div>
              </template>
              <template v-else-if="column.key === 'issues'">
                <div class="issues-cell">
                  <Tag v-for="issue in record.issues" :key="issue" color="red" size="small">
                    {{ issue }}
                  </Tag>
                </div>
              </template>
            </template>
          </Table>
        </BaseCard>
      </Col>

      <!-- 满意度排行 -->
      <Col :xs="24" :lg="10">
        <BaseCard title="满意度TOP5">
          <RankingList :data="satisfactionRanking" unit="分" :show-trend="true" />
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.customer-success-page {
  .health-overview {
    margin-bottom: 16px;

    .health-card {
      display: flex;
      align-items: center;
      padding: 24px;
      border-radius: @radius-lg;
      background: #fff;
      box-shadow: @shadow-sm;

      &.healthy {
        border-left: 4px solid @color-success;
        .health-icon { color: @color-success; background: fade(@color-success, 10%); }
      }
      &.attention {
        border-left: 4px solid @color-warning;
        .health-icon { color: @color-warning; background: fade(@color-warning, 10%); }
      }
      &.risk {
        border-left: 4px solid @color-danger;
        .health-icon { color: @color-danger; background: fade(@color-danger, 10%); }
      }

      .health-icon {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28px;
        margin-right: 16px;
      }

      .health-info {
        flex: 1;

        .health-count {
          font-size: 32px;
          font-weight: 700;
          line-height: 1.2;
        }

        .health-label {
          font-size: 14px;
          color: @color-text-secondary;
        }
      }

      .health-percent {
        text-align: right;

        .percent {
          display: block;
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 4px;
        }
      }
    }
  }

  .health-cell {
    display: flex;
    justify-content: center;
  }

  .issues-cell {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }
}
</style>
