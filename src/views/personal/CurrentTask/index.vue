<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Row, Col, Card, Progress, Tag, Button, Steps, Divider, Badge, Tooltip, Avatar, Space } from 'ant-design-vue'
import {
  PlayCircleOutlined,
  BookOutlined,
  FormOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
  VideoCameraOutlined,
  RightOutlined
} from '@ant-design/icons-vue'
import { BaseCard, ChartContainer } from '@/components/common'
import type { EChartsOption } from 'echarts'

const loading = ref(false)

// 当前任务
const currentTask = ref({
  id: '1',
  title: '新课标深度解读',
  module: '模块一',
  progress: 65,
  totalSteps: 5,
  completedSteps: 3,
  deadline: '2024-01-20',
  daysLeft: 5,
  expert: '张教授',
  description: '深入理解新课程标准的核心理念和实施要求，掌握课程目标的制定方法。'
})

// 任务步骤
const taskSteps = ref([
  { id: '1', title: '观看视频课程', status: 'finish', duration: '2小时', completed: true },
  { id: '2', title: '阅读学习资料', status: 'finish', duration: '1.5小时', completed: true },
  { id: '3', title: '完成课后练习', status: 'finish', duration: '1小时', completed: true },
  { id: '4', title: '提交教学设计', status: 'process', duration: '预计2小时', completed: false },
  { id: '5', title: '参加在线研讨', status: 'wait', duration: '1.5小时', completed: false }
])

// 当前进行中的子任务
const currentSubTask = ref({
  title: '提交教学设计',
  description: '根据新课标要求，设计一节完整的课堂教学，包含教学目标、重难点、教学过程等。',
  requirements: [
    '教学设计应包含完整的教学环节',
    '明确体现学科核心素养目标',
    '教学活动设计要有创新性',
    '时长控制在45分钟以内'
  ],
  resources: [
    { name: '教学设计模板.docx', type: 'doc', size: '256KB' },
    { name: '优秀案例参考.pdf', type: 'pdf', size: '1.2MB' },
    { name: '新课标要点解读.mp4', type: 'video', size: '120MB' }
  ],
  deadline: '2024-01-18 18:00'
})

// 学习进度环形图
const progressOption = computed<EChartsOption>(() => ({
  series: [
    {
      type: 'pie',
      radius: ['65%', '85%'],
      center: ['50%', '50%'],
      avoidLabelOverlap: false,
      label: {
        show: true,
        position: 'center',
        formatter: () => `{value|${currentTask.value.progress}%}\n{label|完成进度}`,
        rich: {
          value: { fontSize: 28, fontWeight: 'bold', color: '#262626' },
          label: { fontSize: 12, color: '#8c8c8c', padding: [8, 0, 0, 0] }
        }
      },
      labelLine: { show: false },
      data: [
        { value: currentTask.value.progress, name: '已完成', itemStyle: { color: '#52c41a' } },
        { value: 100 - currentTask.value.progress, name: '未完成', itemStyle: { color: '#f0f0f0' } }
      ]
    }
  ]
}))

// 待完成任务列表
const pendingTasks = ref([
  { id: '2', title: '教学设计实践', module: '模块二', progress: 0, deadline: '2024-01-25' },
  { id: '3', title: '课堂教学实施', module: '模块三', progress: 0, deadline: '2024-02-01' }
])

function getFileIcon(type: string) {
  switch (type) {
    case 'video': return VideoCameraOutlined
    case 'pdf': return FileTextOutlined
    default: return FileTextOutlined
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
  <div class="current-task-page">
    <Row :gutter="[16, 16]">
      <!-- 当前任务卡片 -->
      <Col :xs="24" :lg="16">
        <Card class="task-main-card" :loading="loading">
          <div class="task-header">
            <div class="task-info">
              <Tag color="blue">{{ currentTask.module }}</Tag>
              <h2 class="task-title">{{ currentTask.title }}</h2>
              <p class="task-desc">{{ currentTask.description }}</p>
            </div>
            <div class="task-progress">
              <ChartContainer :option="progressOption" :height="120" />
            </div>
          </div>

          <div class="task-meta">
            <div class="meta-item">
              <ClockCircleOutlined />
              <span>截止日期：{{ currentTask.deadline }}</span>
              <Tag :color="currentTask.daysLeft <= 3 ? 'red' : 'blue'">剩余{{ currentTask.daysLeft }}天</Tag>
            </div>
            <div class="meta-item">
              <Avatar :size="24" style="background: #1677ff">{{ currentTask.expert[0] }}</Avatar>
              <span>主讲专家：{{ currentTask.expert }}</span>
            </div>
          </div>

          <Divider />

          <!-- 任务步骤 -->
          <div class="task-steps">
            <h3>学习步骤</h3>
            <Steps :current="taskSteps.findIndex(s => s.status === 'process')" direction="vertical" size="small">
              <Steps.Step
                v-for="step in taskSteps"
                :key="step.id"
                :title="step.title"
                :status="step.status as any"
              >
                <template #description>
                  <div class="step-desc">
                    <span>{{ step.duration }}</span>
                    <CheckCircleOutlined v-if="step.completed" style="color: #52c41a" />
                  </div>
                </template>
              </Steps.Step>
            </Steps>
          </div>
        </Card>
      </Col>

      <!-- 右侧面板 -->
      <Col :xs="24" :lg="8">
        <!-- 当前子任务 -->
        <BaseCard title="当前任务详情">
          <template #extra>
            <Tag color="processing">进行中</Tag>
          </template>
          <div class="subtask-detail">
            <h4>{{ currentSubTask.title }}</h4>
            <p class="subtask-desc">{{ currentSubTask.description }}</p>

            <div class="requirements">
              <h5>任务要求</h5>
              <ul>
                <li v-for="(req, index) in currentSubTask.requirements" :key="index">{{ req }}</li>
              </ul>
            </div>

            <div class="resources">
              <h5>学习资源</h5>
              <div class="resource-list">
                <div v-for="resource in currentSubTask.resources" :key="resource.name" class="resource-item">
                  <component :is="getFileIcon(resource.type)" class="resource-icon" />
                  <div class="resource-info">
                    <span class="resource-name">{{ resource.name }}</span>
                    <span class="resource-size">{{ resource.size }}</span>
                  </div>
                  <Button type="link" size="small">下载</Button>
                </div>
              </div>
            </div>

            <div class="deadline-info">
              <ClockCircleOutlined />
              <span>提交截止：{{ currentSubTask.deadline }}</span>
            </div>

            <Button type="primary" block style="margin-top: 16px">
              <PlayCircleOutlined /> 开始任务
            </Button>
          </div>
        </BaseCard>

        <!-- 待完成任务 -->
        <BaseCard title="后续任务" style="margin-top: 16px">
          <div class="pending-list">
            <div v-for="task in pendingTasks" :key="task.id" class="pending-item">
              <div class="pending-info">
                <Tag size="small">{{ task.module }}</Tag>
                <span class="pending-title">{{ task.title }}</span>
              </div>
              <div class="pending-meta">
                <span>截止：{{ task.deadline }}</span>
                <RightOutlined />
              </div>
            </div>
          </div>
        </BaseCard>
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.current-task-page {
  .task-main-card {
    .task-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;

      .task-info {
        flex: 1;

        .task-title {
          font-size: 24px;
          font-weight: 700;
          margin: 12px 0 8px 0;
        }

        .task-desc {
          color: @color-text-secondary;
          margin: 0;
        }
      }

      .task-progress {
        width: 140px;
      }
    }

    .task-meta {
      display: flex;
      gap: 24px;
      margin-top: 16px;

      .meta-item {
        display: flex;
        align-items: center;
        gap: 8px;
        color: @color-text-secondary;
        font-size: 13px;
      }
    }

    .task-steps {
      h3 {
        font-size: 16px;
        margin-bottom: 16px;
      }

      .step-desc {
        display: flex;
        align-items: center;
        gap: 8px;
      }
    }
  }

  .subtask-detail {
    h4 {
      font-size: 16px;
      margin: 0 0 8px 0;
    }

    .subtask-desc {
      color: @color-text-secondary;
      font-size: 13px;
      margin-bottom: 16px;
    }

    .requirements, .resources {
      margin-bottom: 16px;

      h5 {
        font-size: 13px;
        color: @color-text-secondary;
        margin-bottom: 8px;
      }

      ul {
        margin: 0;
        padding-left: 20px;

        li {
          font-size: 13px;
          margin-bottom: 4px;
        }
      }
    }

    .resource-list {
      .resource-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px;
        background: @color-bg-secondary;
        border-radius: @radius-base;
        margin-bottom: 8px;

        .resource-icon {
          font-size: 20px;
          color: @color-primary;
        }

        .resource-info {
          flex: 1;

          .resource-name {
            display: block;
            font-size: 13px;
          }

          .resource-size {
            font-size: 11px;
            color: @color-text-tertiary;
          }
        }
      }
    }

    .deadline-info {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px;
      background: fade(@color-warning, 10%);
      border-radius: @radius-base;
      color: @color-warning;
      font-size: 13px;
    }
  }

  .pending-list {
    .pending-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid @color-border-light;
      cursor: pointer;
      transition: background 0.2s;

      &:last-child {
        border-bottom: none;
      }

      &:hover {
        background: @color-bg-secondary;
        margin: 0 -12px;
        padding: 12px;
      }

      .pending-info {
        display: flex;
        align-items: center;
        gap: 8px;

        .pending-title {
          font-weight: 500;
        }
      }

      .pending-meta {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        color: @color-text-tertiary;
      }
    }
  }
}
</style>
