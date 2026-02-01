<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, DatePicker, Descriptions } from 'ant-design-vue'
import { SearchOutlined, EyeOutlined, UserOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'

const { RangePicker } = DatePicker
const loading = ref(false)
const detailVisible = ref(false)

const searchForm = reactive({
  keyword: '',
  module: undefined,
  action: undefined,
  dateRange: []
})

const moduleOptions = [
  { value: 'user', label: '用户管理' },
  { value: 'school', label: '学校管理' },
  { value: 'module', label: '模块管理' },
  { value: 'schedule', label: '培训安排' },
  { value: 'contract', label: '合同管理' },
  { value: 'system', label: '系统设置' }
]

const actionOptions = [
  { value: 'create', label: '新增' },
  { value: 'update', label: '修改' },
  { value: 'delete', label: '删除' },
  { value: 'login', label: '登录' },
  { value: 'export', label: '导出' }
]

const dataSource = ref([
  { id: '1', operator: '张管理员', operatorId: 'admin001', module: 'school', moduleName: '学校管理', action: 'create', actionName: '新增', target: '杭州高级中学', ip: '192.168.1.100', userAgent: 'Chrome 120', operatedAt: '2024-01-15 14:30:25', detail: '新增学校：杭州高级中学' },
  { id: '2', operator: '李经理', operatorId: 'user001', module: 'contract', moduleName: '合同管理', action: 'update', actionName: '修改', target: 'CT2024001', ip: '192.168.1.101', userAgent: 'Firefox 121', operatedAt: '2024-01-15 14:25:10', detail: '修改合同CT2024001的金额从280000改为300000' },
  { id: '3', operator: '王专员', operatorId: 'user002', module: 'schedule', moduleName: '培训安排', action: 'create', actionName: '新增', target: '2024-01-20培训', ip: '192.168.1.102', userAgent: 'Chrome 120', operatedAt: '2024-01-15 11:20:00', detail: '新增培训安排：2024-01-20 新课标解读' },
  { id: '4', operator: '张管理员', operatorId: 'admin001', module: 'user', moduleName: '用户管理', action: 'delete', actionName: '删除', target: '刘测试', ip: '192.168.1.100', userAgent: 'Chrome 120', operatedAt: '2024-01-15 10:15:30', detail: '删除用户：刘测试' },
  { id: '5', operator: '陈主管', operatorId: 'user003', module: 'module', moduleName: '模块管理', action: 'export', actionName: '导出', target: '模块列表', ip: '192.168.1.103', userAgent: 'Edge 120', operatedAt: '2024-01-15 09:45:00', detail: '导出模块列表数据，共50条记录' }
])

const currentDetail = ref<any>(null)

const columns = [
  { title: '操作人', key: 'operator', width: 120 },
  { title: '模块', dataIndex: 'moduleName', key: 'moduleName', width: 100 },
  { title: '操作', key: 'action', width: 80 },
  { title: '操作对象', dataIndex: 'target', key: 'target', width: 150 },
  { title: '操作详情', dataIndex: 'detail', key: 'detail', ellipsis: true },
  { title: 'IP地址', dataIndex: 'ip', key: 'ip', width: 130 },
  { title: '操作时间', dataIndex: 'operatedAt', key: 'operatedAt', width: 160 },
  { title: '操作', key: 'actions', width: 80, fixed: 'right' }
]

const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 5,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number) => `共 ${total} 条`
})

function getActionTag(action: string) {
  const config: Record<string, { color: string; text: string }> = {
    create: { color: 'green', text: '新增' },
    update: { color: 'blue', text: '修改' },
    delete: { color: 'red', text: '删除' },
    login: { color: 'purple', text: '登录' },
    export: { color: 'orange', text: '导出' }
  }
  return config[action] || { color: 'default', text: action }
}

function handleSearch() {
  loadData()
}

function handleReset() {
  Object.assign(searchForm, { keyword: '', module: undefined, action: undefined, dateRange: [] })
  loadData()
}

function handleView(record: any) {
  currentDetail.value = record
  detailVisible.value = true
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
  <div class="operation-log-page">
    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="操作人/操作对象" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.module" :options="moduleOptions" placeholder="模块" style="width: 120px" allow-clear />
          <Select v-model:value="searchForm.action" :options="actionOptions" placeholder="操作类型" style="width: 120px" allow-clear />
          <RangePicker v-model:value="searchForm.dateRange" show-time />
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
      </div>

      <Table :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" row-key="id" :scroll="{ x: 1100 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'operator'">
            <div style="display: flex; align-items: center; gap: 4px">
              <UserOutlined />
              <span>{{ record.operator }}</span>
            </div>
          </template>
          <template v-else-if="column.key === 'action'">
            <Tag :color="getActionTag(record.action).color">{{ getActionTag(record.action).text }}</Tag>
          </template>
          <template v-else-if="column.key === 'actions'">
            <Button type="link" size="small" @click="handleView(record)"><EyeOutlined /> 详情</Button>
          </template>
        </template>
      </Table>
    </BaseCard>

    <!-- 详情弹窗 -->
    <Modal v-model:open="detailVisible" title="操作日志详情" width="600px" :footer="null">
      <Descriptions v-if="currentDetail" :column="2" bordered size="small">
        <Descriptions.Item label="操作人">{{ currentDetail.operator }}</Descriptions.Item>
        <Descriptions.Item label="操作人ID">{{ currentDetail.operatorId }}</Descriptions.Item>
        <Descriptions.Item label="操作模块">{{ currentDetail.moduleName }}</Descriptions.Item>
        <Descriptions.Item label="操作类型">
          <Tag :color="getActionTag(currentDetail.action).color">{{ getActionTag(currentDetail.action).text }}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="操作对象" :span="2">{{ currentDetail.target }}</Descriptions.Item>
        <Descriptions.Item label="操作详情" :span="2">{{ currentDetail.detail }}</Descriptions.Item>
        <Descriptions.Item label="IP地址">{{ currentDetail.ip }}</Descriptions.Item>
        <Descriptions.Item label="浏览器">{{ currentDetail.userAgent }}</Descriptions.Item>
        <Descriptions.Item label="操作时间" :span="2">{{ currentDetail.operatedAt }}</Descriptions.Item>
      </Descriptions>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.operation-log-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
