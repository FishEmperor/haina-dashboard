<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Select, Statistic, Tag, Progress, Table, Card, Avatar, Badge } from 'ant-design-vue'
import { BankOutlined, TeamOutlined, BookOutlined, TrophyOutlined } from '@ant-design/icons-vue'
import { GlobalFilter, BaseCard, ChartContainer, MetricCard, RankingList } from '@/components/common'
import type { EChartsOption } from 'echarts'

const loading = ref(false)
const selectedRegion = ref<string>('hangzhou')

// 区域选项
const regionOptions = [
  { label: '杭州', value: 'hangzhou' },
  { label: '宁波', value: 'ningbo' },
  { label: '温州', value: 'wenzhou' },
  { label: '嘉兴', value: 'jiaxing' }
]

// 区域概览数据
const regionOverview = ref({
  totalSchools: 28,
  activeSchools: 25,
  totalStudents: 2450,
  activeStudents: 2180,
  completionRate: 86.5,
  avgSatisfaction: 4.6,
  renewalRate: 88.5
})

// 学校完成率排行
const schoolRankingData = computed(() => [
  { rank: 1, name: '杭州二中', value: 95.2, extra: '156人', trend: 'up' as const, trendValue: 3.2 },
  { rank: 2, name: '杭州外国语', value: 92.8, extra: '128人', trend: 'up' as const, trendValue: 2.1 },
  { rank: 3, name: '学军中学', value: 89.5, extra: '145人', trend: 'flat' as const },
  { rank: 4, name: '杭州一中', value: 85.3, extra: '112人', trend: 'down' as const, trendValue: 1.5 },
  { rank: 5, name: '杭州四中', value: 82.1, extra: '98人', trend: 'up' as const, trendValue: 4.2 }
])

// 学段分布图
const gradeLevelOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c}所 ({d}%)'
  },
  legend: {
    bottom: 0
  },
  series: [
    {
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['50%', '45%'],
      data: [
        { value: 8, name: '小学', itemStyle: { color: '#1677ff' } },
        { value: 10, name: '初中', itemStyle: { color: '#52c41a' } },
        { value: 7, name: '高中', itemStyle: { color: '#722ed1' } },
        { value: 3, name: '中职', itemStyle: { color: '#fa8c16' } }
      ]
    }
  ]
}))

// 月度趋势图
const monthlyTrendOption = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'axis' },
  legend: { data: ['完成率', '满意度'], bottom: 0 },
  grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
  xAxis: { type: 'category', data: ['1月', '2月', '3月', '4月', '5月', '6月'] },
  yAxis: [
    { type: 'value', name: '完成率(%)', min: 70, max: 100 },
    { type: 'value', name: '满意度', min: 4, max: 5 }
  ],
  series: [
    { name: '完成率', type: 'bar', data: [82, 78, 85, 88, 86, 87], itemStyle: { color: '#1677ff' } },
    { name: '满意度', type: 'line', yAxisIndex: 1, data: [4.3, 4.2, 4.5, 4.6, 4.5, 4.6], lineStyle: { color: '#52c41a' }, itemStyle: { color: '#52c41a' } }
  ]
}))

// 预警学校列表
const alertSchools = ref([
  { id: '1', name: '杭州十中', issue: '完成率低于70%', value: 65, deadline: '2024-01-20' },
  { id: '2', name: '杭州实验学校', issue: '满意度下降', value: 3.8, deadline: '2024-01-22' },
  { id: '3', name: '杭州育才中学', issue: '参与度不足', value: 58, deadline: '2024-01-25' }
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
  <div class="region-admin-page">
    <GlobalFilter :show-region="false" :show-school="false">
      <Select v-model:value="selectedRegion" :options="regionOptions" style="width: 120px" @change="loadData" />
    </GlobalFilter>

    <!-- 区域概览 -->
    <Row :gutter="[16, 16]" class="overview-row">
      <Col :xs="12" :sm="8" :md="6" :lg="4">
        <MetricCard title="学校总数" :value="regionOverview.totalSchools" suffix="所" color="#1677ff">
          <template #footer>
            <span>活跃：{{ regionOverview.activeSchools }}所</span>
          </template>
        </MetricCard>
      </Col>
      <Col :xs="12" :sm="8" :md="6" :lg="4">
        <MetricCard title="教师总数" :value="regionOverview.totalStudents" suffix="人" color="#722ed1">
          <template #footer>
            <span>活跃：{{ regionOverview.activeStudents }}人</span>
          </template>
        </MetricCard>
      </Col>
      <Col :xs="12" :sm="8" :md="6" :lg="4">
        <MetricCard title="整体完成率" :value="regionOverview.completionRate" type="percent" :precision="1" color="#52c41a" />
      </Col>
      <Col :xs="12" :sm="8" :md="6" :lg="4">
        <MetricCard title="平均满意度" :value="regionOverview.avgSatisfaction" suffix="分" :precision="1" color="#fa8c16" />
      </Col>
      <Col :xs="12" :sm="8" :md="6" :lg="4">
        <MetricCard title="续约意向率" :value="regionOverview.renewalRate" type="percent" :precision="1" color="#eb2f96" />
      </Col>
    </Row>

    <Row :gutter="[16, 16]">
      <!-- 学校排行 -->
      <Col :xs="24" :lg="12">
        <BaseCard title="学校完成率排行" :loading="loading">
          <RankingList :data="schoolRankingData" unit="%" :show-trend="true" :clickable="true" />
        </BaseCard>
      </Col>

      <!-- 学段分布 -->
      <Col :xs="24" :lg="12">
        <BaseCard title="学段分布" :loading="loading">
          <ChartContainer :option="gradeLevelOption" :height="280" />
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <!-- 月度趋势 -->
      <Col :xs="24" :lg="14">
        <BaseCard title="月度趋势" :loading="loading">
          <ChartContainer :option="monthlyTrendOption" :height="280" />
        </BaseCard>
      </Col>

      <!-- 预警学校 -->
      <Col :xs="24" :lg="10">
        <BaseCard title="预警学校">
          <template #extra>
            <Badge :count="alertSchools.length" :number-style="{ backgroundColor: '#ff4d4f' }">
              <a>查看全部</a>
            </Badge>
          </template>
          <div class="alert-list">
            <div v-for="school in alertSchools" :key="school.id" class="alert-item">
              <div class="alert-info">
                <span class="school-name">{{ school.name }}</span>
                <Tag color="red" size="small">{{ school.issue }}</Tag>
              </div>
              <div class="alert-meta">
                <span>当前值：{{ school.value }}{{ typeof school.value === 'number' && school.value < 10 ? '分' : '%' }}</span>
                <span>截止：{{ school.deadline }}</span>
              </div>
            </div>
          </div>
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.region-admin-page {
  .overview-row {
    margin-bottom: 16px;
  }

  .alert-list {
    .alert-item {
      padding: 12px;
      border-bottom: 1px solid @color-border-light;
      border-left: 3px solid @color-danger;
      background: fade(@color-danger, 5%);
      margin-bottom: 8px;
      border-radius: @radius-base;

      &:last-child {
        margin-bottom: 0;
      }

      .alert-info {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 8px;

        .school-name {
          font-weight: 500;
        }
      }

      .alert-meta {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        color: @color-text-tertiary;
      }
    }
  }
}
</style>
