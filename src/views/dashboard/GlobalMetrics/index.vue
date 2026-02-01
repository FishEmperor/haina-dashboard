<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Card, Spin, Tag, Tooltip, Statistic } from 'ant-design-vue'
import {
  TeamOutlined,
  BookOutlined,
  BankOutlined,
  RiseOutlined,
  FallOutlined,
  CalendarOutlined,
  TrophyOutlined,
  SafetyCertificateOutlined,
  AlertOutlined
} from '@ant-design/icons-vue'
import { GlobalFilter, MetricCard, BaseCard, AlertList, ChartContainer } from '@/components/common'
import { getGlobalMetrics, getAlertList } from '@/api/dashboard'
import type { GlobalMetricsData, AlertItem } from '@/types/dashboard'
import type { EChartsOption } from 'echarts'

// 数据状态
const loading = ref(false)
const metricsData = ref<GlobalMetricsData | null>(null)
const alerts = ref<AlertItem[]>([])

// 模拟数据
const mockMetrics: GlobalMetricsData = {
  totalSchools: 156,
  schoolsTrend: 8.5,
  activeSchools: 142,
  activeRate: 91.0,
  totalStudents: 12860,
  studentsTrend: 12.3,
  activeStudents: 10580,
  totalModules: 89,
  completedModules: 67,
  moduleCompletionRate: 75.3,
  avgSatisfaction: 4.6,
  satisfactionTrend: 0.2,
  totalClassHours: 3240,
  classHoursTrend: 15.8,
  renewalIntentionRate: 82.5,
  renewalTrend: 3.2
}

const mockAlerts: AlertItem[] = [
  { id: '1', type: 'danger', level: 'high', title: '培训完成率预警', message: '杭州市第一中学本月培训完成率仅45%，低于目标值', time: '2024-01-15 10:30:00', source: '系统预警' },
  { id: '2', type: 'warning', level: 'medium', title: '满意度下降提醒', message: '宁波区域本季度满意度环比下降0.3分', time: '2024-01-15 09:15:00', source: '数据分析' },
  { id: '3', type: 'warning', level: 'medium', title: '模块审核超时', message: '3个模块审核超过7天未处理', time: '2024-01-14 16:20:00', source: '流程监控' },
  { id: '4', type: 'info', level: 'low', title: '新学校接入', message: '温州市实验中学已完成系统接入', time: '2024-01-14 14:00:00', source: '系统通知' }
]

// 加载数据
async function loadData() {
  loading.value = true
  try {
    // 实际项目中调用API
    // const [metrics, alertData] = await Promise.all([
    //   getGlobalMetrics(),
    //   getAlertList()
    // ])
    // metricsData.value = metrics
    // alerts.value = alertData

    // 使用模拟数据
    await new Promise(resolve => setTimeout(resolve, 500))
    metricsData.value = mockMetrics
    alerts.value = mockAlerts
  } catch (error) {
    console.error('加载数据失败', error)
  } finally {
    loading.value = false
  }
}

// 学校覆盖趋势图配置
const schoolTrendOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'axis'
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    axisLine: { lineStyle: { color: '#e8e8e8' } },
    axisLabel: { color: '#8c8c8c' }
  },
  yAxis: {
    type: 'value',
    axisLine: { show: false },
    axisTick: { show: false },
    splitLine: { lineStyle: { color: '#f0f0f0' } },
    axisLabel: { color: '#8c8c8c' }
  },
  series: [
    {
      name: '学校数量',
      type: 'line',
      smooth: true,
      data: [120, 125, 130, 135, 138, 142, 145, 148, 150, 152, 154, 156],
      areaStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(22, 119, 255, 0.3)' },
            { offset: 1, color: 'rgba(22, 119, 255, 0.05)' }
          ]
        }
      },
      lineStyle: { color: '#1677ff', width: 2 },
      itemStyle: { color: '#1677ff' }
    }
  ]
}))

// 模块完成情况饼图
const moduleCompletionOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c} ({d}%)'
  },
  legend: {
    bottom: '5%',
    left: 'center',
    itemWidth: 10,
    itemHeight: 10,
    textStyle: { fontSize: 12, color: '#8c8c8c' }
  },
  series: [
    {
      type: 'pie',
      radius: ['45%', '70%'],
      center: ['50%', '45%'],
      avoidLabelOverlap: false,
      label: { show: false },
      emphasis: {
        label: { show: true, fontSize: 14, fontWeight: 'bold' }
      },
      labelLine: { show: false },
      data: [
        { value: 67, name: '已完成', itemStyle: { color: '#52c41a' } },
        { value: 15, name: '进行中', itemStyle: { color: '#1677ff' } },
        { value: 7, name: '未开始', itemStyle: { color: '#faad14' } }
      ]
    }
  ]
}))

// 处理筛选变化
function handleFilterChange() {
  loadData()
}

onMounted(() => {
  loadData()
})
</script>

<template>
  <div class="global-metrics-page">
    <!-- 筛选器 -->
    <GlobalFilter
      :show-region="false"
      :show-school="false"
      @change="handleFilterChange"
    />

    <Spin :spinning="loading">
      <!-- 核心指标卡片 -->
      <Row :gutter="[16, 16]" class="metrics-row">
        <Col :xs="24" :sm="12" :md="8" :lg="6">
          <MetricCard
            title="合作学校总数"
            :value="metricsData?.totalSchools || 0"
            suffix="所"
            :trend="metricsData?.schoolsTrend"
            trend-label="较上月"
            color="#1677ff"
            tooltip="当前合作的所有学校数量"
          >
            <template #footer>
              <div class="metric-footer">
                <span>活跃率：{{ metricsData?.activeRate }}%</span>
                <Tag color="blue">{{ metricsData?.activeSchools }}所活跃</Tag>
              </div>
            </template>
          </MetricCard>
        </Col>

        <Col :xs="24" :sm="12" :md="8" :lg="6">
          <MetricCard
            title="参训教师总数"
            :value="metricsData?.totalStudents || 0"
            suffix="人"
            :trend="metricsData?.studentsTrend"
            trend-label="较上月"
            color="#722ed1"
            tooltip="累计参与培训的教师数量"
          >
            <template #footer>
              <div class="metric-footer">
                <span>活跃学员：{{ metricsData?.activeStudents }}人</span>
              </div>
            </template>
          </MetricCard>
        </Col>

        <Col :xs="24" :sm="12" :md="8" :lg="6">
          <MetricCard
            title="模块完成率"
            :value="metricsData?.moduleCompletionRate || 0"
            type="percent"
            :precision="1"
            color="#52c41a"
            tooltip="已完成模块占总模块的比例"
          >
            <template #footer>
              <div class="metric-footer">
                <span>{{ metricsData?.completedModules }}/{{ metricsData?.totalModules }} 个模块</span>
              </div>
            </template>
          </MetricCard>
        </Col>

        <Col :xs="24" :sm="12" :md="8" :lg="6">
          <MetricCard
            title="平均满意度"
            :value="metricsData?.avgSatisfaction || 0"
            suffix="分"
            :precision="1"
            :trend="metricsData?.satisfactionTrend"
            trend-label="较上季度"
            color="#fa8c16"
            tooltip="学员对培训课程的平均评分（满分5分）"
          />
        </Col>

        <Col :xs="24" :sm="12" :md="8" :lg="6">
          <MetricCard
            title="交付课时数"
            :value="metricsData?.totalClassHours || 0"
            suffix="课时"
            :trend="metricsData?.classHoursTrend"
            trend-label="较上月"
            color="#13c2c2"
            tooltip="本年度已完成的培训课时总数"
          />
        </Col>

        <Col :xs="24" :sm="12" :md="8" :lg="6">
          <MetricCard
            title="续约意向率"
            :value="metricsData?.renewalIntentionRate || 0"
            type="percent"
            :precision="1"
            :trend="metricsData?.renewalTrend"
            trend-label="较上季度"
            color="#eb2f96"
            tooltip="表达续约意向的学校占比"
          />
        </Col>
      </Row>

      <!-- 图表区域 -->
      <Row :gutter="[16, 16]" class="chart-row">
        <Col :xs="24" :lg="16">
          <BaseCard title="学校覆盖趋势">
            <template #extra>
              <Tag color="blue">年度趋势</Tag>
            </template>
            <ChartContainer :option="schoolTrendOption" :height="300" />
          </BaseCard>
        </Col>

        <Col :xs="24" :lg="8">
          <BaseCard title="模块完成情况">
            <ChartContainer :option="moduleCompletionOption" :height="300" />
          </BaseCard>
        </Col>
      </Row>

      <!-- 预警信息 -->
      <Row :gutter="[16, 16]">
        <Col :span="24">
          <BaseCard title="预警提醒">
            <template #extra>
              <a>查看全部</a>
            </template>
            <AlertList :alerts="alerts" :max-items="4" />
          </BaseCard>
        </Col>
      </Row>
    </Spin>
  </div>
</template>

<style lang="less" scoped>
.global-metrics-page {
  .metrics-row {
    margin-bottom: 16px;
  }

  .chart-row {
    margin-bottom: 16px;
  }

  .metric-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    color: @color-text-tertiary;
    margin-top: 8px;
    padding-top: 8px;
    border-top: 1px dashed @color-border-light;
  }
}
</style>
