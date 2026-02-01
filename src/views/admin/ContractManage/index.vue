<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, InputNumber, DatePicker, Progress } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, DollarOutlined, FileTextOutlined, DownloadOutlined, UploadOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'
import dayjs from 'dayjs'

const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('新增合同')
const formRef = ref()

const searchForm = reactive({
  keyword: '',
  schoolId: undefined,
  status: undefined
})

const schoolOptions = [
  { value: '1', label: '杭州市第二中学' },
  { value: '2', label: '学军中学' },
  { value: '3', label: '宁波外国语学校' },
  { value: '4', label: '温州中学' }
]

const dataSource = ref([
  { id: '1', code: 'CT2024001', name: '2024年度语文培训合作', schoolId: '1', schoolName: '杭州市第二中学', amount: 280000, paidAmount: 180000, startDate: '2024-01-01', endDate: '2024-12-31', status: 'executing', createdAt: '2023-12-15' },
  { id: '2', code: 'CT2024002', name: '数学教研项目', schoolId: '2', schoolName: '学军中学', amount: 150000, paidAmount: 150000, startDate: '2024-01-01', endDate: '2024-06-30', status: 'completed', createdAt: '2023-12-20' },
  { id: '3', code: 'CT2024003', name: '新课标系列培训', schoolId: '3', schoolName: '宁波外国语学校', amount: 320000, paidAmount: 0, startDate: '2024-02-01', endDate: '2024-12-31', status: 'pending', createdAt: '2024-01-05' },
  { id: '4', code: 'CT2024004', name: '综合素质提升计划', schoolId: '4', schoolName: '温州中学', amount: 95000, paidAmount: 95000, startDate: '2023-09-01', endDate: '2024-01-31', status: 'completed', createdAt: '2023-08-20' },
  { id: '5', code: 'CT2024005', name: '英语教学能力培训', schoolId: '1', schoolName: '杭州市第二中学', amount: 180000, paidAmount: 90000, startDate: '2024-03-01', endDate: '2024-08-31', status: 'executing', createdAt: '2024-01-10' }
])

const columns = [
  { title: '合同编号', dataIndex: 'code', key: 'code', width: 120 },
  { title: '合同名称', dataIndex: 'name', key: 'name', width: 200 },
  { title: '学校', dataIndex: 'schoolName', key: 'schoolName', width: 150 },
  { title: '合同金额', key: 'amount', width: 120 },
  { title: '回款进度', key: 'paidProgress', width: 150 },
  { title: '合同期限', key: 'period', width: 200 },
  { title: '状态', key: 'status', width: 100 },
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
  code: '',
  name: '',
  schoolId: undefined,
  amount: 100000,
  startDate: undefined,
  endDate: undefined,
  status: 'pending'
})

const formRules = {
  code: [{ required: true, message: '请输入合同编号' }],
  name: [{ required: true, message: '请输入合同名称' }],
  schoolId: [{ required: true, message: '请选择学校' }],
  amount: [{ required: true, message: '请输入合同金额' }],
  startDate: [{ required: true, message: '请选择开始日期' }],
  endDate: [{ required: true, message: '请选择结束日期' }]
}

function getStatusTag(status: string) {
  const config: Record<string, { color: string; text: string }> = {
    pending: { color: 'orange', text: '待执行' },
    executing: { color: 'blue', text: '执行中' },
    completed: { color: 'green', text: '已完成' },
    terminated: { color: 'red', text: '已终止' }
  }
  return config[status] || { color: 'default', text: status }
}

function formatMoney(value: number) {
  return '¥' + value.toLocaleString()
}

function handleSearch() {
  loadData()
}

function handleReset() {
  Object.assign(searchForm, { keyword: '', schoolId: undefined, status: undefined })
  loadData()
}

function handleAdd() {
  modalTitle.value = '新增合同'
  Object.assign(formState, {
    id: '', code: '', name: '', schoolId: undefined,
    amount: 100000, startDate: undefined, endDate: undefined, status: 'pending'
  })
  modalVisible.value = true
}

function handleEdit(record: any) {
  modalTitle.value = '编辑合同'
  Object.assign(formState, {
    ...record,
    startDate: dayjs(record.startDate),
    endDate: dayjs(record.endDate)
  })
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

async function handleSubmit() {
  try {
    await formRef.value.validate()
    const school = schoolOptions.find(s => s.value === formState.schoolId)
    const data = {
      ...formState,
      startDate: formState.startDate?.format('YYYY-MM-DD'),
      endDate: formState.endDate?.format('YYYY-MM-DD'),
      schoolName: school?.label,
      paidAmount: 0
    }

    if (formState.id) {
      const index = dataSource.value.findIndex(item => item.id === formState.id)
      if (index > -1) {
        dataSource.value[index] = { ...dataSource.value[index], ...data }
      }
      message.success('更新成功')
    } else {
      dataSource.value.push({
        ...data,
        id: String(Date.now()),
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
  <div class="contract-manage-page">
    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="合同编号/名称" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.schoolId" :options="schoolOptions" placeholder="学校" style="width: 160px" allow-clear />
          <Select v-model:value="searchForm.status" placeholder="状态" style="width: 120px" allow-clear>
            <Select.Option value="pending">待执行</Select.Option>
            <Select.Option value="executing">执行中</Select.Option>
            <Select.Option value="completed">已完成</Select.Option>
          </Select>
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Space>
          <Button @click="handleExport"><DownloadOutlined /> 导出</Button>
          <Button @click="handleImport"><UploadOutlined /> 导入</Button>
          <Button type="primary" @click="handleAdd"><PlusOutlined /> 新增合同</Button>
        </Space>
      </div>

      <Table :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" row-key="id" :scroll="{ x: 1200 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'amount'">
            <span style="color: #1677ff; font-weight: 500">{{ formatMoney(record.amount) }}</span>
          </template>
          <template v-else-if="column.key === 'paidProgress'">
            <div style="display: flex; align-items: center; gap: 8px">
              <Progress :percent="Math.round(record.paidAmount / record.amount * 100)" size="small" style="width: 80px" />
              <span style="font-size: 12px; color: #8c8c8c">{{ formatMoney(record.paidAmount) }}</span>
            </div>
          </template>
          <template v-else-if="column.key === 'period'">
            {{ record.startDate }} 至 {{ record.endDate }}
          </template>
          <template v-else-if="column.key === 'status'">
            <Tag :color="getStatusTag(record.status).color">{{ getStatusTag(record.status).text }}</Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <Button type="link" size="small" @click="handleEdit(record)"><EditOutlined /> 编辑</Button>
              <Popconfirm title="确定要删除该合同吗？" @confirm="handleDelete(record.id)">
                <Button type="link" size="small" danger><DeleteOutlined /> 删除</Button>
              </Popconfirm>
            </Space>
          </template>
        </template>
      </Table>
    </BaseCard>

    <Modal v-model:open="modalVisible" :title="modalTitle" width="600px" @ok="handleSubmit">
      <Form ref="formRef" :model="formState" :rules="formRules" layout="vertical" style="margin-top: 16px">
        <Form.Item label="合同编号" name="code">
          <Input v-model:value="formState.code" placeholder="请输入合同编号" />
        </Form.Item>
        <Form.Item label="合同名称" name="name">
          <Input v-model:value="formState.name" placeholder="请输入合同名称" />
        </Form.Item>
        <Form.Item label="学校" name="schoolId">
          <Select v-model:value="formState.schoolId" :options="schoolOptions" placeholder="请选择学校" />
        </Form.Item>
        <Form.Item label="合同金额(元)" name="amount">
          <InputNumber v-model:value="formState.amount" :min="0" :step="10000" style="width: 100%" :formatter="(value: any) => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')" />
        </Form.Item>
        <Space style="width: 100%">
          <Form.Item label="开始日期" name="startDate" style="flex: 1">
            <DatePicker v-model:value="formState.startDate" style="width: 100%" />
          </Form.Item>
          <Form.Item label="结束日期" name="endDate" style="flex: 1">
            <DatePicker v-model:value="formState.endDate" style="width: 100%" />
          </Form.Item>
        </Space>
        <Form.Item label="状态" name="status">
          <Select v-model:value="formState.status">
            <Select.Option value="pending">待执行</Select.Option>
            <Select.Option value="executing">执行中</Select.Option>
            <Select.Option value="completed">已完成</Select.Option>
            <Select.Option value="terminated">已终止</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.contract-manage-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
