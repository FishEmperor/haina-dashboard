<script setup lang="ts">
import { ref, onMounted, reactive, computed } from 'vue'
import { Table, Button, Input, Tag, Modal, Form, message, Popconfirm, Space, InputNumber, Switch } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, SettingOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'

const loading = ref(false)
const modalVisible = ref(false)
const itemModalVisible = ref(false)
const modalTitle = ref('新增字典')
const formRef = ref()
const itemFormRef = ref()

const searchForm = reactive({
  keyword: ''
})

// 字典类型列表
const dictTypes = ref([
  { id: '1', code: 'region_level', name: '区域级别', description: '区域层级分类', status: 1, createdAt: '2023-01-01' },
  { id: '2', code: 'school_grade', name: '学校等级', description: '学校办学等级分类', status: 1, createdAt: '2023-01-01' },
  { id: '3', code: 'subject', name: '学科分类', description: '教师所教学科', status: 1, createdAt: '2023-01-01' },
  { id: '4', code: 'module_type', name: '模块类型', description: '培训模块分类', status: 1, createdAt: '2023-01-01' },
  { id: '5', code: 'training_mode', name: '培训形式', description: '培训开展方式', status: 1, createdAt: '2023-01-01' },
  { id: '6', code: 'contract_status', name: '合同状态', description: '合同执行状态', status: 1, createdAt: '2023-01-01' },
  { id: '7', code: 'payment_method', name: '支付方式', description: '付款方式分类', status: 1, createdAt: '2023-01-01' },
  { id: '8', code: 'alert_level', name: '预警级别', description: '系统预警等级', status: 1, createdAt: '2023-01-01' }
])

// 字典项数据
const dictItemsMap = ref<Record<string, any[]>>({
  'region_level': [
    { id: '1-1', label: '省级', value: 'province', sort: 1, status: 1 },
    { id: '1-2', label: '市级', value: 'city', sort: 2, status: 1 },
    { id: '1-3', label: '区县级', value: 'district', sort: 3, status: 1 }
  ],
  'school_grade': [
    { id: '2-1', label: '省一级', value: 'provincial_first', sort: 1, status: 1 },
    { id: '2-2', label: '省二级', value: 'provincial_second', sort: 2, status: 1 },
    { id: '2-3', label: '市级', value: 'city_level', sort: 3, status: 1 },
    { id: '2-4', label: '普通', value: 'normal', sort: 4, status: 1 }
  ],
  'subject': [
    { id: '3-1', label: '语文', value: 'chinese', sort: 1, status: 1 },
    { id: '3-2', label: '数学', value: 'math', sort: 2, status: 1 },
    { id: '3-3', label: '英语', value: 'english', sort: 3, status: 1 },
    { id: '3-4', label: '物理', value: 'physics', sort: 4, status: 1 },
    { id: '3-5', label: '化学', value: 'chemistry', sort: 5, status: 1 },
    { id: '3-6', label: '生物', value: 'biology', sort: 6, status: 1 },
    { id: '3-7', label: '历史', value: 'history', sort: 7, status: 1 },
    { id: '3-8', label: '地理', value: 'geography', sort: 8, status: 1 },
    { id: '3-9', label: '政治', value: 'politics', sort: 9, status: 1 }
  ],
  'module_type': [
    { id: '4-1', label: '学科培训', value: 'subject', sort: 1, status: 1 },
    { id: '4-2', label: '通识培训', value: 'general', sort: 2, status: 1 },
    { id: '4-3', label: '管理培训', value: 'management', sort: 3, status: 1 }
  ],
  'training_mode': [
    { id: '5-1', label: '线上直播', value: 'online_live', sort: 1, status: 1 },
    { id: '5-2', label: '线上录播', value: 'online_record', sort: 2, status: 1 },
    { id: '5-3', label: '线下集中', value: 'offline', sort: 3, status: 1 },
    { id: '5-4', label: '混合模式', value: 'hybrid', sort: 4, status: 1 }
  ],
  'contract_status': [
    { id: '6-1', label: '待签订', value: 'pending', sort: 1, status: 1 },
    { id: '6-2', label: '履行中', value: 'active', sort: 2, status: 1 },
    { id: '6-3', label: '已完成', value: 'completed', sort: 3, status: 1 },
    { id: '6-4', label: '已终止', value: 'terminated', sort: 4, status: 1 }
  ],
  'payment_method': [
    { id: '7-1', label: '银行转账', value: 'bank_transfer', sort: 1, status: 1 },
    { id: '7-2', label: '支票', value: 'check', sort: 2, status: 1 },
    { id: '7-3', label: '现金', value: 'cash', sort: 3, status: 1 }
  ],
  'alert_level': [
    { id: '8-1', label: '提示', value: 'info', sort: 1, status: 1 },
    { id: '8-2', label: '警告', value: 'warning', sort: 2, status: 1 },
    { id: '8-3', label: '严重', value: 'critical', sort: 3, status: 1 }
  ]
})

const selectedDict = ref<any>(null)

const dictColumns = [
  { title: '字典编码', dataIndex: 'code', key: 'code', width: 150 },
  { title: '字典名称', dataIndex: 'name', key: 'name', width: 150 },
  { title: '描述', dataIndex: 'description', key: 'description' },
  { title: '状态', key: 'status', width: 80 },
  { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt', width: 120 },
  { title: '操作', key: 'action', width: 180, fixed: 'right' }
]

const itemColumns = [
  { title: '显示名称', dataIndex: 'label', key: 'label', width: 150 },
  { title: '字典值', dataIndex: 'value', key: 'value', width: 150 },
  { title: '排序', dataIndex: 'sort', key: 'sort', width: 80 },
  { title: '状态', key: 'status', width: 80 },
  { title: '操作', key: 'action', width: 150 }
]

const formState = reactive({
  id: '',
  code: '',
  name: '',
  description: '',
  status: 1
})

const itemFormState = reactive({
  id: '',
  label: '',
  value: '',
  sort: 1,
  status: 1
})

const formRules = {
  code: [{ required: true, message: '请输入字典编码' }],
  name: [{ required: true, message: '请输入字典名称' }]
}

const itemFormRules = {
  label: [{ required: true, message: '请输入显示名称' }],
  value: [{ required: true, message: '请输入字典值' }]
}

const currentDictItems = computed(() => {
  if (!selectedDict.value) return []
  return dictItemsMap.value[selectedDict.value.code] || []
})

function handleSearch() {
  loadData()
}

function handleReset() {
  searchForm.keyword = ''
  loadData()
}

function handleSelectDict(record: any) {
  selectedDict.value = record
}

function handleAddDict() {
  modalTitle.value = '新增字典'
  Object.assign(formState, { id: '', code: '', name: '', description: '', status: 1 })
  modalVisible.value = true
}

function handleEditDict(record: any) {
  modalTitle.value = '编辑字典'
  Object.assign(formState, record)
  modalVisible.value = true
}

function handleDeleteDict(id: string) {
  dictTypes.value = dictTypes.value.filter(item => item.id !== id)
  if (selectedDict.value?.id === id) {
    selectedDict.value = null
  }
  message.success('删除成功')
}

function handleAddItem() {
  if (!selectedDict.value) {
    message.warning('请先选择字典类型')
    return
  }
  Object.assign(itemFormState, { id: '', label: '', value: '', sort: currentDictItems.value.length + 1, status: 1 })
  itemModalVisible.value = true
}

function handleEditItem(record: any) {
  Object.assign(itemFormState, record)
  itemModalVisible.value = true
}

function handleDeleteItem(id: string) {
  if (!selectedDict.value) return
  const items = dictItemsMap.value[selectedDict.value.code] || []
  dictItemsMap.value[selectedDict.value.code] = items.filter(item => item.id !== id)
  message.success('删除成功')
}

async function handleSubmitDict() {
  try {
    await formRef.value.validate()
    if (formState.id) {
      const index = dictTypes.value.findIndex(item => item.id === formState.id)
      if (index > -1) {
        dictTypes.value[index] = { ...dictTypes.value[index], ...formState }
      }
      message.success('更新成功')
    } else {
      const newDict = {
        ...formState,
        id: String(Date.now()),
        createdAt: new Date().toISOString().split('T')[0]
      }
      dictTypes.value.push(newDict)
      dictItemsMap.value[formState.code] = []
      message.success('新增成功')
    }
    modalVisible.value = false
  } catch (error) {
    // validation failed
  }
}

async function handleSubmitItem() {
  try {
    await itemFormRef.value.validate()
    if (!selectedDict.value) return

    const dictCode = selectedDict.value.code
    if (!dictItemsMap.value[dictCode]) {
      dictItemsMap.value[dictCode] = []
    }

    if (itemFormState.id) {
      const index = dictItemsMap.value[dictCode].findIndex(item => item.id === itemFormState.id)
      if (index > -1) {
        dictItemsMap.value[dictCode][index] = { ...itemFormState }
      }
      message.success('更新成功')
    } else {
      dictItemsMap.value[dictCode].push({
        ...itemFormState,
        id: String(Date.now())
      })
      message.success('新增成功')
    }
    itemModalVisible.value = false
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
  <div class="dict-manage-page">
    <div class="page-container">
      <!-- 左侧字典类型列表 -->
      <BaseCard title="字典类型" style="width: 600px">
        <template #extra>
          <Button type="primary" size="small" @click="handleAddDict"><PlusOutlined /> 新增</Button>
        </template>

        <div class="search-bar">
          <Space>
            <Input v-model:value="searchForm.keyword" placeholder="字典名称/编码" style="width: 180px" allow-clear>
              <template #prefix><SearchOutlined /></template>
            </Input>
            <Button type="primary" @click="handleSearch">查询</Button>
            <Button @click="handleReset">重置</Button>
          </Space>
        </div>

        <Table
          :columns="dictColumns"
          :data-source="dictTypes"
          :loading="loading"
          :pagination="false"
          row-key="id"
          :scroll="{ x: 700 }"
          :row-class-name="(record: any) => record.id === selectedDict?.id ? 'selected-row' : ''"
          :custom-row="(record: any) => ({ onClick: () => handleSelectDict(record) })"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'status'">
              <Tag :color="record.status === 1 ? 'green' : 'red'">
                {{ record.status === 1 ? '启用' : '禁用' }}
              </Tag>
            </template>
            <template v-else-if="column.key === 'action'">
              <Space>
                <Button type="link" size="small" @click.stop="handleEditDict(record)"><EditOutlined /> 编辑</Button>
                <Popconfirm title="确定要删除该字典吗？" @confirm="handleDeleteDict(record.id)">
                  <Button type="link" size="small" danger @click.stop><DeleteOutlined /></Button>
                </Popconfirm>
              </Space>
            </template>
          </template>
        </Table>
      </BaseCard>

      <!-- 右侧字典项列表 -->
      <BaseCard :title="selectedDict ? `字典项 - ${selectedDict.name}` : '字典项'" style="flex: 1">
        <template #extra>
          <Button type="primary" size="small" :disabled="!selectedDict" @click="handleAddItem">
            <PlusOutlined /> 新增项
          </Button>
        </template>

        <div v-if="selectedDict">
          <Table
            :columns="itemColumns"
            :data-source="currentDictItems"
            :pagination="false"
            row-key="id"
          >
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'status'">
                <Tag :color="record.status === 1 ? 'green' : 'red'">
                  {{ record.status === 1 ? '启用' : '禁用' }}
                </Tag>
              </template>
              <template v-else-if="column.key === 'action'">
                <Space>
                  <Button type="link" size="small" @click="handleEditItem(record)"><EditOutlined /> 编辑</Button>
                  <Popconfirm title="确定要删除该字典项吗？" @confirm="handleDeleteItem(record.id)">
                    <Button type="link" size="small" danger><DeleteOutlined /></Button>
                  </Popconfirm>
                </Space>
              </template>
            </template>
          </Table>
        </div>
        <div v-else class="no-selection">
          请从左侧选择一个字典类型查看详情
        </div>
      </BaseCard>
    </div>

    <!-- 字典类型编辑弹窗 -->
    <Modal v-model:open="modalVisible" :title="modalTitle" width="500px" @ok="handleSubmitDict">
      <Form ref="formRef" :model="formState" :rules="formRules" layout="vertical" style="margin-top: 16px">
        <Form.Item label="字典编码" name="code">
          <Input v-model:value="formState.code" placeholder="请输入字典编码" :disabled="!!formState.id" />
        </Form.Item>
        <Form.Item label="字典名称" name="name">
          <Input v-model:value="formState.name" placeholder="请输入字典名称" />
        </Form.Item>
        <Form.Item label="描述" name="description">
          <Input.TextArea v-model:value="formState.description" placeholder="请输入描述" :rows="3" />
        </Form.Item>
        <Form.Item label="状态" name="status">
          <Switch v-model:checked="formState.status" :checked-value="1" :un-checked-value="0" checked-children="启用" un-checked-children="禁用" />
        </Form.Item>
      </Form>
    </Modal>

    <!-- 字典项编辑弹窗 -->
    <Modal v-model:open="itemModalVisible" :title="itemFormState.id ? '编辑字典项' : '新增字典项'" width="500px" @ok="handleSubmitItem">
      <Form ref="itemFormRef" :model="itemFormState" :rules="itemFormRules" layout="vertical" style="margin-top: 16px">
        <Form.Item label="显示名称" name="label">
          <Input v-model:value="itemFormState.label" placeholder="请输入显示名称" />
        </Form.Item>
        <Form.Item label="字典值" name="value">
          <Input v-model:value="itemFormState.value" placeholder="请输入字典值" :disabled="!!itemFormState.id" />
        </Form.Item>
        <Form.Item label="排序" name="sort">
          <InputNumber v-model:value="itemFormState.sort" :min="1" style="width: 100%" />
        </Form.Item>
        <Form.Item label="状态" name="status">
          <Switch v-model:checked="itemFormState.status" :checked-value="1" :un-checked-value="0" checked-children="启用" un-checked-children="禁用" />
        </Form.Item>
      </Form>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.dict-manage-page {
  .page-container {
    display: flex;
    gap: 16px;
  }

  .search-bar {
    margin-bottom: 16px;
  }

  .no-selection {
    text-align: center;
    padding: 48px;
    color: #8c8c8c;
  }

  :deep(.selected-row) {
    background-color: #e6f4ff;
  }

  :deep(.ant-table-row) {
    cursor: pointer;
  }
}
</style>
