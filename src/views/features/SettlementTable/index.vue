<script setup lang="ts">
import { ref, onMounted, reactive, computed } from 'vue'
import { Table, Button, Input, Select, Tag, Space, DatePicker, Modal, Descriptions, Statistic, Row, Col, Divider, Steps, Form, InputNumber, message } from 'ant-design-vue'
import { SearchOutlined, DownloadOutlined, EyeOutlined, CheckCircleOutlined, DollarOutlined, FileTextOutlined, AuditOutlined, BankOutlined } from '@ant-design/icons-vue'
import { BaseCard, MetricCard } from '@/components/common'

const { RangePicker } = DatePicker
const loading = ref(false)
const detailVisible = ref(false)
const settleVisible = ref(false)
const currentRecord = ref<any>(null)

const searchForm = reactive({
  keyword: '',
  schoolId: undefined,
  status: undefined,
  dateRange: []
})

const schoolOptions = [
  { value: '1', label: '杭州市第二中学' },
  { value: '2', label: '杭州高级中学' },
  { value: '3', label: '宁波外国语学校' },
  { value: '4', label: '温州中学' }
]

const statusOptions = [
  { value: 'pending', label: '待结算' },
  { value: 'settling', label: '结算中' },
  { value: 'completed', label: '已完成' }
]

// 统计指标
const summaryStats = ref({
  totalAmount: 2850000,
  settledAmount: 1960000,
  pendingAmount: 890000,
  projectCount: 45,
  settledCount: 32,
  avgSettleDays: 15
})

const dataSource = ref([
  {
    id: '1',
    contractNo: 'CT2024001',
    projectName: '2024年杭州教师培训项目',
    schoolName: '杭州市第二中学',
    contractAmount: 380000,
    settledAmount: 280000,
    unsettledAmount: 100000,
    settleProgress: 73.7,
    status: 'settling',
    lastSettleAt: '2024-01-10',
    settleRecords: [
      { id: '1-1', amount: 150000, settleAt: '2023-12-15', phase: '首期款', status: 'paid', invoiceNo: 'INV2023120001' },
      { id: '1-2', amount: 130000, settleAt: '2024-01-10', phase: '中期款', status: 'paid', invoiceNo: 'INV2024010001' },
      { id: '1-3', amount: 100000, settleAt: null, phase: '尾款', status: 'pending', invoiceNo: null }
    ]
  },
  {
    id: '2',
    contractNo: 'CT2024002',
    projectName: '2024年宁波教师培训项目',
    schoolName: '宁波外国语学校',
    contractAmount: 280000,
    settledAmount: 280000,
    unsettledAmount: 0,
    settleProgress: 100,
    status: 'completed',
    lastSettleAt: '2024-01-05',
    settleRecords: [
      { id: '2-1', amount: 140000, settleAt: '2023-11-20', phase: '首期款', status: 'paid', invoiceNo: 'INV2023110001' },
      { id: '2-2', amount: 140000, settleAt: '2024-01-05', phase: '尾款', status: 'paid', invoiceNo: 'INV2024010002' }
    ]
  },
  {
    id: '3',
    contractNo: 'CT2024003',
    projectName: '2024年温州教师培训项目',
    schoolName: '温州中学',
    contractAmount: 320000,
    settledAmount: 0,
    unsettledAmount: 320000,
    settleProgress: 0,
    status: 'pending',
    lastSettleAt: null,
    settleRecords: []
  },
  {
    id: '4',
    contractNo: 'CT2024004',
    projectName: '2024年杭州高中教师专项培训',
    schoolName: '杭州高级中学',
    contractAmount: 256000,
    settledAmount: 128000,
    unsettledAmount: 128000,
    settleProgress: 50,
    status: 'settling',
    lastSettleAt: '2024-01-08',
    settleRecords: [
      { id: '4-1', amount: 128000, settleAt: '2024-01-08', phase: '首期款', status: 'paid', invoiceNo: 'INV2024010003' },
      { id: '4-2', amount: 128000, settleAt: null, phase: '尾款', status: 'pending', invoiceNo: null }
    ]
  },
  {
    id: '5',
    contractNo: 'CT2024005',
    projectName: '2024年杭州初中教师培训',
    schoolName: '杭州市第二中学',
    contractAmount: 198000,
    settledAmount: 198000,
    unsettledAmount: 0,
    settleProgress: 100,
    status: 'completed',
    lastSettleAt: '2024-01-12',
    settleRecords: [
      { id: '5-1', amount: 99000, settleAt: '2023-12-20', phase: '首期款', status: 'paid', invoiceNo: 'INV2023120002' },
      { id: '5-2', amount: 99000, settleAt: '2024-01-12', phase: '尾款', status: 'paid', invoiceNo: 'INV2024010004' }
    ]
  }
])

const columns = [
  { title: '合同编号', dataIndex: 'contractNo', key: 'contractNo', width: 120 },
  { title: '项目名称', dataIndex: 'projectName', key: 'projectName', ellipsis: true },
  { title: '学校', dataIndex: 'schoolName', key: 'schoolName', width: 140 },
  { title: '合同金额', key: 'contractAmount', width: 120 },
  { title: '已结算', key: 'settledAmount', width: 120 },
  { title: '待结算', key: 'unsettledAmount', width: 120 },
  { title: '结算进度', key: 'progress', width: 120 },
  { title: '状态', key: 'status', width: 100 },
  { title: '操作', key: 'action', width: 150, fixed: 'right' }
]

const settleRecordColumns = [
  { title: '结算期次', dataIndex: 'phase', key: 'phase' },
  { title: '金额', key: 'amount', width: 120 },
  { title: '结算日期', dataIndex: 'settleAt', key: 'settleAt', width: 120 },
  { title: '发票号', dataIndex: 'invoiceNo', key: 'invoiceNo', width: 140 },
  { title: '状态', key: 'status', width: 100 }
]

const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 5,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number) => `共 ${total} 条`
})

const settleFormRef = ref()
const settleForm = reactive({
  amount: 0,
  phase: '',
  invoiceNo: ''
})

function handleSearch() {
  loadData()
}

function handleReset() {
  Object.assign(searchForm, { keyword: '', schoolId: undefined, status: undefined, dateRange: [] })
  loadData()
}

function handleView(record: any) {
  currentRecord.value = record
  detailVisible.value = true
}

function handleSettle(record: any) {
  currentRecord.value = record
  Object.assign(settleForm, {
    amount: record.unsettledAmount,
    phase: `第${record.settleRecords.length + 1}期`,
    invoiceNo: ''
  })
  settleVisible.value = true
}

function handleSubmitSettle() {
  if (!settleForm.amount || settleForm.amount <= 0) {
    message.warning('请输入有效的结算金额')
    return
  }
  if (!settleForm.invoiceNo) {
    message.warning('请输入发票号')
    return
  }

  // 添加结算记录
  currentRecord.value.settleRecords.push({
    id: String(Date.now()),
    amount: settleForm.amount,
    settleAt: new Date().toISOString().split('T')[0],
    phase: settleForm.phase,
    status: 'paid',
    invoiceNo: settleForm.invoiceNo
  })

  // 更新统计
  currentRecord.value.settledAmount += settleForm.amount
  currentRecord.value.unsettledAmount -= settleForm.amount
  currentRecord.value.settleProgress = Math.round((currentRecord.value.settledAmount / currentRecord.value.contractAmount) * 100)
  currentRecord.value.lastSettleAt = new Date().toISOString().split('T')[0]

  if (currentRecord.value.unsettledAmount <= 0) {
    currentRecord.value.status = 'completed'
  } else {
    currentRecord.value.status = 'settling'
  }

  message.success('结算成功')
  settleVisible.value = false
}

function handleExport() {
  Modal.confirm({
    title: '导出确认',
    content: '确定要导出结算表吗？',
    onOk() {
      setTimeout(() => {
        Modal.success({
          title: '导出成功',
          content: '文件已开始下载'
        })
      }, 1000)
    }
  })
}

function getStatusTag(status: string) {
  const config: Record<string, { color: string; text: string }> = {
    pending: { color: 'orange', text: '待结算' },
    settling: { color: 'blue', text: '结算中' },
    completed: { color: 'green', text: '已完成' }
  }
  return config[status] || { color: 'default', text: status }
}

function formatMoney(value: number) {
  return `¥${value.toLocaleString()}`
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
  <div class="settlement-table-page">
    <!-- 统计卡片 -->
    <Row :gutter="16" style="margin-bottom: 16px">
      <Col :span="4">
        <MetricCard title="合同总金额" :value="summaryStats.totalAmount / 10000" suffix="万" prefix="¥" />
      </Col>
      <Col :span="4">
        <MetricCard title="已结算金额" :value="summaryStats.settledAmount / 10000" suffix="万" prefix="¥" />
      </Col>
      <Col :span="4">
        <MetricCard title="待结算金额" :value="summaryStats.pendingAmount / 10000" suffix="万" prefix="¥" />
      </Col>
      <Col :span="4">
        <MetricCard title="项目总数" :value="summaryStats.projectCount" suffix="个" />
      </Col>
      <Col :span="4">
        <MetricCard title="已结清项目" :value="summaryStats.settledCount" suffix="个" />
      </Col>
      <Col :span="4">
        <MetricCard title="平均结算周期" :value="summaryStats.avgSettleDays" suffix="天" />
      </Col>
    </Row>

    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="合同编号/项目名称" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.schoolId" :options="schoolOptions" placeholder="学校" style="width: 160px" allow-clear />
          <Select v-model:value="searchForm.status" :options="statusOptions" placeholder="状态" style="width: 120px" allow-clear />
          <RangePicker v-model:value="searchForm.dateRange" />
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Button type="primary" @click="handleExport"><DownloadOutlined /> 导出</Button>
      </div>

      <Table
        :columns="columns"
        :data-source="dataSource"
        :loading="loading"
        :pagination="pagination"
        row-key="id"
        :scroll="{ x: 1300 }"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'contractAmount'">
            <span style="font-weight: 500">{{ formatMoney(record.contractAmount) }}</span>
          </template>
          <template v-else-if="column.key === 'settledAmount'">
            <span style="color: #52c41a">{{ formatMoney(record.settledAmount) }}</span>
          </template>
          <template v-else-if="column.key === 'unsettledAmount'">
            <span :style="{ color: record.unsettledAmount > 0 ? '#faad14' : '#8c8c8c' }">
              {{ formatMoney(record.unsettledAmount) }}
            </span>
          </template>
          <template v-else-if="column.key === 'progress'">
            <div style="width: 80px">
              <div style="font-size: 14px; font-weight: 500; color: #1677ff">{{ record.settleProgress }}%</div>
            </div>
          </template>
          <template v-else-if="column.key === 'status'">
            <Tag :color="getStatusTag(record.status).color">
              {{ getStatusTag(record.status).text }}
            </Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <Button type="link" size="small" @click="handleView(record)">
                <EyeOutlined /> 详情
              </Button>
              <Button
                v-if="record.status !== 'completed'"
                type="link"
                size="small"
                @click="handleSettle(record)"
              >
                <DollarOutlined /> 结算
              </Button>
            </Space>
          </template>
        </template>
      </Table>
    </BaseCard>

    <!-- 详情弹窗 -->
    <Modal v-model:open="detailVisible" title="结算详情" width="800px" :footer="null">
      <div v-if="currentRecord" class="detail-content">
        <Descriptions :column="3" bordered size="small" style="margin-bottom: 24px">
          <Descriptions.Item label="合同编号">{{ currentRecord.contractNo }}</Descriptions.Item>
          <Descriptions.Item label="项目名称" :span="2">{{ currentRecord.projectName }}</Descriptions.Item>
          <Descriptions.Item label="学校">{{ currentRecord.schoolName }}</Descriptions.Item>
          <Descriptions.Item label="状态">
            <Tag :color="getStatusTag(currentRecord.status).color">
              {{ getStatusTag(currentRecord.status).text }}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="结算进度">{{ currentRecord.settleProgress }}%</Descriptions.Item>
        </Descriptions>

        <Row :gutter="24" style="margin-bottom: 24px">
          <Col :span="8">
            <Statistic title="合同金额" :value="currentRecord.contractAmount" prefix="¥" />
          </Col>
          <Col :span="8">
            <Statistic title="已结算" :value="currentRecord.settledAmount" prefix="¥" :value-style="{ color: '#52c41a' }" />
          </Col>
          <Col :span="8">
            <Statistic title="待结算" :value="currentRecord.unsettledAmount" prefix="¥" :value-style="{ color: currentRecord.unsettledAmount > 0 ? '#faad14' : '#8c8c8c' }" />
          </Col>
        </Row>

        <Divider />

        <div class="settle-records">
          <h4>结算记录</h4>
          <Table
            :columns="settleRecordColumns"
            :data-source="currentRecord.settleRecords"
            :pagination="false"
            row-key="id"
            size="small"
          >
            <template #bodyCell="{ column, record: r }">
              <template v-if="column.key === 'amount'">
                {{ formatMoney(r.amount) }}
              </template>
              <template v-else-if="column.key === 'status'">
                <Tag :color="r.status === 'paid' ? 'green' : 'orange'">
                  {{ r.status === 'paid' ? '已支付' : '待支付' }}
                </Tag>
              </template>
            </template>
          </Table>
        </div>
      </div>
    </Modal>

    <!-- 结算弹窗 -->
    <Modal v-model:open="settleVisible" title="新增结算" width="500px" @ok="handleSubmitSettle">
      <div v-if="currentRecord" style="margin-top: 16px">
        <Descriptions :column="2" size="small" style="margin-bottom: 24px">
          <Descriptions.Item label="合同编号">{{ currentRecord.contractNo }}</Descriptions.Item>
          <Descriptions.Item label="待结算金额">
            <span style="color: #faad14; font-weight: 500">{{ formatMoney(currentRecord.unsettledAmount) }}</span>
          </Descriptions.Item>
        </Descriptions>

        <Form layout="vertical">
          <Form.Item label="结算期次">
            <Input v-model:value="settleForm.phase" placeholder="如：第1期、尾款" />
          </Form.Item>
          <Form.Item label="结算金额" required>
            <InputNumber
              v-model:value="settleForm.amount"
              :min="1"
              :max="currentRecord.unsettledAmount"
              style="width: 100%"
              :formatter="(value: any) => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
              :parser="(value: any) => value.replace(/¥\s?|(,*)/g, '')"
            />
          </Form.Item>
          <Form.Item label="发票号" required>
            <Input v-model:value="settleForm.invoiceNo" placeholder="请输入发票号" />
          </Form.Item>
        </Form>
      </div>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.settlement-table-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }

  .detail-content {
    .settle-records {
      h4 {
        margin-bottom: 12px;
        font-weight: 500;
      }
    }
  }
}
</style>
