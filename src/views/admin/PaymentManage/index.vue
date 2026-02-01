<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, InputNumber, DatePicker, Upload, Image } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, CheckCircleOutlined, UploadOutlined, DownloadOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'
import dayjs from 'dayjs'

const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('新增回款')
const formRef = ref()

const searchForm = reactive({
  keyword: '',
  status: undefined
})

const invoiceOptions = [
  { value: '1', label: 'INV20240115001 - ¥85,000' },
  { value: '2', label: 'INV20240112001 - ¥150,000' },
  { value: '3', label: 'INV20240110001 - ¥95,000' }
]

const dataSource = ref([
  { id: '1', paymentNo: 'PAY20240118001', invoiceNo: 'INV20240115001', schoolName: '杭州市第二中学', amount: 85000, paymentDate: '2024-01-18', paymentMethod: 'bank', bankInfo: '工商银行', status: 'confirmed', createdAt: '2024-01-18' },
  { id: '2', paymentNo: 'PAY20240115001', invoiceNo: 'INV20240112001', schoolName: '学军中学', amount: 150000, paymentDate: '2024-01-15', paymentMethod: 'bank', bankInfo: '建设银行', status: 'confirmed', createdAt: '2024-01-15' },
  { id: '3', paymentNo: 'PAY20240120001', invoiceNo: 'INV20240110001', schoolName: '杭州市第二中学', amount: 95000, paymentDate: '2024-01-20', paymentMethod: 'bank', bankInfo: '农业银行', status: 'pending', createdAt: '2024-01-20' }
])

const columns = [
  { title: '回款编号', dataIndex: 'paymentNo', key: 'paymentNo', width: 150 },
  { title: '关联发票', dataIndex: 'invoiceNo', key: 'invoiceNo', width: 150 },
  { title: '学校', dataIndex: 'schoolName', key: 'schoolName', width: 150 },
  { title: '回款金额', key: 'amount', width: 120 },
  { title: '回款日期', dataIndex: 'paymentDate', key: 'paymentDate', width: 120 },
  { title: '回款方式', key: 'paymentMethod', width: 100 },
  { title: '状态', key: 'status', width: 100 },
  { title: '操作', key: 'action', width: 180, fixed: 'right' }
]

const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 3,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number) => `共 ${total} 条`
})

const formState = reactive({
  id: '',
  paymentNo: '',
  invoiceId: undefined,
  amount: 0,
  paymentDate: undefined,
  paymentMethod: 'bank',
  bankInfo: '',
  status: 'pending'
})

const formRules = {
  paymentNo: [{ required: true, message: '请输入回款编号' }],
  invoiceId: [{ required: true, message: '请选择关联发票' }],
  amount: [{ required: true, message: '请输入回款金额' }],
  paymentDate: [{ required: true, message: '请选择回款日期' }]
}

function getStatusTag(status: string) {
  const config: Record<string, { color: string; text: string }> = {
    pending: { color: 'orange', text: '待确认' },
    confirmed: { color: 'green', text: '已确认' },
    rejected: { color: 'red', text: '已驳回' }
  }
  return config[status] || { color: 'default', text: status }
}

function getPaymentMethodText(method: string) {
  const config: Record<string, string> = {
    bank: '银行转账',
    cash: '现金',
    check: '支票'
  }
  return config[method] || method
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
  modalTitle.value = '新增回款'
  Object.assign(formState, {
    id: '', paymentNo: '', invoiceId: undefined,
    amount: 0, paymentDate: undefined, paymentMethod: 'bank', bankInfo: '', status: 'pending'
  })
  modalVisible.value = true
}

function handleEdit(record: any) {
  modalTitle.value = '编辑回款'
  Object.assign(formState, {
    ...record,
    paymentDate: dayjs(record.paymentDate)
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

function handleConfirm(record: any) {
  record.status = 'confirmed'
  message.success('回款确认成功')
}

async function handleSubmit() {
  try {
    await formRef.value.validate()
    const invoice = invoiceOptions.find(i => i.value === formState.invoiceId)
    const data = {
      ...formState,
      paymentDate: formState.paymentDate?.format('YYYY-MM-DD'),
      invoiceNo: invoice?.label.split(' - ')[0],
      schoolName: '杭州市第二中学' // 实际应从发票关联获取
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
  <div class="payment-manage-page">
    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="回款编号/发票号码" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.status" placeholder="状态" style="width: 120px" allow-clear>
            <Select.Option value="pending">待确认</Select.Option>
            <Select.Option value="confirmed">已确认</Select.Option>
          </Select>
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Space>
          <Button @click="handleExport"><DownloadOutlined /> 导出</Button>
          <Button @click="handleImport"><UploadOutlined /> 导入</Button>
          <Button type="primary" @click="handleAdd"><PlusOutlined /> 新增回款</Button>
        </Space>
      </div>

      <Table :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" row-key="id" :scroll="{ x: 1100 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'amount'">
            <span style="color: #52c41a; font-weight: 500">{{ formatMoney(record.amount) }}</span>
          </template>
          <template v-else-if="column.key === 'paymentMethod'">
            {{ getPaymentMethodText(record.paymentMethod) }}
          </template>
          <template v-else-if="column.key === 'status'">
            <Tag :color="getStatusTag(record.status).color">{{ getStatusTag(record.status).text }}</Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <Button v-if="record.status === 'pending'" type="link" size="small" @click="handleConfirm(record)">
                <CheckCircleOutlined /> 确认
              </Button>
              <Button type="link" size="small" @click="handleEdit(record)"><EditOutlined /> 编辑</Button>
              <Popconfirm title="确定要删除该记录吗？" @confirm="handleDelete(record.id)">
                <Button type="link" size="small" danger><DeleteOutlined /> 删除</Button>
              </Popconfirm>
            </Space>
          </template>
        </template>
      </Table>
    </BaseCard>

    <Modal v-model:open="modalVisible" :title="modalTitle" width="600px" @ok="handleSubmit">
      <Form ref="formRef" :model="formState" :rules="formRules" layout="vertical" style="margin-top: 16px">
        <Form.Item label="回款编号" name="paymentNo">
          <Input v-model:value="formState.paymentNo" placeholder="请输入回款编号" />
        </Form.Item>
        <Form.Item label="关联发票" name="invoiceId">
          <Select v-model:value="formState.invoiceId" :options="invoiceOptions" placeholder="请选择发票" />
        </Form.Item>
        <Form.Item label="回款金额(元)" name="amount">
          <InputNumber v-model:value="formState.amount" :min="0" style="width: 100%" />
        </Form.Item>
        <Form.Item label="回款日期" name="paymentDate">
          <DatePicker v-model:value="formState.paymentDate" style="width: 100%" />
        </Form.Item>
        <Form.Item label="回款方式" name="paymentMethod">
          <Select v-model:value="formState.paymentMethod">
            <Select.Option value="bank">银行转账</Select.Option>
            <Select.Option value="cash">现金</Select.Option>
            <Select.Option value="check">支票</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item label="银行信息" name="bankInfo">
          <Input v-model:value="formState.bankInfo" placeholder="请输入银行信息" />
        </Form.Item>
        <Form.Item label="状态" name="status">
          <Select v-model:value="formState.status">
            <Select.Option value="pending">待确认</Select.Option>
            <Select.Option value="confirmed">已确认</Select.Option>
            <Select.Option value="rejected">已驳回</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.payment-manage-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
