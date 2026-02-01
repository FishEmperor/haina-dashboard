<script setup lang="ts">
import { computed } from 'vue'
import { List, Avatar, Tag, Progress, Empty } from 'ant-design-vue'
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  MinusOutlined,
  RightOutlined
} from '@ant-design/icons-vue'

interface RankingItem {
  rank: number
  name: string
  value: number | string
  trend?: 'up' | 'down' | 'flat'
  trendValue?: number
  avatar?: string
  extra?: string
  progress?: number
  color?: string
}

interface Props {
  title?: string
  data: RankingItem[]
  loading?: boolean
  showIndex?: boolean
  showTrend?: boolean
  showProgress?: boolean
  maxItems?: number
  valueLabel?: string
  unit?: string
  clickable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  showIndex: true,
  showTrend: true,
  showProgress: false,
  maxItems: 10,
  clickable: false
})

const emit = defineEmits<{
  (e: 'itemClick', item: RankingItem, index: number): void
}>()

const displayData = computed(() => {
  return props.data.slice(0, props.maxItems)
})

function getRankClass(rank: number) {
  if (rank === 1) return 'rank-gold'
  if (rank === 2) return 'rank-silver'
  if (rank === 3) return 'rank-bronze'
  return ''
}

function getTrendIcon(trend?: string) {
  if (trend === 'up') return ArrowUpOutlined
  if (trend === 'down') return ArrowDownOutlined
  return MinusOutlined
}

function getTrendColor(trend?: string) {
  if (trend === 'up') return '#52c41a'
  if (trend === 'down') return '#ff4d4f'
  return '#8c8c8c'
}

function handleClick(item: RankingItem, index: number) {
  if (props.clickable) {
    emit('itemClick', item, index)
  }
}
</script>

<template>
  <div class="ranking-list">
    <div v-if="title" class="ranking-header">
      <span class="ranking-title">{{ title }}</span>
      <slot name="extra" />
    </div>

    <List
      :data-source="displayData"
      :loading="loading"
      :locale="{ emptyText: '' }"
    >
      <template #renderItem="{ item, index }">
        <List.Item
          :class="['ranking-item', { clickable }]"
          @click="handleClick(item, index)"
        >
          <div class="item-content">
            <!-- 排名 -->
            <span v-if="showIndex" :class="['rank-badge', getRankClass(item.rank)]">
              {{ item.rank }}
            </span>

            <!-- 头像 -->
            <Avatar v-if="item.avatar" :src="item.avatar" :size="36" class="item-avatar" />

            <!-- 名称和描述 -->
            <div class="item-info">
              <span class="item-name">{{ item.name }}</span>
              <span v-if="item.extra" class="item-extra">{{ item.extra }}</span>
            </div>

            <!-- 进度条 -->
            <Progress
              v-if="showProgress && item.progress !== undefined"
              :percent="item.progress"
              :show-info="false"
              :stroke-color="item.color"
              size="small"
              class="item-progress"
            />

            <!-- 数值 -->
            <div class="item-value">
              <span class="value">{{ item.value }}{{ unit }}</span>
              <span
                v-if="showTrend && item.trend"
                class="trend"
                :style="{ color: getTrendColor(item.trend) }"
              >
                <component :is="getTrendIcon(item.trend)" />
                <span v-if="item.trendValue">{{ item.trendValue }}%</span>
              </span>
            </div>

            <!-- 箭头 -->
            <RightOutlined v-if="clickable" class="item-arrow" />
          </div>
        </List.Item>
      </template>

      <template v-if="!displayData.length" #loadMore>
        <Empty description="暂无数据" :image="Empty.PRESENTED_IMAGE_SIMPLE" />
      </template>
    </List>
  </div>
</template>

<style lang="less" scoped>
.ranking-list {
  .ranking-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;

    .ranking-title {
      font-size: 16px;
      font-weight: 600;
      color: @color-text;
    }
  }

  .ranking-item {
    padding: 12px 0;
    border-bottom: 1px solid @color-border-light;

    &:last-child {
      border-bottom: none;
    }

    &.clickable {
      cursor: pointer;
      transition: background 0.2s;

      &:hover {
        background: @color-bg-secondary;
      }
    }

    .item-content {
      display: flex;
      align-items: center;
      width: 100%;
      gap: 12px;
    }

    .rank-badge {
      flex-shrink: 0;
      width: 24px;
      height: 24px;
      line-height: 24px;
      text-align: center;
      font-size: 12px;
      font-weight: 600;
      border-radius: 4px;
      background: @color-bg-tertiary;
      color: @color-text-secondary;

      &.rank-gold {
        background: linear-gradient(135deg, #ffd700, #ffb800);
        color: #fff;
      }

      &.rank-silver {
        background: linear-gradient(135deg, #c0c0c0, #a0a0a0);
        color: #fff;
      }

      &.rank-bronze {
        background: linear-gradient(135deg, #cd7f32, #b5651d);
        color: #fff;
      }
    }

    .item-avatar {
      flex-shrink: 0;
    }

    .item-info {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;

      .item-name {
        font-size: 14px;
        color: @color-text;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .item-extra {
        font-size: 12px;
        color: @color-text-tertiary;
        margin-top: 2px;
      }
    }

    .item-progress {
      width: 80px;
      flex-shrink: 0;
    }

    .item-value {
      flex-shrink: 0;
      text-align: right;

      .value {
        font-size: 14px;
        font-weight: 600;
        color: @color-text;
      }

      .trend {
        display: flex;
        align-items: center;
        gap: 2px;
        font-size: 12px;
        margin-top: 2px;
      }
    }

    .item-arrow {
      flex-shrink: 0;
      color: @color-text-tertiary;
      font-size: 12px;
    }
  }
}
</style>
