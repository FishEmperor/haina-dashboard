<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { Row, Col, Select, Button, Table, Tag, Radio, Card, Statistic, Transfer, Modal, message } from 'ant-design-vue'
import { PlusOutlined, DeleteOutlined, SwapOutlined, ExportOutlined, SaveOutlined } from '@ant-design/icons-vue'
import { BaseCard, ChartContainer, MetricCard } from '@/components/common'
import type { EChartsOption } from 'echarts'

const loading = ref(false)

// 对比维度
const compareDimension = ref('region')
const dimensionOptions = [
  { value: 'region', label: '按区域对比' },
  { value: 'school', label: '按学校对比' },
  { value: 'subject', label: '按学科对比' },
  { value: 'module', label: '按模块对比' },
  { value: 'time', label: '按时间对比' }
]

// 指标选择
const selectedMetrics = ref(['completion', 'satisfaction', 'hours'])
const metricOptions = [
  { value: 'completion', label: '完成率' },
  { value: 'satisfaction', label: '满意度' },
  { value: 'participation', label: '参训率' },
  { value: 'hours', label: '学习时长' },
  { value: 'score', label: '平均分数' },
  { value: 'certification', label: '认证率' }
]

// 对比对象
const compareTargets = ref([
  { id: '1', name: '杭州市', type: 'region' },
  { id: '2', name: '宁波市', type: 'region' },
  { id: '3', name: '温州市', type: 'region' }
])

// 可选对象
const availableTargets = ref([
  { key: '1', title: '杭州市' },
  { key: '2', title: '宁波市' },
  { key: '3', title: '温州市' },
  { key: '4', title: '绍兴市' },
  { key: '5', title: '嘉兴市' },
  { key: '6', title: '湖州市' },
  { key: '7', title: '金华市' },
  { key: '8', title: '衢州市' }
])
const selectedTargetKeys = ref(['1', '2', '3'])

// 对比数据
const compareData = ref([
  { id: '1', name: '杭州市', completion: 92.5, satisfaction: 4.7, hours: 15680, participation: 95.2, score: 88.5, certification: 85.2 },
  { id: '2', name: '宁波市', completion: 88.3, satisfaction: 4.5, hours: 12450, participation: 92.1, score: 85.3, certification: 82.1 },
  { id: '3', name: '温州市', completion: 85.6, satisfaction: 4.4, hours: 10280, participation: 88.5, score: 82.1, certification: 78.5 }
])

// 柱状图对比
const barCompareOption = computed<EChartsOption>(() => {
  const names = compareData.value.map(d => d.name)
  const colors = ['#1677ff', '#52c41a', '#faad14', '#722ed1', '#13c2c2', '#eb2f96']

  const series = selectedMetrics.value.map((metric, index) => {
    const metricLabel = metricOptions.find(m => m.value === metric)?.label || metric
    return {
      name: metricLabel,
      type: 'bar' as const,
      data: compareData.value.map(d => {
        const value = d[metric as keyof typeof d] as number
        // 标准化显示
        if (metric === 'hours') return value / 100
        if (metric === 'satisfaction') return value * 20
        return value
      }),
      itemStyle: { color: colors[index % colors.length] }
    }
  })

  return {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { data: series.map(s => s.name), bottom: 0 },
    grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
    xAxis: { type: 'category', data: names },
    yAxis: { type: 'value' },
    series
  }
})

// 雷达图对比
const radarCompareOption = computed<EChartsOption>(() => {
  const indicators = selectedMetrics.value.map(metric => {
    const label = metricOptions.find(m => m.value === metric)?.label || metric
    return { name: label, max: 100 }
  })

  const colors = ['#1677ff', '#52c41a', '#faad14']
  const seriesData = compareData.value.map((d, index) => ({
    name: d.name,
    value: selectedMetrics.value.map(metric => {
      const value = d[metric as keyof typeof d] as number
      if (metric === 'hours') return Math.min(value / 200, 100)
      if (metric === 'satisfaction') return value * 20
      return value
    }),
    areaStyle: { color: `${colors[index]}20` },
    lineStyle: { color: colors[index] },
    itemStyle: { color: colors[index] }
  }))

  return {
    tooltip: {},
    legend: { data: compareData.value.map(d => d.name), bottom: 0 },
    radar: { indicator: indicators, radius: '60%' },
    series: [{ type: 'radar', data: seriesData }]
  }
})

// 趋势对比图
const trendCompareOption = computed<EChartsOption>(() => {
  const months = ['1月', '2月', '3月', '4月', '5月', '6月']
  const colors = ['#1677ff', '#52c41a', '#faad14']

  // 模拟趋势数据
  const trendData = [
    [85, 82, 88, 90, 92, 93],
    [82, 80, 85, 87, 88, 88],
    [78, 76, 82, 84, 85, 86]
  ]

  const series = compareData.value.map((d, index) => ({
    name: d.name,
    type: 'line' as const,
    data: trendData[index] || trendData[0],
    lineStyle: { color: colors[index] },
    itemStyle: { color: colors[index] }
  }))

  return {
    tooltip: { trigger: 'axis' },
    legend: { data: compareData.value.map(d => d.name), bottom: 0 },
    grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
    xAxis: { type: 'category', data: months },
    yAxis: { type: 'value', min: 70, max: 100 },
    series
  }
})

// 差异分析表格
const differenceColumns = computed(() => [
  { title: '指标', dataIndex: 'metric', key: 'metric', width: 120 },
  ...compareData.value.map(d => ({
    title: d.name,
    key: d.id,
    width: 120
  })),
  { title: '最大差异', key: 'diff', width: 100 },
  { title: '差异分析', key: 'analysis', width: 200 }
])

const differenceData = computed(() => {
  return selectedMetrics.value.map(metric => {
    const label = metricOptions.find(m => m.value === metric)?.label || metric
    const values = compareData.value.map(d => d[metric as keyof typeof d] as number)
    const max = Math.max(...values)
    const min = Math.min(...values)
    const diff = max - min

    const row: Record<string, any> = {
      metric: label,
      diff: metric === 'hours' ? `${diff}时` : metric === 'satisfaction' ? diff.toFixed(1) + '分' : diff.toFixed(1) + '%'
    }

    compareData.value.forEach(d => {
      const value = d[metric as keyof typeof d] as number
      row[d.id] = metric === 'hours' ? `${value}时` : metric === 'satisfaction' ? value.toFixed(1) + '分' : value.toFixed(1) + '%'
    })

    // 简单分析
    if (diff > 10) {
      row.analysis = '差异较大，建议重点关注'
    } else if (diff > 5) {
      row.analysis = '差异适中，可优化提升'
    } else {
      row.analysis = '表现均衡'
    }

    return row
  })
})

// 选择器弹窗
const selectorVisible = ref(false)

function openSelector() {
  selectorVisible.value = true
}

function handleSelectorOk() {
  const selected = availableTargets.value.filter(t => selectedTargetKeys.value.includes(t.key))
  compareTargets.value = selected.map(t => ({
    id: t.key,
    name: t.title,
    type: compareDimension.value
  }))
  selectorVisible.value = false
  loadData()
}

function removeTarget(id: string) {
  compareTargets.value = compareTargets.value.filter(t => t.id !== id)
  selectedTargetKeys.value = selectedTargetKeys.value.filter(k => k !== id)
  loadData()
}

function exportReport() {
  message.success('报告导出中...')
}

function saveScheme() {
  message.success('对比方案已保存')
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
  <div class="compare-analysis-page">
    <!-- 配置区 -->
    <Card class="config-card">
      <Row :gutter="16" align="middle">
        <Col :span="4">
          <span class="config-label">对比维度</span>
          <Select v-model:value="compareDimension" :options="dimensionOptions" style="width: 100%" />
        </Col>
        <Col :span="8">
          <span class="config-label">对比指标</span>
          <Select
            v-model:value="selectedMetrics"
            :options="metricOptions"
            mode="multiple"
            style="width: 100%"
            :max-tag-count="3"
            placeholder="选择对比指标"
          />
        </Col>
        <Col :span="8">
          <span class="config-label">对比对象</span>
          <div class="target-tags">
            <Tag v-for="target in compareTargets" :key="target.id" closable @close="removeTarget(target.id)">
              {{ target.name }}
            </Tag>
            <Tag class="add-tag" @click="openSelector">
              <PlusOutlined /> 添加
            </Tag>
          </div>
        </Col>
        <Col :span="4" style="text-align: right">
          <Button type="primary" @click="loadData" style="margin-right: 8px">
            <SwapOutlined /> 开始对比
          </Button>
          <Button @click="saveScheme"><SaveOutlined /></Button>
        </Col>
      </Row>
    </Card>

    <!-- 对比图表 -->
    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <Col :xs="24" :lg="12">
        <BaseCard title="柱状图对比" :loading="loading">
          <ChartContainer :option="barCompareOption" :height="320" />
        </BaseCard>
      </Col>
      <Col :xs="24" :lg="12">
        <BaseCard title="雷达图对比" :loading="loading">
          <ChartContainer :option="radarCompareOption" :height="320" />
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <Col :span="24">
        <BaseCard title="趋势对比" :loading="loading">
          <ChartContainer :option="trendCompareOption" :height="300" />
        </BaseCard>
      </Col>
    </Row>

    <!-- 差异分析 -->
    <BaseCard title="差异分析" style="margin-top: 16px">
      <template #extra>
        <Button type="primary" @click="exportReport">
          <ExportOutlined /> 导出报告
        </Button>
      </template>
      <Table
        :columns="differenceColumns"
        :data-source="differenceData"
        :pagination="false"
        size="small"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'diff'">
            <Tag :color="parseFloat(record.diff) > 10 ? 'red' : parseFloat(record.diff) > 5 ? 'orange' : 'green'">
              {{ record.diff }}
            </Tag>
          </template>
          <template v-else-if="column.key === 'analysis'">
            <span :style="{ color: record.analysis.includes('重点') ? '#ff4d4f' : record.analysis.includes('优化') ? '#faad14' : '#52c41a' }">
              {{ record.analysis }}
            </span>
          </template>
        </template>
      </Table>
    </BaseCard>

    <!-- 对比结论 -->
    <BaseCard title="对比结论" style="margin-top: 16px">
      <Row :gutter="16">
        <Col :xs="24" :md="8">
          <Card class="conclusion-card best">
            <h4>最佳表现</h4>
            <p class="region">{{ compareData[0]?.name || '-' }}</p>
            <p class="desc">在多数指标中表现领先</p>
          </Card>
        </Col>
        <Col :xs="24" :md="8">
          <Card class="conclusion-card improve">
            <h4>需改进</h4>
            <p class="region">{{ compareData[compareData.length - 1]?.name || '-' }}</p>
            <p class="desc">部分指标与领先者差距明显</p>
          </Card>
        </Col>
        <Col :xs="24" :md="8">
          <Card class="conclusion-card suggest">
            <h4>建议措施</h4>
            <ul>
              <li>加强落后区域培训资源投入</li>
              <li>推广领先区域经验做法</li>
              <li>建立定期对比跟踪机制</li>
            </ul>
          </Card>
        </Col>
      </Row>
    </BaseCard>

    <!-- 选择器弹窗 -->
    <Modal
      v-model:open="selectorVisible"
      title="选择对比对象"
      width="600px"
      @ok="handleSelectorOk"
    >
      <Transfer
        v-model:target-keys="selectedTargetKeys"
        :data-source="availableTargets"
        :titles="['可选', '已选']"
        :render="item => item.title"
        style="margin: 16px 0"
      />
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.compare-analysis-page {
  .config-card {
    .config-label {
      display: block;
      font-size: 12px;
      color: #8c8c8c;
      margin-bottom: 4px;
    }

    .target-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;

      .add-tag {
        cursor: pointer;
        border-style: dashed;

        &:hover {
          color: #1677ff;
          border-color: #1677ff;
        }
      }
    }
  }

  .conclusion-card {
    text-align: center;
    border-left: 3px solid;

    &.best {
      border-left-color: #52c41a;

      h4 { color: #52c41a; }
    }

    &.improve {
      border-left-color: #faad14;

      h4 { color: #faad14; }
    }

    &.suggest {
      border-left-color: #1677ff;
      text-align: left;

      h4 { color: #1677ff; }

      ul {
        margin: 0;
        padding-left: 20px;

        li {
          margin-bottom: 4px;
          font-size: 13px;
        }
      }
    }

    h4 {
      margin: 0 0 8px 0;
      font-size: 14px;
    }

    .region {
      font-size: 20px;
      font-weight: 600;
      margin: 0;
    }

    .desc {
      font-size: 12px;
      color: #8c8c8c;
      margin: 4px 0 0 0;
    }
  }
}
</style>
