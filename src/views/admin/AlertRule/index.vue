<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, InputNumber } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, WarningOutlined, DownloadOutlined, UploadOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'

const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('新增预警规则')
const formRef = ref()

const searchForm = reactive({
  keyword: '',
  type: undefined,
  status: undefined
})

const typeOptions = [
  { value: 'completion', label: '完成率' },
  { value: 'satisfaction', label: '满意度' },
  { value: 'participation', label: '参训率' },
  { value: 'contract', label: '合同到期' },
  { value: 'payment', label: '回款逾期' }
]

const dataSource = ref([
  { id: '1', name: '完成率预警', type: 'completion', typeName: '完成率', threshold: 80, operator: 'lt', level: 'warning', description: '当完成率低于80%时触发预警', status: 1, triggerCount: 12, createdAt: '2023-12-01' },
  { id: '2', name: '满意度预警', type: 'satisfaction', typeName: '满意度', threshold: 4.0, operator: 'lt', level: 'warning', description: '当满意度低于4.0分时触发预警', status: 1, triggerCount: 5, createdAt: '2023-12-01' },
  { id: '3', name: '参训率严重预警', type: 'participation', typeName: '参训率', threshold: 70, operator: 'lt', level: 'critical', description: '当参训率低于70%时触发严重预警', status: 1, triggerCount: 3, createdAt: '2023-12-01' },
  { id: '4', name: '合同到期提醒', type: 'contract', typeName: '合同到期', threshold: 30, operator: 'lt', level: 'info', description: '合同到期前30天提醒', status: 1, triggerCount: 8, createdAt: '2023-12-01' },
  { id: '5', name: '回款逾期预警', type: 'payment', typeName: '回款逾期', threshold: 15, operator: 'gt', level: 'warning', description: '回款逾期超过15天时预警', status: 0, triggerCount: 2, createdAt: '2023-12-01' }
])

const columns = [
  { title: '规则名称', dataIndex: 'name', key: 'name', width: 180 },
  { title: '预警类型', dataIndex: 'typeName', key: 'typeName', width: 100 },
  { title: '阈值', key: 'threshold', width: 150 },
  { title: '预警级别', key: 'level', width: 100 },
  { title: '触发次数', dataIndex: 'triggerCount', key: 'triggerCount', width: 100 },
  { title: '状态', key: 'status', width: 100 },
  { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt', width: 120 },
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

const formState = reactive({
  id: '',
  name: '',
  type: undefined,
  threshold: 80,
  operator: 'lt',
  level: 'warning',
  description: '',
  status: 1
})

const formRules = {
  name: [{ required: true, message: '请输入规则名称' }],
  type: [{ required: true, message: '请选择预警类型' }],
  threshold: [{ required: true, message: '请输入阈值' }]
}

function getLevelTag(level: string) {
  const config: Record<string, { color: string; text: string }> = {
    info: { color: 'blue', text: '提示' },
    warning: { color: 'orange', text: '警告' },
    critical: { color: 'red', text: '严重' }
  }
  return config[level] || { color: 'default', text: level }
}

function getThresholdText(record: any) {
  const operatorText = record.operator === 'lt' ? '低于' : record.operator === 'gt' ? '超过' : '等于'
  const unit = record.type === 'satisfaction' ? '分' : record.type === 'contract' || record.type === 'payment' ? '天' : '%'
  return `${operatorText} ${record.threshold}${unit}`
}

function handleSearch() {
  loadData()
}

function handleReset() {
  Object.assign(searchForm, { keyword: '', type: undefined, status: undefined })
  loadData()
}

function handleAdd() {
  modalTitle.value = '新增预警规则'
  Object.assign(formState, {
    id: '', name: '', type: undefined, threshold: 80, operator: 'lt', level: 'warning', description: '', status: 1
  })
  modalVisible.value = true
}

function handleEdit(record: any) {
  modalTitle.value = '编辑预警规则'
  Object.assign(formState, record)
  modalVisible.value = true
}

function handleDelete(id: string) {
  dataSource.value = dataSource.value.filter(item => item.id !== id)
  message.success('删除成功')
}

function handleExport() {
  message.success('导出功能开发中')
}

function handleImport() {
  message.success('导入功能开发中')
}

function handleToggleStatus(record: any) {
  record.status = record.status === 1 ? 0 : 1
  message.success(record.status === 1 ? '规则已启用' : '规则已禁用')
}

async function handleSubmit() {
  try {
    await formRef.value.validate()
    const type = typeOptions.find(t => t.value === formState.type)

    if (formState.id) {
      const index = dataSource.value.findIndex(item => item.id === formState.id)
      if (index > -1) {
        dataSource.value[index] = { ...dataSource.value[index], ...formState, typeName: type?.label }
      }
      message.success('更新成功')
    } else {
      dataSource.value.push({
        ...formState,
        id: String(Date.now()),
        typeName: type?.label,
        triggerCount: 0,
        createdAt: new Date().toISOString().split('T')[0]
      } as any)
      message.success('新增成功')
    }
    modalVisible.value = false
  } catch (error) {
    // validation failed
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
  <div class="alert-rule-page">
    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="规则名称" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.type" :options="typeOptions" placeholder="预警类型" style="width: 120px" allow-clear />
          <Select v-model:value="searchForm.status" placeholder="状态" style="width: 100px" allow-clear>
            <Select.Option :value="1">启用</Select.Option>
            <Select.Option :value="0">禁用</Select.Option>
          </Select>
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Space>
          <Button @click="handleExport"><DownloadOutlined /> 导出</Button>
          <Button @click="handleImport"><UploadOutlined /> 导入</Button>
          <Button type="primary" @click="handleAdd"><PlusOutlined /> 新增规则</Button>
        </Space>
      </div>

      <Table :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" row-key="id" :scroll="{ x: 1100 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'threshold'">
            {{ getThresholdText(record) }}
          </template>
          <template v-else-if="column.key === 'level'">
            <Tag :color="getLevelTag(record.level).color">
              <WarningOutlined /> {{ getLevelTag(record.level).text }}
            </Tag>
          </template>
          <template v-else-if="column.key === 'status'">
            <Tag :color="record.status === 1 ? 'green' : 'default'">
              {{ record.status === 1 ? '启用' : '禁用' }}
            </Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <Button type="link" size="small" @click="handleToggleStatus(record)">
                {{ record.status === 1 ? '禁用' : '启用' }}
              </Button>
              <Button type="link" size="small" @click="handleEdit(record)"><EditOutlined /> 编辑</Button>
              <Popconfirm title="确定要删除该规则吗？" @confirm="handleDelete(record.id)">
                <Button type="link" size="small" danger><DeleteOutlined /></Button>
              </Popconfirm>
            </Space>
          </template>
        </template>
      </Table>
    </BaseCard>

    <Modal v-model:open="modalVisible" :title="modalTitle" width="600px" @ok="handleSubmit">
      <Form ref="formRef" :model="formState" :rules="formRules" layout="vertical" style="margin-top: 16px">
        <Form.Item label="规则名称" name="name">
          <Input v-model:value="formState.name" placeholder="请输入规则名称" />
        </Form.Item>
        <Form.Item label="预警类型" name="type">
          <Select v-model:value="formState.type" :options="typeOptions" placeholder="请选择类型" />
        </Form.Item>
        <Space style="width: 100%">
          <Form.Item label="比较符" name="operator" style="flex: 1">
            <Select v-model:value="formState.operator">
              <Select.Option value="lt">低于</Select.Option>
              <Select.Option value="gt">超过</Select.Option>
              <Select.Option value="eq">等于</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="阈值" name="threshold" style="flex: 1">
            <InputNumber v-model:value="formState.threshold" style="width: 100%" />
          </Form.Item>
        </Space>
        <Form.Item label="预警级别" name="level">
          <Select v-model:value="formState.level">
            <Select.Option value="info">提示</Select.Option>
            <Select.Option value="warning">警告</Select.Option>
            <Select.Option value="critical">严重</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item label="描述" name="description">
          <Input.TextArea v-model:value="formState.description" placeholder="请输入规则描述" :rows="3" />
        </Form.Item>
        <Form.Item label="状态" name="status">
          <Select v-model:value="formState.status">
            <Select.Option :value="1">启用</Select.Option>
            <Select.Option :value="0">禁用</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.alert-rule-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
