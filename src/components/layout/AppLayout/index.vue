<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Layout, Menu, Breadcrumb, Dropdown, Avatar, Badge, Space, theme } from 'ant-design-vue'
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  BellOutlined,
  FullscreenOutlined,
  FullscreenExitOutlined
} from '@ant-design/icons-vue'
import { useAppStore } from '@/stores/modules/app'
import { useUserStore } from '@/stores/modules/user'
import { usePermissionStore } from '@/stores/modules/permission'
import type { RouteRecordRaw } from 'vue-router'

const { Header, Sider, Content } = Layout
const { useToken } = theme

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const userStore = useUserStore()
const permissionStore = usePermissionStore()
const { token } = useToken()

const collapsed = computed(() => appStore.collapsed)
const selectedKeys = ref<string[]>([route.path])
const openKeys = ref<string[]>([])
const isFullscreen = ref(false)

// 获取菜单图标
function getIcon(iconName: string | undefined) {
  if (!iconName) return null
  return iconName
}

// 生成菜单项
function generateMenuItems(routes: RouteRecordRaw[]): any[] {
  return routes
    .filter(route => !route.meta?.hidden)
    .map(route => {
      const item: any = {
        key: route.path,
        icon: getIcon(route.meta?.icon as string),
        label: route.meta?.title,
        title: route.meta?.title
      }

      if (route.children && route.children.length > 0) {
        const visibleChildren = route.children.filter(child => !child.meta?.hidden)
        if (visibleChildren.length > 0) {
          item.children = visibleChildren.map(child => ({
            key: route.path === '/' ? `/${child.path}` : `${route.path}/${child.path}`.replace(/\/+/g, '/'),
            label: child.meta?.title,
            title: child.meta?.title
          }))
        }
      }

      return item
    })
}

const menuItems = computed(() => {
  const layoutRoute = permissionStore.routes.find(r => r.path === '/')
  if (layoutRoute?.children) {
    return generateMenuItems(layoutRoute.children)
  }
  return []
})

// 获取面包屑
const breadcrumbItems = computed(() => {
  const items: { title: string; path?: string }[] = []
  route.matched.forEach(r => {
    if (r.meta?.title && !r.meta?.hidden) {
      items.push({
        title: r.meta.title as string,
        path: r.path
      })
    }
  })
  return items
})

// 监听路由变化
watch(
  () => route.path,
  (path) => {
    selectedKeys.value = [path]
    // 设置打开的子菜单
    const parentPath = '/' + path.split('/')[1]
    if (!openKeys.value.includes(parentPath)) {
      openKeys.value = [parentPath]
    }
  },
  { immediate: true }
)

// 菜单点击
function handleMenuClick(info: { key: string }) {
  router.push(info.key)
}

// 切换折叠
function toggleCollapsed() {
  appStore.toggleCollapsed()
}

// 切换全屏
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
    isFullscreen.value = true
  } else {
    document.exitFullscreen()
    isFullscreen.value = false
  }
}

// 用户菜单点击
function handleUserMenuClick(info: { key: string }) {
  switch (info.key) {
    case 'profile':
      router.push('/profile')
      break
    case 'settings':
      router.push('/settings')
      break
    case 'logout':
      handleLogout()
      break
  }
}

// 登出
async function handleLogout() {
  await userStore.logout()
  router.push('/login')
}
</script>

<template>
  <Layout class="app-layout">
    <!-- 侧边栏 -->
    <Sider
      v-model:collapsed="collapsed"
      :trigger="null"
      collapsible
      :width="220"
      :collapsed-width="64"
      class="app-sider"
    >
      <!-- Logo -->
      <div class="logo">
        <img src="@/assets/logo.svg" alt="logo" class="logo-img" />
        <h1 v-show="!collapsed" class="logo-title">海纳研习系统</h1>
      </div>

      <!-- 菜单 -->
      <Menu
        v-model:selectedKeys="selectedKeys"
        v-model:openKeys="openKeys"
        theme="dark"
        mode="inline"
        :items="menuItems"
        @click="handleMenuClick"
      />
    </Sider>

    <Layout>
      <!-- 头部 -->
      <Header class="app-header">
        <div class="header-left">
          <!-- 折叠按钮 -->
          <span class="trigger" @click="toggleCollapsed">
            <MenuUnfoldOutlined v-if="collapsed" />
            <MenuFoldOutlined v-else />
          </span>

          <!-- 面包屑 -->
          <Breadcrumb class="breadcrumb">
            <Breadcrumb.Item v-for="(item, index) in breadcrumbItems" :key="index">
              <router-link v-if="item.path && index < breadcrumbItems.length - 1" :to="item.path">
                {{ item.title }}
              </router-link>
              <span v-else>{{ item.title }}</span>
            </Breadcrumb.Item>
          </Breadcrumb>
        </div>

        <div class="header-right">
          <Space :size="16">
            <!-- 全屏按钮 -->
            <span class="action-item" @click="toggleFullscreen">
              <FullscreenExitOutlined v-if="isFullscreen" />
              <FullscreenOutlined v-else />
            </span>

            <!-- 通知 -->
            <Badge :count="5" :offset="[2, 0]">
              <span class="action-item">
                <BellOutlined />
              </span>
            </Badge>

            <!-- 用户菜单 -->
            <Dropdown placement="bottomRight">
              <span class="user-dropdown">
                <Avatar :size="28" :src="userStore.userInfo?.avatar">
                  <template #icon><UserOutlined /></template>
                </Avatar>
                <span class="username">{{ userStore.userInfo?.name || '用户' }}</span>
              </span>
              <template #overlay>
                <Menu @click="handleUserMenuClick">
                  <Menu.Item key="profile">
                    <UserOutlined />
                    <span>个人中心</span>
                  </Menu.Item>
                  <Menu.Item key="settings">
                    <SettingOutlined />
                    <span>系统设置</span>
                  </Menu.Item>
                  <Menu.Divider />
                  <Menu.Item key="logout">
                    <LogoutOutlined />
                    <span>退出登录</span>
                  </Menu.Item>
                </Menu>
              </template>
            </Dropdown>
          </Space>
        </div>
      </Header>

      <!-- 内容区 -->
      <Content class="app-content">
        <router-view v-slot="{ Component }">
          <transition name="fade-slide" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </Content>
    </Layout>
  </Layout>
</template>

<style lang="less" scoped>
.app-layout {
  min-height: 100vh;
}

.app-sider {
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  z-index: 100;
  overflow: auto;
  background: @color-bg-dark;

  .logo {
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 16px;
    overflow: hidden;

    .logo-img {
      width: 32px;
      height: 32px;
    }

    .logo-title {
      margin: 0 0 0 12px;
      color: #fff;
      font-size: 18px;
      font-weight: 600;
      white-space: nowrap;
    }
  }

  :deep(.ant-menu) {
    border-inline-end: none !important;
  }
}

.app-header {
  position: sticky;
  top: 0;
  z-index: 99;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  padding-left: calc(220px + 24px);
  background: #fff;
  box-shadow: @shadow-sm;
  transition: padding-left 0.2s;

  .header-left {
    display: flex;
    align-items: center;

    .trigger {
      font-size: 18px;
      cursor: pointer;
      transition: color 0.3s;
      padding: 0 12px;

      &:hover {
        color: @color-primary;
      }
    }

    .breadcrumb {
      margin-left: 16px;
    }
  }

  .header-right {
    .action-item {
      font-size: 16px;
      cursor: pointer;
      padding: 8px;
      border-radius: 4px;
      transition: all 0.3s;

      &:hover {
        background: @color-bg-secondary;
      }
    }

    .user-dropdown {
      display: flex;
      align-items: center;
      cursor: pointer;
      padding: 4px 8px;
      border-radius: 4px;
      transition: all 0.3s;

      &:hover {
        background: @color-bg-secondary;
      }

      .username {
        margin-left: 8px;
        max-width: 100px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
  }
}

.app-content {
  margin: 24px;
  margin-left: calc(220px + 24px);
  min-height: calc(100vh - 64px - 48px);
  transition: margin-left 0.2s;

  .app-sider.ant-layout-sider-collapsed + .ant-layout & {
    margin-left: calc(64px + 24px);
  }
}

// 处理折叠时的内容区边距
:global(.ant-layout-sider-collapsed) + .ant-layout .app-content {
  margin-left: calc(64px + 24px);
}

:global(.ant-layout-sider-collapsed) + .ant-layout .app-header {
  padding-left: calc(64px + 24px);
}

// 过渡动画
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.2s, transform 0.2s;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateX(-10px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(10px);
}
</style>
