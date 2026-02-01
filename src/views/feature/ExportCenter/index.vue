<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Card, Table, Tag, Button, Select, DatePicker, Form, Input, Progress, Modal, message, Tabs, Empty } from 'ant-design-vue'
import { DownloadOutlined, FileExcelOutlined, FilePdfOutlined, FileTextOutlined, DeleteOutlined, ReloadOutlined, PlusOutlined, ClockCircleOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'
import dayjs from 'dayjs'

const { RangePicker } = DatePicker
const loading = ref(false)
const activeTab = ref('history')

// 导出历史
const exportHistory = ref([
  { id: '1', name: '全局培训数据报表', type: 'excel', format: 'xlsx', size: '2.5MB', status: 'completed', createdAt: '2024-01-15 14:30', downloadUrl: '#' },
  { id: '2', name: '杭州区域分析报告', type: 'pdf', format: 'pdf', size: '5.2MB', status: 'completed', createdAt: '2024-01-15 10:20', downloadUrl: '#' },
  { id: '3', name: '学校完成率统计', type: 'excel', format: 'xlsx', size: '1.8MB', status: 'processing', progress: 65, createdAt: '2024-01-15 15:00', downloadUrl: null },
  { id: '4', name: '专家资源效能报告', type: 'pdf', format: 'pdf', size: null, status: 'failed', error: '数据量过大', createdAt: '2024-01-14 16:45', downloadUrl: null },
  { id: '5', name: '月度培训简报', type: 'word', format: 'docx', size: '3.1MB', status: 'completed', createdAt: '2024-01-14 09:15', downloadUrl: '#' }
])

const historyColumns = [
  { title: '文件名称', key: 'name' },
  { title: '格式', key: 'format', width: 80 },
  { title: '大小', dataIndex: 'size', key: 'size', width: 100 },
  { title: '状态', key: 'status', width: 120 },
  { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt', width: 160 },
  { title: '操作', key: 'action', width: 150 }
]

// 报表模板
const reportTemplates = ref([
  { id: '1', name: '全局培训数据报表', description: '包含所有区域、学校的培训统计数据', format: ['xlsx', 'pdf'], frequency: 'monthly' },
  { id: '2', name: '区域分析报告', description: '按区域维度分析培训完成情况', format: ['pdf'], frequency: 'quarterly' },
  { id: '3', name: '学校培训汇总', description: '单个学校的培训数据明细', format: ['xlsx', 'pdf'], frequency: 'weekly' },
  { id: '4', name: '专家资源效能报告', description: '专家利用率和效能分析', format: ['pdf'], frequency: 'monthly' },
  { id: '5', name: '学习效果评估报告', description: '培训效果和满意度分析', format: ['pdf', 'docx'], frequency: 'quarterly' },
  { id: '6', name: '财务结算报表', description: '合同回款和费用结算数据', format: ['xlsx'], frequency: 'monthly' }
])

// 定时任务
const scheduledTasks = ref([
  { id: '1', name: '月度培训报表', template: '全局培训数据报表', cron: '每月1日 08:00', lastRun: '2024-01-01 08:00', nextRun: '2024-02-01 08:00', status: 'active' },
  { id: '2', name: '周度学校汇总', template: '学校培训汇总', cron: '每周一 09:00', lastRun: '2024-01-15 09:00', nextRun: '2024-01-22 09:00', status: 'active' },
  { id: '3', name: '季度分析报告', template: '区域分析报告', cron: '每季度首日 10:00', lastRun: '2024-01-01 10:00', nextRun: '2024-04-01 10:00', status: 'paused' }
])

const taskColumns = [
  { title: '任务名称', dataIndex: 'name', key: 'name' },
  { title: '报表模板', dataIndex: 'template', key: 'template' },
  { title: '执行周期', dataIndex: 'cron', key: 'cron' },
  { title: '上次执行', dataIndex: 'lastRun', key: 'lastRun', width: 160 },
  { title: '下次执行', dataIndex: 'nextRun', key: 'nextRun', width: 160 },
  { title: '状态', key: 'status', width: 100 },
  { title: '操作', key: 'action', width: 120 }
]

// 新建导出表单
const exportModalVisible = ref(false)
const exportForm = ref({
  template: undefined,
  format: 'xlsx',
  dateRange: [dayjs().subtract(1, 'month'), dayjs()],
  region: undefined,
  school: undefined
})

// 区域和学校选项
const regionOptions = [
  { value: '1', label: '杭州市' },
  { value: '2', label: '宁波市' },
  { value: '3', label: '温州市' }
]

const schoolOptions = [
  { value: '101', label: '杭州市第二中学' },
  { value: '102', label: '学军中学' },
  { value: '103', label: '杭州高级中学' }
]

function getFormatIcon(format: string) {
  switch (format) {
    case 'xlsx': return FileExcelOutlined
    case 'pdf': return FilePdfOutlined
    case 'docx': return FileTextOutlined
    default: return FileTextOutlined
  }
}

function getFormatColor(format: string) {
  switch (format) {
    case 'xlsx': return '#52c41a'
    case 'pdf': return '#ff4d4f'
    case 'docx': return '#1677ff'
    default: return '#8c8c8c'
  }
}

function getStatusInfo(status: string) {
  switch (status) {
    case 'completed': return { color: 'green', text: '已完成' }
    case 'processing': return { color: 'blue', text: '生成中' }
    case 'failed': return { color: 'red', text: '失败' }
    case 'active': return { color: 'green', text: '启用' }
    case 'paused': return { color: 'orange', text: '暂停' }
    default: return { color: 'default', text: '未知' }
  }
}

function downloadFile(record: any) {
  if (record.downloadUrl) {
    message.success(`开始下载：${record.name}`)
  }
}

function retryExport(record: any) {
  message.info('正在重新生成...')
}

function deleteExport(id: string) {
  exportHistory.value = exportHistory.value.filter(e => e.id !== id)
  message.success('删除成功')
}

function toggleTask(record: any) {
  record.status = record.status === 'active' ? 'paused' : 'active'
  message.success(record.status === 'active' ? '任务已启用' : '任务已暂停')
}

function openExportModal() {
  exportModalVisible.value = true
}

function handleExport() {
  if (!exportForm.value.template) {
    message.warning('请选择报表模板')
    return
  }

  const template = reportTemplates.value.find(t => t.id === exportForm.value.template)
  const newExport = {
    id: String(Date.now()),
    name: template?.name || '导出报表',
    type: exportForm.value.format === 'xlsx' ? 'excel' : exportForm.value.format,
    format: exportForm.value.format,
    size: null,
    status: 'processing',
    progress: 0,
    createdAt: dayjs().format('YYYY-MM-DD HH:mm'),
    downloadUrl: null
  }

  exportHistory.value.unshift(newExport)
  exportModalVisible.value = false
  message.success('导出任务已创建，正在生成中...')

  // 模拟进度更新
  let progress = 0
  const timer = setInterval(() => {
    progress += Math.random() * 20
    if (progress >= 100) {
      clearInterval(timer)
      const item = exportHistory.value.find(e => e.id === newExport.id)
      if (item) {
        item.status = 'completed'
        item.size = (Math.random() * 5 + 1).toFixed(1) + 'MB'
        item.downloadUrl = '#'
        delete (item as any).progress
      }
    } else {
      const item = exportHistory.value.find(e => e.id === newExport.id)
      if (item) {
        (item as any).progress = Math.round(progress)
      }
    }
  }, 500)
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
  <div class="export-center-page">
    <Tabs v-model:activeKey="activeTab">
      <Tabs.TabPane key="history" tab="导出历史">
        <BaseCard>
          <template #extra>
            <Button type="primary" @click="openExportModal">
              <PlusOutlined /> 新建导出
            </Button>
          </template>
          <Table :columns="historyColumns" :data-source="exportHistory" :loading="loading" :pagination="{ pageSize: 10 }">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'name'">
                <div style="display: flex; align-items: center; gap: 8px">
                  <component :is="getFormatIcon(record.format)" :style="{ color: getFormatColor(record.format), fontSize: '18px' }" />
                  <span>{{ record.name }}</span>
                </div>
              </template>
              <template v-else-if="column.key === 'format'">
                <Tag :color="getFormatColor(record.format)">{{ record.format.toUpperCase() }}</Tag>
              </template>
              <template v-else-if="column.key === 'size'">
                {{ record.size || '-' }}
              </template>
              <template v-else-if="column.key === 'status'">
                <template v-if="record.status === 'processing'">
                  <Progress :percent="record.progress" size="small" style="width: 80px" />
                </template>
                <template v-else>
                  <Tag :color="getStatusInfo(record.status).color">
                    {{ getStatusInfo(record.status).text }}
                  </Tag>
                  <span v-if="record.error" style="font-size: 12px; color: #ff4d4f; margin-left: 4px">
                    ({{ record.error }})
                  </span>
                </template>
              </template>
              <template v-else-if="column.key === 'action'">
                <Button
                  v-if="record.status === 'completed'"
                  type="link"
                  size="small"
                  @click="downloadFile(record)"
                >
                  <DownloadOutlined /> 下载
                </Button>
                <Button
                  v-if="record.status === 'failed'"
                  type="link"
                  size="small"
                  @click="retryExport(record)"
                >
                  <ReloadOutlined /> 重试
                </Button>
                <Button
                  type="link"
                  size="small"
                  danger
                  @click="deleteExport(record.id)"
                >
                  <DeleteOutlined />
                </Button>
              </template>
            </template>
          </Table>
        </BaseCard>
      </Tabs.TabPane>

      <Tabs.TabPane key="templates" tab="报表模板">
        <Row :gutter="[16, 16]">
          <Col v-for="template in reportTemplates" :key="template.id" :xs="24" :sm="12" :md="8" :lg="6">
            <Card class="template-card" hoverable>
              <div class="template-icon">
                <FilePdfOutlined v-if="template.format.includes('pdf')" style="color: #ff4d4f" />
                <FileExcelOutlined v-else style="color: #52c41a" />
              </div>
              <h4>{{ template.name }}</h4>
              <p class="description">{{ template.description }}</p>
              <div class="template-meta">
                <div class="formats">
                  <Tag v-for="fmt in template.format" :key="fmt" size="small">{{ fmt.toUpperCase() }}</Tag>
                </div>
                <span class="frequency">{{ template.frequency === 'weekly' ? '周报' : template.frequency === 'monthly' ? '月报' : '季报' }}</span>
              </div>
              <Button type="primary" block style="margin-top: 12px" @click="exportForm.template = template.id; openExportModal()">
                使用此模板
              </Button>
            </Card>
          </Col>
        </Row>
      </Tabs.TabPane>

      <Tabs.TabPane key="scheduled" tab="定时任务">
        <BaseCard>
          <template #extra>
            <Button type="primary">
              <PlusOutlined /> 新建定时任务
            </Button>
          </template>
          <Table :columns="taskColumns" :data-source="scheduledTasks" :pagination="false">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'status'">
                <Tag :color="getStatusInfo(record.status).color">
                  {{ getStatusInfo(record.status).text }}
                </Tag>
              </template>
              <template v-else-if="column.key === 'action'">
                <Button type="link" size="small" @click="toggleTask(record)">
                  {{ record.status === 'active' ? '暂停' : '启用' }}
                </Button>
                <Button type="link" size="small" danger>删除</Button>
              </template>
            </template>
          </Table>
        </BaseCard>
      </Tabs.TabPane>
    </Tabs>

    <!-- 新建导出弹窗 -->
    <Modal
      v-model:open="exportModalVisible"
      title="新建导出"
      width="500px"
      @ok="handleExport"
    >
      <Form layout="vertical" style="margin-top: 16px">
        <Form.Item label="报表模板" required>
          <Select
            v-model:value="exportForm.template"
            placeholder="选择报表模板"
            :options="reportTemplates.map(t => ({ value: t.id, label: t.name }))"
          />
        </Form.Item>
        <Form.Item label="导出格式">
          <Select v-model:value="exportForm.format">
            <Select.Option value="xlsx">Excel (.xlsx)</Select.Option>
            <Select.Option value="pdf">PDF (.pdf)</Select.Option>
            <Select.Option value="docx">Word (.docx)</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item label="时间范围">
          <RangePicker v-model:value="exportForm.dateRange" style="width: 100%" />
        </Form.Item>
        <Form.Item label="区域筛选">
          <Select
            v-model:value="exportForm.region"
            :options="regionOptions"
            placeholder="全部区域"
            allowClear
          />
        </Form.Item>
        <Form.Item label="学校筛选">
          <Select
            v-model:value="exportForm.school"
            :options="schoolOptions"
            placeholder="全部学校"
            allowClear
          />
        </Form.Item>
      </Form>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.export-center-page {
  .template-card {
    text-align: center;

    .template-icon {
      font-size: 36px;
      margin-bottom: 12px;
    }

    h4 {
      margin: 0 0 8px 0;
      font-size: 15px;
    }

    .description {
      font-size: 12px;
      color: #8c8c8c;
      margin: 0 0 12px 0;
      min-height: 36px;
    }

    .template-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .formats {
        display: flex;
        gap: 4px;
      }

      .frequency {
        font-size: 12px;
        color: #8c8c8c;
      }
    }
  }
}
</style>
