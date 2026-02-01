<script setup lang="ts">
import { computed } from 'vue'
import { Card, Statistic, Tooltip } from 'ant-design-vue'
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  MinusOutlined,
  InfoCircleOutlined
} from '@ant-design/icons-vue'
import { formatNumber, formatPercent, formatMoney } from '@/utils/format'

interface Props {
  title: string
  value: number | string
  prefix?: string
  suffix?: string
  precision?: number
  trend?: number
  trendLabel?: string
  type?: 'default' | 'money' | 'percent'
  color?: string
  icon?: string
  tooltip?: string
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  precision: 0,
  type: 'default',
  loading: false
})

const displayValue = computed(() => {
  const val = typeof props.value === 'string' ? parseFloat(props.value) : props.value
  if (isNaN(val)) return '-'

  switch (props.type) {
    case 'money':
      return formatMoney(val, props.precision, props.prefix || '¥')
    case 'percent':
      return formatPercent(val, props.precision)
    default:
      return formatNumber(val, props.precision)
  }
})

const trendType = computed(() => {
  if (props.trend === undefined || props.trend === 0) return 'flat'
  return props.trend > 0 ? 'up' : 'down'
})

const trendColor = computed(() => {
  if (trendType.value === 'up') return '#52c41a'
  if (trendType.value === 'down') return '#ff4d4f'
  return '#8c8c8c'
})

const trendText = computed(() => {
  if (props.trend === undefined) return ''
  const absValue = Math.abs(props.trend)
  const sign = props.trend > 0 ? '+' : '-'
  return `${sign}${absValue}%`
})
</script>

<template>
  <Card :loading="loading" :bordered="false" class="metric-card" :style="{ '--card-color': color }">
    <div class="metric-header">
      <span class="metric-title">
        {{ title }}
        <Tooltip v-if="tooltip" :title="tooltip">
          <InfoCircleOutlined class="info-icon" />
        </Tooltip>
      </span>
      <component v-if="icon" :is="icon" class="metric-icon" />
    </div>

    <div class="metric-value" :style="{ color: color }">
      <span v-if="type === 'default' && prefix" class="prefix">{{ prefix }}</span>
      <span class="value">{{ displayValue }}</span>
      <span v-if="type === 'default' && suffix" class="suffix">{{ suffix }}</span>
    </div>

    <div v-if="trend !== undefined" class="metric-trend">
      <span class="trend-value" :style="{ color: trendColor }">
        <ArrowUpOutlined v-if="trendType === 'up'" />
        <ArrowDownOutlined v-else-if="trendType === 'down'" />
        <MinusOutlined v-else />
        {{ trendText }}
      </span>
      <span v-if="trendLabel" class="trend-label">{{ trendLabel }}</span>
    </div>

    <slot name="footer" />
  </Card>
</template>

<style lang="less" scoped>
.metric-card {
  border-radius: @radius-lg;
  box-shadow: @shadow-sm;
  transition: all 0.3s;

  &:hover {
    box-shadow: @shadow-md;
    transform: translateY(-2px);
  }

  :deep(.ant-card-body) {
    padding: 20px;
  }

  .metric-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;

    .metric-title {
      font-size: 14px;
      color: @color-text-secondary;

      .info-icon {
        margin-left: 4px;
        font-size: 12px;
        cursor: help;
      }
    }

    .metric-icon {
      font-size: 24px;
      color: var(--card-color, @color-primary);
      opacity: 0.8;
    }
  }

  .metric-value {
    font-size: 32px;
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 8px;

    .prefix,
    .suffix {
      font-size: 18px;
      font-weight: 400;
      margin: 0 4px;
    }
  }

  .metric-trend {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;

    .trend-value {
      display: flex;
      align-items: center;
      gap: 2px;
    }

    .trend-label {
      color: @color-text-tertiary;
    }
  }
}
</style>
