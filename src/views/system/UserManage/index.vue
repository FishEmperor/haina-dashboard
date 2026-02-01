<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, Tree, Transfer, Checkbox, Avatar } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, UserOutlined, LockOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'

const loading = ref(false)
const modalVisible = ref(false)
const permissionVisible = ref(false)
const modalTitle = ref('新增用户')
const formRef = ref()

const searchForm = reactive({
  keyword: '',
  roleId: undefined,
  status: undefined
})

const roleOptions = [
  { value: '1', label: '系统管理员' },
  { value: '2', label: '总经理' },
  { value: '3', label: '项目经理' },
  { value: '4', label: '区域负责人' },
  { value: '5', label: '学校负责人' },
  { value: '6', label: '教师' }
]

const dataSource = ref([
  { id: '1', username: 'admin', name: '张管理员', phone: '138****0001', email: 'admin@haina.com', roleId: '1', roleName: '系统管理员', department: '技术部', lastLoginAt: '2024-01-15 14:30:00', status: 1, createdAt: '2023-01-01' },
  { id: '2', username: 'manager', name: '李经理', phone: '138****0002', email: 'manager@haina.com', roleId: '2', roleName: '总经理', department: '管理层', lastLoginAt: '2024-01-15 10:20:00', status: 1, createdAt: '2023-01-02' },
  { id: '3', username: 'pm001', name: '王项目', phone: '138****0003', email: 'pm001@haina.com', roleId: '3', roleName: '项目经理', department: '项目部', lastLoginAt: '2024-01-14 16:45:00', status: 1, createdAt: '2023-02-01' },
  { id: '4', username: 'region001', name: '陈区域', phone: '138****0004', email: 'region@haina.com', roleId: '4', roleName: '区域负责人', department: '杭州办', lastLoginAt: '2024-01-14 09:30:00', status: 1, createdAt: '2023-03-01' },
  { id: '5', username: 'school001', name: '刘学校', phone: '138****0005', email: 'school@hz2z.edu.cn', roleId: '5', roleName: '学校负责人', department: '杭州二中', lastLoginAt: '2024-01-13 15:00:00', status: 0, createdAt: '2023-04-01' }
])

const currentUser = ref<any>(null)

const columns = [
  { title: '用户', key: 'user', width: 200 },
  { title: '用户名', dataIndex: 'username', key: 'username', width: 120 },
  { title: '角色', key: 'role', width: 120 },
  { title: '部门', dataIndex: 'department', key: 'department', width: 120 },
  { title: '最后登录', dataIndex: 'lastLoginAt', key: 'lastLoginAt', width: 160 },
  { title: '状态', key: 'status', width: 100 },
  { title: '操作', key: 'action', width: 200, fixed: 'right' }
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
  username: '',
  name: '',
  phone: '',
  email: '',
  roleId: undefined,
  department: '',
  password: '',
  status: 1
})

const formRules = {
  username: [{ required: true, message: '请输入用户名' }],
  name: [{ required: true, message: '请输入姓名' }],
  roleId: [{ required: true, message: '请选择角色' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

// 权限树
const permissionTree = ref([
  {
    title: '看板管理',
    key: 'dashboard',
    children: [
      { title: '决策驾驶舱', key: 'dashboard:decision' },
      { title: '管理作战室', key: 'dashboard:management' },
      { title: '个人成长台', key: 'dashboard:personal' },
      { title: '课程部看板', key: 'dashboard:course' }
    ]
  },
  {
    title: '数据管理',
    key: 'data',
    children: [
      { title: '区域管理', key: 'data:region' },
      { title: '学校管理', key: 'data:school' },
      { title: '教师管理', key: 'data:teacher' },
      { title: '模块管理', key: 'data:module' }
    ]
  },
  {
    title: '系统设置',
    key: 'system',
    children: [
      { title: '用户管理', key: 'system:user' },
      { title: '角色管理', key: 'system:role' },
      { title: '系统配置', key: 'system:config' }
    ]
  }
])

const checkedKeys = ref<string[]>([])

function handleSearch() {
  loadData()
}

function handleReset() {
  Object.assign(searchForm, { keyword: '', roleId: undefined, status: undefined })
  loadData()
}

function handleAdd() {
  modalTitle.value = '新增用户'
  Object.assign(formState, {
    id: '', username: '', name: '', phone: '', email: '',
    roleId: undefined, department: '', password: '', status: 1
  })
  modalVisible.value = true
}

function handleEdit(record: any) {
  modalTitle.value = '编辑用户'
  Object.assign(formState, { ...record, password: '' })
  modalVisible.value = true
}

function handleDelete(id: string) {
  dataSource.value = dataSource.value.filter(item => item.id !== id)
  message.success('删除成功')
}

function handlePermission(record: any) {
  currentUser.value = record
  checkedKeys.value = ['dashboard:decision', 'dashboard:personal'] // 模拟已有权限
  permissionVisible.value = true
}

function handleResetPassword(record: any) {
  Modal.confirm({
    title: '重置密码',
    content: `确定要重置用户 ${record.name} 的密码吗？`,
    onOk() {
      message.success('密码已重置为：123456')
    }
  })
}

function handleToggleStatus(record: any) {
  record.status = record.status === 1 ? 0 : 1
  message.success(record.status === 1 ? '用户已启用' : '用户已禁用')
}

async function handleSubmit() {
  try {
    await formRef.value.validate()
    const role = roleOptions.find(r => r.value === formState.roleId)

    if (formState.id) {
      const index = dataSource.value.findIndex(item => item.id === formState.id)
      if (index > -1) {
        dataSource.value[index] = { ...dataSource.value[index], ...formState, roleName: role?.label }
      }
      message.success('更新成功')
    } else {
      dataSource.value.push({
        ...formState,
        id: String(Date.now()),
        roleName: role?.label,
        lastLoginAt: null,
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
  <div class="user-manage-page">
    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="用户名/姓名/手机号" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.roleId" :options="roleOptions" placeholder="角色" style="width: 140px" allow-clear />
          <Select v-model:value="searchForm.status" placeholder="状态" style="width: 100px" allow-clear>
            <Select.Option :value="1">启用</Select.Option>
            <Select.Option :value="0">禁用</Select.Option>
          </Select>
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Button type="primary" @click="handleAdd"><PlusOutlined /> 新增用户</Button>
      </div>

      <Table :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" row-key="id" :scroll="{ x: 1100 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'user'">
            <div style="display: flex; align-items: center; gap: 8px">
              <Avatar :size="36"><template #icon><UserOutlined /></template></Avatar>
              <div>
                <div style="font-weight: 500">{{ record.name }}</div>
                <div style="font-size: 12px; color: #8c8c8c">{{ record.phone }}</div>
              </div>
            </div>
          </template>
          <template v-else-if="column.key === 'role'">
            <Tag color="blue">{{ record.roleName }}</Tag>
          </template>
          <template v-else-if="column.key === 'status'">
            <Tag :color="record.status === 1 ? 'green' : 'red'">
              {{ record.status === 1 ? '启用' : '禁用' }}
            </Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <Button type="link" size="small" @click="handleEdit(record)"><EditOutlined /> 编辑</Button>
              <Button type="link" size="small" @click="handlePermission(record)">权限</Button>
              <Button type="link" size="small" @click="handleResetPassword(record)"><LockOutlined /></Button>
              <Button type="link" size="small" @click="handleToggleStatus(record)">
                {{ record.status === 1 ? '禁用' : '启用' }}
              </Button>
              <Popconfirm title="确定要删除该用户吗？" @confirm="handleDelete(record.id)">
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
        <Form.Item label="用户名" name="username">
          <Input v-model:value="formState.username" placeholder="请输入用户名" :disabled="!!formState.id" />
        </Form.Item>
        <Form.Item label="姓名" name="name">
          <Input v-model:value="formState.name" placeholder="请输入姓名" />
        </Form.Item>
        <Form.Item label="手机号" name="phone">
          <Input v-model:value="formState.phone" placeholder="请输入手机号" />
        </Form.Item>
        <Form.Item label="邮箱" name="email">
          <Input v-model:value="formState.email" placeholder="请输入邮箱" />
        </Form.Item>
        <Form.Item label="角色" name="roleId">
          <Select v-model:value="formState.roleId" :options="roleOptions" placeholder="请选择角色" />
        </Form.Item>
        <Form.Item label="部门" name="department">
          <Input v-model:value="formState.department" placeholder="请输入部门" />
        </Form.Item>
        <Form.Item v-if="!formState.id" label="密码" name="password">
          <Input.Password v-model:value="formState.password" placeholder="请输入密码" />
        </Form.Item>
        <Form.Item label="状态" name="status">
          <Select v-model:value="formState.status">
            <Select.Option :value="1">启用</Select.Option>
            <Select.Option :value="0">禁用</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>

    <!-- 权限弹窗 -->
    <Modal v-model:open="permissionVisible" title="分配权限" width="500px" @ok="handleSavePermission">
      <div v-if="currentUser" style="margin-bottom: 16px">
        当前用户：<Tag color="blue">{{ currentUser.name }}</Tag>
      </div>
      <Tree
        v-model:checkedKeys="checkedKeys"
        :tree-data="permissionTree"
        checkable
        default-expand-all
      />
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.user-manage-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
