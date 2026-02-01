<script setup lang="ts">
import { ref, onMounted, reactive, computed } from 'vue'
import { Table, Button, Input, Select, Tag, Space, DatePicker, Progress, Tooltip, Modal, Descriptions, Statistic, Row, Col } from 'ant-design-vue'
import { SearchOutlined, DownloadOutlined, EyeOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons-vue'
import { BaseCard, MetricCard } from '@/components/common'

const { RangePicker } = DatePicker
const loading = ref(false)
const detailVisible = ref(false)
const currentRecord = ref<any>(null)

const searchForm = reactive({
  keyword: '',
  regionId: undefined,
  moduleId: undefined,
  dateRange: []
})

const regionOptions = [
  { value: '1', label: '杭州市' },
  { value: '2', label: '宁波市' },
  { value: '3', label: '温州市' },
  { value: '4', label: '绍兴市' }
]

const moduleOptions = [
  { value: '1', label: '新课标解读' },
  { value: '2', label: '教学设计优化' },
  { value: '3', label: '班级管理艺术' },
  { value: '4', label: '信息技术融合' }
]

// 统计指标
const summaryStats = ref({
  totalSchools: 120,
  selectedSchools: 98,
  selectionRate: 81.7,
  totalTeachers: 3560,
  selectedTeachers: 2890,
  avgModuleCount: 3.2
})

const dataSource = ref([
  {
    id: '1',
    schoolName: '杭州市第二中学',
    regionName: '杭州市',
    teacherCount: 156,
    selectedCount: 142,
    selectionRate: 91.0,
    moduleSelections: [
      { moduleId: '1', moduleName: '新课标解读', selected: true, teacherCount: 142 },
      { moduleId: '2', moduleName: '教学设计优化', selected: true, teacherCount: 98 },
      { moduleId: '3', moduleName: '班级管理艺术', selected: true, teacherCount: 45 },
      { moduleId: '4', moduleName: '信息技术融合', selected: false, teacherCount: 0 }
    ],
    updatedAt: '2024-01-15 10:30:00'
  },
  {
    id: '2',
    schoolName: '杭州高级中学',
    regionName: '杭州市',
    teacherCount: 134,
    selectedCount: 120,
    selectionRate: 89.6,
    moduleSelections: [
      { moduleId: '1', moduleName: '新课标解读', selected: true, teacherCount: 120 },
      { moduleId: '2', moduleName: '教学设计优化', selected: true, teacherCount: 85 },
      { moduleId: '3', moduleName: '班级管理艺术', selected: false, teacherCount: 0 },
      { moduleId: '4', moduleName: '信息技术融合', selected: true, teacherCount: 67 }
    ],
    updatedAt: '2024-01-14 16:20:00'
  },
  {
    id: '3',
    schoolName: '宁波外国语学校',
    regionName: '宁波市',
    teacherCount: 98,
    selectedCount: 75,
    selectionRate: 76.5,
    moduleSelections: [
      { moduleId: '1', moduleName: '新课标解读', selected: true, teacherCount: 75 },
      { moduleId: '2', moduleName: '教学设计优化', selected: true, teacherCount: 62 },
      { moduleId: '3', moduleName: '班级管理艺术', selected: true, teacherCount: 38 },
      { moduleId: '4', moduleName: '信息技术融合', selected: true, teacherCount: 55 }
    ],
    updatedAt: '2024-01-14 14:15:00'
  },
  {
    id: '4',
    schoolName: '温州中学',
    regionName: '温州市',
    teacherCount: 112,
    selectedCount: 89,
    selectionRate: 79.5,
    moduleSelections: [
      { moduleId: '1', moduleName: '新课标解读', selected: true, teacherCount: 89 },
      { moduleId: '2', moduleName: '教学设计优化', selected: false, teacherCount: 0 },
      { moduleId: '3', moduleName: '班级管理艺术', selected: true, teacherCount: 42 },
      { moduleId: '4', moduleName: '信息技术融合', selected: true, teacherCount: 56 }
    ],
    updatedAt: '2024-01-13 11:45:00'
  },
  {
    id: '5',
    schoolName: '绍兴一中',
    regionName: '绍兴市',
    teacherCount: 88,
    selectedCount: 65,
    selectionRate: 73.9,
    moduleSelections: [
      { moduleId: '1', moduleName: '新课标解读', selected: true, teacherCount: 65 },
      { moduleId: '2', moduleName: '教学设计优化', selected: true, teacherCount: 48 },
      { moduleId: '3', moduleName: '班级管理艺术', selected: false, teacherCount: 0 },
      { moduleId: '4', moduleName: '信息技术融合', selected: false, teacherCount: 0 }
    ],
    updatedAt: '2024-01-12 09:30:00'
  }
])

const columns = [
  { title: '学校名称', dataIndex: 'schoolName', key: 'schoolName', width: 180 },
  { title: '所属区域', dataIndex: 'regionName', key: 'regionName', width: 100 },
  { title: '教师总数', dataIndex: 'teacherCount', key: 'teacherCount', width: 100 },
  { title: '勾选人数', dataIndex: 'selectedCount', key: 'selectedCount', width: 100 },
  { title: '勾选率', key: 'selectionRate', width: 150 },
  { title: '模块勾选', key: 'modules', width: 250 },
  { title: '更新时间', dataIndex: 'updatedAt', key: 'updatedAt', width: 160 },
  { title: '操作', key: 'action', width: 100, fixed: 'right' }
]

const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 5,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number) => `共 ${total} 条`
})

function handleSearch() {
  loadData()
}

function handleReset() {
  Object.assign(searchForm, { keyword: '', regionId: undefined, moduleId: undefined, dateRange: [] })
  loadData()
}

function handleView(record: any) {
  currentRecord.value = record
  detailVisible.value = true
}

function handleExport() {
  Modal.confirm({
    title: '导出确认',
    content: '确定要导出勾选情况表吗？',
    onOk() {
      // 模拟导出
      setTimeout(() => {
        Modal.success({
          title: '导出成功',
          content: '文件已开始下载'
        })
      }, 1000)
    }
  })
}

function getProgressStatus(rate: number) {
  if (rate >= 85) return 'success'
  if (rate >= 70) return 'normal'
  return 'exception'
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
  <div class="selection-table-page">
    <!-- 统计卡片 -->
    <Row :gutter="16" style="margin-bottom: 16px">
      <Col :span="4">
        <MetricCard title="学校总数" :value="summaryStats.totalSchools" suffix="所" />
      </Col>
      <Col :span="4">
        <MetricCard title="已勾选学校" :value="summaryStats.selectedSchools" suffix="所" />
      </Col>
      <Col :span="4">
        <MetricCard title="学校勾选率" :value="summaryStats.selectionRate" suffix="%" />
      </Col>
      <Col :span="4">
        <MetricCard title="教师总数" :value="summaryStats.totalTeachers" suffix="人" />
      </Col>
      <Col :span="4">
        <MetricCard title="已勾选教师" :value="summaryStats.selectedTeachers" suffix="人" />
      </Col>
      <Col :span="4">
        <MetricCard title="平均勾选模块" :value="summaryStats.avgModuleCount" suffix="个" />
      </Col>
    </Row>

    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="学校名称" style="width: 180px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.regionId" :options="regionOptions" placeholder="区域" style="width: 120px" allow-clear />
          <Select v-model:value="searchForm.moduleId" :options="moduleOptions" placeholder="模块" style="width: 150px" allow-clear />
          <RangePicker v-model:value="searchForm.dateRange" />
          <Button type="primary" @click="handleSearch">查询</Button>
          <Button @click="handleReset">重置</Button>
        </Space>
        <Button type="primary" @click="handleExport"><DownloadOutlined /> 导出</Button>
      </div>

      <Table
        :columns="columns"
        :data-source="dataSource"
        :loading="loading"
        :pagination="pagination"
        row-key="id"
        :scroll="{ x: 1200 }"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'selectionRate'">
            <Progress
              :percent="record.selectionRate"
              :status="getProgressStatus(record.selectionRate)"
              :stroke-width="8"
              style="width: 120px"
            />
          </template>
          <template v-else-if="column.key === 'modules'">
            <Space :size="4">
              <Tooltip v-for="m in record.moduleSelections" :key="m.moduleId" :title="`${m.moduleName}: ${m.teacherCount}人`">
                <Tag :color="m.selected ? 'green' : 'default'">
                  <CheckCircleOutlined v-if="m.selected" />
                  <CloseCircleOutlined v-else />
                  {{ m.moduleName.substring(0, 4) }}
                </Tag>
              </Tooltip>
            </Space>
          </template>
          <template v-else-if="column.key === 'action'">
            <Button type="link" size="small" @click="handleView(record)">
              <EyeOutlined /> 详情
            </Button>
          </template>
        </template>
      </Table>
    </BaseCard>

    <!-- 详情弹窗 -->
    <Modal v-model:open="detailVisible" title="勾选详情" width="700px" :footer="null">
      <div v-if="currentRecord" class="detail-content">
        <Descriptions :column="2" bordered size="small">
          <Descriptions.Item label="学校名称">{{ currentRecord.schoolName }}</Descriptions.Item>
          <Descriptions.Item label="所属区域">{{ currentRecord.regionName }}</Descriptions.Item>
          <Descriptions.Item label="教师总数">{{ currentRecord.teacherCount }} 人</Descriptions.Item>
          <Descriptions.Item label="勾选人数">{{ currentRecord.selectedCount }} 人</Descriptions.Item>
          <Descriptions.Item label="勾选率" :span="2">
            <Progress :percent="currentRecord.selectionRate" :status="getProgressStatus(currentRecord.selectionRate)" />
          </Descriptions.Item>
        </Descriptions>

        <div class="module-detail" style="margin-top: 24px">
          <h4>模块勾选详情</h4>
          <Table
            :columns="[
              { title: '模块名称', dataIndex: 'moduleName', key: 'moduleName' },
              { title: '勾选状态', key: 'selected', width: 120 },
              { title: '勾选人数', dataIndex: 'teacherCount', key: 'teacherCount', width: 120 }
            ]"
            :data-source="currentRecord.moduleSelections"
            :pagination="false"
            row-key="moduleId"
            size="small"
          >
            <template #bodyCell="{ column, record: r }">
              <template v-if="column.key === 'selected'">
                <Tag :color="r.selected ? 'green' : 'red'">
                  {{ r.selected ? '已勾选' : '未勾选' }}
                </Tag>
              </template>
            </template>
          </Table>
        </div>
      </div>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.selection-table-page {
  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }

  .detail-content {
    h4 {
      margin-bottom: 12px;
      font-weight: 500;
    }
  }
}
</style>
