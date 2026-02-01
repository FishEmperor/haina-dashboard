<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Tag, Modal, Form, message, Popconfirm, Space, Tree, Checkbox, Card } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, SettingOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'

const loading = ref(false)
const modalVisible = ref(false)
const permissionVisible = ref(false)
const modalTitle = ref('新增角色')
const formRef = ref()

const searchForm = reactive({
  keyword: ''
})

const dataSource = ref([
  { id: '1', code: 'admin', name: '系统管理员', description: '拥有系统所有权限', userCount: 2, status: 1, createdAt: '2023-01-01' },
  { id: '2', code: 'general_manager', name: '总经理', description: '查看所有数据和报表', userCount: 1, status: 1, createdAt: '2023-01-01' },
  { id: '3', code: 'project_manager', name: '项目经理', description: '管理项目和培训安排', userCount: 5, status: 1, createdAt: '2023-01-01' },
  { id: '4', code: 'region_manager', name: '区域负责人', description: '管理所辖区域数据', userCount: 8, status: 1, createdAt: '2023-01-01' },
  { id: '5', code: 'school_admin', name: '学校负责人', description: '管理本校培训数据', userCount: 45, status: 1, createdAt: '2023-01-01' },
  { id: '6', code: 'teacher', name: '教师', description: '查看个人学习数据', userCount: 156, status: 1, createdAt: '2023-01-01' }
])

const currentRole = ref<any>(null)

const columns = [
  { title: '角色编码', dataIndex: 'code', key: 'code', width: 150 },
  { title: '角色名称', dataIndex: 'name', key: 'name', width: 150 },
  { title: '描述', dataIndex: 'description', key: 'description' },
  { title: '用户数', dataIndex: 'userCount', key: 'userCount', width: 100 },
  { title: '状态', key: 'status', width: 100 },
  { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt', width: 120 },
  { title: '操作', key: 'action', width: 180, fixed: 'right' }
]

const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 6,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number) => `共 ${total} 条`
})

const formState = reactive({
  id: '',
  code: '',
  name: '',
  description: '',
  status: 1
})

const formRules = {
  code: [{ required: true, message: '请输入角色编码' }],
  name: [{ required: true, message: '请输入角色名称' }]
}

// 权限树
const permissionTree = ref([
  {
    title: '决策驾驶舱',
    key: 'dashboard',
    children: [
      { title: '全局指标概览', key: 'dashboard:global' },
      { title: '区域热力图', key: 'dashboard:heatmap' },
      { title: '趋势分析', key: 'dashboard:trend' },
      { title: '学校评级', key: 'dashboard:grade' },
      { title: '关键问题', key: 'dashboard:issues' },
      { title: 'ROI分析', key: 'dashboard:roi' }
    ]
  },
  {
    title: '管理作战室',
    key: 'management',
    children: [
      { title: '区域管理', key: 'management:region' },
      { title: '学校管理', key: 'management:school' },
      { title: '教研组管理', key: 'management:group' }
    ]
  },
  {
    title: '数据管理',
    key: 'data',
    children: [
      { title: '区域数据', key: 'data:region' },
      { title: '学校数据', key: 'data:school' },
      { title: '教师数据', key: 'data:teacher' },
      { title: '模块数据', key: 'data:module' },
      { title: '培训安排', key: 'data:schedule' }
    ]
  },
  {
    title: '系统设置',
    key: 'system',
    children: [
      { title: '用户管理', key: 'system:user' },
      { title: '角色管理', key: 'system:role' },
      { title: '菜单管理', key: 'system:menu' },
      { title: '系统配置', key: 'system:config' }
    ]
  }
])

const checkedKeys = ref<string[]>([])

function handleSearch() {
  loadData()
}

function handleReset() {
  searchForm.keyword = ''
  loadData()
}

function handleAdd() {
  modalTitle.value = '新增角色'
  Object.assign(formState, { id: '', code: '', name: '', description: '', status: 1 })
  modalVisible.value = true
}

function handleEdit(record: any) {
  modalTitle.value = '编辑角色'
  Object.assign(formState, record)
  modalVisible.value = true
}

function handleDelete(id: string) {
  dataSource.value = dataSource.value.filter(item => item.id !== id)
  message.success('删除成功')
}

function handlePermission(record: any) {
  currentRole.value = record
  // 模拟已有权限
  if (record.code === 'admin') {
    checkedKeys.value = permissionTree.value.flatMap(p => [p.key, ...(p.children?.map(c => c.key) || [])])
  } else if (record.code === 'general_manager') {
    checkedKeys.value = ['dashboard', 'dashboard:global', 'dashboard:heatmap', 'dashboard:trend', 'dashboard:grade', 'dashboard:roi']
  } else {
    checkedKeys.value = ['dashboard:global', 'management:school']
  }
  permissionVisible.value = true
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
        userCount: 0,
        createdAt: new Date().toISOString().split('T')[0]
      } as any)
      message.success('新增成功')
    }
    modalVisible.value = false
  } catch (error) {
    // validation failed
  }
}

function handleSavePermission() {
  message.success('权限保存成功')
  permissionVisible.value = false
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
  <div class="role-manage-page">
    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="角色名称/编码" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Button type="primary" @click="handleAdd"><PlusOutlined /> 新增角色</Button>
      </div>

      <Table :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" row-key="id" :scroll="{ x: 900 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <Tag :color="record.status === 1 ? 'green' : 'red'">
              {{ record.status === 1 ? '启用' : '禁用' }}
            </Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <Button type="link" size="small" @click="handleEdit(record)"><EditOutlined /> 编辑</Button>
              <Button type="link" size="small" @click="handlePermission(record)"><SettingOutlined /> 权限</Button>
              <Popconfirm v-if="record.userCount === 0" title="确定要删除该角色吗？" @confirm="handleDelete(record.id)">
                <Button type="link" size="small" danger><DeleteOutlined /></Button>
              </Popconfirm>
            </Space>
          </template>
        </template>
      </Table>
    </BaseCard>

    <!-- 编辑弹窗 -->
    <Modal v-model:open="modalVisible" :title="modalTitle" width="500px" @ok="handleSubmit">
      <Form ref="formRef" :model="formState" :rules="formRules" layout="vertical" style="margin-top: 16px">
        <Form.Item label="角色编码" name="code">
          <Input v-model:value="formState.code" placeholder="请输入角色编码" :disabled="!!formState.id" />
        </Form.Item>
        <Form.Item label="角色名称" name="name">
          <Input v-model:value="formState.name" placeholder="请输入角色名称" />
        </Form.Item>
        <Form.Item label="描述" name="description">
          <Input.TextArea v-model:value="formState.description" placeholder="请输入描述" :rows="3" />
        </Form.Item>
      </Form>
    </Modal>

    <!-- 权限弹窗 -->
    <Modal v-model:open="permissionVisible" title="分配权限" width="600px" @ok="handleSavePermission">
      <div v-if="currentRole" style="margin-bottom: 16px">
        当前角色：<Tag color="blue">{{ currentRole.name }}</Tag>
      </div>
      <Card :bordered="false" style="max-height: 400px; overflow-y: auto">
        <Tree
          v-model:checkedKeys="checkedKeys"
          :tree-data="permissionTree"
          checkable
          default-expand-all
        />
      </Card>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.role-manage-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
