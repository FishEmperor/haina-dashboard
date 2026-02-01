<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Table, Button, Input, Select, Tag, Modal, Form, message, Popconfirm, Space, Rate, DatePicker, InputNumber } from 'ant-design-vue'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, EyeOutlined, DownloadOutlined, UploadOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'
import dayjs from 'dayjs'

const { RangePicker } = DatePicker
const loading = ref(false)
const modalVisible = ref(false)
const detailVisible = ref(false)
const modalTitle = ref('新增反馈')
const formRef = ref()

const searchForm = reactive({
  keyword: '',
  moduleId: undefined,
  dateRange: []
})

const moduleOptions = [
  { value: '1', label: '新课标深度解读' },
  { value: '2', label: '教学设计方法论' },
  { value: '3', label: '课堂管理技巧' }
]

const dataSource = ref([
  { id: '1', teacherName: '张明华', schoolName: '杭州市第二中学', moduleName: '新课标深度解读', scheduleDate: '2024-01-15', satisfaction: 5, contentScore: 5, expertScore: 5, organizationScore: 4, comment: '课程内容非常实用，专家讲解清晰，收获很大！', createdAt: '2024-01-15' },
  { id: '2', teacherName: '李晓红', schoolName: '杭州市第二中学', moduleName: '新课标深度解读', scheduleDate: '2024-01-15', satisfaction: 4, contentScore: 4, expertScore: 5, organizationScore: 4, comment: '专家水平很高，但课程时间有点紧。', createdAt: '2024-01-15' },
  { id: '3', teacherName: '王建军', schoolName: '学军中学', moduleName: '教学设计方法论', scheduleDate: '2024-01-12', satisfaction: 5, contentScore: 5, expertScore: 5, organizationScore: 5, comment: '非常满意，对教学设计有了全新的认识。', createdAt: '2024-01-12' },
  { id: '4', teacherName: '陈思远', schoolName: '宁波外国语学校', moduleName: '课堂管理技巧', scheduleDate: '2024-01-10', satisfaction: 4, contentScore: 4, expertScore: 4, organizationScore: 3, comment: '内容还不错，但现场组织可以更好。', createdAt: '2024-01-10' }
])

const currentDetail = ref<any>(null)

const columns = [
  { title: '教师', dataIndex: 'teacherName', key: 'teacherName', width: 100 },
  { title: '学校', dataIndex: 'schoolName', key: 'schoolName', width: 150 },
  { title: '培训模块', dataIndex: 'moduleName', key: 'moduleName', width: 150 },
  { title: '培训日期', dataIndex: 'scheduleDate', key: 'scheduleDate', width: 120 },
  { title: '满意度', key: 'satisfaction', width: 150 },
  { title: '内容评分', key: 'contentScore', width: 120 },
  { title: '专家评分', key: 'expertScore', width: 120 },
  { title: '操作', key: 'action', width: 120, fixed: 'right' }
]

const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 4,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number) => `共 ${total} 条`
})

const teacherOptions = [
  { value: '1', label: '张明华' },
  { value: '2', label: '李晓红' },
  { value: '3', label: '王建军' },
  { value: '4', label: '陈思远' }
]

const formState = reactive({
  id: '',
  teacherId: undefined,
  moduleId: undefined,
  satisfaction: 5,
  contentScore: 5,
  expertScore: 5,
  organizationScore: 5,
  comment: ''
})

const formRules = {
  teacherId: [{ required: true, message: '请选择教师' }],
  moduleId: [{ required: true, message: '请选择培训模块' }]
}

function handleSearch() {
  loadData()
}

function handleReset() {
  Object.assign(searchForm, { keyword: '', moduleId: undefined, dateRange: [] })
  loadData()
}

function handleView(record: any) {
  currentDetail.value = record
  detailVisible.value = true
}

function handleAdd() {
  modalTitle.value = '新增反馈'
  Object.assign(formState, {
    id: '', teacherId: undefined, moduleId: undefined,
    satisfaction: 5, contentScore: 5, expertScore: 5, organizationScore: 5, comment: ''
  })
  modalVisible.value = true
}

function handleEdit(record: any) {
  modalTitle.value = '编辑反馈'
  Object.assign(formState, record)
  modalVisible.value = true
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
        scheduleDate: dayjs().format('YYYY-MM-DD'),
        createdAt: dayjs().format('YYYY-MM-DD')
      } as any)
      message.success('新增成功')
    }
    modalVisible.value = false
  } catch (error) {
    // validation failed
  }
}

function handleDelete(id: string) {
  dataSource.value = dataSource.value.filter(item => item.id !== id)
  message.success('删除成功')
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
  <div class="feedback-manage-page">
    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="教师姓名/学校" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.moduleId" :options="moduleOptions" placeholder="培训模块" style="width: 160px" allow-clear />
          <RangePicker v-model:value="searchForm.dateRange" />
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Space>
          <Button @click="handleExport"><DownloadOutlined /> 导出</Button>
          <Button @click="handleImport"><UploadOutlined /> 导入</Button>
          <Button type="primary" @click="handleAdd"><PlusOutlined /> 新增反馈</Button>
        </Space>
      </div>

      <Table :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" row-key="id" :scroll="{ x: 1100 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'satisfaction'">
            <Rate :value="record.satisfaction" disabled :style="{ fontSize: '14px' }" />
          </template>
          <template v-else-if="column.key === 'contentScore'">
            <Rate :value="record.contentScore" disabled :style="{ fontSize: '12px' }" />
          </template>
          <template v-else-if="column.key === 'expertScore'">
            <Rate :value="record.expertScore" disabled :style="{ fontSize: '12px' }" />
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <Button type="link" size="small" @click="handleView(record)"><EyeOutlined /> 详情</Button>
              <Button type="link" size="small" @click="handleEdit(record)"><EditOutlined /> 编辑</Button>
              <Popconfirm title="确定要删除该反馈吗？" @confirm="handleDelete(record.id)">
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
        <Form.Item label="教师" name="teacherId">
          <Select v-model:value="formState.teacherId" :options="teacherOptions" placeholder="请选择教师" />
        </Form.Item>
        <Form.Item label="培训模块" name="moduleId">
          <Select v-model:value="formState.moduleId" :options="moduleOptions" placeholder="请选择模块" />
        </Form.Item>
        <Form.Item label="总体满意度" name="satisfaction">
          <Rate v-model:value="formState.satisfaction" />
        </Form.Item>
        <Form.Item label="内容评分" name="contentScore">
          <Rate v-model:value="formState.contentScore" />
        </Form.Item>
        <Form.Item label="专家评分" name="expertScore">
          <Rate v-model:value="formState.expertScore" />
        </Form.Item>
        <Form.Item label="组织评分" name="organizationScore">
          <Rate v-model:value="formState.organizationScore" />
        </Form.Item>
        <Form.Item label="评价内容" name="comment">
          <Input.TextArea v-model:value="formState.comment" placeholder="请输入评价内容" :rows="3" />
        </Form.Item>
      </Form>
    </Modal>

    <!-- 详情弹窗 -->
    <Modal v-model:open="detailVisible" title="反馈详情" width="600px" :footer="null">
      <div v-if="currentDetail" class="feedback-detail">
        <div class="detail-header">
          <h3>{{ currentDetail.teacherName }}</h3>
          <p>{{ currentDetail.schoolName }} · {{ currentDetail.scheduleDate }}</p>
        </div>
        <div class="detail-module">
          <Tag color="blue">{{ currentDetail.moduleName }}</Tag>
        </div>
        <div class="detail-scores">
          <div class="score-item">
            <span class="label">总体满意度</span>
            <Rate :value="currentDetail.satisfaction" disabled />
          </div>
          <div class="score-item">
            <span class="label">内容评分</span>
            <Rate :value="currentDetail.contentScore" disabled />
          </div>
          <div class="score-item">
            <span class="label">专家评分</span>
            <Rate :value="currentDetail.expertScore" disabled />
          </div>
          <div class="score-item">
            <span class="label">组织评分</span>
            <Rate :value="currentDetail.organizationScore" disabled />
          </div>
        </div>
        <div class="detail-comment">
          <h4>评价内容</h4>
          <p>{{ currentDetail.comment }}</p>
        </div>
      </div>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.feedback-manage-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }
}

.feedback-detail {
  .detail-header {
    margin-bottom: 16px;

    h3 {
      margin: 0 0 4px 0;
    }

    p {
      margin: 0;
      color: #8c8c8c;
      font-size: 13px;
    }
  }

  .detail-module {
    margin-bottom: 16px;
  }

  .detail-scores {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    padding: 16px;
    background: #fafafa;
    border-radius: 8px;
    margin-bottom: 16px;

    .score-item {
      .label {
        display: block;
        font-size: 12px;
        color: #8c8c8c;
        margin-bottom: 4px;
      }
    }
  }

  .detail-comment {
    h4 {
      margin: 0 0 8px 0;
      font-size: 14px;
    }

    p {
      margin: 0;
      padding: 12px;
      background: #f5f5f5;
      border-radius: 4px;
      line-height: 1.6;
    }
  }
}
</style>
