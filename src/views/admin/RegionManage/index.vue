<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, Switch } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, ReloadOutlined, DownloadOutlined, UploadOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'

const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('新增区域')
const formRef = ref()

// 搜索条件
const searchForm = reactive({
  keyword: '',
  status: undefined
})

// 列表数据
const dataSource = ref([
  { id: '1', code: 'HZ', name: '杭州市', shortName: '杭州', level: 'city', parentId: null, sort: 1, status: 1, schoolCount: 45, createdAt: '2023-01-01' },
  { id: '2', code: 'NB', name: '宁波市', shortName: '宁波', level: 'city', parentId: null, sort: 2, status: 1, schoolCount: 38, createdAt: '2023-01-01' },
  { id: '3', code: 'WZ', name: '温州市', shortName: '温州', level: 'city', parentId: null, sort: 3, status: 1, schoolCount: 32, createdAt: '2023-01-01' },
  { id: '4', code: 'SX', name: '绍兴市', shortName: '绍兴', level: 'city', parentId: null, sort: 4, status: 1, schoolCount: 28, createdAt: '2023-01-01' },
  { id: '5', code: 'JX', name: '嘉兴市', shortName: '嘉兴', level: 'city', parentId: null, sort: 5, status: 0, schoolCount: 25, createdAt: '2023-01-01' }
])

const columns = [
  { title: '区域代码', dataIndex: 'code', key: 'code', width: 100 },
  { title: '区域名称', dataIndex: 'name', key: 'name', width: 150 },
  { title: '简称', dataIndex: 'shortName', key: 'shortName', width: 80 },
  { title: '级别', key: 'level', width: 80 },
  { title: '学校数量', dataIndex: 'schoolCount', key: 'schoolCount', width: 100 },
  { title: '排序', dataIndex: 'sort', key: 'sort', width: 80 },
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
  level: 'city',
  parentId: undefined,
  sort: 1,
  status: 1
})

const formRules = {
  code: [{ required: true, message: '请输入区域代码' }],
  name: [{ required: true, message: '请输入区域名称' }],
  level: [{ required: true, message: '请选择级别' }]
}

const levelOptions = [
  { value: 'province', label: '省级' },
  { value: 'city', label: '市级' },
  { value: 'district', label: '区县级' }
]

function getLevelText(level: string) {
  return levelOptions.find(l => l.value === level)?.label || level
}

function handleSearch() {
  loadData()
}

function handleReset() {
  searchForm.keyword = ''
  searchForm.status = undefined
  loadData()
}

function handleAdd() {
  modalTitle.value = '新增区域'
  Object.assign(formState, {
    id: '',
    code: '',
    name: '',
    shortName: '',
    level: 'city',
    parentId: undefined,
    sort: dataSource.value.length + 1,
    status: 1
  })
  modalVisible.value = true
}

function handleEdit(record: any) {
  modalTitle.value = '编辑区域'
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
  message.success('导出功能开发中')
}

function handleImport() {
  message.success('导入功能开发中')
}

async function handleSubmit() {
  try {
    await formRef.value.validate()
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
        schoolCount: 0,
        createdAt: new Date().toISOString().split('T')[0]
      })
      message.success('新增成功')
    }
    modalVisible.value = false
  } catch (error) {
    // validation failed
  }
}

function handleTableChange(pag: any) {
  pagination.current = pag.current
  pagination.pageSize = pag.pageSize
  loadData()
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
  <div class="region-manage-page">
    <BaseCard>
      <!-- 搜索栏 -->
      <div class="search-bar">
        <Space>
          <Input
            v-model:value="searchForm.keyword"
            placeholder="区域名称/代码"
            style="width: 200px"
            allow-clear
          >
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select
            v-model:value="searchForm.status"
            placeholder="状态"
            style="width: 120px"
            allow-clear
          >
            <Select.Option :value="1">启用</Select.Option>
            <Select.Option :value="0">禁用</Select.Option>
          </Select>
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Space>
          <Button @click="handleExport">
            <DownloadOutlined /> 导出
          </Button>
          <Button @click="handleImport">
            <UploadOutlined /> 导入
          </Button>
          <Button type="primary" @click="handleAdd">
            <PlusOutlined /> 新增区域
          </Button>
        </Space>
      </div>

      <!-- 数据表格 -->
      <Table
        :columns="columns"
        :data-source="dataSource"
        :loading="loading"
        :pagination="pagination"
        row-key="id"
        @change="handleTableChange"
        :scroll="{ x: 1000 }"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'level'">
            <Tag>{{ getLevelText(record.level) }}</Tag>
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
              <Popconfirm
                title="确定要删除该区域吗？"
                @confirm="handleDelete(record.id)"
              >
                <Button type="link" size="small" danger>
                  <DeleteOutlined /> 删除
                </Button>
              </Popconfirm>
            </Space>
          </template>
        </template>
      </Table>
    </BaseCard>

    <!-- 编辑弹窗 -->
    <Modal
      v-model:open="modalVisible"
      :title="modalTitle"
      width="500px"
      @ok="handleSubmit"
    >
      <Form
        ref="formRef"
        :model="formState"
        :rules="formRules"
        layout="vertical"
        style="margin-top: 16px"
      >
        <Form.Item label="区域代码" name="code">
          <Input v-model:value="formState.code" placeholder="请输入区域代码" />
        </Form.Item>
        <Form.Item label="区域名称" name="name">
          <Input v-model:value="formState.name" placeholder="请输入区域名称" />
        </Form.Item>
        <Form.Item label="简称" name="shortName">
          <Input v-model:value="formState.shortName" placeholder="请输入简称" />
        </Form.Item>
        <Form.Item label="级别" name="level">
          <Select v-model:value="formState.level" :options="levelOptions" />
        </Form.Item>
        <Form.Item label="排序" name="sort">
          <Input v-model:value="formState.sort" type="number" placeholder="请输入排序号" />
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
.region-manage-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
  }
}
</style>
