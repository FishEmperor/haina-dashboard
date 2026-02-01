<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, Switch, Upload, Progress } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, UploadOutlined, DownloadOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'

const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('新增学校')
const formRef = ref()

// 搜索条件
const searchForm = reactive({
  keyword: '',
  regionId: undefined,
  gradeLevel: undefined,
  status: undefined
})

// 区域选项
const regionOptions = [
  { value: '1', label: '杭州市' },
  { value: '2', label: '宁波市' },
  { value: '3', label: '温州市' }
]

// 学校等级选项
const gradeLevelOptions = [
  { value: 'A', label: 'A级' },
  { value: 'B', label: 'B级' },
  { value: 'C', label: 'C级' },
  { value: 'D', label: 'D级' }
]

// 列表数据
const dataSource = ref([
  { id: '1', code: 'HZ001', name: '杭州市第二中学', shortName: '杭二中', regionId: '1', regionName: '杭州市', type: 'high', gradeLevel: 'A', teacherCount: 156, studentCount: 2400, address: '杭州市西湖区', contact: '张主任', phone: '0571-88888888', status: 1, createdAt: '2023-01-01' },
  { id: '2', code: 'HZ002', name: '学军中学', shortName: '学军', regionId: '1', regionName: '杭州市', type: 'high', gradeLevel: 'A', teacherCount: 142, studentCount: 2200, address: '杭州市西湖区', contact: '李主任', phone: '0571-88888889', status: 1, createdAt: '2023-01-02' },
  { id: '3', code: 'NB001', name: '宁波外国语学校', shortName: '宁外', regionId: '2', regionName: '宁波市', type: 'high', gradeLevel: 'A', teacherCount: 128, studentCount: 1800, address: '宁波市海曙区', contact: '王主任', phone: '0574-88888888', status: 1, createdAt: '2023-01-03' },
  { id: '4', code: 'WZ001', name: '温州中学', shortName: '温中', regionId: '3', regionName: '温州市', type: 'high', gradeLevel: 'B', teacherCount: 115, studentCount: 1600, address: '温州市鹿城区', contact: '陈主任', phone: '0577-88888888', status: 1, createdAt: '2023-01-04' },
  { id: '5', code: 'HZ003', name: '杭州高级中学', shortName: '杭高', regionId: '1', regionName: '杭州市', type: 'high', gradeLevel: 'A', teacherCount: 138, studentCount: 2100, address: '杭州市下城区', contact: '刘主任', phone: '0571-88888890', status: 0, createdAt: '2023-01-05' }
])

const columns = [
  { title: '学校代码', dataIndex: 'code', key: 'code', width: 100 },
  { title: '学校名称', dataIndex: 'name', key: 'name', width: 180 },
  { title: '所属区域', dataIndex: 'regionName', key: 'regionName', width: 100 },
  { title: '等级', key: 'gradeLevel', width: 80 },
  { title: '教师数', dataIndex: 'teacherCount', key: 'teacherCount', width: 80 },
  { title: '学生数', dataIndex: 'studentCount', key: 'studentCount', width: 80 },
  { title: '联系人', dataIndex: 'contact', key: 'contact', width: 100 },
  { title: '状态', key: 'status', width: 100 },
  { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt', width: 120 },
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
  code: '',
  name: '',
  shortName: '',
  regionId: undefined,
  type: 'high',
  gradeLevel: 'B',
  address: '',
  contact: '',
  phone: '',
  status: 1
})

const formRules = {
  code: [{ required: true, message: '请输入学校代码' }],
  name: [{ required: true, message: '请输入学校名称' }],
  regionId: [{ required: true, message: '请选择所属区域' }]
}

function getGradeLevelTag(level: string) {
  const colors: Record<string, string> = { A: 'green', B: 'blue', C: 'orange', D: 'red' }
  return { color: colors[level] || 'default', text: level + '级' }
}

function handleSearch() {
  loadData()
}

function handleReset() {
  Object.assign(searchForm, { keyword: '', regionId: undefined, gradeLevel: undefined, status: undefined })
  loadData()
}

function handleAdd() {
  modalTitle.value = '新增学校'
  Object.assign(formState, {
    id: '', code: '', name: '', shortName: '', regionId: undefined,
    type: 'high', gradeLevel: 'B', address: '', contact: '', phone: '', status: 1
  })
  modalVisible.value = true
}

function handleEdit(record: any) {
  modalTitle.value = '编辑学校'
  Object.assign(formState, record)
  modalVisible.value = true
}

function handleDelete(id: string) {
  dataSource.value = dataSource.value.filter(item => item.id !== id)
  message.success('删除成功')
}

function handleStatusChange(record: any) {
  record.status = record.status === 1 ? 0 : 1
  message.success('状态更新成功')
}

function handleExport() {
  message.success('导出中...')
}

function handleImport() {
  message.info('请选择导入文件')
}

async function handleSubmit() {
  try {
    await formRef.value.validate()
    const region = regionOptions.find(r => r.value === formState.regionId)
    if (formState.id) {
      const index = dataSource.value.findIndex(item => item.id === formState.id)
      if (index > -1) {
        dataSource.value[index] = { ...dataSource.value[index], ...formState, regionName: region?.label }
      }
      message.success('更新成功')
    } else {
      dataSource.value.push({
        ...formState,
        id: String(Date.now()),
        regionName: region?.label,
        teacherCount: 0,
        studentCount: 0,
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
  <div class="school-manage-page">
    <BaseCard>
      <!-- 搜索栏 -->
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="学校名称/代码" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.regionId" :options="regionOptions" placeholder="所属区域" style="width: 120px" allow-clear />
          <Select v-model:value="searchForm.gradeLevel" :options="gradeLevelOptions" placeholder="学校等级" style="width: 120px" allow-clear />
          <Select v-model:value="searchForm.status" placeholder="状态" style="width: 100px" allow-clear>
            <Select.Option :value="1">启用</Select.Option>
            <Select.Option :value="0">禁用</Select.Option>
          </Select>
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Space>
          <Button @click="handleExport"><DownloadOutlined /> 导出</Button>
          <Button @click="handleImport"><UploadOutlined /> 导入</Button>
          <Button type="primary" @click="handleAdd"><PlusOutlined /> 新增学校</Button>
        </Space>
      </div>

      <!-- 数据表格 -->
      <Table
        :columns="columns"
        :data-source="dataSource"
        :loading="loading"
        :pagination="pagination"
        row-key="id"
        :scroll="{ x: 1200 }"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'gradeLevel'">
            <Tag :color="getGradeLevelTag(record.gradeLevel).color">
              {{ getGradeLevelTag(record.gradeLevel).text }}
            </Tag>
          </template>
          <template v-else-if="column.key === 'status'">
            <Switch
              :checked="record.status === 1"
              checked-children="启用"
              un-checked-children="禁用"
              @change="handleStatusChange(record)"
            />
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <Button type="link" size="small" @click="handleEdit(record)">
                <EditOutlined /> 编辑
              </Button>
              <Popconfirm title="确定要删除该学校吗？" @confirm="handleDelete(record.id)">
                <Button type="link" size="small" danger><DeleteOutlined /> 删除</Button>
              </Popconfirm>
            </Space>
          </template>
        </template>
      </Table>
    </BaseCard>

    <!-- 编辑弹窗 -->
    <Modal v-model:open="modalVisible" :title="modalTitle" width="600px" @ok="handleSubmit">
      <Form ref="formRef" :model="formState" :rules="formRules" layout="vertical" style="margin-top: 16px">
        <Form.Item label="学校代码" name="code">
          <Input v-model:value="formState.code" placeholder="请输入学校代码" />
        </Form.Item>
        <Form.Item label="学校名称" name="name">
          <Input v-model:value="formState.name" placeholder="请输入学校名称" />
        </Form.Item>
        <Form.Item label="简称" name="shortName">
          <Input v-model:value="formState.shortName" placeholder="请输入简称" />
        </Form.Item>
        <Form.Item label="所属区域" name="regionId">
          <Select v-model:value="formState.regionId" :options="regionOptions" placeholder="请选择区域" />
        </Form.Item>
        <Form.Item label="学校等级" name="gradeLevel">
          <Select v-model:value="formState.gradeLevel" :options="gradeLevelOptions" />
        </Form.Item>
        <Form.Item label="地址" name="address">
          <Input v-model:value="formState.address" placeholder="请输入地址" />
        </Form.Item>
        <Form.Item label="联系人" name="contact">
          <Input v-model:value="formState.contact" placeholder="请输入联系人" />
        </Form.Item>
        <Form.Item label="联系电话" name="phone">
          <Input v-model:value="formState.phone" placeholder="请输入联系电话" />
        </Form.Item>
        <Form.Item label="状态" name="status">
          <Select v-model:value="formState.status">
            <Select.Option :value="1">启用</Select.Option>
            <Select.Option :value="0">禁用</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.school-manage-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
