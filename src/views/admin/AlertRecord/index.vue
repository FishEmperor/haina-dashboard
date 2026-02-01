<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, DatePicker, Descriptions } from 'ant-design-vue'
import { SearchOutlined, EyeOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'
import dayjs from 'dayjs'

const { RangePicker } = DatePicker
const loading = ref(false)
const detailVisible = ref(false)

const searchForm = reactive({
  keyword: '',
  level: undefined,
  status: undefined,
  dateRange: []
})

const dataSource = ref([
  { id: '1', type: 'completion', typeName: '完成率预警', level: 'warning', target: '温州市', targetType: 'region', currentValue: 75.5, threshold: 80, message: '温州市培训完成率已降至75.5%，低于预警阈值80%', status: 'pending', triggeredAt: '2024-01-15 10:30:00', handledAt: null, handler: null },
  { id: '2', type: 'satisfaction', typeName: '满意度预警', level: 'warning', target: '宁波外国语学校', targetType: 'school', currentValue: 3.8, threshold: 4.0, message: '宁波外国语学校满意度评分为3.8，低于预警阈值4.0', status: 'handled', triggeredAt: '2024-01-14 15:20:00', handledAt: '2024-01-14 16:00:00', handler: '张管理员' },
  { id: '3', type: 'participation', typeName: '参训率预警', level: 'critical', target: '物理教研组-温州中学', targetType: 'group', currentValue: 65.0, threshold: 70, message: '温州中学物理教研组参训率仅为65%，已触发严重预警', status: 'pending', triggeredAt: '2024-01-13 09:15:00', handledAt: null, handler: null },
  { id: '4', type: 'contract', typeName: '合同到期提醒', level: 'info', target: '宁波外国语学校', targetType: 'school', currentValue: 25, threshold: 30, message: '宁波外国语学校合作合同将于25天后到期', status: 'ignored', triggeredAt: '2024-01-12 08:00:00', handledAt: '2024-01-12 10:30:00', handler: '李经理' },
  { id: '5', type: 'payment', typeName: '回款逾期预警', level: 'warning', target: '杭州市第二中学', targetType: 'school', currentValue: 18, threshold: 15, message: '杭州市第二中学回款已逾期18天', status: 'pending', triggeredAt: '2024-01-10 14:00:00', handledAt: null, handler: null }
])

const currentDetail = ref<any>(null)

const columns = [
  { title: '预警类型', dataIndex: 'typeName', key: 'typeName', width: 120 },
  { title: '预警级别', key: 'level', width: 100 },
  { title: '预警对象', dataIndex: 'target', key: 'target', width: 180 },
  { title: '当前值', key: 'currentValue', width: 100 },
  { title: '预警信息', dataIndex: 'message', key: 'message', ellipsis: true },
  { title: '状态', key: 'status', width: 100 },
  { title: '触发时间', dataIndex: 'triggeredAt', key: 'triggeredAt', width: 160 },
  { title: '操作', key: 'action', width: 150, fixed: 'right' }
]

const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 5,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number) => `共 ${total} 条`
})

function getLevelTag(level: string) {
  const config: Record<string, { color: string; text: string }> = {
    info: { color: 'blue', text: '提示' },
    warning: { color: 'orange', text: '警告' },
    critical: { color: 'red', text: '严重' }
  }
  return config[level] || { color: 'default', text: level }
}

function getStatusTag(status: string) {
  const config: Record<string, { color: string; text: string }> = {
    pending: { color: 'orange', text: '待处理' },
    handled: { color: 'green', text: '已处理' },
    ignored: { color: 'default', text: '已忽略' }
  }
  return config[status] || { color: 'default', text: status }
}

function handleSearch() {
  loadData()
}

function handleReset() {
  Object.assign(searchForm, { keyword: '', level: undefined, status: undefined, dateRange: [] })
  loadData()
}

function handleView(record: any) {
  currentDetail.value = record
  detailVisible.value = true
}

function handleMark(record: any, status: string) {
  record.status = status
  record.handledAt = dayjs().format('YYYY-MM-DD HH:mm:ss')
  record.handler = '当前用户'
  message.success(status === 'handled' ? '已标记为已处理' : '已标记为已忽略')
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
  <div class="alert-record-page">
    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="预警对象" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.level" placeholder="预警级别" style="width: 120px" allow-clear>
            <Select.Option value="info">提示</Select.Option>
            <Select.Option value="warning">警告</Select.Option>
            <Select.Option value="critical">严重</Select.Option>
          </Select>
          <Select v-model:value="searchForm.status" placeholder="状态" style="width: 120px" allow-clear>
            <Select.Option value="pending">待处理</Select.Option>
            <Select.Option value="handled">已处理</Select.Option>
            <Select.Option value="ignored">已忽略</Select.Option>
          </Select>
          <RangePicker v-model:value="searchForm.dateRange" />
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
      </div>

      <Table :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" row-key="id" :scroll="{ x: 1200 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'level'">
            <Tag :color="getLevelTag(record.level).color">{{ getLevelTag(record.level).text }}</Tag>
          </template>
          <template v-else-if="column.key === 'currentValue'">
            <span :style="{ color: record.level === 'critical' ? '#ff4d4f' : record.level === 'warning' ? '#faad14' : '#1677ff', fontWeight: 500 }">
              {{ record.currentValue }}{{ record.type === 'satisfaction' ? '分' : record.type === 'contract' || record.type === 'payment' ? '天' : '%' }}
            </span>
          </template>
          <template v-else-if="column.key === 'status'">
            <Tag :color="getStatusTag(record.status).color">{{ getStatusTag(record.status).text }}</Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <Button type="link" size="small" @click="handleView(record)"><EyeOutlined /> 详情</Button>
              <Button v-if="record.status === 'pending'" type="link" size="small" @click="handleMark(record, 'handled')">
                <CheckCircleOutlined /> 处理
              </Button>
              <Button v-if="record.status === 'pending'" type="link" size="small" @click="handleMark(record, 'ignored')">
                <CloseCircleOutlined /> 忽略
              </Button>
            </Space>
          </template>
        </template>
      </Table>
    </BaseCard>

    <!-- 详情弹窗 -->
    <Modal v-model:open="detailVisible" title="预警详情" width="600px" :footer="null">
      <Descriptions v-if="currentDetail" :column="2" bordered size="small">
        <Descriptions.Item label="预警类型">{{ currentDetail.typeName }}</Descriptions.Item>
        <Descriptions.Item label="预警级别">
          <Tag :color="getLevelTag(currentDetail.level).color">{{ getLevelTag(currentDetail.level).text }}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="预警对象" :span="2">{{ currentDetail.target }}</Descriptions.Item>
        <Descriptions.Item label="当前值">{{ currentDetail.currentValue }}</Descriptions.Item>
        <Descriptions.Item label="阈值">{{ currentDetail.threshold }}</Descriptions.Item>
        <Descriptions.Item label="预警信息" :span="2">{{ currentDetail.message }}</Descriptions.Item>
        <Descriptions.Item label="触发时间">{{ currentDetail.triggeredAt }}</Descriptions.Item>
        <Descriptions.Item label="状态">
          <Tag :color="getStatusTag(currentDetail.status).color">{{ getStatusTag(currentDetail.status).text }}</Tag>
        </Descriptions.Item>
        <Descriptions.Item v-if="currentDetail.handledAt" label="处理时间">{{ currentDetail.handledAt }}</Descriptions.Item>
        <Descriptions.Item v-if="currentDetail.handler" label="处理人">{{ currentDetail.handler }}</Descriptions.Item>
      </Descriptions>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.alert-record-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
