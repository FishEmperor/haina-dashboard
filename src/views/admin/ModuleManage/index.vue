<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, InputNumber, Switch, Tabs, Card, Progress } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, EyeOutlined, CopyOutlined, DownloadOutlined, UploadOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'

const loading = ref(false)
const modalVisible = ref(false)
const detailVisible = ref(false)
const modalTitle = ref('新增模块')
const formRef = ref()
const activeTab = ref('all')

const searchForm = reactive({
  keyword: '',
  subject: undefined,
  status: undefined
})

const subjectOptions = [
  { value: 'chinese', label: '语文' },
  { value: 'math', label: '数学' },
  { value: 'english', label: '英语' },
  { value: 'physics', label: '物理' },
  { value: 'chemistry', label: '化学' },
  { value: 'general', label: '通用' }
]

const statusOptions = [
  { value: 'planning', label: '规划中' },
  { value: 'developing', label: '开发中' },
  { value: 'reviewing', label: '审核中' },
  { value: 'approved', label: '已通过' },
  { value: 'delivering', label: '交付中' },
  { value: 'completed', label: '已完成' }
]

const dataSource = ref([
  { id: '1', code: 'MOD001', name: '新课标深度解读', subject: 'chinese', subjectName: '语文', hours: 12, objectives: '理解新课标核心理念', targetAudience: '高中语文教师', status: 'delivering', deliveredSchools: 28, completionRate: 85, avgSatisfaction: 4.8, createdAt: '2023-06-01' },
  { id: '2', code: 'MOD002', name: '教学设计方法论', subject: 'general', subjectName: '通用', hours: 10, objectives: '掌握教学设计方法', targetAudience: '全学科教师', status: 'reviewing', deliveredSchools: 0, completionRate: 0, avgSatisfaction: 0, createdAt: '2023-07-15' },
  { id: '3', code: 'MOD003', name: '课堂管理技巧', subject: 'general', subjectName: '通用', hours: 8, objectives: '提升课堂管理能力', targetAudience: '新入职教师', status: 'developing', deliveredSchools: 0, completionRate: 0, avgSatisfaction: 0, createdAt: '2023-08-01' },
  { id: '4', code: 'MOD004', name: '数学核心素养', subject: 'math', subjectName: '数学', hours: 10, objectives: '培养数学核心素养', targetAudience: '初高中数学教师', status: 'delivering', deliveredSchools: 22, completionRate: 72, avgSatisfaction: 4.6, createdAt: '2023-05-20' },
  { id: '5', code: 'MOD005', name: '信息技术融合', subject: 'general', subjectName: '通用', hours: 8, objectives: '掌握教育技术应用', targetAudience: '全学科教师', status: 'completed', deliveredSchools: 35, completionRate: 100, avgSatisfaction: 4.7, createdAt: '2023-04-10' }
])

const currentDetail = ref<any>(null)

const columns = [
  { title: '模块编码', dataIndex: 'code', key: 'code', width: 100 },
  { title: '模块名称', dataIndex: 'name', key: 'name', width: 180 },
  { title: '学科', dataIndex: 'subjectName', key: 'subjectName', width: 80 },
  { title: '课时', key: 'hours', width: 80 },
  { title: '状态', key: 'status', width: 100 },
  { title: '交付学校', key: 'deliveredSchools', width: 100 },
  { title: '完成率', key: 'completionRate', width: 120 },
  { title: '满意度', key: 'avgSatisfaction', width: 80 },
  { title: '操作', key: 'action', width: 180, fixed: 'right' }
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
  subject: undefined,
  hours: 8,
  objectives: '',
  targetAudience: '',
  status: 'planning'
})

const formRules = {
  code: [{ required: true, message: '请输入模块编码' }],
  name: [{ required: true, message: '请输入模块名称' }],
  subject: [{ required: true, message: '请选择学科' }],
  hours: [{ required: true, message: '请输入课时数' }]
}

function getStatusTag(status: string) {
  const config: Record<string, { color: string; text: string }> = {
    planning: { color: 'default', text: '规划中' },
    developing: { color: 'blue', text: '开发中' },
    reviewing: { color: 'orange', text: '审核中' },
    approved: { color: 'cyan', text: '已通过' },
    delivering: { color: 'purple', text: '交付中' },
    completed: { color: 'green', text: '已完成' }
  }
  return config[status] || { color: 'default', text: status }
}

function handleSearch() {
  loadData()
}

function handleReset() {
  Object.assign(searchForm, { keyword: '', subject: undefined, status: undefined })
  loadData()
}

function handleAdd() {
  modalTitle.value = '新增模块'
  Object.assign(formState, {
    id: '', code: '', name: '', subject: undefined,
    hours: 8, objectives: '', targetAudience: '', status: 'planning'
  })
  modalVisible.value = true
}

function handleEdit(record: any) {
  modalTitle.value = '编辑模块'
  Object.assign(formState, record)
  modalVisible.value = true
}

function handleView(record: any) {
  currentDetail.value = record
  detailVisible.value = true
}

function handleCopy(record: any) {
  handleAdd()
  Object.assign(formState, { ...record, id: '', code: record.code + '_COPY', name: record.name + '(副本)' })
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
    const subject = subjectOptions.find(s => s.value === formState.subject)
    if (formState.id) {
      const index = dataSource.value.findIndex(item => item.id === formState.id)
      if (index > -1) {
        dataSource.value[index] = { ...dataSource.value[index], ...formState, subjectName: subject?.label }
      }
      message.success('更新成功')
    } else {
      dataSource.value.push({
        ...formState,
        id: String(Date.now()),
        subjectName: subject?.label,
        deliveredSchools: 0,
        completionRate: 0,
        avgSatisfaction: 0,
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
  <div class="module-manage-page">
    <BaseCard>
      <Tabs v-model:activeKey="activeTab" style="margin-bottom: 16px">
        <Tabs.TabPane key="all" tab="全部" />
        <Tabs.TabPane key="developing" tab="开发中" />
        <Tabs.TabPane key="delivering" tab="交付中" />
        <Tabs.TabPane key="completed" tab="已完成" />
      </Tabs>

      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="模块名称/编码" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.subject" :options="subjectOptions" placeholder="学科" style="width: 100px" allow-clear />
          <Select v-model:value="searchForm.status" :options="statusOptions" placeholder="状态" style="width: 120px" allow-clear />
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Space>
          <Button @click="handleExport"><DownloadOutlined /> 导出</Button>
          <Button @click="handleImport"><UploadOutlined /> 导入</Button>
          <Button type="primary" @click="handleAdd"><PlusOutlined /> 新增模块</Button>
        </Space>
      </div>

      <Table :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" row-key="id" :scroll="{ x: 1100 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'hours'">{{ record.hours }}课时</template>
          <template v-else-if="column.key === 'status'">
            <Tag :color="getStatusTag(record.status).color">{{ getStatusTag(record.status).text }}</Tag>
          </template>
          <template v-else-if="column.key === 'deliveredSchools'">
            {{ record.deliveredSchools > 0 ? record.deliveredSchools + '所' : '-' }}
          </template>
          <template v-else-if="column.key === 'completionRate'">
            <Progress v-if="record.completionRate > 0" :percent="record.completionRate" size="small" style="width: 80px" />
            <span v-else>-</span>
          </template>
          <template v-else-if="column.key === 'avgSatisfaction'">
            {{ record.avgSatisfaction > 0 ? record.avgSatisfaction + '分' : '-' }}
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <Button type="link" size="small" @click="handleView(record)"><EyeOutlined /> 详情</Button>
              <Button type="link" size="small" @click="handleEdit(record)"><EditOutlined /> 编辑</Button>
              <Button type="link" size="small" @click="handleCopy(record)"><CopyOutlined /> 复制</Button>
              <Popconfirm title="确定要删除该模块吗？" @confirm="handleDelete(record.id)">
                <Button type="link" size="small" danger><DeleteOutlined /></Button>
              </Popconfirm>
            </Space>
          </template>
        </template>
      </Table>
    </BaseCard>

    <!-- 编辑弹窗 -->
    <Modal v-model:open="modalVisible" :title="modalTitle" width="600px" @ok="handleSubmit">
      <Form ref="formRef" :model="formState" :rules="formRules" layout="vertical" style="margin-top: 16px">
        <Form.Item label="模块编码" name="code">
          <Input v-model:value="formState.code" placeholder="请输入模块编码" />
        </Form.Item>
        <Form.Item label="模块名称" name="name">
          <Input v-model:value="formState.name" placeholder="请输入模块名称" />
        </Form.Item>
        <Form.Item label="学科" name="subject">
          <Select v-model:value="formState.subject" :options="subjectOptions" placeholder="请选择学科" />
        </Form.Item>
        <Form.Item label="课时数" name="hours">
          <InputNumber v-model:value="formState.hours" :min="1" style="width: 100%" />
        </Form.Item>
        <Form.Item label="培训目标" name="objectives">
          <Input.TextArea v-model:value="formState.objectives" placeholder="请输入培训目标" :rows="3" />
        </Form.Item>
        <Form.Item label="目标受众" name="targetAudience">
          <Input v-model:value="formState.targetAudience" placeholder="请输入目标受众" />
        </Form.Item>
        <Form.Item label="状态" name="status">
          <Select v-model:value="formState.status" :options="statusOptions" />
        </Form.Item>
      </Form>
    </Modal>

    <!-- 详情弹窗 -->
    <Modal v-model:open="detailVisible" title="模块详情" width="700px" :footer="null">
      <Card v-if="currentDetail" :bordered="false">
        <Descriptions :column="2">
          <Descriptions.Item label="模块编码">{{ currentDetail.code }}</Descriptions.Item>
          <Descriptions.Item label="模块名称">{{ currentDetail.name }}</Descriptions.Item>
          <Descriptions.Item label="学科">{{ currentDetail.subjectName }}</Descriptions.Item>
          <Descriptions.Item label="课时">{{ currentDetail.hours }}课时</Descriptions.Item>
          <Descriptions.Item label="状态">
            <Tag :color="getStatusTag(currentDetail.status).color">{{ getStatusTag(currentDetail.status).text }}</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="创建时间">{{ currentDetail.createdAt }}</Descriptions.Item>
          <Descriptions.Item label="培训目标" :span="2">{{ currentDetail.objectives }}</Descriptions.Item>
          <Descriptions.Item label="目标受众" :span="2">{{ currentDetail.targetAudience }}</Descriptions.Item>
          <Descriptions.Item label="交付学校">{{ currentDetail.deliveredSchools }}所</Descriptions.Item>
          <Descriptions.Item label="完成率">{{ currentDetail.completionRate }}%</Descriptions.Item>
          <Descriptions.Item label="平均满意度">{{ currentDetail.avgSatisfaction }}分</Descriptions.Item>
        </Descriptions>
      </Card>
    </Modal>
  </div>
</template>

<script lang="ts">
import { Descriptions } from 'ant-design-vue'
export default {
  components: { Descriptions }
}
</script>

<style lang="less" scoped>
.module-manage-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
