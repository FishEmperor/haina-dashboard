<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, DatePicker, TimePicker, InputNumber, Badge } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, CalendarOutlined, DownloadOutlined, UploadOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'
import dayjs from 'dayjs'

const { RangePicker } = DatePicker
const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('新增培训')
const formRef = ref()

const searchForm = reactive({
  keyword: '',
  schoolId: undefined,
  status: undefined,
  dateRange: []
})

const schoolOptions = [
  { value: '1', label: '杭州市第二中学' },
  { value: '2', label: '学军中学' },
  { value: '3', label: '宁波外国语学校' }
]

const moduleOptions = [
  { value: '1', label: '新课标深度解读' },
  { value: '2', label: '教学设计方法论' },
  { value: '3', label: '课堂管理技巧' }
]

const expertOptions = [
  { value: '1', label: '张教授' },
  { value: '2', label: '李研究员' },
  { value: '3', label: '王讲师' }
]

const dataSource = ref([
  { id: '1', date: '2024-01-20', startTime: '09:00', endTime: '12:00', moduleName: '新课标深度解读', schoolName: '杭州市第二中学', expertName: '张教授', location: '报告厅', capacity: 50, enrolled: 45, status: 'pending', createdAt: '2024-01-10' },
  { id: '2', date: '2024-01-18', startTime: '14:00', endTime: '17:00', moduleName: '教学设计方法论', schoolName: '学军中学', expertName: '李研究员', location: '多功能厅', capacity: 40, enrolled: 38, status: 'ongoing', createdAt: '2024-01-08' },
  { id: '3', date: '2024-01-15', startTime: '09:00', endTime: '12:00', moduleName: '课堂管理技巧', schoolName: '宁波外国语学校', expertName: '王讲师', location: '会议室A', capacity: 30, enrolled: 28, status: 'completed', createdAt: '2024-01-05' },
  { id: '4', date: '2024-01-22', startTime: '14:00', endTime: '17:00', moduleName: '新课标深度解读', schoolName: '温州中学', expertName: '张教授', location: '阶梯教室', capacity: 60, enrolled: 52, status: 'pending', createdAt: '2024-01-12' },
  { id: '5', date: '2024-01-12', startTime: '19:00', endTime: '21:00', moduleName: '在线研讨会', schoolName: '线上', expertName: '陈博士', location: '腾讯会议', capacity: 200, enrolled: 156, status: 'completed', createdAt: '2024-01-02' }
])

const columns = [
  { title: '培训日期', dataIndex: 'date', key: 'date', width: 110 },
  { title: '时间', key: 'time', width: 120 },
  { title: '培训模块', dataIndex: 'moduleName', key: 'moduleName', width: 150 },
  { title: '学校', dataIndex: 'schoolName', key: 'schoolName', width: 150 },
  { title: '专家', dataIndex: 'expertName', key: 'expertName', width: 100 },
  { title: '地点', dataIndex: 'location', key: 'location', width: 120 },
  { title: '报名', key: 'enrollment', width: 100 },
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
  date: undefined,
  startTime: undefined,
  endTime: undefined,
  moduleId: undefined,
  schoolId: undefined,
  expertId: undefined,
  location: '',
  capacity: 50,
  status: 'pending'
})

const formRules = {
  date: [{ required: true, message: '请选择培训日期' }],
  startTime: [{ required: true, message: '请选择开始时间' }],
  endTime: [{ required: true, message: '请选择结束时间' }],
  moduleId: [{ required: true, message: '请选择培训模块' }],
  schoolId: [{ required: true, message: '请选择学校' }],
  expertId: [{ required: true, message: '请选择专家' }]
}

function getStatusTag(status: string) {
  const config: Record<string, { color: string; text: string }> = {
    pending: { color: 'orange', text: '待开始' },
    ongoing: { color: 'blue', text: '进行中' },
    completed: { color: 'green', text: '已完成' },
    cancelled: { color: 'red', text: '已取消' }
  }
  return config[status] || { color: 'default', text: status }
}

function handleSearch() {
  loadData()
}

function handleReset() {
  Object.assign(searchForm, { keyword: '', schoolId: undefined, status: undefined, dateRange: [] })
  loadData()
}

function handleAdd() {
  modalTitle.value = '新增培训'
  Object.assign(formState, {
    id: '', date: undefined, startTime: undefined, endTime: undefined,
    moduleId: undefined, schoolId: undefined, expertId: undefined, location: '', capacity: 50, status: 'pending'
  })
  modalVisible.value = true
}

function handleEdit(record: any) {
  modalTitle.value = '编辑培训'
  Object.assign(formState, {
    ...record,
    date: dayjs(record.date),
    startTime: dayjs(record.startTime, 'HH:mm'),
    endTime: dayjs(record.endTime, 'HH:mm')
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
    const module = moduleOptions.find(m => m.value === formState.moduleId)
    const school = schoolOptions.find(s => s.value === formState.schoolId)
    const expert = expertOptions.find(e => e.value === formState.expertId)

    const data = {
      ...formState,
      date: formState.date?.format('YYYY-MM-DD'),
      startTime: formState.startTime?.format('HH:mm'),
      endTime: formState.endTime?.format('HH:mm'),
      moduleName: module?.label,
      schoolName: school?.label,
      expertName: expert?.label,
      enrolled: 0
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
  <div class="schedule-manage-page">
    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="培训模块/专家" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.schoolId" :options="schoolOptions" placeholder="学校" style="width: 160px" allow-clear />
          <Select v-model:value="searchForm.status" placeholder="状态" style="width: 120px" allow-clear>
            <Select.Option value="pending">待开始</Select.Option>
            <Select.Option value="ongoing">进行中</Select.Option>
            <Select.Option value="completed">已完成</Select.Option>
          </Select>
          <RangePicker v-model:value="searchForm.dateRange" />
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Space>
          <Button @click="handleExport"><DownloadOutlined /> 导出</Button>
          <Button @click="handleImport"><UploadOutlined /> 导入</Button>
          <Button type="primary" @click="handleAdd"><PlusOutlined /> 新增培训</Button>
        </Space>
      </div>

      <Table :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" row-key="id" :scroll="{ x: 1200 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'time'">
            {{ record.startTime }} - {{ record.endTime }}
          </template>
          <template v-else-if="column.key === 'enrollment'">
            <Badge :count="record.enrolled" :number-style="{ backgroundColor: record.enrolled >= record.capacity ? '#ff4d4f' : '#52c41a' }">
              <span>{{ record.enrolled }}/{{ record.capacity }}</span>
            </Badge>
          </template>
          <template v-else-if="column.key === 'status'">
            <Tag :color="getStatusTag(record.status).color">{{ getStatusTag(record.status).text }}</Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <Button type="link" size="small" @click="handleEdit(record)"><EditOutlined /> 编辑</Button>
              <Popconfirm title="确定要删除该培训吗？" @confirm="handleDelete(record.id)">
                <Button type="link" size="small" danger><DeleteOutlined /> 删除</Button>
              </Popconfirm>
            </Space>
          </template>
        </template>
      </Table>
    </BaseCard>

    <Modal v-model:open="modalVisible" :title="modalTitle" width="600px" @ok="handleSubmit">
      <Form ref="formRef" :model="formState" :rules="formRules" layout="vertical" style="margin-top: 16px">
        <Form.Item label="培训日期" name="date">
          <DatePicker v-model:value="formState.date" style="width: 100%" />
        </Form.Item>
        <Space style="width: 100%">
          <Form.Item label="开始时间" name="startTime" style="flex: 1">
            <TimePicker v-model:value="formState.startTime" format="HH:mm" style="width: 100%" />
          </Form.Item>
          <Form.Item label="结束时间" name="endTime" style="flex: 1">
            <TimePicker v-model:value="formState.endTime" format="HH:mm" style="width: 100%" />
          </Form.Item>
        </Space>
        <Form.Item label="培训模块" name="moduleId">
          <Select v-model:value="formState.moduleId" :options="moduleOptions" placeholder="请选择模块" />
        </Form.Item>
        <Form.Item label="学校" name="schoolId">
          <Select v-model:value="formState.schoolId" :options="schoolOptions" placeholder="请选择学校" />
        </Form.Item>
        <Form.Item label="专家" name="expertId">
          <Select v-model:value="formState.expertId" :options="expertOptions" placeholder="请选择专家" />
        </Form.Item>
        <Form.Item label="培训地点" name="location">
          <Input v-model:value="formState.location" placeholder="请输入培训地点" />
        </Form.Item>
        <Form.Item label="容纳人数" name="capacity">
          <InputNumber v-model:value="formState.capacity" :min="1" style="width: 100%" />
        </Form.Item>
        <Form.Item label="状态" name="status">
          <Select v-model:value="formState.status">
            <Select.Option value="pending">待开始</Select.Option>
            <Select.Option value="ongoing">进行中</Select.Option>
            <Select.Option value="completed">已完成</Select.Option>
            <Select.Option value="cancelled">已取消</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.schedule-manage-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
