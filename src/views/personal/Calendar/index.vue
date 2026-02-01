<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Calendar, Badge, Card, Tag, Modal, List, Avatar, Button, Tooltip } from 'ant-design-vue'
import { ClockCircleOutlined, BookOutlined, VideoCameraOutlined, FormOutlined, CheckCircleOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'

const loading = ref(false)
const selectedDate = ref(dayjs())
const detailModalVisible = ref(false)
const selectedDayEvents = ref<any[]>([])

// 日历事件数据
const calendarEvents = ref<Record<string, any[]>>({
  '2024-01-15': [
    { id: '1', type: 'live', title: '新课标解读直播课', time: '14:00-16:00', status: 'upcoming' },
    { id: '2', type: 'task', title: '提交教学设计作业', time: '截止 18:00', status: 'pending' }
  ],
  '2024-01-16': [
    { id: '3', type: 'offline', title: '线下研讨会', time: '09:00-12:00', location: '学校报告厅', status: 'upcoming' }
  ],
  '2024-01-18': [
    { id: '4', type: 'video', title: '观看录播课程', time: '自主安排', status: 'pending' },
    { id: '5', type: 'exam', title: '模块测验', time: '09:00-10:00', status: 'upcoming' }
  ],
  '2024-01-20': [
    { id: '6', type: 'task', title: '课堂实录提交', time: '截止 23:59', status: 'pending' }
  ],
  '2024-01-10': [
    { id: '7', type: 'live', title: '教学设计分享会', time: '15:00-17:00', status: 'completed' }
  ],
  '2024-01-08': [
    { id: '8', type: 'video', title: '学科核心素养讲座', time: '已完成', status: 'completed' }
  ]
})

// 今日待办
const todayTasks = computed(() => {
  const today = dayjs().format('YYYY-MM-DD')
  return calendarEvents.value[today] || []
})

// 本周安排
const weekSchedule = computed(() => {
  const result: any[] = []
  for (let i = 0; i < 7; i++) {
    const date = dayjs().startOf('week').add(i, 'day')
    const dateStr = date.format('YYYY-MM-DD')
    const events = calendarEvents.value[dateStr] || []
    result.push({
      date: dateStr,
      dayName: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][date.day()],
      dayNum: date.date(),
      events,
      isToday: date.isSame(dayjs(), 'day')
    })
  }
  return result
})

// 获取日期的事件
function getListData(value: Dayjs) {
  const dateStr = value.format('YYYY-MM-DD')
  return calendarEvents.value[dateStr] || []
}

// 获取事件类型配置
function getEventTypeConfig(type: string) {
  const config: Record<string, { color: string; icon: any; text: string }> = {
    live: { color: '#ff4d4f', icon: VideoCameraOutlined, text: '直播' },
    video: { color: '#1677ff', icon: VideoCameraOutlined, text: '录播' },
    offline: { color: '#52c41a', icon: BookOutlined, text: '线下' },
    task: { color: '#fa8c16', icon: FormOutlined, text: '任务' },
    exam: { color: '#722ed1', icon: FormOutlined, text: '测验' }
  }
  return config[type] || { color: '#8c8c8c', icon: ClockCircleOutlined, text: '其他' }
}

// 获取状态配置
function getStatusConfig(status: string) {
  const config: Record<string, { color: string; text: string }> = {
    completed: { color: 'green', text: '已完成' },
    upcoming: { color: 'blue', text: '待进行' },
    pending: { color: 'orange', text: '待完成' },
    overdue: { color: 'red', text: '已逾期' }
  }
  return config[status] || { color: 'default', text: '未知' }
}

// 点击日期查看详情
function handleDateSelect(value: Dayjs) {
  const dateStr = value.format('YYYY-MM-DD')
  selectedDayEvents.value = calendarEvents.value[dateStr] || []
  if (selectedDayEvents.value.length > 0) {
    detailModalVisible.value = true
  }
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
  <div class="personal-calendar-page">
    <Row :gutter="[16, 16]">
      <!-- 本周概览 -->
      <Col :span="24">
        <BaseCard title="本周研习安排">
          <div class="week-overview">
            <div
              v-for="day in weekSchedule"
              :key="day.date"
              :class="['week-day', { today: day.isToday, 'has-events': day.events.length > 0 }]"
            >
              <div class="day-header">
                <span class="day-name">{{ day.dayName }}</span>
                <span class="day-num">{{ day.dayNum }}</span>
              </div>
              <div class="day-events">
                <div v-if="day.events.length === 0" class="no-events">无安排</div>
                <div v-else>
                  <div v-for="event in day.events.slice(0, 2)" :key="event.id" class="event-item">
                    <Badge :color="getEventTypeConfig(event.type).color" />
                    <span class="event-title">{{ event.title }}</span>
                  </div>
                  <div v-if="day.events.length > 2" class="more-events">
                    +{{ day.events.length - 2 }}项
                  </div>
                </div>
              </div>
            </div>
          </div>
        </BaseCard>
      </Col>
    </Row>

    <Row :gutter="[16, 16]" style="margin-top: 16px">
      <!-- 日历 -->
      <Col :xs="24" :lg="16">
        <BaseCard title="研习日历" :loading="loading">
          <Calendar v-model:value="selectedDate" :fullscreen="false" @select="handleDateSelect">
            <template #dateCellRender="{ current }">
              <ul class="events">
                <li v-for="event in getListData(current).slice(0, 2)" :key="event.id">
                  <Badge :color="getEventTypeConfig(event.type).color" :text="event.title" />
                </li>
                <li v-if="getListData(current).length > 2" class="more">
                  +{{ getListData(current).length - 2 }}
                </li>
              </ul>
            </template>
          </Calendar>
        </BaseCard>
      </Col>

      <!-- 今日待办 -->
      <Col :xs="24" :lg="8">
        <BaseCard title="今日待办">
          <template #extra>
            <Tag color="blue">{{ dayjs().format('MM月DD日') }}</Tag>
          </template>
          <div v-if="todayTasks.length === 0" class="empty-tasks">
            <CheckCircleOutlined style="font-size: 48px; color: #52c41a" />
            <p>今日暂无安排</p>
          </div>
          <List v-else :data-source="todayTasks" item-layout="horizontal">
            <template #renderItem="{ item }">
              <List.Item>
                <List.Item.Meta>
                  <template #avatar>
                    <Avatar :style="{ backgroundColor: getEventTypeConfig(item.type).color }">
                      <template #icon>
                        <component :is="getEventTypeConfig(item.type).icon" />
                      </template>
                    </Avatar>
                  </template>
                  <template #title>
                    <span>{{ item.title }}</span>
                    <Tag :color="getStatusConfig(item.status).color" size="small" style="margin-left: 8px">
                      {{ getStatusConfig(item.status).text }}
                    </Tag>
                  </template>
                  <template #description>
                    <ClockCircleOutlined /> {{ item.time }}
                  </template>
                </List.Item.Meta>
                <template #actions>
                  <Button v-if="item.status !== 'completed'" type="link" size="small">进入</Button>
                </template>
              </List.Item>
            </template>
          </List>
        </BaseCard>

        <!-- 即将到来 -->
        <BaseCard title="即将到来" style="margin-top: 16px">
          <div class="upcoming-list">
            <div class="upcoming-item">
              <div class="upcoming-date">
                <span class="month">1月</span>
                <span class="day">16</span>
              </div>
              <div class="upcoming-info">
                <div class="upcoming-title">线下研讨会</div>
                <div class="upcoming-time">09:00-12:00 | 学校报告厅</div>
              </div>
            </div>
            <div class="upcoming-item">
              <div class="upcoming-date">
                <span class="month">1月</span>
                <span class="day">18</span>
              </div>
              <div class="upcoming-info">
                <div class="upcoming-title">模块测验</div>
                <div class="upcoming-time">09:00-10:00 | 在线</div>
              </div>
            </div>
            <div class="upcoming-item">
              <div class="upcoming-date">
                <span class="month">1月</span>
                <span class="day">20</span>
              </div>
              <div class="upcoming-info">
                <div class="upcoming-title">课堂实录提交</div>
                <div class="upcoming-time">截止 23:59</div>
              </div>
            </div>
          </div>
        </BaseCard>
      </Col>
    </Row>

    <!-- 日期详情弹窗 -->
    <Modal v-model:open="detailModalVisible" title="当日安排" :footer="null">
      <List :data-source="selectedDayEvents" item-layout="horizontal">
        <template #renderItem="{ item }">
          <List.Item>
            <List.Item.Meta>
              <template #avatar>
                <Avatar :style="{ backgroundColor: getEventTypeConfig(item.type).color }">
                  <template #icon>
                    <component :is="getEventTypeConfig(item.type).icon" />
                  </template>
                </Avatar>
              </template>
              <template #title>{{ item.title }}</template>
              <template #description>
                <p><ClockCircleOutlined /> {{ item.time }}</p>
                <p v-if="item.location">📍 {{ item.location }}</p>
              </template>
            </List.Item.Meta>
            <Tag :color="getStatusConfig(item.status).color">
              {{ getStatusConfig(item.status).text }}
            </Tag>
          </List.Item>
        </template>
      </List>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.personal-calendar-page {
  .week-overview {
    display: flex;
    gap: 12px;
    overflow-x: auto;
    padding-bottom: 8px;

    .week-day {
      flex: 1;
      min-width: 120px;
      padding: 12px;
      background: @color-bg-secondary;
      border-radius: @radius-base;
      border: 2px solid transparent;

      &.today {
        border-color: @color-primary;
        background: fade(@color-primary, 5%);
      }

      &.has-events {
        .day-header .day-num {
          background: @color-primary;
          color: #fff;
        }
      }

      .day-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8px;

        .day-name {
          font-size: 12px;
          color: @color-text-tertiary;
        }

        .day-num {
          width: 24px;
          height: 24px;
          line-height: 24px;
          text-align: center;
          border-radius: 50%;
          font-weight: 600;
        }
      }

      .day-events {
        .no-events {
          font-size: 12px;
          color: @color-text-tertiary;
          text-align: center;
        }

        .event-item {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          margin-bottom: 4px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .more-events {
          font-size: 11px;
          color: @color-primary;
        }
      }
    }
  }

  .events {
    list-style: none;
    padding: 0;
    margin: 0;

    li {
      font-size: 11px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;

      &.more {
        color: @color-primary;
        font-size: 10px;
      }
    }
  }

  .empty-tasks {
    text-align: center;
    padding: 40px 20px;
    color: @color-text-tertiary;

    p {
      margin: 16px 0 0 0;
    }
  }

  .upcoming-list {
    .upcoming-item {
      display: flex;
      gap: 12px;
      padding: 12px 0;
      border-bottom: 1px solid @color-border-light;

      &:last-child {
        border-bottom: none;
      }

      .upcoming-date {
        width: 50px;
        text-align: center;
        background: @color-primary;
        color: #fff;
        border-radius: @radius-base;
        padding: 8px 4px;

        .month {
          display: block;
          font-size: 11px;
        }

        .day {
          display: block;
          font-size: 20px;
          font-weight: 700;
        }
      }

      .upcoming-info {
        flex: 1;

        .upcoming-title {
          font-weight: 500;
          margin-bottom: 4px;
        }

        .upcoming-time {
          font-size: 12px;
          color: @color-text-tertiary;
        }
      }
    }
  }
}
</style>
