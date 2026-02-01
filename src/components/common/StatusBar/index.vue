<script setup lang="ts">
import { computed } from 'vue'
import { Tag, Space, Progress, Tooltip } from 'ant-design-vue'
import { CheckCircleOutlined, CloseCircleOutlined, SyncOutlined, ClockCircleOutlined } from '@ant-design/icons-vue'

interface StatusItem {
  key: string
  label: string
  value: number
  total?: number
  status?: 'success' | 'warning' | 'error' | 'processing' | 'default'
  icon?: any
}

interface Props {
  items: StatusItem[]
  type?: 'tag' | 'progress' | 'card'
  direction?: 'horizontal' | 'vertical'
  size?: 'small' | 'default' | 'large'
}

const props = withDefaults(defineProps<Props>(), {
  type: 'tag',
  direction: 'horizontal',
  size: 'default'
})

function getStatusColor(status?: string) {
  switch (status) {
    case 'success':
      return '#52c41a'
    case 'warning':
      return '#faad14'
    case 'error':
      return '#ff4d4f'
    case 'processing':
      return '#1890ff'
    default:
      return '#8c8c8c'
  }
}

function getStatusIcon(status?: string) {
  switch (status) {
    case 'success':
      return CheckCircleOutlined
    case 'error':
      return CloseCircleOutlined
    case 'processing':
      return SyncOutlined
    default:
      return ClockCircleOutlined
  }
}

function getPercent(item: StatusItem) {
  if (item.total && item.total > 0) {
    return Math.round((item.value / item.total) * 100)
  }
  return item.value
}
</script>

<template>
  <div :class="['status-bar', `direction-${direction}`, `size-${size}`]">
    <!-- Tag 类型 -->
    <template v-if="type === 'tag'">
      <Space :size="12" :direction="direction === 'vertical' ? 'vertical' : 'horizontal'">
        <div v-for="item in items" :key="item.key" class="status-item tag-item">
          <Tag :color="getStatusColor(item.status)">
            <component v-if="item.icon" :is="item.icon" />
            <component v-else :is="getStatusIcon(item.status)" :spin="item.status === 'processing'" />
            <span class="label">{{ item.label }}</span>
            <span class="value">{{ item.value }}</span>
            <span v-if="item.total" class="total">/{{ item.total }}</span>
          </Tag>
        </div>
      </Space>
    </template>

    <!-- Progress 类型 -->
    <template v-else-if="type === 'progress'">
      <div v-for="item in items" :key="item.key" class="status-item progress-item">
        <div class="progress-header">
          <span class="label">{{ item.label }}</span>
          <span class="value">
            {{ item.value }}<span v-if="item.total">/{{ item.total }}</span>
          </span>
        </div>
        <Progress
          :percent="getPercent(item)"
          :stroke-color="getStatusColor(item.status)"
          :show-info="false"
          size="small"
        />
      </div>
    </template>

    <!-- Card 类型 -->
    <template v-else-if="type === 'card'">
      <div class="card-container">
        <div v-for="item in items" :key="item.key" class="status-item card-item">
          <div class="card-icon" :style="{ backgroundColor: getStatusColor(item.status) + '15', color: getStatusColor(item.status) }">
            <component v-if="item.icon" :is="item.icon" />
            <component v-else :is="getStatusIcon(item.status)" />
          </div>
          <div class="card-content">
            <div class="card-value">{{ item.value }}</div>
            <div class="card-label">{{ item.label }}</div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<style lang="less" scoped>
.status-bar {
  &.size-small {
    font-size: 12px;
  }

  &.size-large {
    font-size: 16px;
  }

  .status-item {
    &.tag-item {
      :deep(.ant-tag) {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 8px;

        .value {
          font-weight: 600;
        }

        .total {
          opacity: 0.7;
        }
      }
    }

    &.progress-item {
      margin-bottom: 12px;

      &:last-child {
        margin-bottom: 0;
      }

      .progress-header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 4px;
        font-size: 13px;

        .label {
          color: @color-text-secondary;
        }

        .value {
          font-weight: 600;
          color: @color-text;
        }
      }
    }
  }

  .card-container {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;

    .card-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      background: @color-bg-secondary;
      border-radius: @radius-base;
      min-width: 120px;

      .card-icon {
        width: 40px;
        height: 40px;
        border-radius: @radius-base;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
      }

      .card-content {
        .card-value {
          font-size: 20px;
          font-weight: 700;
          color: @color-text;
          line-height: 1.2;
        }

        .card-label {
          font-size: 13px;
          color: @color-text-tertiary;
        }
      }
    }
  }
}
</style>
