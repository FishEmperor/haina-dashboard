<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, DatePicker } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, SafetyCertificateOutlined, DownloadOutlined, UploadOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'
import dayjs from 'dayjs'

const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('颁发证书')
const formRef = ref()

const searchForm = reactive({
  keyword: '',
  moduleId: undefined,
  status: undefined
})

const teacherOptions = [
  { value: '1', label: '张明华' },
  { value: '2', label: '李晓红' },
  { value: '3', label: '王建军' }
]

const moduleOptions = [
  { value: '1', label: '新课标深度解读' },
  { value: '2', label: '教学设计方法论' },
  { value: '3', label: '课堂管理技巧' }
]

const dataSource = ref([
  { id: '1', certNo: 'CERT20240115001', teacherName: '张明华', schoolName: '杭州市第二中学', moduleName: '新课标深度解读', issueDate: '2024-01-15', issuer: '海纳教育研究院', validUntil: '2027-01-15', status: 'valid', createdAt: '2024-01-15' },
  { id: '2', certNo: 'CERT20240114001', teacherName: '李晓红', schoolName: '杭州市第二中学', moduleName: '新课标深度解读', issueDate: '2024-01-14', issuer: '海纳教育研究院', validUntil: '2027-01-14', status: 'valid', createdAt: '2024-01-14' },
  { id: '3', certNo: 'CERT20240118001', teacherName: '王建军', schoolName: '学军中学', moduleName: '教学设计方法论', issueDate: '2024-01-18', issuer: '浙江省教育厅', validUntil: '2027-01-18', status: 'valid', createdAt: '2024-01-18' },
  { id: '4', certNo: 'CERT20230115001', teacherName: '陈思远', schoolName: '宁波外国语学校', moduleName: '课堂管理技巧', issueDate: '2023-01-15', issuer: '海纳教育研究院', validUntil: '2024-01-15', status: 'expired', createdAt: '2023-01-15' }
])

const columns = [
  { title: '证书编号', dataIndex: 'certNo', key: 'certNo', width: 160 },
  { title: '教师', dataIndex: 'teacherName', key: 'teacherName', width: 100 },
  { title: '学校', dataIndex: 'schoolName', key: 'schoolName', width: 150 },
  { title: '培训模块', dataIndex: 'moduleName', key: 'moduleName', width: 150 },
  { title: '颁发机构', dataIndex: 'issuer', key: 'issuer', width: 150 },
  { title: '颁发日期', dataIndex: 'issueDate', key: 'issueDate', width: 120 },
  { title: '有效期至', dataIndex: 'validUntil', key: 'validUntil', width: 120 },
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
  teacherId: undefined,
  moduleId: undefined,
  issuer: '海纳教育研究院',
  issueDate: undefined,
  validYears: 3
})

const formRules = {
  teacherId: [{ required: true, message: '请选择教师' }],
  moduleId: [{ required: true, message: '请选择培训模块' }],
  issuer: [{ required: true, message: '请输入颁发机构' }],
  issueDate: [{ required: true, message: '请选择颁发日期' }]
}

function getStatusTag(status: string) {
  const config: Record<string, { color: string; text: string }> = {
    valid: { color: 'green', text: '有效' },
    expired: { color: 'red', text: '已过期' },
    revoked: { color: 'default', text: '已撤销' }
  }
  return config[status] || { color: 'default', text: status }
}

function handleSearch() {
  loadData()
}

function handleReset() {
  Object.assign(searchForm, { keyword: '', moduleId: undefined, status: undefined })
  loadData()
}

function handleAdd() {
  modalTitle.value = '颁发证书'
  Object.assign(formState, {
    id: '', teacherId: undefined, moduleId: undefined,
    issuer: '海纳教育研究院', issueDate: dayjs(), validYears: 3
  })
  modalVisible.value = true
}

function handleEdit(record: any) {
  modalTitle.value = '编辑证书'
  Object.assign(formState, {
    ...record,
    issueDate: dayjs(record.issueDate)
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

function handleDownload(record: any) {
  message.success('证书下载中...')
}

async function handleSubmit() {
  try {
    await formRef.value.validate()
    const teacher = teacherOptions.find(t => t.value === formState.teacherId)
    const module = moduleOptions.find(m => m.value === formState.moduleId)
    const issueDate = formState.issueDate?.format('YYYY-MM-DD')
    const validUntil = formState.issueDate?.add(formState.validYears, 'year').format('YYYY-MM-DD')

    if (formState.id) {
      const index = dataSource.value.findIndex(item => item.id === formState.id)
      if (index > -1) {
        dataSource.value[index] = { ...dataSource.value[index], ...formState, issueDate, validUntil }
      }
      message.success('更新成功')
    } else {
      dataSource.value.push({
        id: String(Date.now()),
        certNo: 'CERT' + dayjs().format('YYYYMMDD') + String(Math.floor(Math.random() * 1000)).padStart(3, '0'),
        teacherName: teacher?.label,
        schoolName: '杭州市第二中学',
        moduleName: module?.label,
        issuer: formState.issuer,
        issueDate,
        validUntil,
        status: 'valid',
        createdAt: dayjs().format('YYYY-MM-DD')
      } as any)
      message.success('颁发成功')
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
  <div class="certificate-manage-page">
    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="证书编号/教师姓名" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.moduleId" :options="moduleOptions" placeholder="培训模块" style="width: 160px" allow-clear />
          <Select v-model:value="searchForm.status" placeholder="状态" style="width: 120px" allow-clear>
            <Select.Option value="valid">有效</Select.Option>
            <Select.Option value="expired">已过期</Select.Option>
          </Select>
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Space>
          <Button @click="handleExport"><DownloadOutlined /> 导出</Button>
          <Button @click="handleImport"><UploadOutlined /> 导入</Button>
          <Button type="primary" @click="handleAdd"><PlusOutlined /> 颁发证书</Button>
        </Space>
      </div>

      <Table :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" row-key="id" :scroll="{ x: 1200 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <Tag :color="getStatusTag(record.status).color">{{ getStatusTag(record.status).text }}</Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <Button type="link" size="small" @click="handleDownload(record)">
                <DownloadOutlined /> 下载
              </Button>
              <Button type="link" size="small" @click="handleEdit(record)"><EditOutlined /> 编辑</Button>
              <Popconfirm title="确定要删除该证书吗？" @confirm="handleDelete(record.id)">
                <Button type="link" size="small" danger><DeleteOutlined /></Button>
              </Popconfirm>
            </Space>
          </template>
        </template>
      </Table>
    </BaseCard>

    <Modal v-model:open="modalVisible" :title="modalTitle" width="600px" @ok="handleSubmit">
      <Form ref="formRef" :model="formState" :rules="formRules" layout="vertical" style="margin-top: 16px">
        <Form.Item label="教师" name="teacherId">
          <Select v-model:value="formState.teacherId" :options="teacherOptions" placeholder="请选择教师" />
        </Form.Item>
        <Form.Item label="培训模块" name="moduleId">
          <Select v-model:value="formState.moduleId" :options="moduleOptions" placeholder="请选择模块" />
        </Form.Item>
        <Form.Item label="颁发机构" name="issuer">
          <Input v-model:value="formState.issuer" placeholder="请输入颁发机构" />
        </Form.Item>
        <Form.Item label="颁发日期" name="issueDate">
          <DatePicker v-model:value="formState.issueDate" style="width: 100%" />
        </Form.Item>
        <Form.Item label="有效期(年)" name="validYears">
          <Select v-model:value="formState.validYears">
            <Select.Option :value="1">1年</Select.Option>
            <Select.Option :value="2">2年</Select.Option>
            <Select.Option :value="3">3年</Select.Option>
            <Select.Option :value="5">5年</Select.Option>
            <Select.Option :value="0">永久</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.certificate-manage-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
