<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, InputNumber, DatePicker } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, CheckCircleOutlined, DownloadOutlined, UploadOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'
import dayjs from 'dayjs'

const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('新增开票')
const formRef = ref()

const searchForm = reactive({
  keyword: '',
  status: undefined
})

const contractOptions = [
  { value: '1', label: 'CT2024001 - 杭州市第二中学' },
  { value: '2', label: 'CT2024002 - 学军中学' },
  { value: '3', label: 'CT2024003 - 宁波外国语学校' }
]

const dataSource = ref([
  { id: '1', invoiceNo: 'INV20240115001', contractCode: 'CT2024001', schoolName: '杭州市第二中学', amount: 85000, invoiceDate: '2024-01-15', invoiceType: 'special', taxRate: 6, status: 'issued', createdAt: '2024-01-15' },
  { id: '2', invoiceNo: 'INV20240112001', contractCode: 'CT2024002', schoolName: '学军中学', amount: 150000, invoiceDate: '2024-01-12', invoiceType: 'special', taxRate: 6, status: 'issued', createdAt: '2024-01-12' },
  { id: '3', invoiceNo: 'INV20240110001', contractCode: 'CT2024001', schoolName: '杭州市第二中学', amount: 95000, invoiceDate: '2024-01-10', invoiceType: 'ordinary', taxRate: 3, status: 'pending', createdAt: '2024-01-10' },
  { id: '4', invoiceNo: 'INV20240108001', contractCode: 'CT2024004', schoolName: '温州中学', amount: 95000, invoiceDate: '2024-01-08', invoiceType: 'special', taxRate: 6, status: 'issued', createdAt: '2024-01-08' }
])

const columns = [
  { title: '发票号码', dataIndex: 'invoiceNo', key: 'invoiceNo', width: 150 },
  { title: '关联合同', dataIndex: 'contractCode', key: 'contractCode', width: 120 },
  { title: '学校', dataIndex: 'schoolName', key: 'schoolName', width: 150 },
  { title: '开票金额', key: 'amount', width: 120 },
  { title: '发票类型', key: 'invoiceType', width: 100 },
  { title: '税率', key: 'taxRate', width: 80 },
  { title: '开票日期', dataIndex: 'invoiceDate', key: 'invoiceDate', width: 120 },
  { title: '状态', key: 'status', width: 100 },
  { title: '操作', key: 'action', width: 150, fixed: 'right' }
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
  invoiceNo: '',
  contractId: undefined,
  amount: 0,
  invoiceDate: undefined,
  invoiceType: 'special',
  taxRate: 6,
  status: 'pending'
})

const formRules = {
  invoiceNo: [{ required: true, message: '请输入发票号码' }],
  contractId: [{ required: true, message: '请选择关联合同' }],
  amount: [{ required: true, message: '请输入开票金额' }],
  invoiceDate: [{ required: true, message: '请选择开票日期' }]
}

function getStatusTag(status: string) {
  const config: Record<string, { color: string; text: string }> = {
    pending: { color: 'orange', text: '待开票' },
    issued: { color: 'green', text: '已开票' },
    cancelled: { color: 'red', text: '已作废' }
  }
  return config[status] || { color: 'default', text: status }
}

function getInvoiceTypeText(type: string) {
  return type === 'special' ? '增值税专用发票' : '增值税普通发票'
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
  modalTitle.value = '新增开票'
  Object.assign(formState, {
    id: '', invoiceNo: '', contractId: undefined,
    amount: 0, invoiceDate: undefined, invoiceType: 'special', taxRate: 6, status: 'pending'
  })
  modalVisible.value = true
}

function handleEdit(record: any) {
  modalTitle.value = '编辑开票'
  Object.assign(formState, {
    ...record,
    invoiceDate: dayjs(record.invoiceDate)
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

function handleConfirmIssue(record: any) {
  record.status = 'issued'
  message.success('开票确认成功')
}

async function handleSubmit() {
  try {
    await formRef.value.validate()
    const contract = contractOptions.find(c => c.value === formState.contractId)
    const data = {
      ...formState,
      invoiceDate: formState.invoiceDate?.format('YYYY-MM-DD'),
      contractCode: contract?.label.split(' - ')[0],
      schoolName: contract?.label.split(' - ')[1]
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
  <div class="invoice-manage-page">
    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="发票号码/合同编号" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.status" placeholder="状态" style="width: 120px" allow-clear>
            <Select.Option value="pending">待开票</Select.Option>
            <Select.Option value="issued">已开票</Select.Option>
            <Select.Option value="cancelled">已作废</Select.Option>
          </Select>
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Space>
          <Button @click="handleExport"><DownloadOutlined /> 导出</Button>
          <Button @click="handleImport"><UploadOutlined /> 导入</Button>
          <Button type="primary" @click="handleAdd"><PlusOutlined /> 新增开票</Button>
        </Space>
      </div>

      <Table :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" row-key="id" :scroll="{ x: 1100 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'amount'">
            <span style="color: #1677ff; font-weight: 500">{{ formatMoney(record.amount) }}</span>
          </template>
          <template v-else-if="column.key === 'invoiceType'">
            <Tag :color="record.invoiceType === 'special' ? 'blue' : 'default'">
              {{ record.invoiceType === 'special' ? '专票' : '普票' }}
            </Tag>
          </template>
          <template v-else-if="column.key === 'taxRate'">
            {{ record.taxRate }}%
          </template>
          <template v-else-if="column.key === 'status'">
            <Tag :color="getStatusTag(record.status).color">{{ getStatusTag(record.status).text }}</Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <Button v-if="record.status === 'pending'" type="link" size="small" @click="handleConfirmIssue(record)">
                <CheckCircleOutlined /> 确认开票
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
        <Form.Item label="发票号码" name="invoiceNo">
          <Input v-model:value="formState.invoiceNo" placeholder="请输入发票号码" />
        </Form.Item>
        <Form.Item label="关联合同" name="contractId">
          <Select v-model:value="formState.contractId" :options="contractOptions" placeholder="请选择合同" />
        </Form.Item>
        <Form.Item label="开票金额(元)" name="amount">
          <InputNumber v-model:value="formState.amount" :min="0" style="width: 100%" />
        </Form.Item>
        <Form.Item label="开票日期" name="invoiceDate">
          <DatePicker v-model:value="formState.invoiceDate" style="width: 100%" />
        </Form.Item>
        <Form.Item label="发票类型" name="invoiceType">
          <Select v-model:value="formState.invoiceType">
            <Select.Option value="special">增值税专用发票</Select.Option>
            <Select.Option value="ordinary">增值税普通发票</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item label="税率(%)" name="taxRate">
          <Select v-model:value="formState.taxRate">
            <Select.Option :value="6">6%</Select.Option>
            <Select.Option :value="3">3%</Select.Option>
            <Select.Option :value="0">0%</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item label="状态" name="status">
          <Select v-model:value="formState.status">
            <Select.Option value="pending">待开票</Select.Option>
            <Select.Option value="issued">已开票</Select.Option>
            <Select.Option value="cancelled">已作废</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.invoice-manage-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
