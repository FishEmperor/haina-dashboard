<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, InputNumber, DatePicker } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, CheckCircleOutlined, DownloadOutlined, UploadOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'
import dayjs from 'dayjs'

const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('新增劳务记录')
const formRef = ref()

const searchForm = reactive({
  keyword: '',
  status: undefined
})

const expertOptions = [
  { value: '1', label: '张教授' },
  { value: '2', label: '李研究员' },
  { value: '3', label: '王讲师' },
  { value: '4', label: '陈博士' }
]

const dataSource = ref([
  { id: '1', expertName: '张教授', scheduleDate: '2024-01-15', moduleName: '新课标解读', schoolName: '杭州市第二中学', hours: 3, hourlyRate: 800, amount: 2400, status: 'paid', paidDate: '2024-01-20', createdAt: '2024-01-15' },
  { id: '2', expertName: '李研究员', scheduleDate: '2024-01-12', moduleName: '教学设计', schoolName: '学军中学', hours: 3, hourlyRate: 750, amount: 2250, status: 'pending', paidDate: null, createdAt: '2024-01-12' },
  { id: '3', expertName: '王讲师', scheduleDate: '2024-01-10', moduleName: '课堂管理', schoolName: '宁波外国语学校', hours: 3, hourlyRate: 500, amount: 1500, status: 'paid', paidDate: '2024-01-15', createdAt: '2024-01-10' },
  { id: '4', expertName: '陈博士', scheduleDate: '2024-01-08', moduleName: '物理素养', schoolName: '温州中学', hours: 4, hourlyRate: 850, amount: 3400, status: 'approved', paidDate: null, createdAt: '2024-01-08' }
])

const columns = [
  { title: '专家', dataIndex: 'expertName', key: 'expertName', width: 100 },
  { title: '授课日期', dataIndex: 'scheduleDate', key: 'scheduleDate', width: 120 },
  { title: '培训模块', dataIndex: 'moduleName', key: 'moduleName', width: 150 },
  { title: '学校', dataIndex: 'schoolName', key: 'schoolName', width: 150 },
  { title: '课时', key: 'hours', width: 80 },
  { title: '单价', key: 'hourlyRate', width: 100 },
  { title: '劳务费', key: 'amount', width: 120 },
  { title: '状态', key: 'status', width: 100 },
  { title: '操作', key: 'action', width: 180, fixed: 'right' }
]

const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 4,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number) => `共 ${total} 条`
})

const formState = reactive({
  id: '',
  expertId: undefined,
  scheduleDate: undefined,
  moduleName: '',
  schoolName: '',
  hours: 3,
  hourlyRate: 500,
  status: 'pending'
})

const formRules = {
  expertId: [{ required: true, message: '请选择专家' }],
  scheduleDate: [{ required: true, message: '请选择授课日期' }],
  hours: [{ required: true, message: '请输入课时数' }]
}

function getStatusTag(status: string) {
  const config: Record<string, { color: string; text: string }> = {
    pending: { color: 'orange', text: '待审核' },
    approved: { color: 'blue', text: '已审核' },
    paid: { color: 'green', text: '已支付' },
    rejected: { color: 'red', text: '已驳回' }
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
  Object.assign(searchForm, { keyword: '', status: undefined })
  loadData()
}

function handleAdd() {
  modalTitle.value = '新增劳务记录'
  Object.assign(formState, {
    id: '', expertId: undefined, scheduleDate: undefined,
    moduleName: '', schoolName: '', hours: 3, hourlyRate: 500, status: 'pending'
  })
  modalVisible.value = true
}

function handleEdit(record: any) {
  modalTitle.value = '编辑劳务记录'
  Object.assign(formState, {
    ...record,
    scheduleDate: dayjs(record.scheduleDate)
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

function handleApprove(record: any) {
  record.status = 'approved'
  message.success('审核通过')
}

function handlePay(record: any) {
  record.status = 'paid'
  record.paidDate = dayjs().format('YYYY-MM-DD')
  message.success('支付成功')
}

async function handleSubmit() {
  try {
    await formRef.value.validate()
    const expert = expertOptions.find(e => e.value === formState.expertId)
    const amount = formState.hours * formState.hourlyRate
    const data = {
      ...formState,
      scheduleDate: formState.scheduleDate?.format('YYYY-MM-DD'),
      expertName: expert?.label,
      amount,
      paidDate: null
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
  <div class="labor-fee-manage-page">
    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="专家姓名" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.status" placeholder="状态" style="width: 120px" allow-clear>
            <Select.Option value="pending">待审核</Select.Option>
            <Select.Option value="approved">已审核</Select.Option>
            <Select.Option value="paid">已支付</Select.Option>
          </Select>
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Space>
          <Button @click="handleExport"><DownloadOutlined /> 导出</Button>
          <Button @click="handleImport"><UploadOutlined /> 导入</Button>
          <Button type="primary" @click="handleAdd"><PlusOutlined /> 新增劳务</Button>
        </Space>
      </div>

      <Table :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" row-key="id" :scroll="{ x: 1100 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'hours'">{{ record.hours }}课时</template>
          <template v-else-if="column.key === 'hourlyRate'">{{ formatMoney(record.hourlyRate) }}/时</template>
          <template v-else-if="column.key === 'amount'">
            <span style="color: #fa8c16; font-weight: 500">{{ formatMoney(record.amount) }}</span>
          </template>
          <template v-else-if="column.key === 'status'">
            <Tag :color="getStatusTag(record.status).color">{{ getStatusTag(record.status).text }}</Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <Button v-if="record.status === 'pending'" type="link" size="small" @click="handleApprove(record)">审核</Button>
              <Button v-if="record.status === 'approved'" type="link" size="small" @click="handlePay(record)">
                <CheckCircleOutlined /> 支付
              </Button>
              <Button type="link" size="small" @click="handleEdit(record)"><EditOutlined /> 编辑</Button>
              <Popconfirm title="确定要删除该记录吗？" @confirm="handleDelete(record.id)">
                <Button type="link" size="small" danger><DeleteOutlined /></Button>
              </Popconfirm>
            </Space>
          </template>
        </template>
      </Table>
    </BaseCard>

    <Modal v-model:open="modalVisible" :title="modalTitle" width="600px" @ok="handleSubmit">
      <Form ref="formRef" :model="formState" :rules="formRules" layout="vertical" style="margin-top: 16px">
        <Form.Item label="专家" name="expertId">
          <Select v-model:value="formState.expertId" :options="expertOptions" placeholder="请选择专家" />
        </Form.Item>
        <Form.Item label="授课日期" name="scheduleDate">
          <DatePicker v-model:value="formState.scheduleDate" style="width: 100%" />
        </Form.Item>
        <Form.Item label="培训模块" name="moduleName">
          <Input v-model:value="formState.moduleName" placeholder="请输入培训模块" />
        </Form.Item>
        <Form.Item label="学校" name="schoolName">
          <Input v-model:value="formState.schoolName" placeholder="请输入学校名称" />
        </Form.Item>
        <Space style="width: 100%">
          <Form.Item label="课时数" name="hours" style="flex: 1">
            <InputNumber v-model:value="formState.hours" :min="1" style="width: 100%" />
          </Form.Item>
          <Form.Item label="课时费(元/时)" name="hourlyRate" style="flex: 1">
            <InputNumber v-model:value="formState.hourlyRate" :min="0" style="width: 100%" />
          </Form.Item>
        </Space>
        <Form.Item label="状态" name="status">
          <Select v-model:value="formState.status">
            <Select.Option value="pending">待审核</Select.Option>
            <Select.Option value="approved">已审核</Select.Option>
            <Select.Option value="paid">已支付</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.labor-fee-manage-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
