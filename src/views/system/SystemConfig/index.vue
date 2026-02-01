<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { Form, Input, InputNumber, Switch, Button, Tabs, message, Divider, Select, Card, Space, Upload, Avatar } from 'ant-design-vue'
import { SaveOutlined, UploadOutlined, ReloadOutlined } from '@ant-design/icons-vue'
import { BaseCard } from '@/components/common'

const loading = ref(false)
const activeTab = ref('basic')

// 基础配置
const basicConfig = reactive({
  systemName: '海纳研习看板系统',
  systemLogo: '',
  companyName: '海亮教育集团',
  copyright: '© 2024 海亮教育集团 版权所有',
  icp: '浙ICP备XXXXXXXX号',
  adminEmail: 'admin@hailiang.com',
  techSupportPhone: '400-888-8888'
})

// 安全配置
const securityConfig = reactive({
  passwordMinLength: 8,
  passwordComplexity: 'medium',
  loginFailLimit: 5,
  lockDuration: 30,
  sessionTimeout: 120,
  enableCaptcha: true,
  enableTwoFactor: false,
  allowMultiLogin: false
})

// 通知配置
const notifyConfig = reactive({
  enableEmail: true,
  smtpServer: 'smtp.hailiang.com',
  smtpPort: 465,
  smtpUser: 'notify@hailiang.com',
  smtpPassword: '******',
  enableSms: true,
  smsProvider: 'aliyun',
  smsAppKey: 'LTAI****',
  enableWechat: false,
  wechatAppId: ''
})

// 预警配置
const alertConfig = reactive({
  completionThreshold: 80,
  satisfactionThreshold: 4.0,
  participationThreshold: 70,
  contractExpireRemindDays: 30,
  paymentOverdueDays: 15,
  alertCheckInterval: 60,
  enableAutoNotify: true,
  notifyChannels: ['email', 'system']
})

// 数据配置
const dataConfig = reactive({
  dataRetentionDays: 365,
  logRetentionDays: 90,
  backupEnabled: true,
  backupFrequency: 'daily',
  backupTime: '03:00',
  backupRetentionDays: 30,
  enableDataExport: true,
  exportFormats: ['excel', 'pdf']
})

const complexityOptions = [
  { value: 'low', label: '低（仅数字和字母）' },
  { value: 'medium', label: '中（需包含大小写和数字）' },
  { value: 'high', label: '高（需包含特殊字符）' }
]

const smsProviders = [
  { value: 'aliyun', label: '阿里云短信' },
  { value: 'tencent', label: '腾讯云短信' },
  { value: 'huawei', label: '华为云短信' }
]

const backupFrequencyOptions = [
  { value: 'daily', label: '每天' },
  { value: 'weekly', label: '每周' },
  { value: 'monthly', label: '每月' }
]

const notifyChannelOptions = [
  { value: 'email', label: '邮件' },
  { value: 'sms', label: '短信' },
  { value: 'wechat', label: '微信' },
  { value: 'system', label: '站内信' }
]

const exportFormatOptions = [
  { value: 'excel', label: 'Excel' },
  { value: 'pdf', label: 'PDF' },
  { value: 'csv', label: 'CSV' }
]

async function handleSaveBasic() {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    message.success('基础配置保存成功')
  } finally {
    loading.value = false
  }
}

async function handleSaveSecurity() {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    message.success('安全配置保存成功')
  } finally {
    loading.value = false
  }
}

async function handleSaveNotify() {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    message.success('通知配置保存成功')
  } finally {
    loading.value = false
  }
}

async function handleSaveAlert() {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    message.success('预警配置保存成功')
  } finally {
    loading.value = false
  }
}

async function handleSaveData() {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    message.success('数据配置保存成功')
  } finally {
    loading.value = false
  }
}

function handleTestEmail() {
  message.info('正在发送测试邮件...')
  setTimeout(() => {
    message.success('测试邮件发送成功')
  }, 1500)
}

function handleTestSms() {
  message.info('正在发送测试短信...')
  setTimeout(() => {
    message.success('测试短信发送成功')
  }, 1500)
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
  <div class="system-config-page">
    <BaseCard>
      <Tabs v-model:activeKey="activeTab">
        <!-- 基础配置 -->
        <Tabs.TabPane key="basic" tab="基础配置">
          <Form :label-col="{ span: 4 }" :wrapper-col="{ span: 16 }" style="max-width: 800px">
            <Form.Item label="系统名称">
              <Input v-model:value="basicConfig.systemName" />
            </Form.Item>
            <Form.Item label="系统Logo">
              <Space>
                <Avatar v-if="basicConfig.systemLogo" :src="basicConfig.systemLogo" :size="64" shape="square" />
                <Avatar v-else :size="64" shape="square">Logo</Avatar>
                <Upload :show-upload-list="false">
                  <Button><UploadOutlined /> 上传Logo</Button>
                </Upload>
              </Space>
            </Form.Item>
            <Form.Item label="公司名称">
              <Input v-model:value="basicConfig.companyName" />
            </Form.Item>
            <Form.Item label="版权信息">
              <Input v-model:value="basicConfig.copyright" />
            </Form.Item>
            <Form.Item label="备案号">
              <Input v-model:value="basicConfig.icp" />
            </Form.Item>
            <Form.Item label="管理员邮箱">
              <Input v-model:value="basicConfig.adminEmail" />
            </Form.Item>
            <Form.Item label="技术支持电话">
              <Input v-model:value="basicConfig.techSupportPhone" />
            </Form.Item>
            <Form.Item :wrapper-col="{ offset: 4 }">
              <Button type="primary" :loading="loading" @click="handleSaveBasic">
                <SaveOutlined /> 保存配置
              </Button>
            </Form.Item>
          </Form>
        </Tabs.TabPane>

        <!-- 安全配置 -->
        <Tabs.TabPane key="security" tab="安全配置">
          <Form :label-col="{ span: 4 }" :wrapper-col="{ span: 16 }" style="max-width: 800px">
            <Divider orientation="left">密码策略</Divider>
            <Form.Item label="密码最小长度">
              <InputNumber v-model:value="securityConfig.passwordMinLength" :min="6" :max="20" />
              <span style="margin-left: 8px">位</span>
            </Form.Item>
            <Form.Item label="密码复杂度">
              <Select v-model:value="securityConfig.passwordComplexity" :options="complexityOptions" style="width: 300px" />
            </Form.Item>

            <Divider orientation="left">登录安全</Divider>
            <Form.Item label="登录失败限制">
              <InputNumber v-model:value="securityConfig.loginFailLimit" :min="3" :max="10" />
              <span style="margin-left: 8px">次后锁定账户</span>
            </Form.Item>
            <Form.Item label="锁定时长">
              <InputNumber v-model:value="securityConfig.lockDuration" :min="5" :max="1440" />
              <span style="margin-left: 8px">分钟</span>
            </Form.Item>
            <Form.Item label="会话超时">
              <InputNumber v-model:value="securityConfig.sessionTimeout" :min="30" :max="480" />
              <span style="margin-left: 8px">分钟</span>
            </Form.Item>
            <Form.Item label="启用验证码">
              <Switch v-model:checked="securityConfig.enableCaptcha" />
            </Form.Item>
            <Form.Item label="启用双因素认证">
              <Switch v-model:checked="securityConfig.enableTwoFactor" />
            </Form.Item>
            <Form.Item label="允许多端登录">
              <Switch v-model:checked="securityConfig.allowMultiLogin" />
            </Form.Item>
            <Form.Item :wrapper-col="{ offset: 4 }">
              <Button type="primary" :loading="loading" @click="handleSaveSecurity">
                <SaveOutlined /> 保存配置
              </Button>
            </Form.Item>
          </Form>
        </Tabs.TabPane>

        <!-- 通知配置 -->
        <Tabs.TabPane key="notify" tab="通知配置">
          <Form :label-col="{ span: 4 }" :wrapper-col="{ span: 16 }" style="max-width: 800px">
            <Divider orientation="left">邮件配置</Divider>
            <Form.Item label="启用邮件通知">
              <Switch v-model:checked="notifyConfig.enableEmail" />
            </Form.Item>
            <template v-if="notifyConfig.enableEmail">
              <Form.Item label="SMTP服务器">
                <Input v-model:value="notifyConfig.smtpServer" />
              </Form.Item>
              <Form.Item label="SMTP端口">
                <InputNumber v-model:value="notifyConfig.smtpPort" :min="1" :max="65535" />
              </Form.Item>
              <Form.Item label="发件人账号">
                <Input v-model:value="notifyConfig.smtpUser" />
              </Form.Item>
              <Form.Item label="发件人密码">
                <Input.Password v-model:value="notifyConfig.smtpPassword" />
              </Form.Item>
              <Form.Item :wrapper-col="{ offset: 4 }">
                <Button @click="handleTestEmail">发送测试邮件</Button>
              </Form.Item>
            </template>

            <Divider orientation="left">短信配置</Divider>
            <Form.Item label="启用短信通知">
              <Switch v-model:checked="notifyConfig.enableSms" />
            </Form.Item>
            <template v-if="notifyConfig.enableSms">
              <Form.Item label="短信服务商">
                <Select v-model:value="notifyConfig.smsProvider" :options="smsProviders" style="width: 200px" />
              </Form.Item>
              <Form.Item label="AppKey">
                <Input v-model:value="notifyConfig.smsAppKey" />
              </Form.Item>
              <Form.Item :wrapper-col="{ offset: 4 }">
                <Button @click="handleTestSms">发送测试短信</Button>
              </Form.Item>
            </template>

            <Divider orientation="left">微信配置</Divider>
            <Form.Item label="启用微信通知">
              <Switch v-model:checked="notifyConfig.enableWechat" />
            </Form.Item>
            <template v-if="notifyConfig.enableWechat">
              <Form.Item label="AppID">
                <Input v-model:value="notifyConfig.wechatAppId" />
              </Form.Item>
            </template>

            <Form.Item :wrapper-col="{ offset: 4 }">
              <Button type="primary" :loading="loading" @click="handleSaveNotify">
                <SaveOutlined /> 保存配置
              </Button>
            </Form.Item>
          </Form>
        </Tabs.TabPane>

        <!-- 预警配置 -->
        <Tabs.TabPane key="alert" tab="预警配置">
          <Form :label-col="{ span: 6 }" :wrapper-col="{ span: 14 }" style="max-width: 800px">
            <Divider orientation="left">预警阈值</Divider>
            <Form.Item label="完成率预警阈值">
              <InputNumber v-model:value="alertConfig.completionThreshold" :min="0" :max="100" />
              <span style="margin-left: 8px">%（低于此值触发预警）</span>
            </Form.Item>
            <Form.Item label="满意度预警阈值">
              <InputNumber v-model:value="alertConfig.satisfactionThreshold" :min="0" :max="5" :step="0.1" />
              <span style="margin-left: 8px">分（低于此值触发预警）</span>
            </Form.Item>
            <Form.Item label="参训率预警阈值">
              <InputNumber v-model:value="alertConfig.participationThreshold" :min="0" :max="100" />
              <span style="margin-left: 8px">%（低于此值触发预警）</span>
            </Form.Item>
            <Form.Item label="合同到期提醒">
              <InputNumber v-model:value="alertConfig.contractExpireRemindDays" :min="7" :max="90" />
              <span style="margin-left: 8px">天前提醒</span>
            </Form.Item>
            <Form.Item label="回款逾期天数">
              <InputNumber v-model:value="alertConfig.paymentOverdueDays" :min="1" :max="60" />
              <span style="margin-left: 8px">天后触发预警</span>
            </Form.Item>

            <Divider orientation="left">预警通知</Divider>
            <Form.Item label="预警检查间隔">
              <InputNumber v-model:value="alertConfig.alertCheckInterval" :min="10" :max="1440" />
              <span style="margin-left: 8px">分钟</span>
            </Form.Item>
            <Form.Item label="自动发送通知">
              <Switch v-model:checked="alertConfig.enableAutoNotify" />
            </Form.Item>
            <Form.Item label="通知渠道">
              <Select v-model:value="alertConfig.notifyChannels" :options="notifyChannelOptions" mode="multiple" style="width: 400px" />
            </Form.Item>
            <Form.Item :wrapper-col="{ offset: 6 }">
              <Button type="primary" :loading="loading" @click="handleSaveAlert">
                <SaveOutlined /> 保存配置
              </Button>
            </Form.Item>
          </Form>
        </Tabs.TabPane>

        <!-- 数据配置 -->
        <Tabs.TabPane key="data" tab="数据配置">
          <Form :label-col="{ span: 4 }" :wrapper-col="{ span: 16 }" style="max-width: 800px">
            <Divider orientation="left">数据保留</Divider>
            <Form.Item label="业务数据保留">
              <InputNumber v-model:value="dataConfig.dataRetentionDays" :min="90" :max="3650" />
              <span style="margin-left: 8px">天</span>
            </Form.Item>
            <Form.Item label="操作日志保留">
              <InputNumber v-model:value="dataConfig.logRetentionDays" :min="30" :max="365" />
              <span style="margin-left: 8px">天</span>
            </Form.Item>

            <Divider orientation="left">数据备份</Divider>
            <Form.Item label="启用自动备份">
              <Switch v-model:checked="dataConfig.backupEnabled" />
            </Form.Item>
            <template v-if="dataConfig.backupEnabled">
              <Form.Item label="备份频率">
                <Select v-model:value="dataConfig.backupFrequency" :options="backupFrequencyOptions" style="width: 200px" />
              </Form.Item>
              <Form.Item label="备份时间">
                <Input v-model:value="dataConfig.backupTime" style="width: 120px" />
              </Form.Item>
              <Form.Item label="备份保留">
                <InputNumber v-model:value="dataConfig.backupRetentionDays" :min="7" :max="365" />
                <span style="margin-left: 8px">天</span>
              </Form.Item>
            </template>

            <Divider orientation="left">数据导出</Divider>
            <Form.Item label="允许数据导出">
              <Switch v-model:checked="dataConfig.enableDataExport" />
            </Form.Item>
            <Form.Item label="导出格式">
              <Select v-model:value="dataConfig.exportFormats" :options="exportFormatOptions" mode="multiple" style="width: 300px" />
            </Form.Item>
            <Form.Item :wrapper-col="{ offset: 4 }">
              <Button type="primary" :loading="loading" @click="handleSaveData">
                <SaveOutlined /> 保存配置
              </Button>
            </Form.Item>
          </Form>
        </Tabs.TabPane>
      </Tabs>
    </BaseCard>
  </div>
</template>

<style lang="less" scoped>
.system-config-page {
  :deep(.ant-tabs-content) {
    padding-top: 16px;
  }

  :deep(.ant-divider-inner-text) {
    font-weight: 500;
  }
}
</style>
