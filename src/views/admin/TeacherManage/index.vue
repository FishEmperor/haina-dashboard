<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, Avatar, Upload } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, UserOutlined, UploadOutlined, DownloadOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'

const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('新增教师')
const formRef = ref()

// 搜索条件
const searchForm = reactive({
  keyword: '',
  schoolId: undefined,
  subject: undefined,
  status: undefined
})

// 选项
const schoolOptions = [
  { value: '1', label: '杭州市第二中学' },
  { value: '2', label: '学军中学' },
  { value: '3', label: '宁波外国语学校' }
]

const subjectOptions = [
  { value: 'chinese', label: '语文' },
  { value: 'math', label: '数学' },
  { value: 'english', label: '英语' },
  { value: 'physics', label: '物理' },
  { value: 'chemistry', label: '化学' },
  { value: 'biology', label: '生物' }
]

// 列表数据
const dataSource = ref([
  { id: '1', name: '张明华', gender: 'male', phone: '138****5678', email: 'zmh@hz2z.edu.cn', schoolId: '1', schoolName: '杭州市第二中学', subject: 'chinese', subjectName: '语文', title: '高级教师', teachingYears: 15, completedModules: 12, totalHours: 168, status: 1, createdAt: '2023-01-01' },
  { id: '2', name: '李晓红', gender: 'female', phone: '139****6789', email: 'lxh@hz2z.edu.cn', schoolId: '1', schoolName: '杭州市第二中学', subject: 'math', subjectName: '数学', title: '一级教师', teachingYears: 10, completedModules: 10, totalHours: 142, status: 1, createdAt: '2023-01-02' },
  { id: '3', name: '王建军', gender: 'male', phone: '137****7890', email: 'wjj@xjzx.edu.cn', schoolId: '2', schoolName: '学军中学', subject: 'english', subjectName: '英语', title: '高级教师', teachingYears: 18, completedModules: 15, totalHours: 185, status: 1, createdAt: '2023-01-03' },
  { id: '4', name: '陈思远', gender: 'male', phone: '136****8901', email: 'csy@nbwgy.edu.cn', schoolId: '3', schoolName: '宁波外国语学校', subject: 'physics', subjectName: '物理', title: '二级教师', teachingYears: 5, completedModules: 6, totalHours: 78, status: 1, createdAt: '2023-01-04' },
  { id: '5', name: '刘婷婷', gender: 'female', phone: '135****9012', email: 'ltt@hz2z.edu.cn', schoolId: '1', schoolName: '杭州市第二中学', subject: 'chemistry', subjectName: '化学', title: '一级教师', teachingYears: 8, completedModules: 8, totalHours: 95, status: 0, createdAt: '2023-01-05' }
])

const columns = [
  { title: '教师', key: 'name', width: 180 },
  { title: '所属学校', dataIndex: 'schoolName', key: 'schoolName', width: 150 },
  { title: '学科', dataIndex: 'subjectName', key: 'subjectName', width: 80 },
  { title: '职称', dataIndex: 'title', key: 'title', width: 100 },
  { title: '教龄', key: 'teachingYears', width: 80 },
  { title: '完成模块', dataIndex: 'completedModules', key: 'completedModules', width: 100 },
  { title: '学习时长', key: 'totalHours', width: 100 },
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

// 表单数据
const formState = reactive({
  id: '',
  name: '',
  gender: 'male',
  phone: '',
  email: '',
  schoolId: undefined,
  subject: undefined,
  title: '',
  teachingYears: 1,
  status: 1
})

const formRules = {
  name: [{ required: true, message: '请输入教师姓名' }],
  schoolId: [{ required: true, message: '请选择所属学校' }],
  subject: [{ required: true, message: '请选择学科' }]
}

function handleSearch() {
  loadData()
}

function handleReset() {
  Object.assign(searchForm, { keyword: '', schoolId: undefined, subject: undefined, status: undefined })
  loadData()
}

function handleAdd() {
  modalTitle.value = '新增教师'
  Object.assign(formState, {
    id: '', name: '', gender: 'male', phone: '', email: '',
    schoolId: undefined, subject: undefined, title: '', teachingYears: 1, status: 1
  })
  modalVisible.value = true
}

function handleEdit(record: any) {
  modalTitle.value = '编辑教师'
  Object.assign(formState, record)
  modalVisible.value = true
}

function handleDelete(id: string) {
  dataSource.value = dataSource.value.filter(item => item.id !== id)
  message.success('删除成功')
}

async function handleSubmit() {
  try {
    await formRef.value.validate()
    const school = schoolOptions.find(s => s.value === formState.schoolId)
    const subject = subjectOptions.find(s => s.value === formState.subject)
    if (formState.id) {
      const index = dataSource.value.findIndex(item => item.id === formState.id)
      if (index > -1) {
        dataSource.value[index] = { ...dataSource.value[index], ...formState, schoolName: school?.label, subjectName: subject?.label }
      }
      message.success('更新成功')
    } else {
      dataSource.value.push({
        ...formState,
        id: String(Date.now()),
        schoolName: school?.label,
        subjectName: subject?.label,
        completedModules: 0,
        totalHours: 0,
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
  <div class="teacher-manage-page">
    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="教师姓名/手机号" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.schoolId" :options="schoolOptions" placeholder="所属学校" style="width: 160px" allow-clear />
          <Select v-model:value="searchForm.subject" :options="subjectOptions" placeholder="学科" style="width: 100px" allow-clear />
          <Select v-model:value="searchForm.status" placeholder="状态" style="width: 100px" allow-clear>
            <Select.Option :value="1">启用</Select.Option>
            <Select.Option :value="0">禁用</Select.Option>
          </Select>
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Space>
          <Button><DownloadOutlined /> 导出</Button>
          <Button><UploadOutlined /> 导入</Button>
          <Button type="primary" @click="handleAdd"><PlusOutlined /> 新增教师</Button>
        </Space>
      </div>

      <Table :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" row-key="id" :scroll="{ x: 1100 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'name'">
            <div style="display: flex; align-items: center; gap: 8px">
              <Avatar :size="32"><template #icon><UserOutlined /></template></Avatar>
              <div>
                <div style="font-weight: 500">{{ record.name }}</div>
                <div style="font-size: 12px; color: #8c8c8c">{{ record.phone }}</div>
              </div>
            </div>
          </template>
          <template v-else-if="column.key === 'teachingYears'">
            {{ record.teachingYears }}年
          </template>
          <template v-else-if="column.key === 'totalHours'">
            {{ record.totalHours }}小时
          </template>
          <template v-else-if="column.key === 'status'">
            <Tag :color="record.status === 1 ? 'green' : 'red'">
              {{ record.status === 1 ? '在职' : '离职' }}
            </Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <Button type="link" size="small" @click="handleEdit(record)"><EditOutlined /> 编辑</Button>
              <Popconfirm title="确定要删除该教师吗？" @confirm="handleDelete(record.id)">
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
          <Input v-model:value="formState.name" placeholder="请输入教师姓名" />
        </Form.Item>
        <Form.Item label="性别" name="gender">
          <Select v-model:value="formState.gender">
            <Select.Option value="male">男</Select.Option>
            <Select.Option value="female">女</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item label="手机号" name="phone">
          <Input v-model:value="formState.phone" placeholder="请输入手机号" />
        </Form.Item>
        <Form.Item label="邮箱" name="email">
          <Input v-model:value="formState.email" placeholder="请输入邮箱" />
        </Form.Item>
        <Form.Item label="所属学校" name="schoolId">
          <Select v-model:value="formState.schoolId" :options="schoolOptions" placeholder="请选择学校" />
        </Form.Item>
        <Form.Item label="学科" name="subject">
          <Select v-model:value="formState.subject" :options="subjectOptions" placeholder="请选择学科" />
        </Form.Item>
        <Form.Item label="职称" name="title">
          <Input v-model:value="formState.title" placeholder="请输入职称" />
        </Form.Item>
        <Form.Item label="教龄(年)" name="teachingYears">
          <Input v-model:value="formState.teachingYears" type="number" />
        </Form.Item>
        <Form.Item label="状态" name="status">
          <Select v-model:value="formState.status">
            <Select.Option :value="1">在职</Select.Option>
            <Select.Option :value="0">离职</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.teacher-manage-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
