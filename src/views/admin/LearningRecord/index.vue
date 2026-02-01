<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, Progress, DatePicker, InputNumber } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, EyeOutlined, DownloadOutlined, UploadOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'
import dayjs from 'dayjs'

const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('新增学习记录')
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
  { id: '1', teacherName: '张明华', schoolName: '杭州市第二中学', moduleName: '新课标深度解读', totalHours: 12, completedHours: 12, progress: 100, score: 95, status: 'completed', startDate: '2024-01-05', completedDate: '2024-01-15' },
  { id: '2', teacherName: '张明华', schoolName: '杭州市第二中学', moduleName: '教学设计方法论', totalHours: 10, completedHours: 8, progress: 80, score: null, status: 'learning', startDate: '2024-01-10', completedDate: null },
  { id: '3', teacherName: '李晓红', schoolName: '杭州市第二中学', moduleName: '新课标深度解读', totalHours: 12, completedHours: 12, progress: 100, score: 92, status: 'completed', startDate: '2024-01-05', completedDate: '2024-01-14' },
  { id: '4', teacherName: '王建军', schoolName: '学军中学', moduleName: '教学设计方法论', totalHours: 10, completedHours: 10, progress: 100, score: 88, status: 'completed', startDate: '2024-01-08', completedDate: '2024-01-18' },
  { id: '5', teacherName: '陈思远', schoolName: '宁波外国语学校', moduleName: '课堂管理技巧', totalHours: 8, completedHours: 5, progress: 62, score: null, status: 'learning', startDate: '2024-01-12', completedDate: null }
])

const columns = [
  { title: '教师', dataIndex: 'teacherName', key: 'teacherName', width: 100 },
  { title: '学校', dataIndex: 'schoolName', key: 'schoolName', width: 150 },
  { title: '培训模块', dataIndex: 'moduleName', key: 'moduleName', width: 150 },
  { title: '学习进度', key: 'progress', width: 150 },
  { title: '学习时长', key: 'hours', width: 120 },
  { title: '成绩', key: 'score', width: 80 },
  { title: '状态', key: 'status', width: 100 },
  { title: '开始日期', dataIndex: 'startDate', key: 'startDate', width: 120 },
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
  teacherId: undefined,
  moduleId: undefined,
  completedHours: 0,
  score: undefined,
  status: 'learning'
})

const formRules = {
  teacherId: [{ required: true, message: '请选择教师' }],
  moduleId: [{ required: true, message: '请选择培训模块' }]
}

function getStatusTag(status: string) {
  const config: Record<string, { color: string; text: string }> = {
    pending: { color: 'default', text: '未开始' },
    learning: { color: 'blue', text: '学习中' },
    completed: { color: 'green', text: '已完成' }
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
  modalTitle.value = '新增学习记录'
  Object.assign(formState, {
    id: '', teacherId: undefined, moduleId: undefined,
    completedHours: 0, score: undefined, status: 'learning'
  })
  modalVisible.value = true
}

function handleEdit(record: any) {
  modalTitle.value = '编辑学习记录'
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

async function handleSubmit() {
  try {
    await formRef.value.validate()
    const teacher = teacherOptions.find(t => t.value === formState.teacherId)
    const module = moduleOptions.find(m => m.value === formState.moduleId)

    if (formState.id) {
      const index = dataSource.value.findIndex(item => item.id === formState.id)
      if (index > -1) {
        dataSource.value[index] = { ...dataSource.value[index], ...formState }
      }
      message.success('更新成功')
    } else {
      dataSource.value.push({
        ...formState,
        id: String(Date.now()),
        teacherName: teacher?.label,
        schoolName: '杭州市第二中学',
        moduleName: module?.label,
        totalHours: 10,
        progress: Math.round(formState.completedHours / 10 * 100),
        startDate: dayjs().format('YYYY-MM-DD'),
        completedDate: null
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
  <div class="learning-record-page">
    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="教师姓名/学校" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.moduleId" :options="moduleOptions" placeholder="培训模块" style="width: 160px" allow-clear />
          <Select v-model:value="searchForm.status" placeholder="状态" style="width: 120px" allow-clear>
            <Select.Option value="learning">学习中</Select.Option>
            <Select.Option value="completed">已完成</Select.Option>
          </Select>
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Space>
          <Button @click="handleExport"><DownloadOutlined /> 导出</Button>
          <Button @click="handleImport"><UploadOutlined /> 导入</Button>
          <Button type="primary" @click="handleAdd"><PlusOutlined /> 新增记录</Button>
        </Space>
      </div>

      <Table :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" row-key="id" :scroll="{ x: 1200 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'progress'">
            <Progress :percent="record.progress" size="small" :status="record.progress === 100 ? 'success' : 'active'" style="width: 100px" />
          </template>
          <template v-else-if="column.key === 'hours'">
            {{ record.completedHours }}/{{ record.totalHours }}小时
          </template>
          <template v-else-if="column.key === 'score'">
            <span v-if="record.score" :style="{ color: record.score >= 90 ? '#52c41a' : record.score >= 80 ? '#1677ff' : '#faad14', fontWeight: 500 }">
              {{ record.score }}分
            </span>
            <span v-else style="color: #d9d9d9">-</span>
          </template>
          <template v-else-if="column.key === 'status'">
            <Tag :color="getStatusTag(record.status).color">{{ getStatusTag(record.status).text }}</Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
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
        <Form.Item label="教师" name="teacherId">
          <Select v-model:value="formState.teacherId" :options="teacherOptions" placeholder="请选择教师" />
        </Form.Item>
        <Form.Item label="培训模块" name="moduleId">
          <Select v-model:value="formState.moduleId" :options="moduleOptions" placeholder="请选择模块" />
        </Form.Item>
        <Form.Item label="已学习时长(小时)" name="completedHours">
          <InputNumber v-model:value="formState.completedHours" :min="0" style="width: 100%" />
        </Form.Item>
        <Form.Item label="成绩" name="score">
          <InputNumber v-model:value="formState.score" :min="0" :max="100" placeholder="0-100" style="width: 100%" />
        </Form.Item>
        <Form.Item label="状态" name="status">
          <Select v-model:value="formState.status">
            <Select.Option value="pending">未开始</Select.Option>
            <Select.Option value="learning">学习中</Select.Option>
            <Select.Option value="completed">已完成</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.learning-record-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
