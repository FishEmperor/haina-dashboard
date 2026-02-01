<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, InputNumber, Switch, Tree } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, MenuOutlined, AppstoreOutlined, SettingOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'

const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('新增菜单')
const formRef = ref()

// 菜单树数据
const menuTree = ref([
  {
    id: '1', title: '决策驾驶舱', key: '1', icon: 'DashboardOutlined', path: '/dashboard', type: 'menu', sort: 1, status: 1,
    children: [
      { id: '1-1', title: '全局指标概览', key: '1-1', path: '/dashboard/global', type: 'menu', sort: 1, status: 1, parentId: '1' },
      { id: '1-2', title: '区域热力图', key: '1-2', path: '/dashboard/heatmap', type: 'menu', sort: 2, status: 1, parentId: '1' },
      { id: '1-3', title: '趋势分析', key: '1-3', path: '/dashboard/trend', type: 'menu', sort: 3, status: 1, parentId: '1' },
      { id: '1-4', title: '学校评级', key: '1-4', path: '/dashboard/grade', type: 'menu', sort: 4, status: 1, parentId: '1' }
    ]
  },
  {
    id: '2', title: '管理作战室', key: '2', icon: 'TeamOutlined', path: '/management', type: 'menu', sort: 2, status: 1,
    children: [
      { id: '2-1', title: '区域管理视角', key: '2-1', path: '/management/region', type: 'menu', sort: 1, status: 1, parentId: '2' },
      { id: '2-2', title: '学校管理视角', key: '2-2', path: '/management/school', type: 'menu', sort: 2, status: 1, parentId: '2' }
    ]
  },
  {
    id: '3', title: '数据管理', key: '3', icon: 'DatabaseOutlined', path: '/admin', type: 'menu', sort: 3, status: 1,
    children: [
      { id: '3-1', title: '区域管理', key: '3-1', path: '/admin/region', type: 'menu', sort: 1, status: 1, parentId: '3' },
      { id: '3-2', title: '学校管理', key: '3-2', path: '/admin/school', type: 'menu', sort: 2, status: 1, parentId: '3' },
      { id: '3-3', title: '教师管理', key: '3-3', path: '/admin/teacher', type: 'menu', sort: 3, status: 1, parentId: '3' }
    ]
  },
  {
    id: '4', title: '系统设置', key: '4', icon: 'SettingOutlined', path: '/system', type: 'menu', sort: 4, status: 1,
    children: [
      { id: '4-1', title: '用户管理', key: '4-1', path: '/system/user', type: 'menu', sort: 1, status: 1, parentId: '4' },
      { id: '4-2', title: '角色管理', key: '4-2', path: '/system/role', type: 'menu', sort: 2, status: 1, parentId: '4' },
      { id: '4-3', title: '菜单管理', key: '4-3', path: '/system/menu', type: 'menu', sort: 3, status: 1, parentId: '4' }
    ]
  }
])

const expandedKeys = ref(['1', '2', '3', '4'])
const selectedKeys = ref<string[]>([])
const currentMenu = ref<any>(null)

const formState = reactive({
  id: '',
  title: '',
  path: '',
  icon: '',
  parentId: undefined,
  type: 'menu',
  sort: 1,
  status: 1
})

const formRules = {
  title: [{ required: true, message: '请输入菜单名称' }],
  path: [{ required: true, message: '请输入路由路径' }]
}

const iconOptions = [
  { value: 'DashboardOutlined', label: 'Dashboard' },
  { value: 'TeamOutlined', label: 'Team' },
  { value: 'DatabaseOutlined', label: 'Database' },
  { value: 'SettingOutlined', label: 'Setting' },
  { value: 'UserOutlined', label: 'User' },
  { value: 'FileOutlined', label: 'File' },
  { value: 'BankOutlined', label: 'Bank' }
]

function handleSelect(keys: string[], { node }: any) {
  selectedKeys.value = keys
  currentMenu.value = node
}

function handleAdd(parentId?: string) {
  modalTitle.value = '新增菜单'
  Object.assign(formState, {
    id: '', title: '', path: '', icon: '',
    parentId, type: 'menu', sort: 1, status: 1
  })
  modalVisible.value = true
}

function handleEdit() {
  if (!currentMenu.value) {
    message.warning('请先选择菜单')
    return
  }
  modalTitle.value = '编辑菜单'
  Object.assign(formState, currentMenu.value)
  modalVisible.value = true
}

function handleDelete() {
  if (!currentMenu.value) {
    message.warning('请先选择菜单')
    return
  }
  Modal.confirm({
    title: '确认删除',
    content: `确定要删除菜单「${currentMenu.value.title}」吗？`,
    onOk() {
      // 删除逻辑
      message.success('删除成功')
      currentMenu.value = null
      selectedKeys.value = []
    }
  })
}

async function handleSubmit() {
  try {
    await formRef.value.validate()
    if (formState.id) {
      message.success('更新成功')
    } else {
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
  <div class="menu-manage-page">
    <div class="page-container">
      <!-- 左侧菜单树 -->
      <BaseCard title="菜单列表" style="width: 400px">
        <template #extra>
          <Space>
            <Button type="primary" size="small" @click="handleAdd()"><PlusOutlined /></Button>
            <Button size="small" @click="handleEdit"><EditOutlined /></Button>
            <Button size="small" danger @click="handleDelete"><DeleteOutlined /></Button>
          </Space>
        </template>
        <Tree
          v-model:expandedKeys="expandedKeys"
          v-model:selectedKeys="selectedKeys"
          :tree-data="menuTree"
          :field-names="{ key: 'id', title: 'title' }"
          @select="handleSelect"
        >
          <template #title="{ title, type }">
            <Space>
              <MenuOutlined v-if="type === 'menu'" />
              <AppstoreOutlined v-else />
              <span>{{ title }}</span>
            </Space>
          </template>
        </Tree>
      </BaseCard>

      <!-- 右侧详情 -->
      <BaseCard title="菜单详情" style="flex: 1">
        <div v-if="currentMenu" class="menu-detail">
          <div class="detail-item">
            <span class="label">菜单名称</span>
            <span class="value">{{ currentMenu.title }}</span>
          </div>
          <div class="detail-item">
            <span class="label">路由路径</span>
            <span class="value">{{ currentMenu.path }}</span>
          </div>
          <div class="detail-item">
            <span class="label">图标</span>
            <span class="value">{{ currentMenu.icon || '-' }}</span>
          </div>
          <div class="detail-item">
            <span class="label">类型</span>
            <Tag :color="currentMenu.type === 'menu' ? 'blue' : 'green'">
              {{ currentMenu.type === 'menu' ? '菜单' : '按钮' }}
            </Tag>
          </div>
          <div class="detail-item">
            <span class="label">排序</span>
            <span class="value">{{ currentMenu.sort }}</span>
          </div>
          <div class="detail-item">
            <span class="label">状态</span>
            <Tag :color="currentMenu.status === 1 ? 'green' : 'red'">
              {{ currentMenu.status === 1 ? '启用' : '禁用' }}
            </Tag>
          </div>
        </div>
        <div v-else class="no-selection">
          请从左侧选择一个菜单查看详情
        </div>
      </BaseCard>
    </div>

    <!-- 编辑弹窗 -->
    <Modal v-model:open="modalVisible" :title="modalTitle" width="500px" @ok="handleSubmit">
      <Form ref="formRef" :model="formState" :rules="formRules" layout="vertical" style="margin-top: 16px">
        <Form.Item label="菜单名称" name="title">
          <Input v-model:value="formState.title" placeholder="请输入菜单名称" />
        </Form.Item>
        <Form.Item label="路由路径" name="path">
          <Input v-model:value="formState.path" placeholder="请输入路由路径" />
        </Form.Item>
        <Form.Item label="图标" name="icon">
          <Select v-model:value="formState.icon" :options="iconOptions" placeholder="请选择图标" allowClear />
        </Form.Item>
        <Form.Item label="类型" name="type">
          <Select v-model:value="formState.type">
            <Select.Option value="menu">菜单</Select.Option>
            <Select.Option value="button">按钮</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item label="排序" name="sort">
          <InputNumber v-model:value="formState.sort" :min="1" style="width: 100%" />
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
.menu-manage-page {
  .page-container {
    display: flex;
    gap: 16px;
  }

  .menu-detail {
    .detail-item {
      display: flex;
      padding: 12px 0;
      border-bottom: 1px solid #f0f0f0;

      &:last-child {
        border-bottom: none;
      }

      .label {
        width: 100px;
        color: #8c8c8c;
      }

      .value {
        flex: 1;
      }
    }
  }

  .no-selection {
    text-align: center;
    padding: 48px;
    color: #8c8c8c;
  }
}
</style>
