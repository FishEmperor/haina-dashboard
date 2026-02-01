<script setup lang="ts">
import { computed } from 'vue'
import { Tag, Space, Tooltip, Badge } from 'ant-design-vue'
import {
  WarningOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
  ClockCircleOutlined
} from '@ant-design/icons-vue'
import { formatRelativeTime } from '@/utils/format'

interface AlertItem {
  id: string
  type: 'warning' | 'danger' | 'info'
  level: 'high' | 'medium' | 'low'
  title: string
  message: string
  time: string
  read?: boolean
  source?: string
}

interface Props {
  alerts: AlertItem[]
  loading?: boolean
  maxItems?: number
  showBadge?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  maxItems: 5,
  showBadge: true
})

const emit = defineEmits<{
  (e: 'click', alert: AlertItem): void
  (e: 'close', alert: AlertItem): void
}>()

const displayAlerts = computed(() => {
  return props.alerts.slice(0, props.maxItems)
})

const unreadCount = computed(() => {
  return props.alerts.filter(a => !a.read).length
})

function getAlertIcon(type: string) {
  switch (type) {
    case 'danger':
      return ExclamationCircleOutlined
    case 'warning':
      return WarningOutlined
    default:
      return InfoCircleOutlined
  }
}

function getAlertColor(type: string) {
  switch (type) {
    case 'danger':
      return '#ff4d4f'
    case 'warning':
      return '#faad14'
    default:
      return '#1890ff'
  }
}

function getLevelTag(level: string) {
  switch (level) {
    case 'high':
      return { color: 'red', text: '紧急' }
    case 'medium':
      return { color: 'orange', text: '重要' }
    default:
      return { color: 'blue', text: '一般' }
  }
}

function handleClick(alert: AlertItem) {
  emit('click', alert)
}
</script>

<template>
  <div class="alert-list">
    <div v-if="showBadge && unreadCount > 0" class="alert-badge">
      <Badge :count="unreadCount" :overflow-count="99" />
    </div>

    <div v-if="!displayAlerts.length" class="alert-empty">
      <InfoCircleOutlined />
      <span>暂无预警信息</span>
    </div>

    <div v-else class="alert-items">
      <div
        v-for="alert in displayAlerts"
        :key="alert.id"
        :class="['alert-item', `type-${alert.type}`, { unread: !alert.read }]"
        @click="handleClick(alert)"
      >
        <div class="alert-icon" :style="{ color: getAlertColor(alert.type) }">
          <component :is="getAlertIcon(alert.type)" />
        </div>

        <div class="alert-content">
          <div class="alert-header">
            <span class="alert-title">{{ alert.title }}</span>
            <Tag :color="getLevelTag(alert.level).color" size="small">
              {{ getLevelTag(alert.level).text }}
            </Tag>
          </div>

          <div class="alert-message">{{ alert.message }}</div>

          <div class="alert-footer">
            <span v-if="alert.source" class="alert-source">{{ alert.source }}</span>
            <span class="alert-time">
              <ClockCircleOutlined />
              {{ formatRelativeTime(alert.time) }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.alert-list {
  position: relative;

  .alert-badge {
    position: absolute;
    top: -8px;
    right: -8px;
    z-index: 1;
  }

  .alert-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px 20px;
    color: rgba(0, 0, 0, 0.45);

    .anticon {
      font-size: 32px;
      margin-bottom: 8px;
    }
  }

  .alert-items {
    .alert-item {
      display: flex;
      padding: 12px;
      border-radius: 6px;
      margin-bottom: 8px;
      cursor: pointer;
      transition: all 0.2s;
      background: #fafafa;
      border-left: 3px solid transparent;

      &:last-child {
        margin-bottom: 0;
      }

      &:hover {
        background: #f5f5f5;
      }

      &.unread {
        background: #fff;
        box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.03), 0 1px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px 0 rgba(0, 0, 0, 0.02);
      }

      &.type-danger {
        border-left-color: #ff4d4f;
      }

      &.type-warning {
        border-left-color: #faad14;
      }

      &.type-info {
        border-left-color: #1890ff;
      }

      .alert-icon {
        flex-shrink: 0;
        font-size: 20px;
        margin-right: 12px;
        margin-top: 2px;
      }

      .alert-content {
        flex: 1;
        min-width: 0;

        .alert-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 4px;

          .alert-title {
            font-size: 14px;
            font-weight: 600;
            color: rgba(0, 0, 0, 0.85);
          }
        }

        .alert-message {
          font-size: 13px;
          color: rgba(0, 0, 0, 0.65);
          margin-bottom: 8px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .alert-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 12px;
          color: rgba(0, 0, 0, 0.45);

          .alert-source {
            padding: 2px 8px;
            background: #f5f5f5;
            border-radius: 4px;
          }

          .alert-time {
            display: flex;
            align-items: center;
            gap: 4px;
          }
        }
      }
    }
  }
}
</style>
