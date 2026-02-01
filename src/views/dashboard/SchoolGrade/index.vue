<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { Row, Col, Select, Progress, Tag, Table, Tooltip } from 'ant-design-vue'
import { GlobalFilter, BaseCard, ChartContainer } from '@/components/common'
import type { EChartsOption } from 'echarts'

const loading = ref(false)
const selectedRegion = ref<string>('')

// 区域选项
const regionOptions = [
  { label: '全部区域', value: '' },
  { label: '杭州', value: 'hangzhou' },
  { label: '宁波', value: 'ningbo' },
  { label: '温州', value: 'wenzhou' },
  { label: '嘉兴', value: 'jiaxing' }
]

// 等级分布数据
const gradeDistribution = ref({
  A: { count: 42, percent: 26.9, trend: 'up', change: 3 },
  B: { count: 68, percent: 43.6, trend: 'flat', change: 0 },
  C: { count: 35, percent: 22.4, trend: 'down', change: 2 },
  D: { count: 11, percent: 7.1, trend: 'down', change: 1 }
})

// 圆环图配置
const pieChartOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c}所 ({d}%)'
  },
  legend: {
    orient: 'vertical',
    right: '5%',
    top: 'center',
    itemWidth: 12,
    itemHeight: 12,
    textStyle: { fontSize: 13 },
    formatter: (name: string) => {
      const data = gradeDistribution.value[name as keyof typeof gradeDistribution.value]
      return `${name}级  ${data.count}所  ${data.percent}%`
    }
  },
  series: [
    {
      type: 'pie',
      radius: ['50%', '75%'],
      center: ['35%', '50%'],
      avoidLabelOverlap: false,
      label: {
        show: true,
        position: 'center',
        formatter: () => {
          const total = Object.values(gradeDistribution.value).reduce((sum, g) => sum + g.count, 0)
          return `{total|${total}}\n{label|学校总数}`
        },
        rich: {
          total: { fontSize: 28, fontWeight: 'bold', color: '#262626' },
          label: { fontSize: 12, color: '#8c8c8c', padding: [8, 0, 0, 0] }
        }
      },
      emphasis: {
        label: { show: true, fontSize: 14, fontWeight: 'bold' }
      },
      labelLine: { show: false },
      data: [
        { value: gradeDistribution.value.A.count, name: 'A', itemStyle: { color: '#52c41a' } },
        { value: gradeDistribution.value.B.count, name: 'B', itemStyle: { color: '#1677ff' } },
        { value: gradeDistribution.value.C.count, name: 'C', itemStyle: { color: '#faad14' } },
        { value: gradeDistribution.value.D.count, name: 'D', itemStyle: { color: '#ff4d4f' } }
      ]
    }
  ]
}))

// 区域等级分布柱状图
const regionBarOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' }
  },
  legend: {
    data: ['A级', 'B级', 'C级', 'D级'],
    bottom: 0
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '15%',
    top: '5%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: ['杭州', '宁波', '温州', '嘉兴', '湖州', '绍兴']
  },
  yAxis: {
    type: 'value',
    name: '学校数量'
  },
  series: [
    { name: 'A级', type: 'bar', stack: 'total', data: [8, 10, 6, 7, 5, 6], itemStyle: { color: '#52c41a' } },
    { name: 'B级', type: 'bar', stack: 'total', data: [12, 15, 10, 11, 9, 11], itemStyle: { color: '#1677ff' } },
    { name: 'C级', type: 'bar', stack: 'total', data: [6, 8, 7, 5, 5, 4], itemStyle: { color: '#faad14' } },
    { name: 'D级', type: 'bar', stack: 'total', data: [2, 2, 3, 2, 1, 1], itemStyle: { color: '#ff4d4f' } }
  ]
}))

// 等级变化学校列表
const gradeChangeList = ref([
  { id: '1', name: '杭州市第一中学', region: '杭州', oldGrade: 'B', newGrade: 'A', changeDate: '2024-01-10' },
  { id: '2', name: '宁波实验学校', region: '宁波', oldGrade: 'C', newGrade: 'B', changeDate: '2024-01-08' },
  { id: '3', name: '温州育才中学', region: '温州', oldGrade: 'A', newGrade: 'B', changeDate: '2024-01-05' },
  { id: '4', name: '嘉兴南湖小学', region: '嘉兴', oldGrade: 'B', newGrade: 'A', changeDate: '2024-01-03' }
])

const columns = [
  { title: '学校名称', dataIndex: 'name', key: 'name' },
  { title: '区域', dataIndex: 'region', key: 'region', width: 80 },
  { title: '原等级', dataIndex: 'oldGrade', key: 'oldGrade', width: 80 },
  { title: '现等级', dataIndex: 'newGrade', key: 'newGrade', width: 80 },
  { title: '变更日期', dataIndex: 'changeDate', key: 'changeDate', width: 120 }
]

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
  <div class="school-grade-page">
    <GlobalFilter :show-school="false">
      <Select
        v-model:value="selectedRegion"
        :options="regionOptions"
        style="width: 140px"
        placeholder="选择区域"
      />
    </GlobalFilter>

    <Row :gutter="[16, 16]">
      <!-- 等级分布圆环图 -->
      <Col :xs="24" :lg="12">
        <BaseCard title="学校等级分布" :loading="loading">
          <ChartContainer :option="pieChartOption" :height="320" />
          <div class="grade-summary">
            <div v-for="(data, grade) in gradeDistribution" :key="grade" class="grade-item">
              <div :class="['grade-badge', `grade-${grade.toLowerCase()}`]">{{ grade }}</div>
              <div class="grade-info">
                <span class="count">{{ data.count }}所</span>
                <Tag v-if="data.trend === 'up'" color="green" size="small">+{{ data.change }}</Tag>
                <Tag v-else-if="data.trend === 'down'" color="red" size="small">-{{ data.change }}</Tag>
                <Tag v-else color="default" size="small">持平</Tag>
              </div>
            </div>
          </div>
        </BaseCard>
      </Col>

      <!-- 区域等级分布 -->
      <Col :xs="24" :lg="12">
        <BaseCard title="各区域等级分布" :loading="loading">
          <ChartContainer :option="regionBarOption" :height="320" />
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <!-- 等级评定标准 -->
      <Col :xs="24" :lg="8">
        <BaseCard title="等级评定标准">
          <div class="grade-criteria">
            <div class="criteria-item">
              <div class="criteria-header">
                <span class="grade-badge grade-a">A</span>
                <span class="criteria-title">优秀</span>
              </div>
              <div class="criteria-content">
                <p>• 完成率 ≥ 90%</p>
                <p>• 满意度 ≥ 4.5分</p>
                <p>• 续约意向明确</p>
              </div>
            </div>
            <div class="criteria-item">
              <div class="criteria-header">
                <span class="grade-badge grade-b">B</span>
                <span class="criteria-title">良好</span>
              </div>
              <div class="criteria-content">
                <p>• 完成率 75-90%</p>
                <p>• 满意度 4.0-4.5分</p>
              </div>
            </div>
            <div class="criteria-item">
              <div class="criteria-header">
                <span class="grade-badge grade-c">C</span>
                <span class="criteria-title">一般</span>
              </div>
              <div class="criteria-content">
                <p>• 完成率 60-75%</p>
                <p>• 满意度 3.5-4.0分</p>
              </div>
            </div>
            <div class="criteria-item">
              <div class="criteria-header">
                <span class="grade-badge grade-d">D</span>
                <span class="criteria-title">待改进</span>
              </div>
              <div class="criteria-content">
                <p>• 完成率 &lt; 60%</p>
                <p>• 满意度 &lt; 3.5分</p>
              </div>
            </div>
          </div>
        </BaseCard>
      </Col>

      <!-- 近期等级变化 -->
      <Col :xs="24" :lg="16">
        <BaseCard title="近期等级变化">
          <template #extra>
            <a>查看全部</a>
          </template>
          <Table
            :columns="columns"
            :data-source="gradeChangeList"
            :pagination="false"
            size="small"
          >
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'oldGrade'">
                <Tag :color="record.oldGrade === 'A' ? 'green' : record.oldGrade === 'B' ? 'blue' : record.oldGrade === 'C' ? 'orange' : 'red'">
                  {{ record.oldGrade }}级
                </Tag>
              </template>
              <template v-else-if="column.key === 'newGrade'">
                <Tag :color="record.newGrade === 'A' ? 'green' : record.newGrade === 'B' ? 'blue' : record.newGrade === 'C' ? 'orange' : 'red'">
                  {{ record.newGrade }}级
                </Tag>
                <span v-if="record.newGrade < record.oldGrade" style="color: #ff4d4f; margin-left: 4px">↓</span>
                <span v-else-if="record.newGrade > record.oldGrade" style="color: #52c41a; margin-left: 4px">↑</span>
              </template>
            </template>
          </Table>
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.school-grade-page {
  .grade-summary {
    display: flex;
    justify-content: space-around;
    padding-top: 16px;
    border-top: 1px solid @color-border-light;
    margin-top: 16px;

    .grade-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;

      .grade-badge {
        width: 36px;
        height: 36px;
        line-height: 36px;
        text-align: center;
        border-radius: 50%;
        font-weight: 700;
        font-size: 16px;
        color: #fff;

        &.grade-a { background: @color-success; }
        &.grade-b { background: @color-primary; }
        &.grade-c { background: @color-warning; }
        &.grade-d { background: @color-danger; }
      }

      .grade-info {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 13px;
      }
    }
  }

  .grade-criteria {
    .criteria-item {
      padding: 12px 0;
      border-bottom: 1px solid @color-border-light;

      &:last-child {
        border-bottom: none;
      }

      .criteria-header {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 8px;

        .grade-badge {
          width: 24px;
          height: 24px;
          line-height: 24px;
          text-align: center;
          border-radius: 4px;
          font-weight: 600;
          font-size: 12px;
          color: #fff;

          &.grade-a { background: @color-success; }
          &.grade-b { background: @color-primary; }
          &.grade-c { background: @color-warning; }
          &.grade-d { background: @color-danger; }
        }

        .criteria-title {
          font-weight: 600;
        }
      }

      .criteria-content {
        padding-left: 32px;
        font-size: 12px;
        color: @color-text-secondary;

        p {
          margin: 0 0 4px 0;
        }
      }
    }
  }
}
</style>
