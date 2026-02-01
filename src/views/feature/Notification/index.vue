<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, List, Avatar, Tag, Button, Badge, Tabs, Empty, Card, Switch, Checkbox, Modal, message } from 'ant-design-vue'
import {
  BellOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
  WarningOutlined,
  DeleteOutlined,
  CheckOutlined,
  SettingOutlined,
  MessageOutlined,
  MailOutlined,
  MobileOutlined
} from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'

const loading = ref(false)
const activeTab = ref('all')

// 通知列表
const notifications = ref([
  {
    id: '1',
    type: 'warning',
    title: '培训完成率预警',
    content: '温州市培训完成率已降至75%，低于预警阈值80%，请关注并采取措施。',
    time: '10分钟前',
    read: false,
    category: 'alert'
  },
  {
    id: '2',
    type: 'info',
    title: '新模块上线通知',
    content: '「跨学科教学」模块已完成开发并上线，可开始安排培训交付。',
    time: '1小时前',
    read: false,
    category: 'system'
  },
  {
    id: '3',
    type: 'success',
    title: '回款到账提醒',
    content: '杭州市第二中学培训合同回款¥280,000已到账，请及时确认。',
    time: '2小时前',
    read: true,
    category: 'finance'
  },
  {
    id: '4',
    type: 'error',
    title: '系统异常告警',
    content: '数据同步任务执行失败，错误代码：ERR_TIMEOUT，请检查网络连接。',
    time: '3小时前',
    read: true,
    category: 'system'
  },
  {
    id: '5',
    type: 'info',
    title: '培训安排提醒',
    content: '明日14:00有「新课标解读」培训，地点：学军中学报告厅，请做好准备。',
    time: '5小时前',
    read: true,
    category: 'schedule'
  },
  {
    id: '6',
    type: 'warning',
    title: '合同即将到期',
    content: '宁波外国语学校合作合同将于30天后到期，请及时跟进续签事宜。',
    time: '1天前',
    read: true,
    category: 'alert'
  }
])

// 统计
const stats = computed(() => ({
  total: notifications.value.length,
  unread: notifications.value.filter(n => !n.read).length,
  alert: notifications.value.filter(n => n.category === 'alert').length,
  system: notifications.value.filter(n => n.category === 'system').length
}))

// 筛选后的通知
const filteredNotifications = computed(() => {
  if (activeTab.value === 'all') return notifications.value
  if (activeTab.value === 'unread') return notifications.value.filter(n => !n.read)
  return notifications.value.filter(n => n.category === activeTab.value)
})

// 通知设置
const settingsVisible = ref(false)
const notificationSettings = ref({
  email: true,
  sms: false,
  inApp: true,
  categories: {
    alert: { email: true, sms: true, inApp: true },
    system: { email: false, sms: false, inApp: true },
    finance: { email: true, sms: false, inApp: true },
    schedule: { email: true, sms: true, inApp: true }
  }
})

function getTypeIcon(type: string) {
  switch (type) {
    case 'success': return CheckCircleOutlined
    case 'warning': return WarningOutlined
    case 'error': return ExclamationCircleOutlined
    default: return InfoCircleOutlined
  }
}

function getTypeColor(type: string) {
  switch (type) {
    case 'success': return '#52c41a'
    case 'warning': return '#faad14'
    case 'error': return '#ff4d4f'
    default: return '#1677ff'
  }
}

function getCategoryTag(category: string) {
  switch (category) {
    case 'alert': return { color: 'red', text: '预警' }
    case 'system': return { color: 'blue', text: '系统' }
    case 'finance': return { color: 'green', text: '财务' }
    case 'schedule': return { color: 'purple', text: '日程' }
    default: return { color: 'default', text: '其他' }
  }
}

function markAsRead(id: string) {
  const item = notifications.value.find(n => n.id === id)
  if (item) {
    item.read = true
  }
}

function markAllAsRead() {
  notifications.value.forEach(n => n.read = true)
  message.success('已全部标记为已读')
}

function deleteNotification(id: string) {
  notifications.value = notifications.value.filter(n => n.id !== id)
  message.success('删除成功')
}

function clearAll() {
  Modal.confirm({
    title: '确认清空',
    content: '确定要清空所有通知吗？此操作不可恢复。',
    onOk() {
      notifications.value = []
      message.success('已清空所有通知')
    }
  })
}

function openSettings() {
  settingsVisible.value = true
}

function saveSettings() {
  settingsVisible.value = false
  message.success('设置已保存')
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
  <div class="notification-page">
    <!-- 统计卡片 -->
    <Row :gutter="[16, 16]" class="stats-row">
      <Col :xs="12" :sm="6">
        <Card class="stat-card">
          <div class="stat-icon" style="background: #e6f7ff">
            <BellOutlined style="color: #1677ff" />
          </div>
          <div class="stat-info">
            <span class="label">全部通知</span>
            <span class="value">{{ stats.total }}</span>
          </div>
        </Card>
      </Col>
      <Col :xs="12" :sm="6">
        <Card class="stat-card">
          <div class="stat-icon" style="background: #fff7e6">
            <Badge :count="stats.unread" :offset="[-2, 2]">
              <MessageOutlined style="color: #fa8c16" />
            </Badge>
          </div>
          <div class="stat-info">
            <span class="label">未读消息</span>
            <span class="value">{{ stats.unread }}</span>
          </div>
        </Card>
      </Col>
      <Col :xs="12" :sm="6">
        <Card class="stat-card">
          <div class="stat-icon" style="background: #fff1f0">
            <WarningOutlined style="color: #ff4d4f" />
          </div>
          <div class="stat-info">
            <span class="label">预警通知</span>
            <span class="value">{{ stats.alert }}</span>
          </div>
        </Card>
      </Col>
      <Col :xs="12" :sm="6">
        <Card class="stat-card">
          <div class="stat-icon" style="background: #f6ffed">
            <InfoCircleOutlined style="color: #52c41a" />
          </div>
          <div class="stat-info">
            <span class="label">系统通知</span>
            <span class="value">{{ stats.system }}</span>
          </div>
        </Card>
      </Col>
    </Row>

    <!-- 通知列表 -->
    <BaseCard>
      <template #title>
        <Tabs v-model:activeKey="activeTab" style="margin-bottom: -16px">
          <Tabs.TabPane key="all" tab="全部" />
          <Tabs.TabPane key="unread">
            <template #tab>
              <Badge :count="stats.unread" :offset="[10, 0]">未读</Badge>
            </template>
          </Tabs.TabPane>
          <Tabs.TabPane key="alert" tab="预警" />
          <Tabs.TabPane key="system" tab="系统" />
          <Tabs.TabPane key="finance" tab="财务" />
          <Tabs.TabPane key="schedule" tab="日程" />
        </Tabs>
      </template>
      <template #extra>
        <Button type="link" @click="markAllAsRead" :disabled="stats.unread === 0">
          <CheckOutlined /> 全部已读
        </Button>
        <Button type="link" @click="clearAll" :disabled="stats.total === 0">
          <DeleteOutlined /> 清空
        </Button>
        <Button type="link" @click="openSettings">
          <SettingOutlined /> 设置
        </Button>
      </template>

      <List
        :loading="loading"
        :data-source="filteredNotifications"
        item-layout="horizontal"
      >
        <template #renderItem="{ item }">
          <List.Item :class="{ unread: !item.read }" @click="markAsRead(item.id)">
            <List.Item.Meta>
              <template #avatar>
                <Avatar :style="{ backgroundColor: getTypeColor(item.type) }">
                  <template #icon>
                    <component :is="getTypeIcon(item.type)" />
                  </template>
                </Avatar>
              </template>
              <template #title>
                <div class="notification-title">
                  <span :class="{ 'font-bold': !item.read }">{{ item.title }}</span>
                  <Tag :color="getCategoryTag(item.category).color" size="small">
                    {{ getCategoryTag(item.category).text }}
                  </Tag>
                </div>
              </template>
              <template #description>
                <p class="notification-content">{{ item.content }}</p>
                <span class="notification-time">{{ item.time }}</span>
              </template>
            </List.Item.Meta>
            <template #actions>
              <Button type="text" size="small" danger @click.stop="deleteNotification(item.id)">
                <DeleteOutlined />
              </Button>
            </template>
          </List.Item>
        </template>
        <template #empty>
          <Empty description="暂无通知" />
        </template>
      </List>
    </BaseCard>

    <!-- 设置弹窗 -->
    <Modal
      v-model:open="settingsVisible"
      title="通知设置"
      width="600px"
      @ok="saveSettings"
    >
      <div class="settings-content">
        <h4>接收渠道</h4>
        <div class="channel-settings">
          <div class="channel-item">
            <MailOutlined style="font-size: 20px; color: #1677ff" />
            <span>邮件通知</span>
            <Switch v-model:checked="notificationSettings.email" />
          </div>
          <div class="channel-item">
            <MobileOutlined style="font-size: 20px; color: #52c41a" />
            <span>短信通知</span>
            <Switch v-model:checked="notificationSettings.sms" />
          </div>
          <div class="channel-item">
            <BellOutlined style="font-size: 20px; color: #fa8c16" />
            <span>站内通知</span>
            <Switch v-model:checked="notificationSettings.inApp" />
          </div>
        </div>

        <h4 style="margin-top: 24px">通知类型</h4>
        <table class="category-table">
          <thead>
            <tr>
              <th>类型</th>
              <th>邮件</th>
              <th>短信</th>
              <th>站内</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>预警通知</td>
              <td><Checkbox v-model:checked="notificationSettings.categories.alert.email" /></td>
              <td><Checkbox v-model:checked="notificationSettings.categories.alert.sms" /></td>
              <td><Checkbox v-model:checked="notificationSettings.categories.alert.inApp" /></td>
            </tr>
            <tr>
              <td>系统通知</td>
              <td><Checkbox v-model:checked="notificationSettings.categories.system.email" /></td>
              <td><Checkbox v-model:checked="notificationSettings.categories.system.sms" /></td>
              <td><Checkbox v-model:checked="notificationSettings.categories.system.inApp" /></td>
            </tr>
            <tr>
              <td>财务通知</td>
              <td><Checkbox v-model:checked="notificationSettings.categories.finance.email" /></td>
              <td><Checkbox v-model:checked="notificationSettings.categories.finance.sms" /></td>
              <td><Checkbox v-model:checked="notificationSettings.categories.finance.inApp" /></td>
            </tr>
            <tr>
              <td>日程提醒</td>
              <td><Checkbox v-model:checked="notificationSettings.categories.schedule.email" /></td>
              <td><Checkbox v-model:checked="notificationSettings.categories.schedule.sms" /></td>
              <td><Checkbox v-model:checked="notificationSettings.categories.schedule.inApp" /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.notification-page {
  .stats-row {
    margin-bottom: 16px;

    .stat-card {
      :deep(.ant-card-body) {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 16px;
      }

      .stat-icon {
        width: 48px;
        height: 48px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
      }

      .stat-info {
        .label {
          display: block;
          font-size: 12px;
          color: #8c8c8c;
        }

        .value {
          font-size: 24px;
          font-weight: 600;
        }
      }
    }
  }

  :deep(.ant-list-item) {
    padding: 16px;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: #fafafa;
    }

    &.unread {
      background: #f0f5ff;

      &:hover {
        background: #e6f0ff;
      }
    }
  }

  .notification-title {
    display: flex;
    align-items: center;
    gap: 8px;

    .font-bold {
      font-weight: 600;
    }
  }

  .notification-content {
    margin: 4px 0;
    color: #595959;
  }

  .notification-time {
    font-size: 12px;
    color: #8c8c8c;
  }

  .settings-content {
    h4 {
      margin: 0 0 12px 0;
      color: #8c8c8c;
      font-size: 13px;
    }

    .channel-settings {
      display: flex;
      gap: 24px;

      .channel-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 12px 16px;
        background: #fafafa;
        border-radius: 8px;
        flex: 1;
      }
    }

    .category-table {
      width: 100%;
      border-collapse: collapse;

      th, td {
        padding: 12px;
        text-align: center;
        border-bottom: 1px solid #f0f0f0;
      }

      th {
        background: #fafafa;
        font-weight: 500;
      }

      td:first-child {
        text-align: left;
      }
    }
  }
}
</style>
