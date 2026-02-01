<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Form, Input, Button, Checkbox, message } from 'ant-design-vue'
import { UserOutlined, LockOutlined } from '@ant-design/icons-vue'
import { useUserStore } from '@/stores/modules/user'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const loading = ref(false)
const rememberMe = ref(false)

const formState = reactive({
  username: '',
  password: ''
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

async function handleLogin() {
  loading.value = true
  try {
    await userStore.login(formState.username, formState.password)
    message.success('登录成功')
    const redirect = (route.query.redirect as string) || '/'
    router.push(redirect)
  } catch (error: any) {
    message.error(error.message || '登录失败')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-container">
    <div class="login-content">
      <!-- 左侧装饰 -->
      <div class="login-left">
        <div class="brand">
          <img src="@/assets/logo.svg" alt="logo" class="brand-logo" />
          <h1 class="brand-title">海纳研习系统</h1>
          <p class="brand-desc">专业的教师培训管理与数据分析平台</p>
        </div>
        <div class="features">
          <div class="feature-item">
            <div class="feature-icon">📊</div>
            <div class="feature-text">
              <h3>决策驾驶舱</h3>
              <p>全局核心指标一目了然</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🎯</div>
            <div class="feature-text">
              <h3>管理作战室</h3>
              <p>多层级管理视图支持</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">📈</div>
            <div class="feature-text">
              <h3>数据分析</h3>
              <p>深度洞察培训效果</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧登录表单 -->
      <div class="login-right">
        <div class="login-box">
          <h2 class="login-title">欢迎回来</h2>
          <p class="login-subtitle">请登录您的账号</p>

          <Form
            :model="formState"
            :rules="rules"
            class="login-form"
            @finish="handleLogin"
          >
            <Form.Item name="username">
              <Input
                v-model:value="formState.username"
                size="large"
                placeholder="请输入用户名"
                :prefix="h(UserOutlined)"
              />
            </Form.Item>

            <Form.Item name="password">
              <Input.Password
                v-model:value="formState.password"
                size="large"
                placeholder="请输入密码"
                :prefix="h(LockOutlined)"
              />
            </Form.Item>

            <Form.Item>
              <div class="login-options">
                <Checkbox v-model:checked="rememberMe">记住我</Checkbox>
                <a class="forgot-link">忘记密码？</a>
              </div>
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                size="large"
                html-type="submit"
                :loading="loading"
                block
              >
                登 录
              </Button>
            </Form.Item>
          </Form>

          <div class="login-footer">
            <p>体验账号：admin / admin123</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 版权信息 -->
    <div class="copyright">
      © 2024 海纳研习系统 All Rights Reserved
    </div>
  </div>
</template>

<script lang="ts">
import { h } from 'vue'
export default {
  name: 'LoginPage'
}
</script>

<style lang="less" scoped>
.login-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.login-content {
  display: flex;
  width: 100%;
  max-width: 1000px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  overflow: hidden;
}

.login-left {
  flex: 1;
  background: linear-gradient(135deg, @color-primary 0%, #0958d9 100%);
  padding: 60px 40px;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 768px) {
    display: none;
  }

  .brand {
    margin-bottom: 48px;

    .brand-logo {
      width: 64px;
      height: 64px;
      margin-bottom: 16px;
    }

    .brand-title {
      font-size: 28px;
      font-weight: 700;
      margin: 0 0 8px 0;
    }

    .brand-desc {
      font-size: 16px;
      opacity: 0.9;
      margin: 0;
    }
  }

  .features {
    .feature-item {
      display: flex;
      align-items: flex-start;
      margin-bottom: 24px;

      .feature-icon {
        font-size: 32px;
        margin-right: 16px;
      }

      .feature-text {
        h3 {
          font-size: 16px;
          font-weight: 600;
          margin: 0 0 4px 0;
        }

        p {
          font-size: 14px;
          opacity: 0.85;
          margin: 0;
        }
      }
    }
  }
}

.login-right {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 40px;

  .login-box {
    width: 100%;
    max-width: 360px;

    .login-title {
      font-size: 28px;
      font-weight: 700;
      margin: 0 0 8px 0;
      color: @color-text;
    }

    .login-subtitle {
      font-size: 14px;
      color: @color-text-secondary;
      margin: 0 0 32px 0;
    }

    .login-form {
      .login-options {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .forgot-link {
          color: @color-primary;
          cursor: pointer;

          &:hover {
            text-decoration: underline;
          }
        }
      }
    }

    .login-footer {
      text-align: center;
      margin-top: 24px;
      padding-top: 24px;
      border-top: 1px solid @color-border;

      p {
        color: @color-text-tertiary;
        font-size: 12px;
        margin: 0;
      }
    }
  }
}

.copyright {
  margin-top: 24px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
}
</style>
