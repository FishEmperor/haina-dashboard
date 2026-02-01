<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { Row, Col, Select, Radio, Tag, Tooltip } from 'ant-design-vue'
import { GlobalFilter, BaseCard, ChartContainer, RankingList } from '@/components/common'
import { getRegionHeatmap } from '@/api/dashboard'
import type { EChartsOption } from 'echarts'

// 筛选条件
const dimension = ref<'completion' | 'satisfaction' | 'participation'>('completion')
const gradeLevel = ref<string>('')

// 数据状态
const loading = ref(false)

// 维度选项
const dimensionOptions = [
  { label: '完成率', value: 'completion' },
  { label: '满意度', value: 'satisfaction' },
  { label: '参与度', value: 'participation' }
]

// 学段选项
const gradeLevelOptions = [
  { label: '全部学段', value: '' },
  { label: '小学', value: 'primary' },
  { label: '初中', value: 'junior' },
  { label: '高中', value: 'senior' },
  { label: '中职', value: 'vocational' }
]

// 模拟热力图数据
const heatmapData = ref([
  // [区域索引, 学段索引, 值]
  [0, 0, 85], [0, 1, 78], [0, 2, 72], [0, 3, 68],
  [1, 0, 92], [1, 1, 88], [1, 2, 75], [1, 3, 80],
  [2, 0, 76], [2, 1, 82], [2, 2, 88], [2, 3, 71],
  [3, 0, 88], [3, 1, 79], [3, 2, 83], [3, 3, 77],
  [4, 0, 71], [4, 1, 85], [4, 2, 79], [4, 3, 82],
  [5, 0, 95], [5, 1, 91], [5, 2, 87], [5, 3, 84]
])

const regions = ['杭州', '宁波', '温州', '嘉兴', '湖州', '绍兴']
const grades = ['小学', '初中', '高中', '中职']

// 热力图配置
const heatmapOption = computed<EChartsOption>(() => ({
  tooltip: {
    position: 'top',
    formatter: (params: any) => {
      const region = regions[params.data[0]]
      const grade = grades[params.data[1]]
      const value = params.data[2]
      const label = dimension.value === 'satisfaction' ? '分' : '%'
      return `${region} · ${grade}<br/>
              <strong style="font-size: 16px">${value}${label}</strong>`
    }
  },
  grid: {
    left: '15%',
    right: '10%',
    bottom: '15%',
    top: '5%'
  },
  xAxis: {
    type: 'category',
    data: grades,
    splitArea: { show: true },
    axisLabel: { color: '#595959' }
  },
  yAxis: {
    type: 'category',
    data: regions,
    splitArea: { show: true },
    axisLabel: { color: '#595959' }
  },
  visualMap: {
    min: 60,
    max: 100,
    calculable: true,
    orient: 'horizontal',
    left: 'center',
    bottom: '0%',
    inRange: {
      color: ['#fff1f0', '#ffa39e', '#ff7875', '#ff4d4f', '#cf1322']
    },
    textStyle: { color: '#8c8c8c' }
  },
  series: [
    {
      name: '完成率',
      type: 'heatmap',
      data: heatmapData.value,
      label: {
        show: true,
        formatter: (params: any) => `${params.data[2]}%`,
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold'
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }
  ]
}))

// 区域排行数据
const regionRankingData = computed(() => [
  { rank: 1, name: '绍兴', value: 89.3, trend: 'up' as const, trendValue: 2.1 },
  { rank: 2, name: '宁波', value: 86.5, trend: 'up' as const, trendValue: 1.5 },
  { rank: 3, name: '嘉兴', value: 84.2, trend: 'flat' as const },
  { rank: 4, name: '杭州', value: 82.8, trend: 'down' as const, trendValue: 0.8 },
  { rank: 5, name: '温州', value: 79.5, trend: 'up' as const, trendValue: 3.2 },
  { rank: 6, name: '湖州', value: 76.3, trend: 'down' as const, trendValue: 1.2 }
])

// 学段排行数据
const gradeRankingData = computed(() => [
  { rank: 1, name: '小学', value: 87.2, trend: 'up' as const, trendValue: 1.8 },
  { rank: 2, name: '初中', value: 84.5, trend: 'up' as const, trendValue: 0.9 },
  { rank: 3, name: '高中', value: 81.3, trend: 'flat' as const },
  { rank: 4, name: '中职', value: 78.6, trend: 'down' as const, trendValue: 0.5 }
])

// 加载数据
async function loadData() {
  loading.value = true
  try {
    // 实际调用API
    // const data = await getRegionHeatmap({ dimension: dimension.value, gradeLevel: gradeLevel.value })
    await new Promise(resolve => setTimeout(resolve, 500))
  } catch (error) {
    console.error('加载数据失败', error)
  } finally {
    loading.value = false
  }
}

watch([dimension, gradeLevel], () => {
  loadData()
})

onMounted(() => {
  loadData()
})
</script>

<template>
  <div class="region-heatmap-page">
    <!-- 筛选器 -->
    <GlobalFilter :show-region="false" :show-school="false">
      <Radio.Group v-model:value="dimension" :options="dimensionOptions" option-type="button" button-style="solid" />
    </GlobalFilter>

    <Row :gutter="[16, 16]">
      <!-- 热力图 -->
      <Col :xs="24" :lg="16">
        <BaseCard title="区域/学段成效热力图" :loading="loading">
          <template #extra>
            <Select
              v-model:value="gradeLevel"
              :options="gradeLevelOptions"
              style="width: 120px"
              placeholder="学段筛选"
            />
          </template>
          <ChartContainer :option="heatmapOption" :height="400" />
          <div class="heatmap-legend">
            <span class="legend-item"><span class="dot low"></span> 低 (60-70%)</span>
            <span class="legend-item"><span class="dot medium"></span> 中 (70-80%)</span>
            <span class="legend-item"><span class="dot high"></span> 高 (80-90%)</span>
            <span class="legend-item"><span class="dot excellent"></span> 优 (90%+)</span>
          </div>
        </BaseCard>
      </Col>

      <!-- 排行榜 -->
      <Col :xs="24" :lg="8">
        <Row :gutter="[16, 16]">
          <Col :span="24">
            <BaseCard title="区域排行">
              <RankingList
                :data="regionRankingData"
                unit="%"
                :show-trend="true"
              />
            </BaseCard>
          </Col>
          <Col :span="24">
            <BaseCard title="学段排行">
              <RankingList
                :data="gradeRankingData"
                unit="%"
                :show-trend="true"
              />
            </BaseCard>
          </Col>
        </Row>
      </Col>
    </Row>

    <!-- 洞察分析 -->
    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <Col :span="24">
        <BaseCard title="数据洞察">
          <div class="insight-cards">
            <div class="insight-item success">
              <div class="insight-icon">🎯</div>
              <div class="insight-content">
                <div class="insight-title">表现最佳</div>
                <div class="insight-desc">绍兴区域小学学段完成率达到95%，为全省最高</div>
              </div>
            </div>
            <div class="insight-item warning">
              <div class="insight-icon">⚠️</div>
              <div class="insight-content">
                <div class="insight-title">需要关注</div>
                <div class="insight-desc">湖州中职学段完成率仅71%，低于平均水平</div>
              </div>
            </div>
            <div class="insight-item info">
              <div class="insight-icon">📈</div>
              <div class="insight-content">
                <div class="insight-title">增长最快</div>
                <div class="insight-desc">温州区域本季度环比增长3.2%，进步显著</div>
              </div>
            </div>
          </div>
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.region-heatmap-page {
  .heatmap-legend {
    display: flex;
    justify-content: center;
    gap: 24px;
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid @color-border-light;

    .legend-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: @color-text-secondary;

      .dot {
        width: 12px;
        height: 12px;
        border-radius: 2px;

        &.low { background: #fff1f0; border: 1px solid #ffa39e; }
        &.medium { background: #ffa39e; }
        &.high { background: #ff7875; }
        &.excellent { background: #cf1322; }
      }
    }
  }

  .insight-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 16px;

    .insight-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 16px;
      border-radius: @radius-base;
      background: @color-bg-secondary;

      &.success { border-left: 3px solid @color-success; }
      &.warning { border-left: 3px solid @color-warning; }
      &.info { border-left: 3px solid @color-primary; }

      .insight-icon {
        font-size: 24px;
      }

      .insight-content {
        .insight-title {
          font-weight: 600;
          color: @color-text;
          margin-bottom: 4px;
        }

        .insight-desc {
          font-size: 13px;
          color: @color-text-secondary;
        }
      }
    }
  }
}
</style>
