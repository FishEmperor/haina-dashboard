<script setup lang="ts">
import { ref, onMounted, reactive, computed } from 'vue'
import { Table, Button, Input, Select, Tag, Space, DatePicker, Timeline, Modal, Descriptions, Avatar, Progress, Tabs, Badge } from 'ant-design-vue'
import { SearchOutlined, DownloadOutlined, EyeOutlined, UserOutlined, EnvironmentOutlined, ClockCircleOutlined, PlayCircleOutlined, CheckCircleOutlined } from '@ant-design/icons-vue'
import { BaseCard, MetricCard } from '@/components/common'
import dayjs from 'dayjs'

const { RangePicker } = DatePicker
const loading = ref(false)
const detailVisible = ref(false)
const currentRecord = ref<any>(null)

const searchForm = reactive({
  keyword: '',
  schoolId: undefined,
  moduleId: undefined,
  dateRange: []
})

const schoolOptions = [
  { value: '1', label: '杭州市第二中学' },
  { value: '2', label: '杭州高级中学' },
  { value: '3', label: '宁波外国语学校' },
  { value: '4', label: '温州中学' }
]

const moduleOptions = [
  { value: '1', label: '新课标解读' },
  { value: '2', label: '教学设计优化' },
  { value: '3', label: '班级管理艺术' }
]

// 统计指标
const summaryStats = ref({
  totalVisits: 15680,
  uniqueUsers: 2890,
  avgDuration: 45.6,
  completionRate: 78.5,
  todayVisits: 456,
  activeUsers: 234
})

const dataSource = ref([
  {
    id: '1',
    teacherName: '张明',
    schoolName: '杭州市第二中学',
    subject: '数学',
    moduleName: '新课标解读',
    totalDuration: 180,
    completedSessions: 8,
    totalSessions: 10,
    completionRate: 80,
    lastVisitAt: '2024-01-15 14:30:00',
    footprints: [
      { time: '2024-01-15 14:30:00', action: 'view', content: '观看视频：新课标核心理念', duration: 25 },
      { time: '2024-01-15 14:05:00', action: 'complete', content: '完成测验：课标理解检测', score: 92 },
      { time: '2024-01-15 13:40:00', action: 'view', content: '观看视频：学科素养解读', duration: 20 },
      { time: '2024-01-14 16:20:00', action: 'download', content: '下载资料：新课标全文PDF' },
      { time: '2024-01-14 15:30:00', action: 'view', content: '观看视频：评价方式改革', duration: 30 }
    ]
  },
  {
    id: '2',
    teacherName: '李华',
    schoolName: '杭州高级中学',
    subject: '语文',
    moduleName: '教学设计优化',
    totalDuration: 156,
    completedSessions: 6,
    totalSessions: 8,
    completionRate: 75,
    lastVisitAt: '2024-01-15 11:20:00',
    footprints: [
      { time: '2024-01-15 11:20:00', action: 'view', content: '观看视频：单元整体设计', duration: 35 },
      { time: '2024-01-15 10:45:00', action: 'submit', content: '提交作业：教学设计方案' },
      { time: '2024-01-14 09:30:00', action: 'view', content: '观看视频：大单元教学', duration: 28 }
    ]
  },
  {
    id: '3',
    teacherName: '王芳',
    schoolName: '宁波外国语学校',
    subject: '英语',
    moduleName: '新课标解读',
    totalDuration: 210,
    completedSessions: 10,
    totalSessions: 10,
    completionRate: 100,
    lastVisitAt: '2024-01-14 18:45:00',
    footprints: [
      { time: '2024-01-14 18:45:00', action: 'complete', content: '完成课程：获得结业证书' },
      { time: '2024-01-14 18:00:00', action: 'complete', content: '完成测验：综合考核', score: 95 },
      { time: '2024-01-14 17:15:00', action: 'view', content: '观看视频：课程总结', duration: 15 }
    ]
  },
  {
    id: '4',
    teacherName: '陈刚',
    schoolName: '温州中学',
    subject: '物理',
    moduleName: '班级管理艺术',
    totalDuration: 95,
    completedSessions: 4,
    totalSessions: 8,
    completionRate: 50,
    lastVisitAt: '2024-01-13 16:10:00',
    footprints: [
      { time: '2024-01-13 16:10:00', action: 'view', content: '观看视频：班级文化建设', duration: 22 },
      { time: '2024-01-13 15:30:00', action: 'pause', content: '暂停学习：班主任职责' },
      { time: '2024-01-12 10:20:00', action: 'view', content: '观看视频：学生心理辅导', duration: 18 }
    ]
  },
  {
    id: '5',
    teacherName: '赵丽',
    schoolName: '杭州市第二中学',
    subject: '化学',
    moduleName: '教学设计优化',
    totalDuration: 142,
    completedSessions: 5,
    totalSessions: 8,
    completionRate: 62.5,
    lastVisitAt: '2024-01-15 09:30:00',
    footprints: [
      { time: '2024-01-15 09:30:00', action: 'view', content: '观看视频：实验教学设计', duration: 28 },
      { time: '2024-01-14 14:20:00', action: 'comment', content: '发表评论：实验课设计心得' },
      { time: '2024-01-14 13:50:00', action: 'view', content: '观看视频：探究式教学', duration: 32 }
    ]
  }
])

const columns = [
  { title: '教师', key: 'teacher', width: 180 },
  { title: '学校', dataIndex: 'schoolName', key: 'schoolName', width: 160 },
  { title: '学科', dataIndex: 'subject', key: 'subject', width: 80 },
  { title: '模块', dataIndex: 'moduleName', key: 'moduleName', width: 140 },
  { title: '学习时长', key: 'duration', width: 120 },
  { title: '完成进度', key: 'progress', width: 180 },
  { title: '最后访问', dataIndex: 'lastVisitAt', key: 'lastVisitAt', width: 160 },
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
  Object.assign(searchForm, { keyword: '', schoolId: undefined, moduleId: undefined, dateRange: [] })
  loadData()
}

function handleView(record: any) {
  currentRecord.value = record
  detailVisible.value = true
}

function handleExport() {
  Modal.confirm({
    title: '导出确认',
    content: '确定要导出足迹信息表吗？',
    onOk() {
      setTimeout(() => {
        Modal.success({
          title: '导出成功',
          content: '文件已开始下载'
        })
      }, 1000)
    }
  })
}

function getActionIcon(action: string) {
  const icons: Record<string, any> = {
    view: PlayCircleOutlined,
    complete: CheckCircleOutlined,
    download: DownloadOutlined,
    submit: CheckCircleOutlined,
    comment: UserOutlined,
    pause: ClockCircleOutlined
  }
  return icons[action] || ClockCircleOutlined
}

function getActionColor(action: string) {
  const colors: Record<string, string> = {
    view: 'blue',
    complete: 'green',
    download: 'purple',
    submit: 'cyan',
    comment: 'orange',
    pause: 'default'
  }
  return colors[action] || 'default'
}

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (hours > 0) {
    return `${hours}小时${mins}分钟`
  }
  return `${mins}分钟`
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
  <div class="footprint-table-page">
    <!-- 统计卡片 -->
    <div class="stats-row">
      <MetricCard title="总访问次数" :value="summaryStats.totalVisits" />
      <MetricCard title="独立用户数" :value="summaryStats.uniqueUsers" suffix="人" />
      <MetricCard title="平均学习时长" :value="summaryStats.avgDuration" suffix="分钟" />
      <MetricCard title="平均完成率" :value="summaryStats.completionRate" suffix="%" />
      <MetricCard title="今日访问" :value="summaryStats.todayVisits" />
      <MetricCard title="在线用户" :value="summaryStats.activeUsers" suffix="人" trend="up" :trendValue="12" />
    </div>

    <BaseCard>
      <div class="search-bar">
        <Space wrap>
          <Input v-model:value="searchForm.keyword" placeholder="教师姓名" style="width: 150px" allow-clear>
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Select v-model:value="searchForm.schoolId" :options="schoolOptions" placeholder="学校" style="width: 160px" allow-clear />
          <Select v-model:value="searchForm.moduleId" :options="moduleOptions" placeholder="模块" style="width: 140px" allow-clear />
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
          <template v-if="column.key === 'teacher'">
            <div style="display: flex; align-items: center; gap: 8px">
              <Avatar :size="32"><template #icon><UserOutlined /></template></Avatar>
              <div>
                <div style="font-weight: 500">{{ record.teacherName }}</div>
                <div style="font-size: 12px; color: #8c8c8c">{{ record.subject }}</div>
              </div>
            </div>
          </template>
          <template v-else-if="column.key === 'duration'">
            <Space>
              <ClockCircleOutlined />
              <span>{{ formatDuration(record.totalDuration) }}</span>
            </Space>
          </template>
          <template v-else-if="column.key === 'progress'">
            <div>
              <Progress
                :percent="record.completionRate"
                :status="record.completionRate >= 100 ? 'success' : 'active'"
                :stroke-width="6"
                style="width: 120px"
              />
              <div style="font-size: 12px; color: #8c8c8c">
                {{ record.completedSessions }}/{{ record.totalSessions }} 节
              </div>
            </div>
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
    <Modal v-model:open="detailVisible" title="学习足迹详情" width="800px" :footer="null">
      <div v-if="currentRecord" class="detail-content">
        <Descriptions :column="3" bordered size="small" style="margin-bottom: 24px">
          <Descriptions.Item label="教师姓名">{{ currentRecord.teacherName }}</Descriptions.Item>
          <Descriptions.Item label="所属学校">{{ currentRecord.schoolName }}</Descriptions.Item>
          <Descriptions.Item label="任教学科">{{ currentRecord.subject }}</Descriptions.Item>
          <Descriptions.Item label="学习模块">{{ currentRecord.moduleName }}</Descriptions.Item>
          <Descriptions.Item label="学习时长">{{ formatDuration(currentRecord.totalDuration) }}</Descriptions.Item>
          <Descriptions.Item label="完成进度">
            <Progress :percent="currentRecord.completionRate" :stroke-width="6" style="width: 100px" />
          </Descriptions.Item>
        </Descriptions>

        <div class="footprint-timeline">
          <h4>学习轨迹</h4>
          <Timeline mode="left">
            <Timeline.Item
              v-for="(fp, index) in currentRecord.footprints"
              :key="index"
              :color="getActionColor(fp.action)"
            >
              <template #dot>
                <component :is="getActionIcon(fp.action)" style="font-size: 16px" />
              </template>
              <div class="timeline-item">
                <div class="time">{{ fp.time }}</div>
                <div class="content">
                  {{ fp.content }}
                  <Tag v-if="fp.duration" color="blue" size="small" style="margin-left: 8px">
                    {{ fp.duration }}分钟
                  </Tag>
                  <Tag v-if="fp.score" color="green" size="small" style="margin-left: 8px">
                    {{ fp.score }}分
                  </Tag>
                </div>
              </div>
            </Timeline.Item>
          </Timeline>
        </div>
      </div>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.footprint-table-page {
  .stats-row {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 16px;
    margin-bottom: 16px;
  }

  .search-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;
  }

  .detail-content {
    .footprint-timeline {
      h4 {
        margin-bottom: 16px;
        font-weight: 500;
      }

      .timeline-item {
        .time {
          font-size: 12px;
          color: #8c8c8c;
          margin-bottom: 4px;
        }

        .content {
          font-size: 14px;
        }
      }
    }
  }
}
</style>
