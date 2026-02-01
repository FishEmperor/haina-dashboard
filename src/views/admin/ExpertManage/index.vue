<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, Avatar, Rate, InputNumber } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, UserOutlined, StarOutlined, DownloadOutlined, UploadOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'

const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('新增专家')
const formRef = ref()

const searchForm = reactive({
  keyword: '',
  level: undefined,
  subject: undefined,
  status: undefined
})

const levelOptions = [
  { value: 'senior', label: '高级专家' },
  { value: 'middle', label: '中级专家' },
  { value: 'junior', label: '初级专家' }
]

const subjectOptions = [
  { value: 'chinese', label: '语文' },
  { value: 'math', label: '数学' },
  { value: 'english', label: '英语' },
  { value: 'physics', label: '物理' },
  { value: 'chemistry', label: '化学' },
  { value: 'general', label: '通用' }
]

const dataSource = ref([
  { id: '1', name: '张教授', phone: '138****1234', email: 'zjs@edu.cn', level: 'senior', levelName: '高级专家', subject: 'chinese', subjectName: '语文', title: '教授', organization: '浙江大学', hourlyRate: 800, totalHours: 156, rating: 4.9, status: 'available', createdAt: '2023-01-01' },
  { id: '2', name: '李研究员', phone: '139****2345', email: 'lyy@edu.cn', level: 'senior', levelName: '高级专家', subject: 'math', subjectName: '数学', title: '研究员', organization: '浙江师范大学', hourlyRate: 750, totalHours: 142, rating: 4.8, status: 'busy', createdAt: '2023-01-02' },
  { id: '3', name: '王讲师', phone: '137****3456', email: 'wjs@edu.cn', level: 'middle', levelName: '中级专家', subject: 'english', subjectName: '英语', title: '讲师', organization: '杭州师范大学', hourlyRate: 500, totalHours: 128, rating: 4.7, status: 'available', createdAt: '2023-01-03' },
  { id: '4', name: '陈博士', phone: '136****4567', email: 'cbs@edu.cn', level: 'senior', levelName: '高级专家', subject: 'physics', subjectName: '物理', title: '博士', organization: '中科院', hourlyRate: 850, totalHours: 115, rating: 4.6, status: 'busy', createdAt: '2023-01-04' },
  { id: '5', name: '刘老师', phone: '135****5678', email: 'lls@edu.cn', level: 'junior', levelName: '初级专家', subject: 'chemistry', subjectName: '化学', title: '教师', organization: '杭州二中', hourlyRate: 300, totalHours: 98, rating: 4.5, status: 'available', createdAt: '2023-01-05' }
])

const columns = [
  { title: '专家', key: 'name', width: 200 },
  { title: '级别', key: 'level', width: 100 },
  { title: '学科', dataIndex: 'subjectName', key: 'subjectName', width: 80 },
  { title: '所属机构', dataIndex: 'organization', key: 'organization', width: 150 },
  { title: '课时费', key: 'hourlyRate', width: 100 },
  { title: '累计课时', key: 'totalHours', width: 100 },
  { title: '评分', key: 'rating', width: 120 },
  { title: '状态', key: 'status', width: 80 },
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
  phone: '',
  email: '',
  level: undefined,
  subject: undefined,
  title: '',
  organization: '',
  hourlyRate: 500,
  status: 'available'
})

const formRules = {
  name: [{ required: true, message: '请输入专家姓名' }],
  level: [{ required: true, message: '请选择专家级别' }],
  subject: [{ required: true, message: '请选择学科' }]
}

function getLevelTag(level: string) {
  const config: Record<string, { color: string; text: string }> = {
    senior: { color: 'purple', text: '高级' },
    middle: { color: 'blue', text: '中级' },
    junior: { color: 'green', text: '初级' }
  }
  return config[level] || { color: 'default', text: level }
}

function getStatusTag(status: string) {
  const config: Record<string, { color: string; text: string }> = {
    available: { color: 'green', text: '可约' },
    busy: { color: 'red', text: '忙碌' },
    inactive: { color: 'default', text: '停用' }
  }
  return config[status] || { color: 'default', text: status }
}

function handleSearch() {
  loadData()
}

function handleReset() {
  Object.assign(searchForm, { keyword: '', level: undefined, subject: undefined, status: undefined })
  loadData()
}

function handleAdd() {
  modalTitle.value = '新增专家'
  Object.assign(formState, {
    id: '', name: '', phone: '', email: '',
    level: undefined, subject: undefined, title: '', organization: '', hourlyRate: 500, status: 'available'
  })
  modalVisible.value = true
}

function handleEdit(record: any) {
  modalTitle.value = '编辑专家'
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
    const level = levelOptions.find(l => l.value === formState.level)
    const subject = subjectOptions.find(s => s.value === formState.subject)
    if (formState.id) {
      const index = dataSource.value.findIndex(item => item.id === formState.id)
      if (index > -1) {
        dataSource.value[index] = { ...dataSource.value[index], ...formState, levelName: level?.label, subjectName: subject?.label }
      }
      message.success('更新成功')
    } else {
      dataSource.value.push({
        ...formState,
        id: String(Date.now()),
        levelName: level?.label,
        subjectName: subject?.label,
        totalHours: 0,
        rating: 5.0,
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
  <div class="expert-manage-page">
    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="专家姓名/手机号" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.level" :options="levelOptions" placeholder="专家级别" style="width: 120px" allow-clear />
          <Select v-model:value="searchForm.subject" :options="subjectOptions" placeholder="学科" style="width: 100px" allow-clear />
          <Select v-model:value="searchForm.status" placeholder="状态" style="width: 100px" allow-clear>
            <Select.Option value="available">可约</Select.Option>
            <Select.Option value="busy">忙碌</Select.Option>
          </Select>
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Space>
          <Button @click="handleExport"><DownloadOutlined /> 导出</Button>
          <Button @click="handleImport"><UploadOutlined /> 导入</Button>
          <Button type="primary" @click="handleAdd"><PlusOutlined /> 新增专家</Button>
        </Space>
      </div>

      <Table :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" row-key="id" :scroll="{ x: 1100 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'name'">
            <div style="display: flex; align-items: center; gap: 8px">
              <Avatar :size="32"><template #icon><UserOutlined /></template></Avatar>
              <div>
                <div style="font-weight: 500">{{ record.name }}</div>
                <div style="font-size: 12px; color: #8c8c8c">{{ record.title }}</div>
              </div>
            </div>
          </template>
          <template v-else-if="column.key === 'level'">
            <Tag :color="getLevelTag(record.level).color">{{ getLevelTag(record.level).text }}</Tag>
          </template>
          <template v-else-if="column.key === 'hourlyRate'">
            ¥{{ record.hourlyRate }}/时
          </template>
          <template v-else-if="column.key === 'totalHours'">
            {{ record.totalHours }}课时
          </template>
          <template v-else-if="column.key === 'rating'">
            <Rate :value="record.rating" disabled allow-half :style="{ fontSize: '12px' }" />
            <span style="margin-left: 4px">{{ record.rating }}</span>
          </template>
          <template v-else-if="column.key === 'status'">
            <Tag :color="getStatusTag(record.status).color">{{ getStatusTag(record.status).text }}</Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <Button type="link" size="small" @click="handleEdit(record)"><EditOutlined /> 编辑</Button>
              <Popconfirm title="确定要删除该专家吗？" @confirm="handleDelete(record.id)">
                <Button type="link" size="small" danger><DeleteOutlined /> 删除</Button>
              </Popconfirm>
            </Space>
          </template>
        </template>
      </Table>
    </BaseCard>

    <Modal v-model:open="modalVisible" :title="modalTitle" width="600px" @ok="handleSubmit">
      <Form ref="formRef" :model="formState" :rules="formRules" layout="vertical" style="margin-top: 16px">
        <Form.Item label="姓名" name="name">
          <Input v-model:value="formState.name" placeholder="请输入专家姓名" />
        </Form.Item>
        <Form.Item label="手机号" name="phone">
          <Input v-model:value="formState.phone" placeholder="请输入手机号" />
        </Form.Item>
        <Form.Item label="邮箱" name="email">
          <Input v-model:value="formState.email" placeholder="请输入邮箱" />
        </Form.Item>
        <Form.Item label="专家级别" name="level">
          <Select v-model:value="formState.level" :options="levelOptions" placeholder="请选择级别" />
        </Form.Item>
        <Form.Item label="学科" name="subject">
          <Select v-model:value="formState.subject" :options="subjectOptions" placeholder="请选择学科" />
        </Form.Item>
        <Form.Item label="职称" name="title">
          <Input v-model:value="formState.title" placeholder="请输入职称" />
        </Form.Item>
        <Form.Item label="所属机构" name="organization">
          <Input v-model:value="formState.organization" placeholder="请输入所属机构" />
        </Form.Item>
        <Form.Item label="课时费(元/时)" name="hourlyRate">
          <InputNumber v-model:value="formState.hourlyRate" :min="0" style="width: 100%" />
        </Form.Item>
        <Form.Item label="状态" name="status">
          <Select v-model:value="formState.status">
            <Select.Option value="available">可约</Select.Option>
            <Select.Option value="busy">忙碌</Select.Option>
            <Select.Option value="inactive">停用</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.expert-manage-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
