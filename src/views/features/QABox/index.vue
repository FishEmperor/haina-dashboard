<script setup lang="ts">
import { ref, onMounted, reactive, computed } from 'vue'
import { Input, Button, Tag, Avatar, Space, Tabs, Empty, Badge, Tooltip, Modal, Form, Select, message, Spin } from 'ant-design-vue'
import { SearchOutlined, SendOutlined, UserOutlined, QuestionCircleOutlined, CheckCircleOutlined, ClockCircleOutlined, LikeOutlined, MessageOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'
import dayjs from 'dayjs'

const loading = ref(false)
const activeTab = ref('all')
const replyModalVisible = ref(false)
const askModalVisible = ref(false)
const currentQuestion = ref<any>(null)

const searchKeyword = ref('')
const replyContent = ref('')

const askFormRef = ref()
const askForm = reactive({
  title: '',
  content: '',
  category: undefined,
  isAnonymous: false
})

const askFormRules = {
  title: [{ required: true, message: '请输入问题标题' }],
  content: [{ required: true, message: '请输入问题内容' }],
  category: [{ required: true, message: '请选择问题分类' }]
}

const categoryOptions = [
  { value: 'training', label: '培训相关' },
  { value: 'system', label: '系统使用' },
  { value: 'schedule', label: '课程安排' },
  { value: 'certificate', label: '证书学分' },
  { value: 'other', label: '其他问题' }
]

const questions = ref([
  {
    id: '1',
    title: '如何查看我的学习进度？',
    content: '请问在哪里可以看到我参加培训的学习进度和完成情况？',
    category: 'system',
    categoryName: '系统使用',
    asker: '张老师',
    askerId: 'user001',
    isAnonymous: false,
    status: 'answered',
    createdAt: '2024-01-15 10:30:00',
    viewCount: 156,
    likeCount: 12,
    answers: [
      {
        id: '1-1',
        content: '您好！您可以在"个人成长台"中的"我的学习档案"页面查看您的学习进度。该页面会展示您参加的所有培训课程、学习时长、完成率等详细信息。',
        responder: '客服小王',
        responderId: 'admin001',
        createdAt: '2024-01-15 11:00:00',
        isAccepted: true
      }
    ]
  },
  {
    id: '2',
    title: '培训证书什么时候发放？',
    content: '我已经完成了"新课标解读"模块的全部学习内容，请问证书什么时候可以领取？',
    category: 'certificate',
    categoryName: '证书学分',
    asker: '匿名用户',
    askerId: 'user002',
    isAnonymous: true,
    status: 'pending',
    createdAt: '2024-01-15 14:20:00',
    viewCount: 89,
    likeCount: 5,
    answers: []
  },
  {
    id: '3',
    title: '线下培训的地点在哪里？',
    content: '下周二的数学教研专项培训，请问具体在什么地方举行？需要自己准备什么材料吗？',
    category: 'schedule',
    categoryName: '课程安排',
    asker: '李老师',
    askerId: 'user003',
    isAnonymous: false,
    status: 'answered',
    createdAt: '2024-01-14 09:15:00',
    viewCount: 234,
    likeCount: 18,
    answers: [
      {
        id: '3-1',
        content: '您好！下周二的培训地点在杭州二中报告厅（地址：杭州市上城区XX路XX号）。请携带工作证和笔记本电脑参加。详细信息已发送到您的邮箱，请注意查收。',
        responder: '项目经理',
        responderId: 'admin002',
        createdAt: '2024-01-14 10:30:00',
        isAccepted: true
      }
    ]
  },
  {
    id: '4',
    title: '如何修改个人信息？',
    content: '我的手机号码更换了，请问在哪里可以修改个人的联系方式？',
    category: 'system',
    categoryName: '系统使用',
    asker: '王老师',
    askerId: 'user004',
    isAnonymous: false,
    status: 'processing',
    createdAt: '2024-01-13 16:45:00',
    viewCount: 67,
    likeCount: 3,
    answers: []
  },
  {
    id: '5',
    title: '可以重复学习已完成的课程吗？',
    content: '有些课程内容我想再复习一下，请问已经标记为"已完成"的课程还能重新学习吗？',
    category: 'training',
    categoryName: '培训相关',
    asker: '陈老师',
    askerId: 'user005',
    isAnonymous: false,
    status: 'answered',
    createdAt: '2024-01-12 11:20:00',
    viewCount: 312,
    likeCount: 45,
    answers: [
      {
        id: '5-1',
        content: '可以的！所有已完成的课程内容都会保存在您的学习记录中，您可以随时返回复习。进入"我的学习档案"，点击已完成的课程即可重新观看学习内容。',
        responder: '客服小李',
        responderId: 'admin003',
        createdAt: '2024-01-12 13:00:00',
        isAccepted: true
      }
    ]
  }
])

const filteredQuestions = computed(() => {
  let result = questions.value

  // 按状态筛选
  if (activeTab.value !== 'all') {
    result = result.filter(q => q.status === activeTab.value)
  }

  // 按关键词搜索
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(q =>
      q.title.toLowerCase().includes(keyword) ||
      q.content.toLowerCase().includes(keyword)
    )
  }

  return result
})

const statusCounts = computed(() => {
  return {
    all: questions.value.length,
    pending: questions.value.filter(q => q.status === 'pending').length,
    processing: questions.value.filter(q => q.status === 'processing').length,
    answered: questions.value.filter(q => q.status === 'answered').length
  }
})

function getStatusTag(status: string) {
  const config: Record<string, { color: string; text: string; icon: any }> = {
    pending: { color: 'orange', text: '待回复', icon: ClockCircleOutlined },
    processing: { color: 'blue', text: '处理中', icon: QuestionCircleOutlined },
    answered: { color: 'green', text: '已回复', icon: CheckCircleOutlined }
  }
  return config[status] || { color: 'default', text: status, icon: QuestionCircleOutlined }
}

function handleViewQuestion(question: any) {
  currentQuestion.value = question
  // 增加浏览次数
  question.viewCount++
  replyModalVisible.value = true
}

function handleAsk() {
  Object.assign(askForm, { title: '', content: '', category: undefined, isAnonymous: false })
  askModalVisible.value = true
}

async function handleSubmitAsk() {
  try {
    await askFormRef.value.validate()
    const category = categoryOptions.find(c => c.value === askForm.category)
    questions.value.unshift({
      id: String(Date.now()),
      title: askForm.title,
      content: askForm.content,
      category: askForm.category,
      categoryName: category?.label || '',
      asker: askForm.isAnonymous ? '匿名用户' : '当前用户',
      askerId: 'current_user',
      isAnonymous: askForm.isAnonymous,
      status: 'pending',
      createdAt: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      viewCount: 0,
      likeCount: 0,
      answers: []
    } as any)
    message.success('提问成功，请等待回复')
    askModalVisible.value = false
  } catch (error) {
    // validation failed
  }
}

function handleReply() {
  if (!replyContent.value.trim()) {
    message.warning('请输入回复内容')
    return
  }
  if (currentQuestion.value) {
    currentQuestion.value.answers.push({
      id: String(Date.now()),
      content: replyContent.value,
      responder: '当前用户',
      responderId: 'current_user',
      createdAt: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      isAccepted: false
    })
    if (currentQuestion.value.status === 'pending') {
      currentQuestion.value.status = 'processing'
    }
    replyContent.value = ''
    message.success('回复成功')
  }
}

function handleLike(question: any) {
  question.likeCount++
  message.success('点赞成功')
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
  <div class="qa-box-page">
    <BaseCard>
      <div class="header-bar">
        <Space>
          <Input
            v-model:value="searchKeyword"
            placeholder="搜索问题..."
            style="width: 300px"
            allow-clear
          >
            <template #prefix><SearchOutlined /></template>
          </Input>
        </Space>
        <Button type="primary" @click="handleAsk">
          <QuestionCircleOutlined /> 我要提问
        </Button>
      </div>

      <Tabs v-model:activeKey="activeTab">
        <Tabs.TabPane key="all">
          <template #tab>
            <Badge :count="statusCounts.all" :offset="[10, 0]">全部问题</Badge>
          </template>
        </Tabs.TabPane>
        <Tabs.TabPane key="pending">
          <template #tab>
            <Badge :count="statusCounts.pending" :offset="[10, 0]">待回复</Badge>
          </template>
        </Tabs.TabPane>
        <Tabs.TabPane key="processing">
          <template #tab>
            <Badge :count="statusCounts.processing" :offset="[10, 0]">处理中</Badge>
          </template>
        </Tabs.TabPane>
        <Tabs.TabPane key="answered">
          <template #tab>
            <Badge :count="statusCounts.answered" :offset="[10, 0]">已回复</Badge>
          </template>
        </Tabs.TabPane>
      </Tabs>

      <Spin :spinning="loading">
        <div class="question-list">
          <div v-if="filteredQuestions.length === 0" class="empty-state">
            <Empty description="暂无问题" />
          </div>
          <div
            v-for="question in filteredQuestions"
            :key="question.id"
            class="question-item"
            @click="handleViewQuestion(question)"
          >
            <div class="question-header">
              <div class="title-row">
                <Tag :color="getStatusTag(question.status).color">
                  {{ getStatusTag(question.status).text }}
                </Tag>
                <span class="category-tag">{{ question.categoryName }}</span>
                <h3 class="title">{{ question.title }}</h3>
              </div>
              <div class="meta">
                <Space>
                  <span class="asker">
                    <Avatar :size="20"><template #icon><UserOutlined /></template></Avatar>
                    {{ question.asker }}
                  </span>
                  <span class="time">{{ question.createdAt }}</span>
                </Space>
              </div>
            </div>
            <p class="content">{{ question.content }}</p>
            <div class="question-footer">
              <Space>
                <Tooltip title="浏览">
                  <span class="stat"><MessageOutlined /> {{ question.viewCount }}</span>
                </Tooltip>
                <Tooltip title="点赞">
                  <span class="stat" @click.stop="handleLike(question)">
                    <LikeOutlined /> {{ question.likeCount }}
                  </span>
                </Tooltip>
                <span v-if="question.answers.length > 0" class="answer-count">
                  {{ question.answers.length }} 条回复
                </span>
              </Space>
            </div>
          </div>
        </div>
      </Spin>
    </BaseCard>

    <!-- 问题详情弹窗 -->
    <Modal
      v-model:open="replyModalVisible"
      :title="currentQuestion?.title"
      width="700px"
      :footer="null"
    >
      <div v-if="currentQuestion" class="question-detail">
        <div class="detail-header">
          <Space>
            <Tag :color="getStatusTag(currentQuestion.status).color">
              {{ getStatusTag(currentQuestion.status).text }}
            </Tag>
            <span class="category-tag">{{ currentQuestion.categoryName }}</span>
          </Space>
          <div class="meta">
            <span>{{ currentQuestion.asker }} · {{ currentQuestion.createdAt }}</span>
          </div>
        </div>
        <div class="detail-content">
          <p>{{ currentQuestion.content }}</p>
        </div>

        <div class="answers-section">
          <h4>回复 ({{ currentQuestion.answers.length }})</h4>
          <div v-if="currentQuestion.answers.length === 0" class="no-answers">
            暂无回复
          </div>
          <div v-for="answer in currentQuestion.answers" :key="answer.id" class="answer-item">
            <div class="answer-header">
              <Space>
                <Avatar :size="24"><template #icon><UserOutlined /></template></Avatar>
                <span class="responder">{{ answer.responder }}</span>
                <Tag v-if="answer.isAccepted" color="green" size="small">已采纳</Tag>
              </Space>
              <span class="time">{{ answer.createdAt }}</span>
            </div>
            <p class="answer-content">{{ answer.content }}</p>
          </div>
        </div>

        <div class="reply-section">
          <Input.TextArea
            v-model:value="replyContent"
            placeholder="输入您的回复..."
            :rows="3"
          />
          <div class="reply-actions">
            <Button type="primary" @click="handleReply">
              <SendOutlined /> 发送回复
            </Button>
          </div>
        </div>
      </div>
    </Modal>

    <!-- 提问弹窗 -->
    <Modal
      v-model:open="askModalVisible"
      title="我要提问"
      width="600px"
      @ok="handleSubmitAsk"
    >
      <Form
        ref="askFormRef"
        :model="askForm"
        :rules="askFormRules"
        layout="vertical"
        style="margin-top: 16px"
      >
        <Form.Item label="问题分类" name="category">
          <Select v-model:value="askForm.category" :options="categoryOptions" placeholder="请选择问题分类" />
        </Form.Item>
        <Form.Item label="问题标题" name="title">
          <Input v-model:value="askForm.title" placeholder="请简要描述您的问题" :maxlength="100" show-count />
        </Form.Item>
        <Form.Item label="问题详情" name="content">
          <Input.TextArea v-model:value="askForm.content" placeholder="请详细描述您的问题" :rows="4" :maxlength="500" show-count />
        </Form.Item>
        <Form.Item>
          <Space>
            <input type="checkbox" v-model="askForm.isAnonymous" />
            <span>匿名提问</span>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  </div>
</template>

<style lang="less" scoped>
.qa-box-page {
  .header-bar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
  }

  .question-list {
    .question-item {
      padding: 16px;
      border: 1px solid #f0f0f0;
      border-radius: 8px;
      margin-bottom: 12px;
      cursor: pointer;
      transition: all 0.3s;

      &:hover {
        border-color: #1677ff;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      }

      .question-header {
        margin-bottom: 8px;

        .title-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;

          .category-tag {
            font-size: 12px;
            color: #8c8c8c;
          }

          .title {
            margin: 0;
            font-size: 16px;
            font-weight: 500;
          }
        }

        .meta {
          font-size: 12px;
          color: #8c8c8c;

          .asker {
            display: flex;
            align-items: center;
            gap: 4px;
          }
        }
      }

      .content {
        color: #666;
        margin: 0 0 12px 0;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .question-footer {
        .stat {
          color: #8c8c8c;
          cursor: pointer;

          &:hover {
            color: #1677ff;
          }
        }

        .answer-count {
          color: #1677ff;
        }
      }
    }
  }

  .empty-state {
    padding: 48px;
  }

  .question-detail {
    .detail-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;

      .category-tag {
        font-size: 12px;
        color: #8c8c8c;
      }

      .meta {
        font-size: 12px;
        color: #8c8c8c;
      }
    }

    .detail-content {
      padding: 16px;
      background: #f5f5f5;
      border-radius: 8px;
      margin-bottom: 24px;

      p {
        margin: 0;
      }
    }

    .answers-section {
      margin-bottom: 24px;

      h4 {
        margin-bottom: 12px;
        padding-bottom: 8px;
        border-bottom: 1px solid #f0f0f0;
      }

      .no-answers {
        text-align: center;
        color: #8c8c8c;
        padding: 24px;
      }

      .answer-item {
        padding: 12px;
        background: #fafafa;
        border-radius: 8px;
        margin-bottom: 8px;

        .answer-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;

          .responder {
            font-weight: 500;
          }

          .time {
            font-size: 12px;
            color: #8c8c8c;
          }
        }

        .answer-content {
          margin: 0;
          color: #333;
        }
      }
    }

    .reply-section {
      .reply-actions {
        margin-top: 12px;
        text-align: right;
      }
    }
  }
}
</style>
